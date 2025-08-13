import { IsString } from 'class-validator';

export class CreateExaminationDto {
  @IsString()
  appointmentId!: string;

  @IsString()
  diagnosis?: string;

  @IsString()
  findings?: string;
}
