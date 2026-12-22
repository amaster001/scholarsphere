// Firebase Setup - ScholarSphere
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAkOZR0gA95hLMDHS8sRU2WjXMRuXwKPvE",
  authDomain: "scholarsphere-d6e26.firebaseapp.com",
  projectId: "scholarsphere-d6e26",
  storageBucket: "scholarsphere-d6e26.firebasestorage.app",
  messagingSenderId: "387773985272",
  appId: "1:387773985272:web:6d4c30661c14f695a3260d",
  measurementId: "G-CDMCLW03K8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { createUserWithEmailAndPassword, signInWithEmailAndPassword };