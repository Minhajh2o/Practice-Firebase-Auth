// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCvWFh-XjBygmtzLPtxs2j7muLm5QJrHdI",
  authDomain: "fir-auth-practice-93ed0.firebaseapp.com",
  projectId: "fir-auth-practice-93ed0",
  storageBucket: "fir-auth-practice-93ed0.firebasestorage.app",
  messagingSenderId: "910860991474",
  appId: "1:910860991474:web:89e518cac9eabba173096b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);