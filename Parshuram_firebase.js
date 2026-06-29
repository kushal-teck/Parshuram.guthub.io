import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBasBXrY_6x0tcUAn8DKDaDej3OUfK2mXI",
  authDomain: "brahman-shikayat.firebaseapp.com",
  projectId: "brahman-shikayat",
  storageBucket: "brahman-shikayat.firebasestorage.app",
  messagingSenderId: "848347767913",
  appId: "1:848347767913:web:57573c278aec698a3e2ef8",
  measurementId: "G-SDSSG6C4YY"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);