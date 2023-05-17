import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"

// Your web app's Firebase configuration

const firebaseConfig = {

    apiKey: "AIzaSyD0d5851Il5Ugi4nKmubPB7nQbkaDd7Pas",
  
    authDomain: "akmm-photos.firebaseapp.com",
  
    projectId: "akmm-photos",
  
    storageBucket: "akmm-photos.appspot.com",
  
    messagingSenderId: "22814935365",
  
    appId: "1:22814935365:web:11856a78f3c9658063162c"
  
  };

  const app = initializeApp(firebaseConfig); 
  export const storage = getStorage(app);
