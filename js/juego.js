
const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario) {
    window.location.href = "login.html";
}

const parametros = new URLSearchParams(window.location.search);
const nivel = Number(parametros.get("nivel")) || 1;
const nivelesCompletados = Number(localStorage.getItem("nivelesCompletados")) || 0;

if (nivel < 1 || nivel > 5 || nivel > nivelesCompletados + 1) {
    window.location.href = "niveles.html";
}

const preguntas = {

    1: [
        {
            pregunta: "¿Qué es un algoritmo?",
            opciones: [
                "Un lenguaje de programación",
                "Una secuencia de pasos para resolver un problema",
                "Un programa de diseño",
                "Una base de datos"
            ],
            respuesta: 1
        },
        {
            pregunta: "¿Qué es una variable?",
            opciones: [
                "Un espacio para almacenar datos",
                "Un tipo de computadora",
                "Un navegador",
                "Un archivo de imagen"
            ],
            respuesta: 0
        },
        {
            pregunta: "¿Cuál de estos es un lenguaje de programación?",
            opciones: [
                "HTML",
                "CSS",
                "Python",
                "Photoshop"
            ],
            respuesta: 2
        },
        {
            pregunta: "¿Qué símbolo se utiliza para asignar un valor en JavaScript?",
            opciones: ["+", "=", "*", "/"],
            respuesta: 1
        },
        {
            pregunta: "¿Qué es un dato?",
            opciones: [
                "Una información que puede procesarse",
                "Un tipo de teclado",
                "Una pantalla",
                "Un cable"
            ],
            respuesta: 0
        },
        {
            pregunta: "¿Qué estructura permite tomar decisiones?",
            opciones: [
                "if",
                "print",
                "input",
                "console"
            ],
            respuesta: 0
        },
        {
            pregunta: "¿Qué significa programar?",
            opciones: [
                "Diseñar computadoras",
                "Dar instrucciones a una computadora",
                "Instalar videojuegos",
                "Navegar por internet"
            ],
            respuesta: 1
        },
        {
            pregunta: "¿Qué función permite mostrar información en la consola de JavaScript?",
            opciones: [
                "alert()",
                "console.log()",
                "prompt()",
                "write()"
            ],
            respuesta: 1
        },
        {
            pregunta: "¿Qué es un bucle?",
            opciones: [
                "Una estructura que repite instrucciones",
                "Una variable",
                "Un tipo de dato",
                "Un error de sintaxis"
            ],
            respuesta: 0
        },
        {
            pregunta: "¿Qué extensión utilizan normalmente los archivos JavaScript?",
            opciones: [
                ".html",
                ".css",
                ".js",
                ".sql"
            ],
            respuesta: 2
        }
    ],
    2: [
        { pregunta: "¿Qué palabra declara una constante en JavaScript?", opciones: ["let", "const", "var", "static"], respuesta: 1 },
        { pregunta: "¿Qué operador compara valor y tipo?", opciones: ["=", "==", "===", "!="], respuesta: 2 },
        { pregunta: "¿Qué tipo de dato representa verdadero o falso?", opciones: ["String", "Number", "Boolean", "Array"], respuesta: 2 },
        { pregunta: "¿Cómo se declara una función tradicional?", opciones: ["function sumar()", "make sumar()", "func sumar()", "def sumar()"], respuesta: 0 },
        { pregunta: "¿Qué método muestra texto en la consola?", opciones: ["console.print()", "console.log()", "print()", "alert.log()"], respuesta: 1 },
        { pregunta: "¿Cómo se obtiene la longitud de un texto?", opciones: ["length()", "texto.length", "texto.size", "getLength"], respuesta: 1 },
        { pregunta: "¿Qué operador representa la suma?", opciones: ["+", "-", "*", "&"], respuesta: 0 },
        { pregunta: "¿Qué estructura almacena varios valores?", opciones: ["Array", "Boolean", "Function", "Number"], respuesta: 0 },
        { pregunta: "¿Qué valor representa ausencia de valor en JavaScript?", opciones: ["none", "zero", "null", "empty"], respuesta: 2 },
        { pregunta: "¿Qué convierte texto a entero?", opciones: ["parseInt()", "toText()", "stringify()", "random()"], respuesta: 0 }
    ],
    3: [
        { pregunta: "¿Qué palabra inicia una condición?", opciones: ["repeat", "if", "case", "when"], respuesta: 1 },
        { pregunta: "¿Qué bloque se ejecuta si no se cumple el if?", opciones: ["else", "loop", "try", "switch"], respuesta: 0 },
        { pregunta: "¿Qué bucle puede usar una condición?", opciones: ["while", "class", "const", "return"], respuesta: 0 },
        { pregunta: "¿Qué bucle recorre elementos de un arreglo?", opciones: ["for", "print", "import", "catch"], respuesta: 0 },
        { pregunta: "¿Qué instrucción termina un bucle?", opciones: ["stop", "exit", "break", "end"], respuesta: 2 },
        { pregunta: "¿Qué operador lógico significa Y?", opciones: ["||", "&&", "!", "??"], respuesta: 1 },
        { pregunta: "¿Qué operador lógico significa O?", opciones: ["&&", "||", "==", "++"], respuesta: 1 },
        { pregunta: "¿Qué operador invierte un valor booleano?", opciones: ["!", "&&", "||", "="], respuesta: 0 },
        { pregunta: "¿Qué estructura selecciona opciones múltiples?", opciones: ["switch", "array", "object", "function"], respuesta: 0 },
        { pregunta: "¿Qué palabra reinicia una iteración?", opciones: ["continue", "again", "repeat", "loop"], respuesta: 0 }
    ],
    4: [
        { pregunta: "¿Cómo se escribe un arreglo vacío?", opciones: ["{}", "[]", "()", "||"], respuesta: 1 },
        { pregunta: "¿Qué índice tiene el primer elemento?", opciones: ["-1", "0", "1", "null"], respuesta: 1 },
        { pregunta: "¿Qué método agrega al final de un arreglo?", opciones: ["push()", "pop()", "shift()", "join()"], respuesta: 0 },
        { pregunta: "¿Qué método elimina el último elemento?", opciones: ["push()", "pop()", "slice()", "map()"], respuesta: 1 },
        { pregunta: "¿Cómo se define una propiedad de objeto?", opciones: ["clave: valor", "clave=valor", "clave->valor", "clave valor"], respuesta: 0 },
        { pregunta: "¿Qué método transforma cada elemento de un arreglo?", opciones: ["map()", "filter()", "find()", "reduce()"], respuesta: 0 },
        { pregunta: "¿Qué método filtra elementos?", opciones: ["filter()", "sort()", "push()", "pop()"], respuesta: 0 },
        { pregunta: "¿Qué propiedad obtiene el tamaño de un arreglo?", opciones: ["size", "count", "length", "capacity"], respuesta: 2 },
        { pregunta: "¿Cómo accedes a la propiedad nombre de un objeto?", opciones: ["obj.nombre", "obj->nombre", "obj[nombre]", "obj.name()"], respuesta: 0 },
        { pregunta: "¿Qué método convierte un objeto a texto JSON?", opciones: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.write()"], respuesta: 0 }
    ],
    5: [
        { pregunta: "¿Qué palabra devuelve un valor de una función?", opciones: ["send", "return", "back", "yield"], respuesta: 1 },
        { pregunta: "¿Cómo se crea una función flecha?", opciones: ["=>", "->", "==>", "::"], respuesta: 0 },
        { pregunta: "¿Qué son los parámetros?", opciones: ["Valores recibidos por una función", "Errores", "Archivos", "Variables globales"], respuesta: 0 },
        { pregunta: "¿Qué permite desestructurar un arreglo?", opciones: ["const [a,b] = arr", "const arr()", "[arr] -> b", "arr.get()"], respuesta: 0 },
        { pregunta: "¿Qué operador proporciona valor predeterminado?", opciones: ["??", "&&", "||", "++"], respuesta: 0 },
        { pregunta: "¿Qué convierte texto JSON a objeto?", opciones: ["JSON.parse()", "JSON.text()", "parseJSON()", "JSON.object()"], respuesta: 0 },
        { pregunta: "¿Qué método de arreglo combina todos sus elementos?", opciones: ["reduce()", "join()", "map()", "slice()"], respuesta: 0 },
        { pregunta: "¿Qué palabra crea una clase?", opciones: ["class", "object", "prototype", "struct"], respuesta: 0 },
        { pregunta: "¿Qué palabra permite esperar una promesa?", opciones: ["await", "wait", "pause", "sleep"], respuesta: 0 },
        { pregunta: "¿Qué manejo captura errores asincrónicos?", opciones: ["try/catch", "if/else", "for/while", "push/pop"], respuesta: 0 }
    ]
};

const preguntasNivel = preguntas[nivel];

if (!preguntasNivel) {
    alert("Este nivel todavía no está disponible.");
    window.location.href = "niveles.html";
}

let preguntaActual = 0;
let puntos = 0;
let vidas = 3;
let tiempo = 20;
let respondida = false;
let intervalo;

const preguntaElemento = document.getElementById("pregunta");
const opcionesElemento = document.getElementById("opciones");
const mensaje = document.getElementById("mensaje");
const siguiente = document.getElementById("siguiente");

document.getElementById("nombreNivel").textContent =
    `NIVEL ${nivel}`;

function guardarPuntos() {
    const puntosTotales = Number(localStorage.getItem("puntos")) || 0;
    localStorage.setItem("puntos", puntosTotales + puntos);
}

function mostrarPregunta() {

    clearInterval(intervalo);

    respondida = false;
    tiempo = 20;

    siguiente.disabled = true;
    mensaje.textContent = "";

    const pregunta = preguntasNivel[preguntaActual];

    preguntaElemento.textContent = pregunta.pregunta;

    document.getElementById("numeroPregunta").textContent =
        `PREGUNTA ${preguntaActual + 1} / ${preguntasNivel.length}`;

    document.getElementById("progresoPregunta").style.width =
        `${((preguntaActual + 1) / preguntasNivel.length) * 100}%`;

    opcionesElemento.innerHTML = "";

    pregunta.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent = `${String.fromCharCode(65 + indice)}) ${opcion}`;

        boton.addEventListener("click", () => comprobarRespuesta(indice));

        opcionesElemento.appendChild(boton);

    });

    actualizarEstadisticas();
    iniciarTemporizador();

}

