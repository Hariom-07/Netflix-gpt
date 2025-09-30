// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDWnArsiyIQGHgWC1Jq5ZKosTskQe2bEbk",
  authDomain: "netflixgpt-5acbf.firebaseapp.com",
  projectId: "netflixgpt-5acbf",
  storageBucket: "netflixgpt-5acbf.firebasestorage.app",
  messagingSenderId: "333806906221",
  appId: "1:333806906221:web:f16ce374747f402c130864",
  measurementId: "G-TSQ4CZ3TK3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();


