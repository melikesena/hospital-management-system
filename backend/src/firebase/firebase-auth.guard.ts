import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import * as admin from 'firebase-admin';

export function FirebaseAuthGuardFactory(allowedRoles: string[]): any {
  @Injectable()
  class FirebaseAuthGuard implements CanActivate {
    async canActivate(context: ExecutionContext): Promise<boolean> {
      const request = context.switchToHttp().getRequest();
      const authHeader = request.headers?.authorization;
      console.log('Authorization Header:', authHeader);

      if (
        !authHeader ||
        typeof authHeader !== 'string' ||
        !authHeader.startsWith('Bearer ')
      ) {
        throw new UnauthorizedException('Authorization header missing or invalid');
      }

      const token = authHeader.split(' ')[1];
      console.log('Token received:', token);

      try {
        const decodedToken = await admin.auth().verifyIdToken(token);
        const user = decodedToken;
        console.log('Decoded token:', user);

        let role = user.role;

        if (!role && user.email) {
          console.log('Role not found in token, querying Firestore by email:', user.email);

          const doctorSnap = await admin
            .firestore()
            .collection('doctors')
            .where('email', '==', user.email)
            .limit(1)
            .get();

          if (!doctorSnap.empty) {
            role = 'doctor';
            console.log('User found as doctor');
          } else {
            const patientSnap = await admin
              .firestore()
              .collection('patients')
              .where('email', '==', user.email)
              .limit(1)
              .get();

            if (!patientSnap.empty) {
              role = 'patient';
              console.log('User found as patient');
            }
          }
        } else {
          console.log('Role found in token:', role);
        }

        request.user = {
          uid: user.uid,
          email: user.email,
          role,
        };

        if (allowedRoles.length > 0 && (!role || !allowedRoles.includes(role))) {
          console.log('Unauthorized: Role not allowed', role);
          throw new UnauthorizedException('Yetkiniz yok');
        }

        console.log('Authorization successful for user:', user.uid, 'with role:', role);
        return true;
      } catch (error) {
        console.error('Authorization error:', error);
        throw new UnauthorizedException('Token doğrulama başarısız');
      }
    }
  }

  return FirebaseAuthGuard;
}
