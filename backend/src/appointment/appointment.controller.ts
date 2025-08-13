import { Controller, Post, Get, Body, Req, Query, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { FirebaseAuthGuardFactory } from '../firebase/firebase-auth.guard';
import { RolesGuard } from '../firebase/roles.guard';
import { Roles } from '../firebase/roles.decorator';

@Controller('appointments')
@UseGuards(FirebaseAuthGuardFactory(['doctor', 'admin']), RolesGuard)
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Post()
  @Roles('doctor', 'admin')
  async create(@Body() body: CreateAppointmentDto) {
    return this.appointmentService.createAppointment(body);
  }

@Get()
@Roles('doctor', 'admin')
async findAll(@Req() req: any) {
  if (req.user?.role === 'doctor') {
    // token'dan gelen uid ile randevuları getir
    return this.appointmentService.findByDoctorId(req.user.uid);
  }
  // admin tüm randevuları görebilir
  return this.appointmentService.findAll();
}
}
