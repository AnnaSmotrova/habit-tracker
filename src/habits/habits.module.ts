import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HabitsService } from './habits.service';
import { HabitsController } from './habits.controller';
import { Habit } from './entities/habit.entity';
import { HabitRecord } from './entities/habit-record.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Habit, HabitRecord])],
  providers: [HabitsService],
  controllers: [HabitsController],
})
export class HabitsModule {}