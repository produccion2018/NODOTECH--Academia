/**
 * Cuestionarios cronometrados por clase (datos de demostración).
 *
 * Después de cada clase el estudiante responde un cuestionario individual con tiempo límite.
 * Mientras no se haya visto el tema que habilita la IA, el tiempo es corto para responder con
 * lo aprendido. Desde ese punto el tiempo por pregunta es mayor para que practique cómo
 * preguntarle a la IA.
 */

export type QuizQuestion = {
  id: string;
  prompt: string;
  code?: string;
  options: string[];
  answer: number;
};

export const quizTiming = {
  /** Segundos por pregunta de opción múltiple sin IA. */
  withoutAi: 45,
  /** Segundos por pregunta cuando ya se permite usar IA. */
  withAi: 120,
  /** Intentos por cuestionario. */
  attempts: 1,
};

/** Clase desde la que se permite usar IA en cada curso. Sin entrada: desde el módulo 2. */
const aiUnlock: Record<string, { lessonId: string; label: string } | "siempre" | "nunca"> = {
  "html-desde-cero": "nunca",
  "javascript-desde-cero": { lessonId: "clase-2-3", label: "Eventos en el navegador (DOM)" },
  "react-fundamentos": "siempre",
  "chatgpt-desde-cero": "siempre",
  "automatizacion-sin-codigo": "siempre",
  "claude-desde-cero": "siempre",
  "automatizacion-con-n8n": "siempre",
  "frontend-con-ia": "siempre",
  "producto-digital-con-ia": "siempre",
  "integraciones-de-ia": "siempre",
  "marketing-con-ia": "siempre",
};

export function aiPolicy(courseSlug: string) {
  const rule = aiUnlock[courseSlug];
  if (rule === "siempre") return "Desde la primera clase (es un curso de IA)";
  if (rule === "nunca") return "No se usa IA: es la base que hay que dominar";
  if (rule) return `Desde la clase ${rule.label}`;
  return "Desde el módulo 2";
}

export function isAiAllowed(courseSlug: string, lessonId: string, orderedLessonIds: string[]) {
  const rule = aiUnlock[courseSlug];
  if (rule === "siempre") return true;
  if (rule === "nunca") return false;
  const unlockId = rule?.lessonId ?? orderedLessonIds.find((id) => id.startsWith("clase-2-"));
  if (!unlockId) return false;
  return orderedLessonIds.indexOf(lessonId) >= orderedLessonIds.indexOf(unlockId);
}

