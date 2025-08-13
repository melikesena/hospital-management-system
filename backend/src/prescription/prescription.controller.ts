import { Controller, Post, Get, Body } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';

@Controller('prescriptions')
export class PrescriptionController {
  constructor(private readonly prescriptionService: PrescriptionService) {}

  @Post()
  async create(@Body() body: CreatePrescriptionDto) {
    return this.prescriptionService.createPrescription(body);
  }

  @Get()
  async findAll() {
    return this.prescriptionService.findAll();
  }
}
