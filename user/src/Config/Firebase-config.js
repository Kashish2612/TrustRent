// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth"; // ✅ Add this line

const firebaseConfig = {
  apiKey: "AIzaSyCSayOgK2MEcnNZOoHGWRpmXGV1cRy_DeE",
  authDomain: "trustrent-ed21f.firebaseapp.com",
  projectId: "trustrent-ed21f",
  storageBucket: "trustrent-ed21f.firebasestorage.app",
  messagingSenderId: "88975719661",
  appId: "1:88975719661:web:16f88952d83bbf82f0e0e4",
  measurementId: "G-F2HN5VTHNS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export Firebase services
export const auth = getAuth(app);         // ✅ Export auth
export const db = getFirestore(app);
export const storage = getStorage(app);