const bank: Record<string, Record<string, Omit<QuizQuestion, "id">[]>> = {
  "html-desde-cero": {
    "clase-1-1": [
      {
        prompt: "¿Qué hace el navegador cuando escribes una dirección web?",
        options: [
          "Pide los archivos de la página a un servidor y los muestra",
          "Crea la página en tu computador",
          "Descarga todo internet",
          "Envía un correo al dueño del sitio",
        ],
        answer: 0,
      },
      {
        prompt: "¿Qué lenguaje define la estructura de una página?",
        options: ["CSS", "HTML", "Python", "SQL"],
        answer: 1,
      },
      {
        prompt: "¿Qué lenguaje se usa para dar estilos (colores, tamaños)?",
        options: ["HTML", "JavaScript", "CSS", "Excel"],
        answer: 2,
      },
      {
        prompt: "¿Qué significa la sigla URL?",
        options: [
          "Una dirección para encontrar un recurso en internet",
          "Un programa para editar fotos",
          "Un tipo de cable de red",
          "Un lenguaje de programación",
        ],
        answer: 0,
      },
    ],
    "clase-1-2": [
      {
        prompt: "¿Qué etiqueta encierra todo el contenido visible de la página?",
        options: ["<head>", "<body>", "<title>", "<meta>"],
        answer: 1,
      },
      {
        prompt: "¿Para qué sirve <!DOCTYPE html>?",
        options: [
          "Indica al navegador que el documento es HTML5",
          "Agrega un título a la página",
          "Carga una imagen",
          "Crea un enlace",
        ],
        answer: 0,
      },
      {
        prompt: "¿Dónde va la etiqueta <title>?",
        options: ["Dentro de <body>", "Dentro de <head>", "Después de </html>", "Dentro de <p>"],
        answer: 1,
      },
      {
        prompt: "¿Cuál es la forma correcta de cerrar un párrafo?",
        options: ["<p/>", "</p>", "<p>", "<\\p>"],
        answer: 1,
      },
    ],
    "clase-1-3": [
      {
        prompt: "¿Cuál es el título más importante de una página?",
        options: ["<h6>", "<h3>", "<h1>", "<title>"],
        answer: 2,
      },
      {
        prompt: "¿Qué etiqueta marca un texto con énfasis fuerte?",
        options: ["<strong>", "<b2>", "<big>", "<bold>"],
        answer: 0,
      },
      {
        prompt: "¿Cuántos <h1> conviene tener por página?",
        options: ["Ninguno", "Uno", "Uno por párrafo", "Todos los que quieras"],
        answer: 1,
      },
      {
        prompt: "¿Qué etiqueta crea un salto de línea?",
        options: ["<br>", "<hr>", "<lb>", "<break>"],
        answer: 0,
      },
    ],
    "clase-2-1": [
      {
        prompt: "¿Qué atributo indica a dónde lleva un enlace?",
        options: ["src", "alt", "href", "link"],
        answer: 2,
      },
      {
        prompt: "¿Para qué sirve el atributo alt de una imagen?",
        options: [
          "Cambiar el tamaño",
          "Describir la imagen para quien no puede verla",
          "Poner un borde",
          "Abrir la imagen en otra pestaña",
        ],
        answer: 1,
      },
      {
        prompt: "¿Qué hace este código?",
        code: '<a href="contacto.html">Escríbenos</a>',
        options: [
          "Muestra una imagen",
          "Envía un correo",
          "Crea un enlace a contacto.html",
          "Crea un botón de formulario",
        ],
        answer: 2,
      },
      {
        prompt: "¿Qué atributo carga el archivo de una imagen?",
        options: ["href", "src", "file", "img"],
        answer: 1,
      },
    ],
    "clase-2-2": [
      {
        prompt: "¿Qué etiqueta crea una lista con números?",
        options: ["<ul>", "<ol>", "<li>", "<dl>"],
        answer: 1,
      },
      {
        prompt: "¿Qué etiqueta va dentro de <ul> por cada elemento?",
        options: ["<item>", "<td>", "<li>", "<p>"],
        answer: 2,
      },
      {
        prompt: "En una tabla, ¿qué etiqueta crea una fila?",
        options: ["<td>", "<th>", "<tr>", "<row>"],
        answer: 2,
      },
      {
        prompt: "¿Cuántos elementos muestra esta lista?",
        code: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JS</li>\n</ul>",
        options: ["1", "2", "3", "4"],
        answer: 2,
      },
    ],
    "clase-2-3": [
      {
        prompt: "¿Qué atributo hace obligatorio un campo?",
        options: ["needed", "required", "must", "obligatorio"],
        answer: 1,
      },
      {
        prompt: "¿Qué tipo de input valida que el texto sea un correo?",
        options: ['type="text"', 'type="mail"', 'type="email"', 'type="correo"'],
        answer: 2,
      },
      {
        prompt: "¿Para qué sirve el atributo for de <label>?",
        options: [
          "Repetir el campo",
          "Asociar la etiqueta con el id del campo",
          "Enviar el formulario",
          "Darle color",
        ],
        answer: 1,
      },
      {
        prompt: "¿Qué etiqueta agrupa los campos que se envían juntos?",
        options: ["<form>", "<input>", "<fieldset>", "<button>"],
        answer: 0,
      },
    ],
  },
  "javascript-desde-cero": {
    "clase-1-1": [
      {
        prompt: "¿Qué palabra declara una variable que no se va a reasignar?",
        options: ["let", "var", "const", "fixed"],
        answer: 2,
      },
      {
        prompt: '¿Qué tipo de dato es "18"?',
        options: ["number", "string", "boolean", "undefined"],
        answer: 1,
      },
      {
        prompt: "¿Qué muestra la consola?",
        code: "let a = 2;\nlet b = 3;\nconsole.log(a + b);",
        options: ["23", "5", "a + b", "Error"],
        answer: 1,
      },
      {
        prompt: "¿Cuál de estos es un valor booleano?",
        options: ['"true"', "1", "true", "si"],
        answer: 2,
      },
    ],
    "clase-1-2": [
      {
        prompt: "¿Qué operador compara valor y tipo?",
        options: ["=", "==", "===", "=>"],
        answer: 2,
      },
      {
        prompt: "¿Qué muestra la consola?",
        code: 'let nota = 2.5;\nif (nota >= 3) {\n  console.log("Aprobó");\n} else {\n  console.log("Pendiente");\n}',
        options: ["Aprobó", "Pendiente", "2.5", "Nada"],
        answer: 1,
      },
      {
        prompt: "¿Qué hace el operador &&?",
        options: [
          "Es verdadero si al menos una condición lo es",
          "Es verdadero solo si ambas condiciones lo son",
          "Niega una condición",
          "Suma dos números",
        ],
        answer: 1,
      },
      {
        prompt: "¿Qué estructura conviene para comparar un valor contra muchos casos?",
        options: ["switch", "for", "const", "return"],
        answer: 0,
      },
    ],
    "clase-1-3": [
      {
        prompt: "¿Qué es un bucle?",
        options: [
          "Una estructura que repite instrucciones mientras se cumpla una condición",
          "Una variable que guarda textos",
          "Un error del navegador",
          "Una forma de comentar el código",
        ],
        answer: 0,
      },
      {
        prompt: "¿Cuántas veces se muestra el mensaje?",
        code: 'for (let i = 0; i < 3; i++) {\n  console.log("Hola");\n}',
        options: ["2", "3", "4", "Infinitas"],
        answer: 1,
      },
      {
        prompt: "¿Qué pasa si la condición de un while nunca deja de ser verdadera?",
        options: [
          "Se ejecuta una vez",
          "Da error de sintaxis",
          "Se repite sin fin (bucle infinito)",
          "No se ejecuta",
        ],
        answer: 2,
      },
      {
        prompt: "¿Qué instrucción sale de un bucle antes de tiempo?",
        options: ["stop", "exit", "break", "end"],
        answer: 2,
      },
    ],
    "clase-2-1": [
      {
        prompt: "¿Qué devuelve esta función con saludar('Ana')?",
        code: 'function saludar(nombre) {\n  return "Hola, " + nombre;\n}',
        options: ["Hola, nombre", "Hola, Ana", "undefined", "Error"],
        answer: 1,
      },
      {
        prompt: "¿Para qué sirve return?",
        options: [
          "Repetir la función",
          "Devolver un valor y terminar la función",
          "Imprimir en consola",
          "Declarar una variable",
        ],
        answer: 1,
      },
      {
        prompt: "¿Cómo se llama el valor que recibe una función entre paréntesis?",
        options: ["Parámetro", "Bucle", "Objeto", "Evento"],
        answer: 0,
      },
      {
        prompt: "¿Qué ventaja tiene usar funciones?",
        options: [
          "El código corre más lento",
          "Se puede reutilizar el mismo código",
          "No hace falta probar",
          "Reemplazan a las variables",
        ],
        answer: 1,
      },
    ],
    "clase-2-2": [
      {
        prompt: "¿Qué muestra la consola?",
        code: 'const barrios = ["Bocagrande", "Manga", "Getsemaní"];\nconsole.log(barrios[1]);',
        options: ["Bocagrande", "Manga", "Getsemaní", "undefined"],
        answer: 1,
      },
      {
        prompt: "¿Qué método agrega un elemento al final de un arreglo?",
        options: ["add()", "push()", "insert()", "append()"],
        answer: 1,
      },
      {
        prompt: "¿Cómo se lee la propiedad nombre de este objeto?",
        code: 'const estudiante = { nombre: "Laura", nota: 4.2 };',
        options: [
          "estudiante[nombre]",
          "estudiante.nombre",
          "nombre.estudiante",
          "estudiante->nombre",
        ],
        answer: 1,
      },
      {
        prompt: "¿Qué devuelve [3, 5, 8].length?",
        options: ["2", "3", "8", "16"],
        answer: 1,
      },
    ],
    "clase-2-3": [
      {
        prompt: "¿Qué método selecciona el primer elemento que coincide con un selector?",
        options: ["getElement()", "querySelector()", "select()", "find()"],
        answer: 1,
      },
      {
        prompt: "¿Qué hace este código?",
        code: 'boton.addEventListener("click", () => {\n  titulo.textContent = "Listo";\n});',
        options: [
          "Cambia el título al hacer clic en el botón",
          "Borra el botón",
          "Recarga la página",
          "Crea un botón nuevo",
        ],
        answer: 0,
      },
      {
        prompt: "¿Qué significa DOM?",
        options: [
          "Un servidor de correo",
          "La representación de la página que JavaScript puede modificar",
          "Un tipo de variable",
          "Un formato de imagen",
        ],
        answer: 1,
      },
      {
        prompt: "¿Qué evento se dispara al enviar un formulario?",
        options: ["click", "submit", "change", "load"],
        answer: 1,
      },
    ],
  },
};

export function quizForLesson(courseSlug: string, lessonId: string): QuizQuestion[] {
  const questions = bank[courseSlug]?.[lessonId] ?? [];
  return questions.map((question, index) => ({ ...question, id: `${lessonId}-q${index + 1}` }));
}

export function quizDuration(questionCount: number, aiAllowed: boolean) {
  return questionCount * (aiAllowed ? quizTiming.withAi : quizTiming.withoutAi);
}
