// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import Constants from "expo-constants";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOSZ2xbnUoZCeS5ncBcTRUYju8hqgqQac",
  authDomain: "project-ma-8db9b.firebaseapp.com",
  projectId: "project-ma-8db9b",
  storageBucket: "project-ma-8db9b.firebasestorage.app",
  messagingSenderId: "309115145111",
  appId: "1:309115145111:web:31efb5a4b0017f2f1252d2",
  measurementId: "G-2Z1Y1ET8XP"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
export const firebaseDB = getFirestore(app);
