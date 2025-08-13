import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { PatientService } from './patient.service';
import { CreatePatientDto } from './dto/create-patient.dto';

@Controller('patients')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post()
  async create(@Body() body: CreatePatientDto) {
    return this.patientService.createPatient(body);
  }

  @Get()
  async findAll() {
    return this.patientService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.patientService.findById(id);
  }
}
