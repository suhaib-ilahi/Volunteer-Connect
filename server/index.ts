import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFHf9a_fibGawkGye0lhvTDweqkpjpy9c",
  authDomain: "volunteer-connect-8203a.firebaseapp.com",
  projectId: "volunteer-connect-8203a",
  storageBucket: "volunteer-connect-8203a.firebasestorage.app",
  messagingSenderId: "595051304143",
  appId: "1:595051304143:web:c11bcfc971632bf40953ba",
  measurementId: "G-ERF20ZLKQ1",
  databaseUrl:"https://volunteer-connect-8203a-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app);

export {app , auth, db}