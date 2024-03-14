// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHx0HjIm0O6VD_AmheKC206Qo39cRi3yE",
  authDomain: "akphotos-7ae54.firebaseapp.com",
  databaseURL: "https://akphotos-7ae54-default-rtdb.firebaseio.com",
  projectId: "akphotos-7ae54",
  storageBucket: "akphotos-7ae54.appspot.com",
  messagingSenderId: "165899342333",
  appId: "1:165899342333:web:a0c661646ce6d292524994"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
export { database };