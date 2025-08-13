export interface Prescription {
    id?: string;
    appointmentId: string;
    instructions: string;
    medications?: string[];
}
