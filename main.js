let title = 
document.getElementById("title");

let userName = 
document.getElementById("userName");

let password =
document.getElementById("password");

let btn = 
document.getElementById("btn");

let body = 
document.querySelector("body");

btn.onclick = function(){

    if(userName.value === "" ||
       password.value === ""){

        title.innerHTML =
        "Please Enter Data";

        title.style.color =
        "orange";

    }

    else if(
        userName.value === "admin" &&
        password.value === "1234"
    ){

        title.innerHTML =
        "Login Successful";

        title.style.color =
        "#38e915";

        body.style.backgroundColor =
        "#fff";

    }

    else{

        title.innerHTML =
        "Login Failed";

        title.style.color =
        "red";

        body.style.backgroundColor =
        "white";

    }

}


