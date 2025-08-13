import { FirebaseService } from '../firebase/firebase.service';
export declare class AuthController {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    setRole(body: {
        uid?: string;
        role?: 'patient' | 'doctor' | 'admin';
    }): Promise<{
        message: string;
        uid: string;
        role: "doctor" | "patient" | "admin";
    }>;
    verifyToken(body: {
        token?: string;
    }): Promise<{
        uid: string;
        email: string | undefined;
        role: string | undefined;
    }>;
}
