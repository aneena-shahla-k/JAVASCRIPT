var heading = document.getElementById("head");
var btn = document.getElementById("btn");

btn.addEventListener("click",changecolor);
heading.addEventListener("mouseover",changeBG)

function changecolor(){
    heading.style.color="red";
}

function changeBG(){
    heading.style.backgroundColor="blue"
}
