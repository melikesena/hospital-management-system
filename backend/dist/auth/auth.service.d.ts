import { FirebaseService } from '../firebase/firebase.service';
export declare class AuthService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    verifyTokenAndGetRole(token: string): Promise<{
        uid: string;
        email: string | undefined;
        role: string;
    }>;
}
