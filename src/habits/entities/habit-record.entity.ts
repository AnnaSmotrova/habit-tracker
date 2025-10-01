import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Habit } from './habit.entity';

@Entity()
export class HabitRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  habitId: number;

  @Column({ type: 'date' })
  date: string;

  @Column({ default: false })
  completed: boolean;

  @ManyToOne(() => Habit, habit => habit.id)
  @JoinColumn({ name: 'habitId' })
  habit: Habit;
}