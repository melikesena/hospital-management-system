import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Prescription } from './interfaces/prescription.interface';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';

@Injectable()
export class PrescriptionService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async createPrescription(prescription: CreatePrescriptionDto): Promise<Prescription> {
    const db = this.firebaseService.getDb();
    const ref = db.collection('prescriptions').doc();
    await ref.set(prescription);
    return { id: ref.id, ...prescription };
  }

  async findAll(): Promise<Prescription[]> {
    const db = this.firebaseService.getDb();
    const snapshot = await db.collection('prescriptions').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Prescription));
  }
}
