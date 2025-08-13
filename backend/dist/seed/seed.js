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
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const admin = __importStar(require("firebase-admin"));
const serviceAccount = __importStar(require("../firebase/serviceAccountKey.json"));
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});
const firestore = admin.firestore();
async function seed() {
    const doctorRef = firestore.collection('doctors').doc();
    await doctorRef.set({
        id: doctorRef.id,
        name: 'Dr. Ayşe Yılmaz',
        specialization: 'Kardiyoloji',
        email: 'ayse.yilmaz@hospital.com',
        role: 'doctor',
    });
    const patientRef = firestore.collection('patients').doc();
    await patientRef.set({
        id: patientRef.id,
        name: 'Mehmet Demir',
        age: 35,
        gender: 'Male',
        email: 'mehmet.demir@example.com',
        role: 'patient',
    });
    const appointmentRef = firestore.collection('appointments').doc();
    await appointmentRef.set({
        id: appointmentRef.id,
        doctorId: doctorRef.id,
        patientId: patientRef.id,
        date: new Date().toISOString(),
        status: 'scheduled',
    });
    const prescriptionRef = firestore.collection('prescriptions').doc();
    await prescriptionRef.set({
        id: prescriptionRef.id,
        appointmentId: appointmentRef.id,
        medications: ['Parol 500mg', 'Augmentin 1000mg'],
        instructions: 'Günde 2 defa alınmalıdır',
    });
    const examinationRef = firestore.collection('examinations').doc();
    await examinationRef.set({
        id: examinationRef.id,
        appointmentId: appointmentRef.id,
        findings: 'Kan basıncı yüksek, EKG normal',
        diagnosis: 'Hipertansiyon',
    });
    console.log('Seed verileri başarıyla yüklendi!');
}
seed().catch(console.error);
//# sourceMappingURL=seed.js.map