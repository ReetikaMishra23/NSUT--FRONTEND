function signup(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    localStorage.setItem("email",email);
    localStorage.setItem("password",password);

    alert("Account Created");

    window.location.href="index.html";
}