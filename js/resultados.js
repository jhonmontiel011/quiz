const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
    window.location.href = "login.html";
}

const puntos = Number(localStorage.getItem("resultadoPuntos")) || 0;
const vidas = Number(localStorage.getItem("resultadoVidas")) || 0;
const completado = localStorage.getItem("resultadoCompletado") === "true";

document.getElementById("puntosFinales").textContent = puntos;
document.getElementById("vidasFinales").textContent = vidas;
document.getElementById("estadoNivel").textContent =
    completado ? "Completado" : "Fallido";

if (completado) {
    document.getElementById("tituloResultado").textContent = "¡NIVEL SUPERADO!";
    document.getElementById("mensajeResultado").textContent =
        `Excelente trabajo, ${usuarioActivo.nombres || "jugador"}. Completaste el desafío.`;
    document.getElementById("estadoNivel").style.color = "#20d68a";
} else {
    document.getElementById("tituloResultado").textContent = "¡Sigue intentando!";
    document.getElementById("mensajeResultado").textContent =
        "Te quedaste sin vidas. Repasa tus conocimientos y vuelve a intentarlo.";
    document.getElementById("estadoNivel").style.color = "#ff5c70";
}