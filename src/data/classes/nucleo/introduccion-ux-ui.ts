import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué es UX y qué es UI": {
    what: [
      "¿Qué son UX y UI?",
      "UX es la experiencia completa de quien usa algo. UI es la parte que ve y toca.",
    ],
    how: [
      "¿Cómo se trabaja?",
      "Entiende a la persona",
      "Define el problema",
      "Dibuja y prueba",
      "Cuida la interfaz al final",
    ],
    why: [
      "¿Por qué no son lo mismo?",
      "Porque una pantalla hermosa puede hacerte perder el turno. Bonito y fácil se diseñan los dos.",
    ],
  },
  "Entrevistas y observación": {
    what: [
      "¿Qué es una entrevista de investigación?",
      "Es una conversación para entender qué hace la persona y qué le cuesta, no para venderle tu idea.",
    ],
    how: [
      "¿Cómo se hace?",
      "Pide permiso",
      "Pregunta por la última vez que lo hizo",
      "Escucha y no sugieras",
      "Agrupa lo que se repite",
    ],
    why: [
      "¿Por qué no preguntar «¿lo usarías?»?",
      "Porque la gente dice que sí por amable. Lo que ya hizo dice más que lo que promete.",
    ],
  },
  "Problema y objetivo del diseño": {
    what: [
      "¿Qué es el enunciado del problema?",
      "Es una frase que dice quién tiene el problema, qué necesita y por qué hoy no lo logra.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Nombra a la persona",
      "Di qué intenta hacer",
      "Explica qué se lo impide",
      "Define cómo sabrás que mejoró",
    ],
    why: [
      "¿Por qué antes de diseñar?",
      "Porque si el problema está mal escrito, vas a resolver muy bien algo que a nadie le duele.",
    ],
  },
  "Flujos y arquitectura de información": {
    what: [
      "¿Qué es un flujo de usuario?",
      "Es el camino de pantallas y decisiones que sigue alguien para lograr una tarea.",
    ],
    how: [
      "¿Cómo se dibuja?",
      "Marca inicio y final",
      "Escribe cada paso",
      "Agrega los caminos de error",
      "Ordena el menú con tarjetas",
    ],
    why: [
      "¿Por qué antes de las pantallas?",
      "Porque descubres pasos de más y callejones sin salida cuando todavía son flechas en un papel.",
    ],
  },
  "Wireframes en papel y en Figma": {
    what: [
      "¿Qué es un wireframe?",
      "Es el plano de una pantalla: qué va y dónde, sin colores ni detalles.",
    ],
    how: [
      "¿Cómo se hace?",
      "Dibuja tres versiones en papel",
      "Elige una y compártela",
      "Pásala a Figma",
      "Usa textos reales",
    ],
    why: [
      "¿Por qué hacerlo feo a propósito?",
      "Porque si se ve terminado, la gente opina del color. Un boceto invita a hablar de lo que falta.",
    ],
  },
  "Tipografía, color y espaciado": {
    what: [
      "¿Qué comunican la letra, el color y el espacio?",
      "Qué es importante, qué va junto y qué se puede tocar, antes de leer una palabra.",
    ],
    how: [
      "¿Cómo se definen?",
      "Elige pocos tamaños de letra",
      "Dale una función a cada color",
      "Usa una escala de espacios",
      "Diseña los estados",
    ],
    why: [
      "¿Por qué usar un sistema?",
      "Porque decides una vez. Sin él, cada pantalla termina con un gris y un margen distintos.",
    ],
  },
  "Prototipo navegable": {
    what: ["¿Qué es un prototipo?", "Es una simulación que se puede recorrer, sin programar nada."],
    how: [
      "¿Cómo se arma?",
      "Elige una sola tarea",
      "Conecta las pantallas",
      "Agrega el error y el regreso",
      "Recórrelo antes de mostrarlo",
    ],
    why: [
      "¿Por qué hacerlo?",
      "Porque descubres en una tarde lo que en código tardarías semanas en corregir.",
    ],
  },
  "Prueba de usabilidad con cinco personas": {
    what: [
      "¿Qué es una prueba de usabilidad?",
      "Es ver a una persona intentar una tarea real con tu diseño, sin ayudarla.",
    ],
    how: [
      "¿Cómo se hace?",
      "Escribe tareas, no instrucciones",
      "Pide que piense en voz alta",
      "Cállate y anota",
      "Ordena los problemas por gravedad",
    ],
    why: [
      "¿Por qué solo cinco personas?",
      "Porque los problemas grandes se repiten pronto. Conviene corregir y probar otra vez con otras cinco.",
    ],
  },
  "Accesibilidad básica": {
    what: [
      "¿Qué es la accesibilidad?",
      "Es que cualquier persona pueda usar tu diseño, también si no ve bien, no oye o no usa el ratón.",
    ],
    how: [
      "¿Cómo se revisa?",
      "Recórrelo solo con el teclado",
      "Mide el contraste",
      "Pon texto a las imágenes",
      "Escribe errores que se entiendan",
    ],
    why: [
      "¿Por qué nos sirve a todos?",
      "Porque el contraste que ayuda a quien ve poco también te ayuda a ti con el sol en la pantalla.",
    ],
  },
};

export default cores;
