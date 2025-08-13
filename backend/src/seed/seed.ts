import * as admin from 'firebase-admin';
import * as serviceAccount from '../firebase/serviceAccountKey.json';

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
});

const firestore = admin.firestore();

async function seed() {
  const doctorRef = firestore.collection('doctors').doc();
  await doctorRef.set({
    id: doctorRef.id,
    name: 'Dr. Ayşe Yılmaz',
    specialization: 'Kardiyoloji',
    email: 'ayse.yilmaz@hospital.com',
    role: 'doctor', // role ekledim
  });

  const patientRef = firestore.collection('patients').doc();
  await patientRef.set({
    id: patientRef.id,
    name: 'Mehmet Demir',
    age: 35,
    gender: 'Male',
    email: 'mehmet.demir@example.com',
    role: 'patient', // role ekledim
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
