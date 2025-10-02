// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { Firestore, getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDH6B7vKLWPYuqMRCJDw5x0s41rsaSCwBk",
  authDomain: "face-app-da340.firebaseapp.com",
  projectId: "face-app-da340",
  storageBucket: "face-app-da340.firebasestorage.app",
  messagingSenderId: "513278110209",
  appId: "1:513278110209:web:1087d90f823c0e47272e00"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
}
let db : Firestore;
if(app){
    db = getFirestore(app);
}
export { db };
