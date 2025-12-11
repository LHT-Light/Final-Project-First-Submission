
var whichSchedule = prompt("Do you want to see the competition season schedule, build season schedule, or training season schedule. Please answer one of the choices with all lower case letters.")
var schedule = document.createElement("h2");
if(whichSchedule == "competition season schedule"){
    schedule.innerHTML = "In competition season, we meet every Monday to Friday at 3:30-7:00";
}else if(whichSchedule == "build season schedule"){
    schedule.innerHTML = "In  build season, we meet every Monday, Tuesday, Wednesday, and Thrusday from 4:00-7:00";
}else if(whichSchedule == "training season schedule"){
    schedule.innerHTML = "In training season, we meet every Tuesday, Wednesday, and Thrusday from 4:30-7:00";
}else{
    schedule.innerHTML = "In training season, we meet every Tuesday, Wednesday, and Thrusday from 4:30-7:00. In build season, we meet every Monday, Tuesday, Wednesday, and Thrusday from 4:00-7:00. In competition season, we meet every Monday to Friday at 3:30-7:00"
}
document.body.appendChild(schedule);

