let counDisplay = document.getElementById("count")
let increasebtn = document.getElementById("increase")
let decreasebtn = document.getElementById("decrease")
let resetbtn = document.getElementById("reset")
let muliplybtn = document.getElementById("multiply")

value = 0;

function addnnumber() {
    value++;
    counDisplay.innerHTML = value
}
increasebtn.onclick = addnnumber

function removenumber () {
    if(value > 0) {
       value--;
    counDisplay.innerHTML = value  
    }
}
decreasebtn.onclick = resetnumber

function resetnumber() {
    value = 0;
    counDisplay.innerHTML = value
}
resetbtn.onclick = resetnumber

function multiply () {
    let num = prompt("сан жазыныз")
    value *= num
    counDisplay.innerHTML =value
}
muliplybtn.onclick = multiply