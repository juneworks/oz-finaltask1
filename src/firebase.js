import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCFmFk4Dyv-HpR_dsuk7zrpde5TDV6mu7M",
  authDomain: "oz-finaltask1.firebaseapp.com",
  projectId: "oz-finaltask1",
  storageBucket: "oz-finaltask1.firebasestorage.app",
  messagingSenderId: "603060299233",
  appId: "1:603060299233:web:4e295bfca2f5f2deb85ea0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);