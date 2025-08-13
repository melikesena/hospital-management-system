import { FirebaseService } from '../firebase/firebase.service';
import { Prescription } from './interfaces/prescription.interface';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
export declare class PrescriptionService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    createPrescription(prescription: CreatePrescriptionDto): Promise<Prescription>;
    findAll(): Promise<Prescription[]>;
}
