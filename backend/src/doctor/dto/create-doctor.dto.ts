import { IsString, IsEmail, IsIn } from 'class-validator';

export class CreateDoctorDto {
  @IsEmail()
  email!: string;

  @IsString()
  name!: string;

  @IsString()
  @IsIn(['doctor', 'admin', 'staff'])
  role!: 'doctor' | 'admin' | 'staff';

  @IsString()
  specialization!: string;
}
