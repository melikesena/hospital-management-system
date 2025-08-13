import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Appointment } from './interfaces/appointment.interface';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async createAppointment(appointment: CreateAppointmentDto): Promise<Appointment> {
    const db = this.firebaseService.getDb();
    const ref = db.collection('appointments').doc();
    await ref.set(appointment);
    return { id: ref.id, ...appointment };
  }

  async findAll(): Promise<Appointment[]> {
    const db = this.firebaseService.getDb();
    const snapshot = await db.collection('appointments').get();
    return snapshot.docs.map(doc => {
      const data = doc.data() as Appointment;
      return {
        id: doc.id,
        ...data,
      };
    });
  }

  async findByDoctorId(doctorId: string): Promise<Appointment[]> {
    const db = this.firebaseService.getDb();
    const snapshot = await db
      .collection('appointments')
      .where('doctorId', '==', doctorId)
      .get();
    return snapshot.docs.map(doc => {
      const data = doc.data() as Appointment;
      return {
        id: doc.id,
        ...data,
      };
    });
  }
}
