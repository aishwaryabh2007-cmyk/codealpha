const userName = localStorage.getItem("loggedInUser");

const welcomeUser = document.getElementById("welcomeUser");

if(userName){
    welcomeUser.innerHTML = `👋 Welcome, ${userName}`;
}

function logout(){

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully");

    window.location.href = "login.html";
}