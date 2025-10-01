import { IsDateString, IsBoolean } from 'class-validator';

export class CreateRecordDto {
  @IsDateString()
  date: string;

  @IsBoolean()
  completed: boolean;
}