// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, Timestamp, collection, addDoc, onSnapshot, query, where, orderBy, deleteDoc, doc} from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXYKP9cE9d6SDMO32WnBmapdOdidkrFIo",
  authDomain: "mymoney-d7db5.firebaseapp.com",
  projectId: "mymoney-d7db5",
  storageBucket: "mymoney-d7db5.firebasestorage.app",
  messagingSenderId: "1029936258434",
  appId: "1:1029936258434:web:9897e59a5d04d5e1b2439b",
  measurementId: "G-DR3S3HNP7X"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const projectAuth = getAuth(firebaseApp)

//timestamp
const timestamp = Timestamp;

export { db, projectAuth, createUserWithEmailAndPassword, updateProfile, timestamp, collection, addDoc, onSnapshot, query, where, orderBy, deleteDoc, doc }