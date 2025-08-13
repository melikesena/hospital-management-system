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
exports.DoctorService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let DoctorService = class DoctorService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async createDoctor(doctor) {
        const db = this.firebaseService.getDb();
        const ref = db.collection('doctors').doc();
        await ref.set(doctor);
        return { id: ref.id, ...doctor };
    }
    async findAll() {
        const db = this.firebaseService.getDb();
        const snapshot = await db.collection('doctors').get();
        return snapshot.docs.map(doc => {
            const data = doc.data();
            return { id: doc.id, ...data };
        });
    }
    async findById(id) {
        const db = this.firebaseService.getDb();
        const doc = await db.collection('doctors').doc(id).get();
        if (!doc.exists)
            return null;
        const data = doc.data();
        return { id: doc.id, ...data };
    }
};
DoctorService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], DoctorService);
exports.DoctorService = DoctorService;
//# sourceMappingURL=doctor.service.js.map