import { FirebaseService } from '../firebase/firebase.service';
import { Patient } from './interfaces/patient.interface';
import { CreatePatientDto } from './dto/create-patient.dto';
export declare class PatientService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    createPatient(patient: CreatePatientDto): Promise<Patient>;
    findAll(): Promise<Patient[]>;
    findById(id: string): Promise<Patient | null>;
}
