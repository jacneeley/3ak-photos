// Import the functions you need from the SDKs you need
import { getApp, getApps } from "firebase/app";
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:            import.meta.env.PUBLIC_API_KEY,
  authDomain:        import.meta.env.PUBLIC_AUTH,
  databaseURL:       import.meta.env.PUBLIC_DB_URL,
  projectId:         import.meta.env.PUBLIC_PROJECT_ID,
  storageBucket:     import.meta.env.PUBLIC_BUCKET,
  messagingSenderId: import.meta.env.PUBLIC_SENDER_ID,
  appId:             import.meta.env.PUBLIC_APP_ID
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const database = getDatabase(app);
export { database };
