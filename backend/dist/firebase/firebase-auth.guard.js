"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseAuthGuardFactory = void 0;
const common_1 = require("@nestjs/common");
const admin = __importStar(require("firebase-admin"));
function FirebaseAuthGuardFactory(allowedRoles) {
    let FirebaseAuthGuard = class FirebaseAuthGuard {
        async canActivate(context) {
            const request = context.switchToHttp().getRequest();
            const authHeader = request.headers?.authorization;
            console.log('Authorization Header:', authHeader);
            if (!authHeader ||
                typeof authHeader !== 'string' ||
                !authHeader.startsWith('Bearer ')) {
                throw new common_1.UnauthorizedException('Authorization header missing or invalid');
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
                    }
                    else {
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
                }
                else {
                    console.log('Role found in token:', role);
                }
                request.user = {
                    uid: user.uid,
                    email: user.email,
                    role,
                };
                if (allowedRoles.length > 0 && (!role || !allowedRoles.includes(role))) {
                    console.log('Unauthorized: Role not allowed', role);
                    throw new common_1.UnauthorizedException('Yetkiniz yok');
                }
                console.log('Authorization successful for user:', user.uid, 'with role:', role);
                return true;
            }
            catch (error) {
                console.error('Authorization error:', error);
                throw new common_1.UnauthorizedException('Token doğrulama başarısız');
            }
        }
    };
    FirebaseAuthGuard = __decorate([
        (0, common_1.Injectable)()
    ], FirebaseAuthGuard);
    return FirebaseAuthGuard;
}
exports.FirebaseAuthGuardFactory = FirebaseAuthGuardFactory;
//# sourceMappingURL=firebase-auth.guard.js.map