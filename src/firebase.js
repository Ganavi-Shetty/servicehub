import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 🔥 Your config (keep as it is)
const firebaseConfig = {
  apiKey: "AIzaSyDsMvuXCQxwP-dMRbmGj4hgYMhn3YlBp0A",
  authDomain: "servicehub-a9363.firebaseapp.com",
  projectId: "servicehub-a9363",
  storageBucket: "servicehub-a9363.firebasestorage.app",
  messagingSenderId: "55153706587",
  appId: "1:55153706587:web:e5bb628c4a886325ffa17e",
  measurementId: "G-4K232MRSQR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔥 IMPORTANT
export const auth = getAuth(app);