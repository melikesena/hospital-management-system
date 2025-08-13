import { PatientService } from './patient.service';
import { CreatePatientDto } from './dto/create-patient.dto';
export declare class PatientController {
    private readonly patientService;
    constructor(patientService: PatientService);
    create(body: CreatePatientDto): Promise<import("./interfaces/patient.interface").Patient>;
    findAll(): Promise<import("./interfaces/patient.interface").Patient[]>;
    findById(id: string): Promise<import("./interfaces/patient.interface").Patient | null>;
}
