function save() {
    var name = document.getElementById("username");
    var email = document.getElementById("eMail");
    var password = document.getElementById("pAssword");
    var confirmPassword = document.getElementById("confirmPassword");

    if (name.value.length < 5) {
        name.style.border = "2px solid red";
        alert("Name Must have 6 letters or more  ");
        return;
    } else {
        name.style.border = "2px solid black";
    }

    if (email.value.indexOf("@") == -1) {
        email.style.border = "2px solid red";
        alert("Your email must have @");
        return;
    } else {
        email.style.border = "2px solid black";
    }

    if (password.value.length < 7) {
        password.style.border = "2px solid red";
        alert("password must be 7 letters at least");
        return;
    } else {
        password.style.border = "2px solid black";
    }

    if (password.value !== confirmPassword.value) {
        confirmPassword.style.border = "2px solid red";
        alert("The password should match");
        return;
    } else {
        confirmPassword.style.border = "2px solid black";
    }

    localStorage.setItem("username", name.value);
    localStorage.setItem("eMail", email.value);
    localStorage.setItem("pAssword", password.value);

    window.open("Login.html", "_self"); // وجه المستخدم للصفحة الرئيسية بعد التسجيل
}

function check()
{
    var email=document.getElementById("eMail")
    var password=document.getElementById("pAssword")
    var emaillocal=localStorage.getItem("email")
    var passwordlocal=localStorage.getItem("password")
    if(email.value==emaillocal&&password.value==passwordlocal)
    {
        window.open("Login.html","_self")
    }else{
        alert("you enter wrong email and password")
    }
}


//////////login
function check() {
    var email = document.getElementById("eMail").value.trim();
    var password = document.getElementById("pAssword").value.trim();

    var emaillocal = localStorage.getItem("eMail");
    var passwordlocal = localStorage.getItem("pAssword");

    if (email === emaillocal && password === passwordlocal) {
        window.open("Home.html", "_self"); 
    } else {
        alert("⚠️ password or email is wrong");
    }
}

