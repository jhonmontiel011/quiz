const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
    window.location.href = "login.html";
} else {
    const nombre = usuarioActivo.nombres || "Jugador";

    document.getElementById("nombreUsuario").textContent = nombre;
    document.getElementById("nombreBienvenida").textContent = nombre;
    document.getElementById("puntos").textContent =
        Number(localStorage.getItem("puntos")) || 0;
    document.getElementById("nivel").textContent =
        Number(localStorage.getItem("nivelActual")) || 1;
    document.getElementById("completados").textContent =
        Number(localStorage.getItem("nivelesCompletados")) || 0;

    document.getElementById("cerrarSesion").addEventListener("click", function () {
        localStorage.removeItem("usuarioActivo");
        window.location.href = "login.html";
    });
}