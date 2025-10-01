import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Habit } from './entities/habit.entity';
import { HabitRecord } from './entities/habit-record.entity';
import { CreateHabitDto } from './dto/create-habit.dto';
import { UpdateHabitDto } from './dto/update-habit.dto';
import { CreateRecordDto } from './dto/create-record.dto';

@Injectable()
export class HabitsService {
  constructor(
    @InjectRepository(Habit)
    private habitsRepository: Repository<Habit>,
    @InjectRepository(HabitRecord)
    private recordsRepository: Repository<HabitRecord>,
  ) {}

  async create(createHabitDto: CreateHabitDto): Promise<Habit> {
    const habit = this.habitsRepository.create(createHabitDto);
    return this.habitsRepository.save(habit);
  }

  async findAll(): Promise<Habit[]> {
    return this.habitsRepository.find();
  }

  async findOne(id: number): Promise<Habit> {
    const habit = await this.habitsRepository.findOne({ where: { id } });
    if (!habit) {
      throw new NotFoundException(`Habit with ID ${id} not found`);
    }
    return habit;
  }

  async update(id: number, updateHabitDto: UpdateHabitDto): Promise<Habit> {
    const habit = await this.findOne(id);
    Object.assign(habit, updateHabitDto);
    return this.habitsRepository.save(habit);
  }

  async remove(id: number): Promise<void> {
    const result = await this.habitsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Habit with ID ${id} not found`);
    }
  }

  async addRecord(habitId: number, createRecordDto: CreateRecordDto): Promise<HabitRecord> {
    await this.findOne(habitId);
    
    let record = await this.recordsRepository.findOne({
      where: {
        habitId,
        date: createRecordDto.date
      }
    });

    if (record) {
      record.completed = createRecordDto.completed;
    } else {
      record = this.recordsRepository.create({
        habitId,
        ...createRecordDto
      });
    }

    const savedRecord = await this.recordsRepository.save(record);
    await this.updateStreak(habitId);
    
    return savedRecord;
  }

  async getRecords(habitId: number): Promise<HabitRecord[]> {
    await this.findOne(habitId);
    return this.recordsRepository.find({
      where: { habitId },
      order: { date: 'DESC' }
    });
  }

  private async updateStreak(habitId: number): Promise<void> {
    const records = await this.recordsRepository.find({
      where: { habitId, completed: true },
      order: { date: 'DESC' }
    });

    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    
    for (const record of records) {
      const recordDate = new Date(record.date);
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - streak);
      
      if (record.date === expectedDate.toISOString().split('T')[0]) {
        streak++;
      } else {
        break;
      }
    }

    await this.habitsRepository.update(habitId, { streak });
  }
}