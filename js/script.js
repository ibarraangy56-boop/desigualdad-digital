const contenido = document.getElementById("contenido");

function animar(){
  contenido.classList.remove("aparecer");
  void contenido.offsetWidth;
  contenido.classList.add("aparecer");
}

function random(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

function crearPagina(titulo, temas, textos, ejemplos, conclusiones, imagenes){
  let html = `<h2>${titulo}</h2>`;

  for(let i=0;i<25;i++){

    html += `
    <div class="tarjeta aparecer">

      <h3>${random(temas)} – Análisis ${i+1}</h3>

      <img src="${random(imagenes)}">

      <p>${random(textos)}</p>
      <p>${random(textos)}</p>
      <p>${random(textos)}</p>
      <p>${random(textos)}</p>
      <p>${random(textos)}</p>
      <p>${random(textos)}</p>
      <p>${random(textos)}</p>

      <p><strong>Ejemplo aplicado:</strong></p>
      <p>${random(ejemplos)}</p>

      <p><strong>Conclusión:</strong></p>
      <p>${random(conclusiones)}</p>

    </div>
    `;
  }

  return html;
}

//////////////////////////////
// 📐 MATEMÁTICAS (AVANZADO REAL)
//////////////////////////////

function mostrarMatematicas(){
  animar();

  contenido.innerHTML = crearPagina(
    "📐 Matemáticas",

    [
      "Álgebra lineal","Cálculo diferencial","Cálculo integral",
      "Trigonometría avanzada","Estadística inferencial",
      "Probabilidad","Matrices","Vectores","Logaritmos",
      "Ecuaciones diferenciales","Funciones exponenciales",
      "Modelos matemáticos","Teoría de números","Geometría analítica"
    ],

    [
      "El cálculo diferencial analiza cómo varían las funciones en relación con cambios infinitesimales.",
      "Las matrices permiten representar sistemas lineales complejos en múltiples dimensiones.",
      "La trigonometría avanzada estudia relaciones angulares en contextos espaciales.",
      "La estadística inferencial permite hacer predicciones a partir de muestras.",
      "Los modelos matemáticos representan fenómenos reales mediante ecuaciones abstractas.",
      "El álgebra lineal se utiliza en inteligencia artificial y gráficos computacionales.",
      "La integración permite calcular áreas, volúmenes y acumulaciones.",
      "Las funciones exponenciales modelan crecimiento acelerado en sistemas biológicos y económicos.",
      "El análisis numérico permite aproximar soluciones en problemas complejos.",
      "Los vectores describen magnitudes con dirección y sentido."
    ],

    [
      "Aplicar derivadas para encontrar máximos y mínimos en una función.",
      "Resolver un sistema de ecuaciones usando matrices.",
      "Calcular el área bajo una curva mediante integración definida.",
      "Analizar el crecimiento poblacional con funciones exponenciales.",
      "Usar probabilidad para determinar eventos compuestos.",
      "Modelar un fenómeno físico mediante ecuaciones diferenciales."
    ],

    [
      "El dominio de estas herramientas permite resolver problemas científicos avanzados.",
      "La matemática es fundamental para el desarrollo tecnológico moderno.",
      "El pensamiento analítico se fortalece mediante el estudio profundo de estos conceptos.",
      "Estas técnicas permiten interpretar fenómenos complejos del mundo real.",
      "El conocimiento matemático avanzado es clave en múltiples disciplinas profesionales."
    ],

    [
      "https://cdn-icons-png.flaticon.com/512/2103/2103633.png",
      "https://cdn-icons-png.flaticon.com/512/992/992700.png",
      "https://cdn-icons-png.flaticon.com/512/942/942751.png"
    ]
  );
}

//////////////////////////////
// 🔬 CIENCIAS (AVANZADO REAL)
//////////////////////////////

function mostrarCiencias(){
  animar();

  contenido.innerHTML = crearPagina(
    "🔬 Ciencias",

    [
      "Biología molecular","Genética","Termodinámica",
      "Física cuántica","Química orgánica",
      "Ecología","Energía renovable","Astronomía",
      "Electromagnetismo","Ondas","Reacciones químicas"
    ],

    [
      "La biología molecular estudia los procesos celulares a nivel de ADN y proteínas.",
      "La física cuántica describe comportamientos a escalas subatómicas.",
      "La termodinámica analiza la transformación de energía en sistemas físicos.",
      "La química orgánica estudia compuestos basados en carbono.",
      "El electromagnetismo explica interacciones entre campos eléctricos y magnéticos.",
      "La ecología analiza la interacción entre organismos y su entorno.",
      "Las ondas transportan energía sin desplazar materia.",
      "La astronomía estudia cuerpos celestes y el universo.",
      "Las reacciones químicas implican reorganización de átomos.",
      "La energía renovable busca reducir impacto ambiental."
    ],

    [
      "Analizar la replicación del ADN en células.",
      "Resolver problemas sobre transferencia de calor.",
      "Explicar un experimento químico de reacción ácido-base.",
      "Describir el movimiento ondulatorio en un medio.",
      "Estudiar la interacción entre depredadores y presas."
    ],

    [
      "La ciencia permite comprender el funcionamiento del universo.",
      "Estos conocimientos son esenciales en medicina y tecnología.",
      "La investigación científica impulsa el progreso humano.",
      "Comprender estos procesos permite tomar decisiones informadas.",
      "La ciencia avanzada conecta teoría con aplicación real."
    ],

    [
      "https://cdn-icons-png.flaticon.com/512/2966/2966484.png",
      "https://cdn-icons-png.flaticon.com/512/869/869869.png",
      "https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
    ]
  );
}

//////////////////////////////
// 📚 LENGUAJE (AVANZADO REAL)
//////////////////////////////

function mostrarLenguaje(){
  animar();

  contenido.innerHTML = crearPagina(
    "📚 Lenguaje",

    [
      "Retórica","Semántica","Sintaxis","Pragmática",
      "Narrativa","Análisis literario","Lingüística",
      "Discurso argumentativo","Comunicación académica"
    ],

    [
      "La semántica estudia el significado de las palabras dentro de un contexto.",
      "La retórica analiza técnicas para persuadir mediante el lenguaje.",
      "La sintaxis organiza la estructura gramatical de una oración.",
      "El análisis literario interpreta textos desde múltiples perspectivas.",
      "La pragmática estudia el uso del lenguaje en contextos reales.",
      "La narrativa examina cómo se construyen historias.",
      "La lingüística estudia el lenguaje como sistema.",
      "El discurso argumentativo utiliza evidencia para sostener ideas.",
      "La comunicación académica exige precisión y claridad."
    ],

    [
      "Analizar un ensayo identificando tesis y argumentos.",
      "Interpretar metáforas dentro de un texto literario.",
      "Evaluar la coherencia en un escrito académico.",
      "Construir un argumento basado en evidencia.",
      "Examinar el propósito de un discurso político."
    ],

    [
      "El dominio del lenguaje mejora la comunicación efectiva.",
      "Estas habilidades permiten interpretar textos complejos.",
      "La escritura académica fortalece el pensamiento crítico.",
      "Comprender el lenguaje es clave en todas las áreas del conocimiento.",
      "La comunicación efectiva es esencial en el ámbito profesional."
    ],

    [
      "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
      "https://cdn-icons-png.flaticon.com/512/1828/1828911.png",
      "https://cdn-icons-png.flaticon.com/512/3135/3135765.png"
    ]
  );
}

//////////////////////////////
// UTILIDADES
//////////////////////////////

function cambiarModo(){
  document.body.classList.toggle("oscuro");
}

function volverInicio(){
  window.scrollTo({top:0,behavior:"smooth"});
}

function descargarTodo(){
  const texto = document.body.innerText;
  const archivo = new Blob([texto],{type:"text/plain"});
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = "contenido_avanzado.txt";
  enlace.click();
}