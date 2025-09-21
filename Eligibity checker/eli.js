let selectedRadio = null;

function uncheckRadio(radio) {
if (selectedRadio === radio) {
    radio.checked = false;
    selectedRadio = null;
} else {
    selectedRadio = radio;
}}
function result(){
    let ugr=document.getElementById("ug").checked
    let higsch=document.getElementById("highschool").checked
    let pgr=document.getElementById("pg").checked
    let docr=document.getElementById("doctorate").checked
    if (ugr==true && higsch==false && pgr==false && docr==false){
        document.getElementById("result").textContent=`You are eligible`
    }
    else{
        document.getElementById("result").textContent=`you are not-eligible`
    }
}
