import * as admin from 'firebase-admin';
export declare class FirebaseService {
    private firestore;
    private auth;
    constructor();
    getDb(): admin.firestore.Firestore;
    getAuth(): admin.auth.Auth;
}
