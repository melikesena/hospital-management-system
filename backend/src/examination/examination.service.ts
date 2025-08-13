import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Examination } from './interfaces/examination.interface';
import { CreateExaminationDto } from './dto/create-examination.dto';

@Injectable()
export class ExaminationService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async createExamination(examination: CreateExaminationDto): Promise<Examination> {
    const db = this.firebaseService.getDb();
    const ref = db.collection('examinations').doc();
    await ref.set(examination);
    return { id: ref.id, ...examination };
  }

  async findAll(): Promise<Examination[]> {
    const db = this.firebaseService.getDb();
    const snapshot = await db.collection('examinations').get();
    return snapshot.docs.map(doc => {
      const data = doc.data() as Examination;
      return { id: doc.id, ...data };
    });
  }
}