function actualizarEstadisticas() {

    document.getElementById("puntos").textContent = puntos;

    document.getElementById("vidas").textContent =
        "❤️ ".repeat(vidas) + "🖤 ".repeat(3 - vidas);

    document.getElementById("temporizador").textContent =
        `⏱️ ${tiempo}`;

}

function iniciarTemporizador() {

    intervalo = setInterval(() => {

        tiempo--;

        actualizarEstadisticas();

        if (tiempo <= 0) {
            comprobarRespuesta(-1);
        }

    }, 1000);

}

function comprobarRespuesta(indice) {

    if (respondida) return;

    respondida = true;

    clearInterval(intervalo);

    const pregunta = preguntasNivel[preguntaActual];

    const botones = opcionesElemento.querySelectorAll(".opcion");

    botones.forEach((boton, i) => {

        boton.disabled = true;

        if (i === pregunta.respuesta) {
            boton.classList.add("correcta");
        }

        if (i === indice && indice !== pregunta.respuesta) {
            boton.classList.add("incorrecta");
        }

    });

    if (indice === pregunta.respuesta) {

        puntos += 10;

        mensaje.textContent = "¡Correcto! Has ganado 10 puntos.";

        mensaje.style.color = "#20d68a";

    } else {

        vidas--;

        mensaje.textContent = indice === -1
            ? "¡Se acabó el tiempo!"
            : "Respuesta incorrecta. ¡Sigue intentando!";

        mensaje.style.color = "#ff5c70";

    }

    actualizarEstadisticas();

    siguiente.disabled = false;

    if (vidas <= 0) {
        siguiente.textContent = "VER RESULTADOS";
    }

}

siguiente.addEventListener("click", function() {

    if (vidas <= 0) {
        finalizarJuego(false);
        return;
    }

    preguntaActual++;

    if (preguntaActual >= preguntasNivel.length) {
        finalizarJuego(true);
        return;
    }

    siguiente.textContent = "SIGUIENTE PREGUNTA →";

    mostrarPregunta();

});

function finalizarJuego(completado) {

    clearInterval(intervalo);

    guardarPuntos();

    if (completado) {

        let nivelesCompletados =
            Number(localStorage.getItem("nivelesCompletados")) || 0;

        if (nivel > nivelesCompletados) {
            nivelesCompletados = nivel;
            localStorage.setItem("nivelesCompletados", nivelesCompletados);
        }

        localStorage.setItem("nivelActual", Math.min(nivel + 1, 5));

    }

    localStorage.setItem("resultadoPuntos", puntos);
    localStorage.setItem("resultadoVidas", vidas);
    localStorage.setItem("resultadoCompletado", completado);

    window.location.href = "resultados.html";

}

mostrarPregunta();
