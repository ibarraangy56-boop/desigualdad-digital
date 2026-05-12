const contenido = document.getElementById("contenido");

/* ========= ANIMACIÓN ========= */
function animar() {
  contenido.classList.remove("aparecer");
  void contenido.offsetWidth;
  contenido.classList.add("aparecer");
}

/* ========= CONTADORES ========= */
let contadorMate = 1;
let contadorCien = 1;
let contadorLen = 1;

/* ========= MATEMÁTICAS ========= */
function generarEjemploMatematicas() {
  let preguntas = "";

  for (let i = 1; i <= 4; i++) {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 20) + 10;

    preguntas += `
      <p><strong>❓ Pregunta ${i}:</strong> Resuelve: 2x + ${a} = ${b}</p>
      <p><strong>✅ Respuesta:</strong> x = ${(b - a) / 2}</p>
      <hr>
    `;
  }

  return `
    <h3>Ejemplo ${contadorMate} – Matemáticas</h3>

    <p><strong>📖 Introducción:</strong>
    Las matemáticas estudian los números, operaciones y relaciones.
    Son fundamentales en la vida diaria.</p>

    <p><strong>📖 Tema: Álgebra</strong><br>
    El álgebra permite trabajar con incógnitas (x) para resolver ecuaciones.</p>

    <p><strong>📌 Ejemplo:</strong><br>
    2x + 4 = 10 → x = 3</p>

    ${preguntas}

    <p><strong>💡 Aplicación:</strong>
    Se usa en ciencias, ingeniería y economía.</p>
  `;
}

function mostrarMatematicas() {
  animar();
  contadorMate = 1;
  contenido.innerHTML = `
    <h2>📐 Matemáticas</h2>
    <p>Explora contenidos de álgebra, ejemplos y ejercicios explicados.</p>
    <div id="ejemplo">${generarEjemploMatematicas()}</div>
    <button onclick="siguienteEjemploMatematicas()">Explorar siguiente</button>
  `;
}

function siguienteEjemploMatematicas() {
  contadorMate++;
  document.getElementById("ejemplo").innerHTML = generarEjemploMatematicas();
}

/* ========= CIENCIAS ========= */
function generarEjemploCiencias() {
  const preguntas = [
    { p: "¿Qué es la célula?", r: "La unidad básica de la vida." },
    { p: "¿Qué es la fotosíntesis?", r: "Proceso donde las plantas crean alimento." },
    { p: "¿Qué es la energía?", r: "Capacidad de producir cambios." },
    { p: "¿Qué es el ADN?", r: "Material genético de los seres vivos." }
  ];

  let bloque = "";

  preguntas.forEach((e, i) => {
    bloque += `
      <p><strong>❓ Pregunta ${i + 1}:</strong> ${e.p}</p>
      <p><strong>✅ Respuesta:</strong> ${e.r}</p>
      <hr>
    `;
  });

  return `
    <h3>Ejemplo ${contadorCien} – Ciencias</h3>

    <p><strong>📖 Introducción:</strong>
    Las ciencias naturales estudian los seres vivos y el entorno.</p>

    <p><strong>📖 Tema: Biología</strong><br>
    Se enfoca en los organismos vivos y sus funciones.</p>

    <p><strong>📌 Ejemplo:</strong><br>
    La respiración permite obtener energía del oxígeno.</p>

    ${bloque}

    <p><strong>💡 Aplicación:</strong>
    Importante para la salud, el ambiente y la tecnología.</p>
  `;
}

function mostrarCiencias() {
  animar();
  contadorCien = 1;
  contenido.innerHTML = `
    <h2>🔬 Ciencias</h2>
    <p>Aprende sobre biología, procesos naturales y conceptos básicos.</p>
    <div id="ejemplo">${generarEjemploCiencias()}</div>
    <button onclick="siguienteEjemploCiencias()">Explorar siguiente</button>
  `;
}

function siguienteEjemploCiencias() {
  contadorCien++;
  document.getElementById("ejemplo").innerHTML = generarEjemploCiencias();
}

/* ========= LENGUAJE ========= */
function generarEjemploLenguaje() {
  const preguntas = [
    { p: "¿Qué es una metáfora?", r: "Comparación sin usar 'como'." },
    { p: "¿Qué es un sustantivo?", r: "Nombra personas, lugares o cosas." },
    { p: "¿Qué es un verbo?", r: "Indica acción o estado." },
    { p: "¿Qué es un texto narrativo?", r: "Cuenta una historia." }
  ];

  let bloque = "";

  preguntas.forEach((e, i) => {
    bloque += `
      <p><strong>❓ Pregunta ${i + 1}:</strong> ${e.p}</p>
      <p><strong>✅ Respuesta:</strong> ${e.r}</p>
      <hr>
    `;
  });

  return `
    <h3>Ejemplo ${contadorLen} – Lenguaje</h3>

    <p><strong>📖 Introducción:</strong>
    El lenguaje es la base de la comunicación humana.</p>

    <p><strong>📖 Tema: Gramática</strong><br>
    Estudia cómo se estructuran correctamente las oraciones.</p>

    <p><strong>📌 Ejemplo:</strong><br>
    "El perro corre" → Sujeto + verbo</p>

    ${bloque}

    <p><strong>💡 Aplicación:</strong>
    Fundamental en la educación y comunicación diaria.</p>
  `;
}

function mostrarLenguaje() {
  animar();
  contadorLen = 1;
  contenido.innerHTML = `
    <h2>📚 Lenguaje</h2>
    <p>Explora conceptos de gramática, lectura y escritura.</p>
    <div id="ejemplo">${generarEjemploLenguaje()}</div>
    <button onclick="siguienteEjemploLenguaje()">Explorar siguiente</button>
  `;
}

function siguienteEjemploLenguaje() {
  contadorLen++;
  document.getElementById("ejemplo").innerHTML = generarEjemploLenguaje();
}

/* ========= UTILIDADES ========= */
function cambiarModo() {
  document.body.classList.toggle("oscuro");
}

function descargarTodo() {
  const texto = document.body.innerText;
  const archivo = new Blob([texto], { type: "text/plain" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = "contenido_educativo.txt";
  enlace.click();
}

function volverInicio() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}# desigualdad-digital