import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDsoq4Xm5wSgQtMKUzf4hwTz9UfzvcoUmk",
  authDomain: "barangay-connect-6b8ae.firebaseapp.com",
  projectId: "barangay-connect-6b8ae",
  storageBucket: "barangay-connect-6b8ae.firebasestorage.app",
  messagingSenderId: "740666900777",
  appId: "1:740666900777:web:5551b94c87fadb91313738",
  measurementId: "G-QZFGK2CK2K"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
