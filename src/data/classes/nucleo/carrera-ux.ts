import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Jerarquía, alineación y contraste": {
    what: [
      "¿Qué es la jerarquía visual?",
      "Es el orden en que los ojos recorren una pantalla, creado con tamaño, contraste y espacio.",
    ],
    how: [
      "¿Cómo se crea?",
      "Decide qué va primero",
      "Dale más tamaño o contraste",
      "Acerca lo relacionado",
      "Alinea todo a la misma línea",
    ],
    why: [
      "¿Por qué no resaltar todo?",
      "Porque cinco cosas en grande compiten entre sí, y nadie sabe por dónde empezar.",
    ],
  },
  "Componentes y estados de una interfaz": {
    what: [
      "¿Qué es un estado?",
      "Es cada forma en que se ve un componente: normal, enfocado, cargando, con error o desactivado.",
    ],
    how: [
      "¿Cómo se diseña un botón completo?",
      "Dibuja el estado normal",
      "Agrega foco, espera y error",
      "Escribe qué dice en cada uno",
      "Muestra que la acción se recibió",
    ],
    why: [
      "¿Por qué diseñarlos todos?",
      "Porque si al presionar no pasa nada visible, la persona presiona otra vez y paga dos veces.",
    ],
  },
  "Personas basadas en evidencia": {
    what: [
      "¿Qué es una persona en UX?",
      "Es un resumen de cómo se comporta un grupo real de usuarios, basado en investigación.",
    ],
    how: [
      "¿Cómo se crea?",
      "Junta tus entrevistas",
      "Busca comportamientos que se repiten",
      "Escribe metas y dificultades",
      "Úsala para decidir",
    ],
    why: [
      "¿Por qué no llenarla de datos bonitos?",
      "Porque saber que le gusta el café no decide nada. Saber que lo hace con una mano ocupada, sí.",
    ],
  },
  "Mapa del recorrido del usuario": {
    what: [
      "¿Qué es un mapa de recorrido?",
      "Es la historia paso a paso de lo que alguien hace, piensa y siente al usar un servicio.",
    ],
    how: [
      "¿Cómo se dibuja?",
      "Elige una persona y una meta",
      "Escribe los pasos, también fuera de la app",
      "Marca dónde sufre",
      "Convierte eso en oportunidades",
    ],
    why: [
      "¿Por qué mirar fuera de la pantalla?",
      "Porque el problema puede estar en la fila o en la llamada, y ninguna pantalla nueva lo arregla.",
    ],
  },
  "Diseñar para varias pantallas": {
    what: [
      "¿Qué es diseñar para varias pantallas?",
      "Es decidir qué cambia de lugar, qué se esconde y qué crece según el espacio disponible.",
    ],
    how: [
      "¿Cómo se hace?",
      "Ordena el contenido por importancia",
      "Diseña el celular",
      "Amplía cuando sobre espacio",
      "Anota la regla de cada cambio",
    ],
    why: [
      "¿Por qué pensar en el pulgar?",
      "Porque el celular se usa con una mano, y un botón arriba y pequeño queda lejos y se falla.",
    ],
  },
  "Tipografía para pantallas": {
    what: [
      "¿Qué hace legible un texto en pantalla?",
      "Un tamaño cómodo, renglones con aire y líneas que no sean demasiado largas.",
    ],
    how: [
      "¿Cómo se elige la tipografía?",
      "Prueba con tildes, eñes y números",
      "Define pocos tamaños",
      "Ajusta el interlineado",
      "Revisa la licencia y el peso",
    ],
    why: [
      "¿Por qué no usar cinco letras distintas?",
      "Porque cada una tarda en cargar y le quita a la persona la pista de qué es título y qué es texto.",
    ],
  },
  "Color en interfaces": {
    what: [
      "¿Qué es un color semántico?",
      "Es un color con un trabajo fijo, como el rojo para error o el verde para listo.",
    ],
    how: [
      "¿Cómo se arma la paleta?",
      "Elige un color principal",
      "Agrega grises",
      "Asigna los de estado",
      "Mide el contraste, también en modo oscuro",
    ],
    why: [
      "¿Por qué no comunicar solo con color?",
      "Porque cerca de uno de cada doce hombres no distingue bien rojo y verde. Agrega un ícono o una palabra.",
    ],
  },
  "Sistemas de diseño": {
    what: [
      "¿Qué es un sistema de diseño?",
      "Es el conjunto de decisiones, piezas y reglas que un equipo comparte para diseñar igual.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Haz inventario de lo que existe",
      "Unifica colores y espacios en tokens",
      "Documenta cuándo usar cada pieza",
      "Decide quién aprueba cambios",
    ],
    why: [
      "¿Por qué no empezar de cero?",
      "Porque el sistema debe resolver lo que ya usan. Uno perfecto que nadie adopta es un archivo más.",
    ],
  },
  "Figma: auto layout, componentes y entrega": {
    what: [
      "¿Qué es auto layout?",
      "Es una función de Figma que acomoda los elementos sola cuando cambia el texto o el tamaño.",
    ],
    how: [
      "¿Cómo se trabaja?",
      "Aplica auto layout al marco",
      "Convierte en componente lo repetido",
      "Usa variables de color y espacio",
      "Prepara la página de entrega",
    ],
    why: [
      "¿Por qué usarlo?",
      "Porque cambias «Pagar» por «Continuar con el pago» y no tienes que mover doce cosas a mano.",
    ],
  },
  "Contar tu caso de diseño": {
    what: [
      "¿Qué es un caso de estudio?",
      "Es la historia de un proyecto: el problema, lo que decidiste, por qué y qué pasó.",
    ],
    how: [
      "¿Cómo se cuenta?",
      "Empieza por el problema",
      "Muestra dos decisiones clave",
      "Enseña lo que descartaste",
      "Di el resultado y lo pendiente",
    ],
    why: [
      "¿Por qué mostrar los errores?",
      "Porque quien contrata quiere ver cómo piensas, y una historia sin tropiezos no se la cree nadie.",
    ],
  },
  "Usabilidad: que se pueda usar sin pensar": {
    what: [
      "¿Qué es la usabilidad?",
      "Es qué tan fácil logra alguien lo que vino a hacer, sin instrucciones ni errores.",
    ],
    how: [
      "¿Cómo se revisa?",
      "Recorre la tarea",
      "Compara con las heurísticas",
      "Anota el problema y dónde ocurre",
      "Califica su gravedad",
    ],
    why: [
      "¿Por qué no reemplaza probar con gente?",
      "Porque un experto encuentra lo evidente, pero solo un usuario real muestra lo que no imaginaste.",
    ],
  },
  "Diseño centrado en las personas": {
    what: [
      "¿Qué es diseñar centrado en las personas?",
      "Es partir de lo que la gente necesita, incluirla en el proceso y volver a ella para comprobar.",
    ],
    how: [
      "¿Cómo se hace?",
      "Observa dónde y cómo lo usan",
      "Define qué necesitan",
      "Crea una solución",
      "Evalúa con ellas y repite",
    ],
    why: [
      "¿Por qué repetir el ciclo?",
      "Porque la primera versión se basa en lo que entendiste, y siempre entendiste algo mal.",
    ],
  },
  "Grillas y espaciado": {
    what: [
      "¿Qué es una grilla?",
      "Es una estructura invisible de columnas y márgenes que ordena todo lo que pones en la pantalla.",
    ],
    how: [
      "¿Cómo se usa?",
      "Define columnas y márgenes",
      "Elige una escala, como 4, 8, 16 y 24",
      "Acerca lo que va junto",
      "Separa lo que no",
    ],
    why: [
      "¿Por qué usar una escala?",
      "Porque dejas de discutir si son 13 o 15 píxeles, y todas las pantallas respiran igual.",
    ],
  },
  "Entrega a desarrollo (handoff)": {
    what: [
      "¿Qué es el handoff?",
      "Es entregar el diseño a desarrollo con todo lo necesario para construirlo sin adivinar.",
    ],
    how: [
      "¿Cómo se prepara?",
      "Limpia y nombra el archivo",
      "Muestra todos los estados",
      "Escribe las reglas",
      "Revisen juntos lo construido",
    ],
    why: [
      "¿Por qué conversar si ya está el archivo?",
      "Porque el archivo muestra cómo se ve. La conversación aclara qué pasa cuando algo falla.",
    ],
  },
};

export default cores;
