import { ref, getDatabase, onValue } from "firebase/database";
import { database } from "./firebaseConfig";
import React, { useState, useEffect } from 'react';

export default function DisplayImages({ isSlideshow, path }){

    const [images, setImages] = useState([]);

    console.log(database);
    

    useEffect(() => {
        const dbRef = ref(database, path);
        return onValue(dbRef, (snapshot) => {
            const data = snapshot.val();

            if (snapshot.exists()) {
                const imagePaths = Object.values(data);

                // Check if the image path already exists in the images array
                const newPath = imagePaths.filter(path => !images.includes(path));

                //update state only if the new path is different
                if (newPath.length > 0){
                    setImages(prevImages => [...prevImages, ...newPath]);
                }
            }
        });
    }, [images]);

    //only use animation in this useEffect if "isSlideshow "is true.
    if (isSlideshow){
        useEffect(() => {
                let frames = document.getElementById("animate").children
                const frameCount = frames.length;
                let f = 0
                const intervalId = setInterval(() => {
                    frames[f % frameCount].style.display="none";
                    frames[++f % frameCount].style.display = "block";
                },10000);

                return () => clearInterval(intervalId);
            
        }, [images]);
    }

    return (
        <>
            {isSlideshow ? 
                <div className="content">
                    <div className="child-content">
                        <div id="animate">
                            {images.map((imagePath, index) => (
                                <img key={index} src={imagePath} />))}
                        </div>
                    </div>
            </div> : 
            <div className="gallery">{images.map((imagePath, index) => (
                        <img key={index} src={imagePath} />))}
            </div>}
        </>
    )
}

