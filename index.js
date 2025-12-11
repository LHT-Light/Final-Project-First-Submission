background = document.getElementById("page");
background.addEventListener("keyup", changeBackgroundColor);
function changeBackgroundColor(){
    background.setAttribute("style","background-color: yellow");
}



