// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Firebase config (same as signup.js)
const firebaseConfig = {
  apiKey: "AIzaSyDOM0fGtPD1-qdfqUMahZvziP8s_h8ZZ5M",
  authDomain: "platform-technology-uep.firebaseapp.com",
  databaseURL: "https://platform-technology-uep-default-rtdb.firebaseio.com",
  projectId: "platform-technology-uep",
  storageBucket: "platform-technology-uep.firebasestorage.app",
  messagingSenderId: "549140628746",
  appId: "1:549140628746:web:e24e329aea4f95a77c66f3",
  measurementId: "G-XGZCXJGD3E"
};
// Init Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getDatabase(app);


