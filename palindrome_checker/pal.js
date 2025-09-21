let input=""
let output=""

function rev(){
    input=document.getElementById("str1inp").value;
    document.getElementById("str1for").textContent=`Typed string : ${input}`;
    output=input.split("").reverse("").join("")
    document.getElementById("str1rev").textContent=`Reversed string : ${output}`
}
function check(){
    if (input===output){
        document.getElementById("result").textContent="It is palindrome"
    }
    else{
        document.getElementById("result").textContent="It is not palindrome"
    }
}  