const button = document.getElementById("btn");



function formValidation(){
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let number = document.getElementById("number").value;
let gender = document.getElementById("gender").value;


    if(name.length <5)
    {
        document.getElementById("errorlabel").innerHTML = "Username must be atleast 5 characters long!"
    }
    else{
        document.getElementById("errorlabel").innerHTML = "";
    }

    return false;
}