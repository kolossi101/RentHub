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
  apiKey: "AIzaSyCO1v7SIir_AYqvoWTtpJlw_oSQX8q7F-E",
  authDomain: "week10-firebase-5eaa7.firebaseapp.com",
  projectId: "week10-firebase-5eaa7",
  storageBucket: "week10-firebase-5eaa7.firebasestorage.app",
  messagingSenderId: "1094908971862",
  appId: "1:1094908971862:web:fd91b03cc57795f544a4f7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
export const firebaseDB = getFirestore(app);
