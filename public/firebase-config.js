import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyDBnr9XIbCgQ52pbSk9HaoZKTyp3j7-nYM",
  authDomain: "nightos-9661c.firebaseapp.com",
  projectId: "nightos-9661c",
  storageBucket: "nightos-9661c.firebasestorage.app",
  messagingSenderId: "363809440644",
  appId: "1:363809440644:web:c277007c24b7f8942553d1",
  measurementId: "G-1DQQDPV9J9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);