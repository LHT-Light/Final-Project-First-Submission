var engineeringCareer = prompt("Do you want to have a career in engineering? (Yes, no, or maybe)")
if (engineeringCareer == "yes"){
    alert("Great! We can help!");
}if(engineeringCareer == "maybe"){
    alert("Ok, maybe we can help you decide.")
}if(engineeringCareer == "no"){
    alert("OK, but you could still have fun and learn at our club.")
}else{
    alert("please enter yes, maybe, or no.")
}

var engineringCareerText = document.createElement("h5");



var text = document.getElementsByTagName("p");
console.log(text)
greenTextButton = document.getElementById("greenTextButton")
greenTextButton.addEventListener("click", greenText)

function greenText(){
    text.setAttribute("style", "color: green");
}

background = document.getElementById("background");
orangeBackgroundButton = document.getElementById("orangeBackgroundButton");
orangeBackgroundButton.addEventListener("click", orangeBackground)
function orangeBackground(){
    background.setAttribute("style", "background-color: orange")
}