// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD08lQE3Qc7t8AwaLgJxwU9P54yCNoS_P0",
  authDomain: "iwamad-chat-c6117.firebaseapp.com",
  databaseURL: "https://iwamad-chat-c6117-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "iwamad-chat-c6117",
  storageBucket: "iwamad-chat-c6117.firebasestorage.app",
  messagingSenderId: "1035027410248",
  appId: "1:1035027410248:web:c38ed8e8560e59ae36577d"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });