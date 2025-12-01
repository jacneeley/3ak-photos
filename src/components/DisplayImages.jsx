import React, { useState, useEffect } from 'react';

export default function DisplayImages({ isSlideshow, path, local }){

    const [images, setImages] = useState([]);

    useEffect(() => {
        //nuke all this firebase stuff
        if(local){
            if(!support_webp()){
                jpgs = path.filter(path => path.includes('.jpg'));
                setImages(jpgs);
            }
            else{
                setImages(path);
            }

        }
        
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

//check if browser supports webp
function support_webp(){
    let el = document.createElement('canvas');

    if(!!(el.getContext && el.getContext('2d'))){
        return el.toDataURL('image/webp').indexOf('data:image/webp') == 0;
    }

    return false;
}