import { IsString, IsNumber, IsEmail } from 'class-validator';

export class CreatePatientDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsNumber()
  age?: number;

  @IsString()
  gender?: string;

  @IsString()
  role!: string;
}
