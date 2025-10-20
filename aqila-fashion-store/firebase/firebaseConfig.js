// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDJOQXsDGTKez731jmUveyfALAinBMARmg",
  authDomain: "aqila-fashion-store.firebaseapp.com",
  projectId: "aqila-fashion-store",
  storageBucket: "aqila-fashion-store.firebasestorage.app",
  messagingSenderId: "385478414295",
  appId: "1:385478414295:web:0754477a11577a6ab18592",
  measurementId: "G-W0343D3FC2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);