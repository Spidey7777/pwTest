import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const requiredKeys: (keyof typeof config)[] = [
  'apiKey',
  'authDomain',
  'projectId',
  'appId',
];

const missing = requiredKeys.filter((k) => !config[k]);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (missing.length === 0) {
  app = initializeApp(config);
  auth = getAuth(app);
  db = getFirestore(app);
} else if (typeof console !== 'undefined') {
  console.warn(
    `[firebase] Missing env vars: ${missing
      .map((k) => `VITE_FIREBASE_${k.replace(/[A-Z]/g, (c) => '_' + c).toUpperCase()}`)
      .join(', ')}. Auth and Firestore will be disabled.`,
  );
}

export const firebaseReady = missing.length === 0;
export const googleProvider = new GoogleAuthProvider();
export { app, auth, db };
