import { Controller, Post, Get, Param, Body, UseGuards, NotFoundException } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { FirebaseAuthGuardFactory } from '../firebase/firebase-auth.guard';
import { RolesGuard } from '../firebase/roles.guard';
import { Roles } from '../firebase/roles.decorator';

@Controller('doctors')
@UseGuards(FirebaseAuthGuardFactory(['admin']), RolesGuard)  // Sadece admin erişimi örnek
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Post()
  @Roles('admin')
  async create(@Body() body: CreateDoctorDto) {
    return this.doctorService.createDoctor(body);
  }

  @Get()
  @Roles('admin')
  async findAll() {
    return this.doctorService.findAll();
  }

  @Get(':id')
  @Roles('admin')
  async findOne(@Param('id') id: string) {
    const doctor = await this.doctorService.findById(id);
    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }
    return doctor;
  }
}
