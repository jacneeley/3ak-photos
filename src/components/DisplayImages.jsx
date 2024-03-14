import { ref, getDatabase, onValue } from "firebase/database";
import { database } from "./firebaseConfig";
import React, { useState } from 'react';

function DisplayImages(){

    const [images, setImages] = useState([]);

    console.log(database);
    const dbRef = ref(database, "images/");
    console.log(dbRef);
    
    onValue(dbRef, (snapshot) =>{
        const data = Object.values(snapshot.val());
        //console.log(data);
        setImages(data);
    });

    console.log(setImages);
}

export default DisplayImages