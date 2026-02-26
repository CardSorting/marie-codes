// Firebase configuration for MarieCoder
import { initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import type { Auth } from 'firebase/auth';
import { getFirestore, initializeFirestore, memoryLocalCache } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';
import type { Functions } from 'firebase/functions';
import type { User } from 'firebase/auth';

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let functions: Functions;

try {
    if (!firebaseConfig.apiKey) {
        throw new Error("Missing Firebase API Key. Check .env configuration.");
    }

    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    functions = getFunctions(app, 'us-central1');

    try {
        // Use memory cache explicitly to prevent "Unexpected state" internal assertion errors
        db = initializeFirestore(app, {
            localCache: memoryLocalCache(),
        });
        console.info("[Firebase] Firestore initialized (Memory Cache Mode).");
    } catch (firestoreError) {
        console.warn("[Firebase] Primary Firestore initialization failed. Attempting fallback...", firestoreError);
        try {
            db = getFirestore(app);
            console.info("[Firebase] Firestore initialized with default settings (Fallback).");
        } catch (fallbackError) {
            console.error("[Firebase] CRITICAL: Firestore initialization completely failed.", fallbackError);
        }
    }
} catch (error) {
    console.error("[Firebase] CRITICAL: Firebase app initialization failed.", error);
}

export const googleProvider = new GoogleAuthProvider();

// Sign in with Google
export async function signInWithGoogle(): Promise<User> {
    const result = await signInWithPopup(auth!, googleProvider);
    return result.user;
}

// Sign out
export async function signOutUser(): Promise<void> {
    await signOut(auth!);
}

// Get ID token for API calls
export async function getIdToken(): Promise<string | null> {
    const user = auth?.currentUser;
    if (!user) return null;
    return user.getIdToken();
}

// Subscribe to auth state changes
export function subscribeToAuthChanges(callback: (user: User | null) => void): () => void {
    return onAuthStateChanged(auth!, callback);
}

export { app, auth, db, functions };
