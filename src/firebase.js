// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwXhM0imNL34sD7qkS-ESlwnwhvO364hA",
  authDomain: "imt-academic-portal.firebaseapp.com",
  projectId: "imt-academic-portal",
  storageBucket: "imt-academic-portal.appspot.com", // ✅ fixed storage bucket
  messagingSenderId: "86334299421",
  appId: "1:86334299421:web:6ba6c382fe652b0bc895f4",
  measurementId: "G-HQMJCX2MKC",
};

// ✅ Initialize Firebase first
const app = initializeApp(firebaseConfig);

// ✅ Then initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app; // optional, in case you need the app instance
