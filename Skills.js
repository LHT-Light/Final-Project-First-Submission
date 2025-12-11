skillImg = document.getElementById("solveImg");
bigSolveImgButton.addEventListener("click", expandSolveImg);


function expandSolveImg(){
    skillImg.setAttribute("style", "width: 500px");
}

smallSolveImgButton.addEventListener("click", shrinkSolveImg);

function shrinkSolveImg(){
    skillImg.setAttribute("style", "width: 200px")
}