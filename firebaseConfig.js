import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCCGBHlqlG5ge7u5CZ-RZrjYKgR1Jp92lM",
  authDomain: "p11chatapp.firebaseapp.com",
  databaseURL: "https://p11chatapp-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "p11chatapp",
  storageBucket: "p11chatapp.firebasestorage.app",
  messagingSenderId: "1064570638654",
  appId: "1:1064570638654:android:88a6dd420290b4f4fedc6f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const realtimeDb = getDatabase(app);