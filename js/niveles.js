const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
    window.location.href = "login.html";
}

const niveles = [
    {
        numero: 1,
        titulo: "Fundamentos",
        descripcion: "Conceptos básicos de programación, variables y algoritmos.",
        dificultad: "PRINCIPIANTE"
    },
    {
        numero: 2,
        titulo: "JavaScript Básico",
        descripcion: "Funciones, tipos de datos, operadores y estructuras básicas.",
        dificultad: "FÁCIL"
    },
    {
        numero: 3,
        titulo: "Control y Flujo",
        descripcion: "Condicionales, bucles y lógica de decisión.",
        dificultad: "INTERMEDIO"
    },
    {
        numero: 4,
        titulo: "Datos y Colecciones",
        descripcion: "Arreglos, objetos y métodos para manipular información.",
        dificultad: "AVANZADO"
    },
    {
        numero: 5,
        titulo: "Maestro del Código",
        descripcion: "Reto final con conceptos de funciones y programación moderna.",
        dificultad: "EXPERTO"
    }
];

const lista = document.getElementById("listaNiveles");
const nivelesCompletados = Number(localStorage.getItem("nivelesCompletados")) || 0;
const nivelDesbloqueado = Math.min(nivelesCompletados + 1, niveles.length);
const porcentaje = Math.round((nivelesCompletados / niveles.length) * 100);

document.getElementById("porcentaje").textContent = `${porcentaje}%`;
document.getElementById("barraProgreso").style.width = `${porcentaje}%`;

niveles.forEach((nivel) => {
    const completado = nivel.numero <= nivelesCompletados;
    const disponible = nivel.numero <= nivelDesbloqueado;
    const card = document.createElement("article");

    card.className = `nivel-card ${disponible ? "disponible" : "bloqueado"}`;
    card.innerHTML = `
        <div class="nivel-superior">
            <span class="numero-nivel">NIVEL ${nivel.numero}</span>
            <span class="estado">${completado ? "COMPLETADO" : disponible ? "DISPONIBLE" : "BLOQUEADO"}</span>
        </div>
        <h2>${nivel.titulo}</h2>
        <p>${nivel.descripcion}</p>
        <span class="dificultad">${nivel.dificultad}</span>
        <button class="btn-nivel" ${disponible ? "" : "disabled"}>
            ${completado ? "JUGAR DE NUEVO" : disponible ? "COMENZAR NIVEL" : "🔒 BLOQUEADO"}
        </button>
    `;

    if (disponible) {
        card.querySelector(".btn-nivel").addEventListener("click", function () {
            window.location.href = `juego.html?nivel=${nivel.numero}`;
        });
    }

    lista.appendChild(card);
});

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
});