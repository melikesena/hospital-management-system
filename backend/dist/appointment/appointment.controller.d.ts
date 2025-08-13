import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
export declare class AppointmentController {
    private readonly appointmentService;
    constructor(appointmentService: AppointmentService);
    create(body: CreateAppointmentDto): Promise<import("./interfaces/appointment.interface").Appointment>;
    findAll(req: any): Promise<import("./interfaces/appointment.interface").Appointment[]>;
}
