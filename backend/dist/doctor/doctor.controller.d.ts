import { DoctorService } from './doctor.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
export declare class DoctorController {
    private readonly doctorService;
    constructor(doctorService: DoctorService);
    create(body: CreateDoctorDto): Promise<import("./interfaces/doctor.interface").Doctor>;
    findAll(): Promise<import("./interfaces/doctor.interface").Doctor[]>;
    findOne(id: string): Promise<import("./interfaces/doctor.interface").Doctor>;
}
