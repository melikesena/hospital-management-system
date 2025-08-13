export interface Patient {
  id?: string;
  name: string;
  email: string;
  age?: number;
  gender?: string;
  role: string;  // genellikle "patient" olacak
}
