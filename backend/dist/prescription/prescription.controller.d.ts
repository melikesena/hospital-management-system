import { PrescriptionService } from './prescription.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
export declare class PrescriptionController {
    private readonly prescriptionService;
    constructor(prescriptionService: PrescriptionService);
    create(body: CreatePrescriptionDto): Promise<import("./interfaces/prescription.interface").Prescription>;
    findAll(): Promise<import("./interfaces/prescription.interface").Prescription[]>;
}
