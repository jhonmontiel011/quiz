const formulario = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombres = document.getElementById("nombres").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const edad = Number(document.getElementById("edad").value);
    const sexo = document.getElementById("sexo").value;
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const telefono = document.getElementById("telefono").value.trim();
    const contrasena = document.getElementById("contrasena").value;
    const confirmar = document.getElementById("confirmar").value;

    if (nombres.length < 2 || apellidos.length < 2) {
        mostrarMensaje("Ingresa nombres y apellidos válidos.", "#ff5c70");
        return;
    }

    if (edad < 13 || edad > 100) {
        mostrarMensaje("Debes tener entre 13 y 100 años.", "#ff5c70");
        return;
    }

    if (contrasena.length < 8) {
        mostrarMensaje("La contraseña debe tener al menos 8 caracteres.", "#ff5c70");
        return;
    }

    if (contrasena !== confirmar) {
        mostrarMensaje("Las contraseñas no coinciden.", "#ff5c70");
        return;
    }

    if (!document.getElementById("aceptarTerminos").checked) {
        mostrarMensaje("Debes aceptar los términos y condiciones.", "#ff5c70");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.some((usuario) => usuario.correo === correo)) {
        mostrarMensaje("Ya existe una cuenta con ese correo.", "#ff5c70");
        return;
    }

    const usuario = {
        nombres,
        apellidos,
        edad,
        sexo,
        correo,
        telefono,
        contrasena
    };

    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

    mostrarMensaje("Cuenta creada correctamente. Redirigiendo...", "#20d68a");

    setTimeout(() => {
        window.location.href = "inicio.html";
    }, 700);
});

function mostrarMensaje(texto, color) {
    mensaje.textContent = texto;
    mensaje.style.color = color;
}