// //alert("Welcome, to our Nursery");
//for dark mode
let modeButn = document.querySelector("#darkmode");
let currtMode = "light";

modeButn.addEventListener("click", () => {
    if(currtMode === "light"){
        currtMode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
        document.querySelector(".header-1").style.backgroundColor = "black";
        document.querySelector(".panel").style.backgroundColor = "black";
        document.querySelector(".line").style.backgroundColor = "black";
        document.querySelector("footer").style.backgroundColor = "black";
        document.querySelector(".morinf").style.backgroundColor = "black";
        document.querySelector(".morinf").style.Color = "white";
    }
    else{
        currtMode = "light";
        document.querySelector("body").style.backgroundColor = "white";
        document.querySelector(".header-1").style.backgroundColor = "whitesmoke";
        document.querySelector(".panel").style.backgroundColor = "#72BF78";
        document.querySelector(".line").style.backgroundColor = "white";
        document.querySelector("footer").style.backgroundColor = "white";
        document.querySelector(".morinf").style.backgroundColor = "white";
        document.querySelector(".morinf").style.Color = "black";
    }
    console.log(currtMode);
})

//login code
function onLoginSuccess(event){
    // event.preventDefault();
    let n1 = document.getElementById("un").value;
    let n2 = document.getElementById("pass").value;

    if((n1 == "") || (n2 == "")){
        alert("All Fields are mandatory");
    }
    else if((n1 == "Jayesh") && (n2 == "1234")){
        alert("Welcome "+n1);
        console.log(n1+" logged in");
        setTimeout(() => {
            window.location.href = 'Html.html';
        },1000);
    }
    else{
        document.getElementById("msg").innerHTML = "*Username or Password is wrong";
    }
}

//signup code
function onSignupSuccess(event){
    // event.preventDefault();
    let n1 = document.getElementById("un1").value;
    let n2 = document.getElementById("un2").value;
    let p1 = document.getElementById("pass1").value;
    let p2 = document.getElementById("pass2").value;

    if((n1 == "") || (n2 == "") || (p1 == "") || (p2 == "")){
        alert("All fields are mandatory");
    }
    else{
        alert("Welcome "+n1);
        console.dir("New user");
        console.dir("Name:- "+(n1+ n2));
        console.dir("Password:- "+p1);
        setTimeout(() => {
            window.location.href = 'Html.html';
        }, 1000);
    }
}

//search code
function search(){
    let srch = document.getElementById("searchInput").value;

    if((srch == "plant") || (srch == "plants") || (srch == "PLANTS") || (srch == "PLANT")){
        window.location.href = 'product7.html';
    }
    else if((srch == "pot") || (srch == "pots") || (srch == "POT") || (srch == "POTS")){
        window.location.href = 'product6.html';
    }
    else if((srch == "seed") || (srch == "seeds") || (srch == "SEED") || (srch == "SEEDS")){
        window.location.href = 'product8.html';
    }
    else if((srch == "flower plant") || (srch == "flower plants") || (srch == "FLOWER PLANT") || (srch == "FLOWER PLANTS")){
        window.location.href = 'product11.html';
    }
    else if((srch == "fertilizer") || (srch == "fertilizers") || (srch == "FERTILIZER") || (srch == "FERTILIZERS")){
        window.location.href = 'product1.html';
    }
    else if(srch == ""){
        alert("Please enter search item");
    }
    else{
        alert("Please enter correct search item");
    }
}

//Back to top code
function BackToTop(){
    window.location.href = 'Html.html';
}

//Cart Storage
function goToCart(){
    window.location.href = 'cart.html';
}



