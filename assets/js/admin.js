/* ======================================
   ADMIN LOGIN JS
   ANIKETSEC PORTFOLIO
====================================== */



const loginForm = document.getElementById("loginForm");



if(loginForm){


loginForm.addEventListener("submit",(e)=>{


    e.preventDefault();



    const username =
    document.getElementById("username").value;



    const password =
    document.getElementById("password").value;



    const message =
    document.getElementById("message");




    /*
       Demo Credentials

       Username:
       aniket

       Password:
       cyber@2026

    */



    if(
        username === "aniket" &&
        password === "cyber@2026"
    ){



        localStorage.setItem(
            "adminLogin",
            "true"
        );



        message.style.color="#00ff99";

        message.innerHTML =
        "Login Successful...";



        setTimeout(()=>{


            window.location.href =
            "dashboard.html";


        },1000);




    }



    else{


        message.style.color="#ff4444";


        message.innerHTML =
        "Invalid Username or Password";



    }



});


}







/* ======================================
   DASHBOARD ACCESS CHECK
====================================== */


function checkAdmin(){


    const login =
    localStorage.getItem("adminLogin");



    if(login !== "true"){


        window.location.href =
        "login.html";


    }


}





/* ======================================
   LOGOUT
====================================== */


function logout(){


    localStorage.removeItem(
        "adminLogin"
    );



    window.location.href =
    "login.html";


}