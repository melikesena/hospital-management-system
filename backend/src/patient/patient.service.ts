import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Patient } from './interfaces/patient.interface';
import { CreatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class PatientService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async createPatient(patient: CreatePatientDto): Promise<Patient> {
    const db = this.firebaseService.getDb();
    const ref = db.collection('patients').doc();
    await ref.set(patient);
    return { id: ref.id, ...patient };
  }

  async findAll(): Promise<Patient[]> {
    const db = this.firebaseService.getDb();
    const snapshot = await db.collection('patients').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Patient));
  }

  async findById(id: string): Promise<Patient | null> {
    const db = this.firebaseService.getDb();
    const doc = await db.collection('patients').doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() } as Patient;
  }
}
