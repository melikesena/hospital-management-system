export declare class CreateAppointmentDto {
    patientId: string;
    doctorId: string;
    date: string;
    status: 'scheduled' | 'completed' | 'cancelled';
}
