// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDbSBoX6bjPLZGGXjIYHZEQ01qVijPQ1WY",
  authDomain: "warmpaws-pet-care-in-win-94c91.firebaseapp.com",
  projectId: "warmpaws-pet-care-in-win-94c91",
  storageBucket: "warmpaws-pet-care-in-win-94c91.firebasestorage.app",
  messagingSenderId: "271434624421",
  appId: "1:271434624421:web:4b1f3943eebcdd9c594c4c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
