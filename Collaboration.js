//SIMILAR TO COMPETITIONS
teamWorkButton = document.getElementById("collaborationImportance");
teamWorkButton.addEventListener("click", uncoverTeamWorkInfo);
function uncoverTeamWorkInfo(){
    var teamWorkInfo = document.createElement("p");
    teamWorkInfo.innerHTML = "Team work is important because you need to be able to work with other people. When you work with other people, projects get done much more efficiently.";
    document.body.appendChild(teamWorkInfo)
}


changeBackgroundColor = document.getElementById("background");
changeColorButton = document.getElementById("changeBackgroundCollabColor");
changeColorButton.addEventListener("click", blueBackgroundColor);
function blueBackgroundColor(){
    changeBackgroundColor.setAttribute("style", "background-color: aqua")
}


