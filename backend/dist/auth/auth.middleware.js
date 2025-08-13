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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthMiddleware = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let AuthMiddleware = class AuthMiddleware {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async use(req, res, next) {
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
                .verifyIdToken(token));
            req.user = {
                uid: decoded.uid,
                email: decoded.email || '',
            };
            next();
        }
        catch (err) {
            console.error('Token verification failed:', err);
            res.status(401).json({ message: 'Token geçersiz', error: 'Unauthorized' });
        }
    }
};
AuthMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], AuthMiddleware);
exports.AuthMiddleware = AuthMiddleware;
//# sourceMappingURL=auth.middleware.js.map