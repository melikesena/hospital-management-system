export interface Appointment {
  id?: string;           // Firestore doküman ID'si
  patientId: string;
  doctorId: string;
  date: string;          // ISO tarih string, örn: "2025-08-06T14:17:24.649Z"
  status: 'scheduled' | 'completed' | 'cancelled'; // olası durumlar, örnek
}
