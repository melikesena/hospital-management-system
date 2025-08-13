import { FirebaseService } from '../firebase/firebase.service';
import { Examination } from './interfaces/examination.interface';
import { CreateExaminationDto } from './dto/create-examination.dto';
export declare class ExaminationService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    createExamination(examination: CreateExaminationDto): Promise<Examination>;
    findAll(): Promise<Examination[]>;
}
