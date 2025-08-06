import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import Constants from 'expo-constants';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCUDIqtKZjkENOdYa2sunHCLRWr5j5ueeg",
  authDomain: "btp610-ba5f8.firebaseapp.com",
  projectId: "btp610-ba5f8",
  storageBucket: "btp610-ba5f8.firebasestorage.app",
  messagingSenderId: "122312021791",
  appId: "1:122312021791:web:081425836f9bf00974c22a"
};

export const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
export const firebaseDB = getFirestore(app);
export const storage = getStorage(app);
