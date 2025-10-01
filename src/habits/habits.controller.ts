import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { HabitsService } from './habits.service';
import { Habit } from './entities/habit.entity';
import { HabitRecord } from './entities/habit-record.entity';
import { CreateHabitDto } from './dto/create-habit.dto';
import { UpdateHabitDto } from './dto/update-habit.dto';
import { CreateRecordDto } from './dto/create-record.dto';

@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Post()
  create(@Body() createHabitDto: CreateHabitDto): Promise<Habit> {
    return this.habitsService.create(createHabitDto);
  }

  @Get()
  findAll(): Promise<Habit[]> {
    return this.habitsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Habit> {
    return this.habitsService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateHabitDto: UpdateHabitDto): Promise<Habit> {
    return this.habitsService.update(+id, updateHabitDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.habitsService.remove(+id);
  }

  @Post(':id/records')
  addRecord(@Param('id') id: string, @Body() createRecordDto: CreateRecordDto): Promise<HabitRecord> {
    return this.habitsService.addRecord(+id, createRecordDto);
  }

  @Get(':id/records')
  getRecords(@Param('id') id: string): Promise<HabitRecord[]> {
    return this.habitsService.getRecords(+id);
  }
}