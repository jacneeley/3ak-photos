var frames = document.getElementById("animate").children
const frameCount = frames.length;
let f = 0
setInterval( function() {
    frames[f % frameCount].style.display="none";
    frames[++f % frameCount].style.display = "block";
},10000);