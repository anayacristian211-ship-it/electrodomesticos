const formulario = document.getElementById("registro");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    const correo = document.getElementById("correo").value.trim();

    const password = document.getElementById("password").value;

    const confirmar = document.getElementById("confirmar").value;

    if(nombre==="" || correo==="" || password==="" || confirmar===""){

        mensaje.style.color="red";

        mensaje.textContent="Todos los campos son obligatorios.";

        return;

    }

    if(password.length<6){

        mensaje.style.color="red";

        mensaje.textContent=" La contraseña debe tener mínimo 6 caracteres.";

        return;

    }

    if(password!==confirmar){

        mensaje.style.color="red";

        mensaje.textContent=" Las contraseñas no coinciden.";

        return;

    }

    mensaje.style.color="green";

    mensaje.textContent=" Registro realizado correctamente.";

    formulario.reset();

});