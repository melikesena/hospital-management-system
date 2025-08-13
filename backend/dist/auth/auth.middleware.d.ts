import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { FirebaseService } from '../firebase/firebase.service';
interface AuthRequest extends Request {
    user?: {
        uid: string;
        email: string;
    };
}
export declare class AuthMiddleware implements NestMiddleware {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    use(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
}
export {};
