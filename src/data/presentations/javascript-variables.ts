import type { Presentation } from "@/data/curriculum-types";

/**
 * Material previo de la clase «Variables» (Full Stack, módulo Fundamentos de programación).
 * Sigue el índice de ejemplo que enviaron los propietarios el 22/12/2026. Borrador para revisión.
 */
export const javascriptVariables: Presentation = {
  title: "JavaScript: variables y tipos de datos",
  objectives: [
    "Explicar qué es JavaScript y dónde se ejecuta",
    "Declarar variables con let y const",
    "Reconocer los tipos de datos primitivos",
    "Evitar los errores más comunes al declarar variables",
  ],
  pdfDownloadEnabled: true,
  slides: [
    {
      id: "que-es",
      title: "¿Qué es JavaScript?",
      points: [
        "Es un lenguaje de programación que hace interactivas las páginas web.",
        "Lo ejecuta el navegador: Chrome, Firefox, Safari o Edge lo entienden sin instalar nada.",
        "También funciona fuera del navegador gracias a Node.js.",
      ],
      note: "JavaScript y Java son lenguajes distintos. El parecido del nombre es solo histórico.",
    },
    {
      id: "para-que",
      title: "¿Para qué sirve?",
      points: [
        "Responder a lo que hace la persona: un clic, una tecla, un formulario enviado.",
        "Cambiar el contenido de la página sin recargarla.",
        "Pedir datos a un servidor y mostrarlos.",
        "Construir servidores y APIs con Node.js.",
      ],
    },
    {
      id: "variable",
      title: "¿Qué es una variable?",
      points: [
        "Es un nombre que guarda un valor para usarlo después.",
        "Piensa en una caja con etiqueta: la etiqueta es el nombre y el contenido es el valor.",
      ],
      code: { language: "javascript", source: 'let nombre = "Ana";\nconsole.log(nombre); // Ana' },
    },
    {
      id: "let-const",
      title: "Diferencia entre let y const",
      points: ["let: el valor puede cambiar más adelante.", "const: el valor no se puede volver a asignar."],
      code: {
        language: "javascript",
        source: 'let edad = 20;\nedad = 21; // permitido\n\nconst ciudad = "Cartagena";\nciudad = "Bogotá"; // TypeError: Assignment to constant variable.',
      },
      note: "Usa const por defecto y cambia a let solo cuando necesites reasignar.",
    },
    {
      id: "imagen",
      title: "Dos cajas con reglas distintas",
      image: "/material/javascript-desde-cero/variables-con-let-y-const.svg",
      imageAlt:
        "Dos cajas. const precio vale 4000 y asignarle 5000 da error: úsala para lo que no se reasigna. let cantidad vale 1 y asignarle 2 funciona: úsala para lo que cambia.",
      note: "Empieza con const. Pasa a let solo cuando el valor de verdad tenga que cambiar.",
    },
    {
      id: "tipos",
      title: "Tipos de datos",
      points: [
        "string: texto entre comillas → \"Hola\"",
        "number: números enteros o decimales → 42, 3.5",
        "boolean: verdadero o falso → true, false",
        "undefined: variable declarada sin valor",
        "null: ausencia de valor asignada a propósito",
      ],
      code: { language: "javascript", source: 'typeof "Hola"; // "string"\ntypeof 42;     // "number"\ntypeof true;   // "boolean"' },
    },
    {
      id: "ejemplos",
      title: "Ejemplos de código",
      code: {
        language: "javascript",
        source:
          'const curso = "JavaScript";\nlet clasesVistas = 3;\nclasesVistas = clasesVistas + 1;\n\nconsole.log(`Llevas ${clasesVistas} clases de ${curso}`);\n// Llevas 4 clases de JavaScript',
      },
      note: "Las comillas invertidas (`) permiten insertar variables dentro del texto con ${ }.",
    },
    {
      id: "errores",
      title: "Errores frecuentes",
      points: [
        "Usar una variable antes de declararla con let o const → ReferenceError.",
        "Reasignar una const → TypeError.",
        "Confundir mayúsculas: nombre y Nombre son dos variables distintas.",
        "Usar espacios o empezar con un número: mi nombre o 1nombre no son nombres válidos.",
      ],
    },
    {
      id: "resumen",
      title: "Resumen",
      points: [
        "Una variable guarda un valor con un nombre.",
        "const para valores que no se reasignan; let para los que cambian.",
        "Los tipos básicos son string, number, boolean, undefined y null.",
        "typeof te dice de qué tipo es un valor.",
      ],
      note: "En la clase principal vas a usar estas variables para resolver un ejercicio paso a paso.",
    },
    {
      id: "repaso",
      title: "Preguntas de preparación",
      points: [
        "¿Qué es una variable?",
        "¿Cuál es la diferencia entre let y const?",
        "¿Qué significa declarar, inicializar y asignar?",
      ],
      note: "Respóndelas antes de ver el video y sin mirar el material. Vuelven en el repaso con el que empieza la clase siguiente.",
    },
  ],
};
