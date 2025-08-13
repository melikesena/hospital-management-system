"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let AuthController = class AuthController {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async setRole(body) {
        const { uid, role } = body;
        if (!uid || !role)
            throw new common_1.BadRequestException('uid ve role gerekli');
        await this.firebaseService.getAuth().setCustomUserClaims(uid, { role });
        await this.firebaseService.getDb().collection('users').doc(uid).set({ role }, { merge: true });
        return { message: 'Rol başarıyla atandı', uid, role };
    }
    async verifyToken(body) {
        if (!body?.token)
            throw new common_1.BadRequestException('token gerekli');
        const decoded = (await this.firebaseService
            .getAuth()
            .verifyIdToken(body.token));
        let role;
        const maybeRole = decoded['role'];
        if (typeof maybeRole === 'string')
            role = maybeRole;
        if (!role) {
            const docSnap = await this.firebaseService.getDb().collection('users').doc(decoded.uid).get();
            const docData = docSnap.data();
            if (docData && typeof docData.role === 'string')
                role = docData.role;
        }
        return { uid: decoded.uid, email: decoded.email, role };
    }
};
__decorate([
    (0, common_1.Post)('set-role'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "setRole", null);
__decorate([
    (0, common_1.Post)('verify-token'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyToken", null);
AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], AuthController);
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map