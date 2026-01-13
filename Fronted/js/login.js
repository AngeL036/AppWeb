const form = document.getElementById("loginForm");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", function(e)  {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    if(usuario === "" || password === ""){
        mensaje.textContent = "Todos los campos son requeridos";
        mensaje.style.color ="red";
        return
    }

    if(usuario === "admin" && password === "1234"){
        mensaje.textContent = "Login Exitoso ";
        mensaje.style.color = "green";

        setTimeout(() => {
            window.location.href = "../html/principal.html"
        }, 1000);
    } else {
        mensaje.textContent ="Usuario  o contraseña incorrectos";
        mensaje.style.color = "red"
    }
})