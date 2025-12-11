
competing = document.getElementById("competeInfoButton");
competing.addEventListener("click", uncoverInfo);
function uncoverInfo(){
    var helpfulCompInfo = document.createElement("p");
    helpfulCompInfo.textContent = "Competing make us better because when we lose, we learn from our mistakes, or we learn from other people and teams. Comepting is a chance to test out our robots, machines, and software against others. If we win a competition, we still support our fellow competitors while celebrating our victory.";
    document.body.appendChild(helpfulCompInfo);
}
