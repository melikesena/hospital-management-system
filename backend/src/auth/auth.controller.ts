/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */

import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import * as admin from 'firebase-admin';

@Controller('auth')
export class AuthController {
  constructor(private readonly firebaseService: FirebaseService) {}

  @Post('set-role')
  async setRole(
    @Body() body: { uid?: string; role?: 'patient' | 'doctor' | 'admin' }
  ) {
    const { uid, role } = body;
    if (!uid || !role) throw new BadRequestException('uid ve role gerekli');

    await this.firebaseService.getAuth().setCustomUserClaims(uid, { role });
    await this.firebaseService.getDb().collection('users').doc(uid).set({ role }, { merge: true });

    return { message: 'Rol başarıyla atandı', uid, role };
  }

  @Post('verify-token')
  async verifyToken(@Body() body: { token?: string }) {
    if (!body?.token) throw new BadRequestException('token gerekli');

    const decoded = (await this.firebaseService
      .getAuth()
      .verifyIdToken(body.token)) as admin.auth.DecodedIdToken;

    let role: string | undefined;

    // Role bilgisi token içinde var mı diye kontrol et
    const maybeRole = (decoded as unknown as Record<string, unknown>)['role'];
    if (typeof maybeRole === 'string') role = maybeRole;

    // Yoksa Firestore'dan kullanıcı rolünü al
    if (!role) {
      const docSnap = await this.firebaseService.getDb().collection('users').doc(decoded.uid).get();
      const docData = docSnap.data();
      if (docData && typeof docData.role === 'string') role = docData.role;
    }

    return { uid: decoded.uid, email: decoded.email, role };
  }
}
