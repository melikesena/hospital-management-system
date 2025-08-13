export interface Doctor {
    id?: string;
    email: string;
    name: string;
    role: 'doctor' | 'patient' | 'staff' | 'admin';
    specialization: string;
}
