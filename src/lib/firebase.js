import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyByQmq8E3nLVjydfBnYft5Uk3j-eQHo2_4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "coffito-cafe-pos.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "coffito-cafe-pos",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "coffito-cafe-pos.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "397778177406",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:397778177406:web:bb14ec30bcc30fc0ffb72f",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-K06L05VXNG",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const analyticsPromise = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export const ensureFirebaseSession = () => {
  if (auth.currentUser) {
    return Promise.resolve(auth.currentUser);
  }

  return Promise.reject(new Error("Firebase user is not authenticated"));
};
