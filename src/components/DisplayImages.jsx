import React, { useState, useEffect } from 'react';
import support_webp from '../js/supportwebp';

export default function DisplayImages({ isSlideshow, path, local }){

    const [images, setImages] = useState([]);

    useEffect(() => {
        if(local){
            const filter = support_webp() ? 
                path.filter(path => path.includes('.webp'))
                :
                path.filter(path => path.includes('.jpg'));
            setImages(filter);

        }
        
    }, []);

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