'use client'
import { initializeApp, getApps, getApp } from "firebase/app";
import { getMessaging } from 'firebase/messaging';
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "ezq1-77088.firebaseapp.com",
  projectId: "ezq1-77088",
  storageBucket: "ezq1-77088.firebasestorage.app",
  messagingSenderId: "531926540462",
  appId: "1:531926540462:web:01f5394e5a1e6037a28d3f",
  measurementId: "G-XCQY3TL1S9"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Export as functions or constants, but don't call getToken here!
export const messaging = typeof window !== "undefined" ? getMessaging(app) : null;
export const analytics = typeof window !== "undefined" ? isSupported().then(yes => yes ? getAnalytics(app) : null) : null;
