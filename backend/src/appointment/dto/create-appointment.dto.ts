import { IsString, IsDateString, IsEnum } from 'class-validator';

export class CreateAppointmentDto {
  @IsString()
  patientId!: string;

  @IsString()
  doctorId!: string;

  @IsDateString()
  date!: string;

  @IsEnum(['scheduled', 'completed', 'cancelled'])
  status!: 'scheduled' | 'completed' | 'cancelled';
}
