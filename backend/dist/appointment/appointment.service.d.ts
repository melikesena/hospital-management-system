import { FirebaseService } from '../firebase/firebase.service';
import { Appointment } from './interfaces/appointment.interface';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
export declare class AppointmentService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    createAppointment(appointment: CreateAppointmentDto): Promise<Appointment>;
    findAll(): Promise<Appointment[]>;
    findByDoctorId(doctorId: string): Promise<Appointment[]>;
}
