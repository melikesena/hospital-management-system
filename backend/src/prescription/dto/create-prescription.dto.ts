import { IsString, IsArray, ArrayNotEmpty } from 'class-validator';

export class CreatePrescriptionDto {
  @IsString()
  appointmentId!: string;

  @IsString()
  instructions!: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  medications?: string[];
}
