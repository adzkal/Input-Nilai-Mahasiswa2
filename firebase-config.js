// Import SDK Firebase langsung dari CDN (tanpa install npm)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Konfigurasi Firebase kamu
const firebaseConfig = {
  apiKey: "AIzaSyAes2QA1EZcJtmXKSeQdC3OVN9eqoGxPJY",
  authDomain: "input-nilai-mahasiswa-82641.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-82641",
  storageBucket: "input-nilai-mahasiswa-82641.appspot.com", // ✅ ubah dari .firebasestorage.app jadi .appspot.com
  messagingSenderId: "636017217811",
  appId: "1:636017217811:web:56b5c62bf3066705460ae6",
  measurementId: "G-16MRJ2MSP7"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firestore (database untuk CRUD data)
export const db = getFirestore(app);
