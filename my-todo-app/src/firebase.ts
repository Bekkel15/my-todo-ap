import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDmD2A0m0uUrGSuDgdeQEFwU1fUba_xuc8",
  authDomain: "my-task-manager-viktor-56239.firebaseapp.com",
  projectId: "my-task-manager-viktor-56239",
  storageBucket: "my-task-manager-viktor-56239.firebasestorage.app",
  messagingSenderId: "881673840792",
  appId: "1:881673840792:web:3a1360d12481fe5a5bc8ed",
  measurementId: "G-N97SJR995K",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
