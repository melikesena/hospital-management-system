import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Doctor } from './interfaces/doctor.interface';
import { CreateDoctorDto } from './dto/create-doctor.dto';

@Injectable()
export class DoctorService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async createDoctor(doctor: CreateDoctorDto): Promise<Doctor> {
    const db = this.firebaseService.getDb();
    const ref = db.collection('doctors').doc();
    await ref.set(doctor);
    return { id: ref.id, ...doctor };
  }

  async findAll(): Promise<Doctor[]> {
    const db = this.firebaseService.getDb();
    const snapshot = await db.collection('doctors').get();
    return snapshot.docs.map(doc => {
      const data = doc.data() as Doctor;
      return { id: doc.id, ...data };
    });
  }

  async findById(id: string): Promise<Doctor | null> {
    const db = this.firebaseService.getDb();
    const doc = await db.collection('doctors').doc(id).get();
    if (!doc.exists) return null;
    const data = doc.data() as Doctor;
    return { id: doc.id, ...data };
  }
}
