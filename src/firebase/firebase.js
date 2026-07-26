import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDIl78CrnzRRnaLJRoSdJBT7wia9YiLuZQ",
  authDomain: "apt-community-dac01.firebaseapp.com",
  projectId: "apt-community-dac01",
  storageBucket: "apt-community-dac01.firebasestorage.app",
  messagingSenderId: "984434778329",
  appId: "1:984434778329:web:5042b45648b15c15f3dec8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);