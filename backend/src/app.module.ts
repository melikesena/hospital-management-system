import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { FirebaseModule } from './firebase/firebase.module';
import { PatientModule } from './patient/patient.module';
import { DoctorModule } from './doctor/doctor.module';
import { AppointmentModule } from './appointment/appointment.module';
import { PrescriptionModule } from './prescription/prescription.module';
import { ExaminationModule } from './examination/examination.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    FirebaseModule,
    PatientModule,
    DoctorModule,
    AppointmentModule,
    PrescriptionModule,
    ExaminationModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
