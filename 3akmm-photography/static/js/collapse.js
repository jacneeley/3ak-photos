var col = document.getElementsByClassName("collapsible");
var width = (window.innerWidth > 0) ? window.innerWidth : screen.width;
var i;

for (i=0; i < col.length; i++){
    col[i].addEventListener("click", function(){
        this.classList.toggle("active");
        var content = this.nextElementSibling;
        if(width >= 1615){
            if (content.style.display == "block"){
                content.style.display = "none";
            }
            else {
                content.style.display = "block";
            }
        }
        else {
            if (content.style.display == "inline"){
                content.style.display = "none";
            }
            else {
                content.style.display = "inline";
            }
        }
        
    });
}