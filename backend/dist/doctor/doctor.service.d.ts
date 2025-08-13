import { FirebaseService } from '../firebase/firebase.service';
import { Doctor } from './interfaces/doctor.interface';
import { CreateDoctorDto } from './dto/create-doctor.dto';
export declare class DoctorService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    createDoctor(doctor: CreateDoctorDto): Promise<Doctor>;
    findAll(): Promise<Doctor[]>;
    findById(id: string): Promise<Doctor | null>;
}
