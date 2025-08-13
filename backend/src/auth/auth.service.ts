// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {
  constructor(private readonly firebaseService: FirebaseService) {}

  /**
   * Token doğrulama ve role alma
   */
  async verifyTokenAndGetRole(token: string) {
    if (!token) throw new UnauthorizedException('Token gerekli');

    let decoded: admin.auth.DecodedIdToken;
    try {
      decoded = await this.firebaseService.getAuth().verifyIdToken(token);
    } catch (err) {
      throw new UnauthorizedException('Geçersiz token');
    }

    let role: string | undefined;

    // Token içinde role var mı kontrol et
    const maybeRole = (decoded as unknown as Record<string, unknown>)['role'];
    if (typeof maybeRole === 'string') role = maybeRole;

    // Yoksa Firestore'dan kullanıcı rolünü al
    if (!role) {
      const docSnap = await this.firebaseService
        .getDb()
        .collection('users')
        .doc(decoded.uid)
        .get();
      const docData = docSnap.data();
      if (docData && typeof docData.role === 'string') role = docData.role;
    }

    if (!role) throw new UnauthorizedException('Rol bulunamadı');

    return { uid: decoded.uid, email: decoded.email, role };
  }
}
