/* src/auth/auth.middleware.ts */
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { FirebaseService } from '../firebase/firebase.service';
import * as admin from 'firebase-admin';

interface AuthRequest extends Request {
  user?: {
    uid: string;
    email: string;
  };
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly firebaseService: FirebaseService) {}

  async use(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers['authorization'] || req.headers['Authorization'];
      if (!authHeader || typeof authHeader !== 'string') {
        return res.status(401).json({ message: 'Token yok', error: 'Unauthorized' });
      }

      const token = authHeader.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : authHeader;

      const decoded = (await this.firebaseService
        .getAuth()
        .verifyIdToken(token)) as admin.auth.DecodedIdToken;

      req.user = {
        uid: decoded.uid,
        email: decoded.email || '',
      };

      next();
    } catch (err) {
      console.error('Token verification failed:', err);
      res.status(401).json({ message: 'Token geçersiz', error: 'Unauthorized' });
    }
  }
}
