const formulario = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensaje");
const patronNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
const patronTelefono = /^\+?[0-9\s()-]+$/;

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

    if (nombres.length < 2 || nombres.length > 40 || !patronNombre.test(nombres)
        || apellidos.length < 2 || apellidos.length > 40 || !patronNombre.test(apellidos)) {
        mostrarMensaje("Nombres y apellidos deben tener entre 2 y 40 letras; solo se permiten espacios, guiones y apóstrofos.", "#ff5c70");
        return;
    }

    if (!Number.isInteger(edad) || edad < 13 || edad > 100) {
        mostrarMensaje("Debes tener entre 13 y 100 años.", "#ff5c70");
        return;
    }

    if (!sexo) {
        mostrarMensaje("Selecciona una opción de sexo.", "#ff5c70");
        return;
    }

    if (correo.length < 6 || correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        mostrarMensaje("Ingresa un correo válido de 6 a 254 caracteres.", "#ff5c70");
        return;
    }

    const digitosTelefono = telefono.replace(/\D/g, "").length;
    if (!patronTelefono.test(telefono) || digitosTelefono < 7 || digitosTelefono > 15) {
        mostrarMensaje("El teléfono debe tener entre 7 y 15 dígitos y solo puede incluir +, espacios, guiones o paréntesis.", "#ff5c70");
        return;
    }

    if (contrasena.length < 8 || contrasena.length > 20
        || !/[a-z]/.test(contrasena) || !/[A-Z]/.test(contrasena) || !/[0-9]/.test(contrasena)
        || /\s/.test(contrasena)) {
        mostrarMensaje("La contraseña debe tener de 8 a 20 caracteres, sin espacios, con al menos una mayúscula, una minúscula y un número.", "#ff5c70");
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