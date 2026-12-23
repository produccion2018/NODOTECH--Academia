import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué es UX y qué es UI": {
    opening:
      "Una puerta con una manija preciosa de bronce. La halas. No abre. La halas más duro. Era de empujar. La manija es bonita; la experiencia, un golpe en el hombro.",
    demo: [
      [
        "Formulario hermoso, final horrible",
        'Lo lleno todo, catorce campos, y al final dice "sin cupos". Los colores están perfectos. El orden no.',
      ],
      [
        "Las dos etiquetas sobre cada captura",
        "Letra gris clarito: es interfaz. Pedir la cédula dos veces: es experiencia. Que no encuentre el botón: las dos.",
      ],
    ],
    realCase:
      "Un restaurante puede tener la carta mejor diseñada de la ciudad. Si nadie te toma el pedido en cuarenta minutos, no vuelves por la carta.",
    closing:
      "Experiencia es todo lo que te pasa; interfaz es lo que tocas. Y tú no eres el usuario, aunque también uses celular.",
    mistakes: [
      ['Creer que UX es "hacer pantallas"', "Mira también antes y después de la pantalla"],
      ["Evaluar por gusto", "Pregunta si la persona logró lo que quería"],
      ["Elegir un proyecto enorme", "Una tarea en menos de cinco pantallas"],
    ],
    practices: [
      "Anota lo que esperabas y lo que pasó",
      "Tapa los datos personales de tus capturas",
      "Escribe la dificultad antes que la solución",
    ],
    activity: {
      objective: "Mirar con ojo de diseño una experiencia que ya conoces.",
      minutes: 60,
      resources: ["Una aplicación o sitio que uses", "Libreta"],
      criteria: [
        "Hay cinco capturas sin datos personales",
        "Cada problema tiene clasificación",
        "La mejora dice qué dificultad quita",
      ],
      deliverable: "Diario con capturas, clasificación, mejora y proyecto elegido.",
      feedback:
        "Revisa tu mejora: si solo cambia el color o la forma, busca qué hacía difícil la tarea y vuelve a proponer.",
    },
    review: [
      [
        "¿Cuál de estos problemas es sobre todo de interfaz?",
        "Un texto gris que casi no se lee",
        "Pedir un trámite que no hace falta",
        "No avisar que se acabaron los cupos",
        "Repetir los datos en otra ventanilla",
      ],
      [
        "¿Qué se diseña cuando se diseña la experiencia?",
        "Todo lo que vive la persona al resolver su necesidad",
        "Solo los íconos",
        "El logotipo",
        "El código",
      ],
      {
        open: "¿Por qué se dice que no eres tu usuario?",
        expected:
          "Porque ya conoces el producto y sus atajos; otra persona tiene otra experiencia, contexto y necesidades.",
      },
    ],
    reviewMode: "practica",
  },
  "Entrevistas y observación": {
    opening:
      '"¿Usarías una app para pedir turno?" "¡Claro!" Gran entrevista. No aprendiste nada. Solo confirmaste que la gente es amable.',
    demo: [
      [
        "Preguntas tachadas y reescritas",
        '"¿Te gustaría?" sale. "Cuéntame la última vez que fuiste a cortarte el pelo" entra. La memoria miente menos que los planes.',
      ],
      [
        "Una nota, una idea",
        '"Llama tres veces porque no contestan." La pego junto a otras dos parecidas. Tres notas juntas ya empiezan a hablar.',
      ],
    ],
    realCase:
      "Pregúntale a tu papá cuánto ve televisión y luego quédate un domingo en la sala. Las dos respuestas son sinceras. Solo una es cierta.",
    closing:
      "Pregunta por lo que pasó, calla cuatro segundos más de lo cómodo, observa y pide permiso. El hallazgo aparece al juntar notas.",
    mistakes: [
      ["Explicar tu idea al comenzar", "Guárdala; vienes a escuchar"],
      ["Llenar los silencios", "Espera, casi siempre sigue lo mejor"],
      ["Grabar sin avisar", "Pide consentimiento y explica para qué"],
    ],
    practices: [
      "Prueba el guion con una persona",
      "Anota frases textuales",
      "Usa códigos en vez de nombres",
    ],
    activity: {
      objective: "Descubrir cómo resuelve hoy la gente la situación de tu proyecto.",
      minutes: 180,
      resources: ["Guion de seis preguntas", "Cinco personas", "Notas adhesivas"],
      criteria: [
        "Ninguna pregunta vende la idea",
        "Hay al menos 25 notas",
        "Cada hallazgo muestra sus notas",
      ],
      deliverable: "Guion corregido, notas sin nombres y tres hallazgos.",
      feedback:
        "¿Qué te sorprendió? Si la respuesta es nada, revisa si tus preguntas ya traían la respuesta adentro.",
    },
    review: [
      [
        "¿Qué pregunta trae más información real?",
        "¿Cómo lo hiciste la última vez?",
        "¿Te gustaría algo mejor?",
        "¿Pagarías por esto?",
        "¿Verdad que es incómodo?",
      ],
      [
        "¿Qué se le explica a la persona antes de empezar?",
        "Para qué es, qué se guarda y que puede parar",
        "Tu solución completa",
        "Lo que esperas oír",
        "El precio",
      ],
      {
        open: "¿Qué te da la observación que no te da la entrevista?",
        expected:
          "Lo que la persona hace sin darse cuenta: atajos, dudas y soluciones caseras que no se le ocurre contar.",
      },
    ],
    reviewMode: "practica",
  },
  "Problema y objetivo del diseño": {
    opening:
      '"El problema es que no tienen una app." No. Ese es tu deseo disfrazado de problema. Vamos a quitarle el disfraz.',
    demo: [
      [
        "Enunciado que esconde la solución",
        'Tacho "necesita un botón de reserva". Escribo "necesita saber si alcanza a que lo atiendan antes de salir de casa". Ahora caben veinte ideas.',
      ],
      [
        "Matriz de valor y esfuerzo",
        "La idea que más me gusta quedó arriba a la derecha: mucho valor, muchísimo esfuerzo. Duele. La dejo para después.",
      ],
    ],
    realCase:
      'Le dices al médico "recéteme antibiótico" y él te pregunta qué te duele. Hizo bien. Tú llevaste la receta, no el síntoma.',
    closing:
      "Una frase con persona, necesidad y razón, ideas de sobra, una elegida y la señal de éxito escrita antes.",
    mistakes: [
      ["Meter la solución en la frase", "Pregunta qué intenta lograr la persona"],
      ["Quedarte con la primera idea", "Dibuja ocho aunque cuatro sean malas"],
      ["No decir qué queda por fuera", "Escribe tres cosas que no harás"],
    ],
    practices: [
      "Lee el problema a quien lo vive",
      "Apoya cada frase en notas",
      "Escoge criterios que se puedan ver u oír",
    ],
    activity: {
      objective: "Escribir el reto que guiará el resto de tu proyecto.",
      minutes: 80,
      resources: ["Tus tres hallazgos", "Ocho cuadros en una hoja"],
      criteria: [
        "El problema no nombra una solución",
        "Hay ocho ideas dibujadas",
        "Dos criterios de éxito observables",
      ],
      deliverable: "Problema, ocho bocetos, matriz, elección y alcance.",
      feedback:
        'Si quien entrevistaste dijo "sí, más o menos", pregúntale qué parte sobra. Esa palabra suya va en tu nueva versión.',
    },
    review: [
      [
        "¿Qué tres partes tiene un buen enunciado de problema?",
        "Persona, necesidad y por qué importa",
        "Color, letra y tamaño",
        "Precio, plazo y equipo",
        "Título, foto y botón",
      ],
      [
        '¿Para qué sirven las preguntas "¿cómo podríamos…?"?',
        "Para abrir varias soluciones posibles",
        "Para asignar tareas",
        "Para cerrar el proyecto",
        "Para evaluar al equipo",
      ],
      {
        open: "¿Por qué definir lo que queda fuera de alcance?",
        expected: "Porque protege el tiempo y evita que el proyecto crezca hasta no terminarse.",
      },
    ],
    reviewMode: "practica",
  },
  "Flujos y arquitectura de información": {
    opening:
      "El turno no empieza cuando abres la aplicación. Empieza cuando te miras al espejo y dices: ya no me aguanto este pelo.",
    demo: [
      [
        "Flujo con un rombo",
        "¿Hay turno? Sí, sigo. No... ¿y aquí qué? Si esa flecha no va a ninguna parte, dejé a alguien plantado.",
      ],
      [
        "Tarjetas agrupadas por tres personas",
        'Yo puse "Gestión de servicios". Ellas escribieron "Cortes". Ganan ellas.',
      ],
    ],
    realCase:
      "En tu casa las velas están en el cajón de la cocina. Para ti es obvio. Mira a una visita buscándolas en un apagón.",
    closing:
      "Dibuja el recorrido completo, dale salida a lo que falla, quita pasos y nombra las cosas como la gente.",
    mistakes: [
      ["Dibujar solo el camino feliz", "Incluye al menos cuatro tropiezos"],
      ["Organizar el menú según las áreas de la empresa", "Agrupa como lo haría quien busca"],
      ['Pedir datos "por si acaso"', "Si nadie los usa, fuera"],
    ],
    practices: [
      "Marca los pasos fuera de la pantalla",
      "Da siempre una forma de volver",
      "Usa palabras de las entrevistas",
    ],
    activity: {
      objective: "Definir el camino y la organización de tu producto antes de dibujarlo.",
      minutes: 100,
      resources: ["Papel o FigJam", "De 12 a 20 tarjetas", "Tres personas"],
      criteria: [
        "Hay dos decisiones y cuatro salidas de error",
        "Dos pasos se eliminaron con razón",
        "El mapa usa nombres de los participantes",
      ],
      deliverable: "Flujo, fotos de las tarjetas, coincidencias y mapa.",
      feedback:
        "Busca la tarjeta que cada persona puso en un lugar distinto. Esa es la que necesita otro nombre o dos entradas.",
    },
    review: [
      [
        "¿Qué es la arquitectura de información?",
        "Cómo se organiza y nombra el contenido para encontrarlo",
        "El plano del servidor",
        "El tamaño de letra",
        "La lista de precios",
      ],
      [
        "¿Qué debe tener un camino que sale mal?",
        "Una explicación y una salida posible",
        "Una pantalla en blanco",
        "Un código secreto",
        "Nada, porque es raro",
      ],
      {
        open: "¿Por qué incluir en el flujo pasos que ocurren fuera de la pantalla?",
        expected:
          "Porque la persona los vive como parte de la misma experiencia y suelen explicar por qué algo falla.",
      },
    ],
    reviewMode: "practica",
  },
  "Wireframes en papel y en Figma": {
    opening:
      "Dibuja una pantalla en un minuto. ¿Te quedó fea? Perfecto. Ahora puedes botarla sin llorar. Prueba a botar algo que te costó ocho horas.",
    demo: [
      [
        "Seis cuadros, seis minutos",
        "Las dos primeras son lo que ya había visto. En la cuarta aparece algo mío. Por eso no paro en la primera.",
      ],
      [
        "Nombre larguísimo en la tarjeta",
        'Escribo "María Fernanda Villalobos de la Hoz". El botón se fue de paseo. Con "Ana" todo se veía divino.',
      ],
    ],
    realCase:
      "Quien construye una casa mueve paredes en el plano con un borrador. En la obra, las mueve con una maceta.",
    closing:
      "Papel para pensar rápido, Figma para ordenar, grises para no discutir colores y textos de verdad para no engañarte.",
    mistakes: [
      ["Abrir Figma sin haber dibujado", "Empieza con seis bocetos"],
      ["Usar lorem ipsum", "Escribe el texto real, aunque sea provisional"],
      ["Diseñar solo la pantalla llena", "Haz también vacío y error"],
    ],
    practices: [
      "Pon la acción principal cerca del pulgar",
      "Nombra las capas",
      "Convierte en componente lo que se repite",
    ],
    activity: {
      objective: "Pasar de un flujo a pantallas ordenadas y con contenido real.",
      minutes: 120,
      resources: ["Papel", "Figma o papel cuadriculado"],
      criteria: [
        "Seis alternativas distintas",
        "Un componente usado tres veces",
        "Existen estado vacío y de error",
      ],
      deliverable: "Fotos de bocetos y wireframes en modo lectura.",
      feedback:
        'Mira tu estado vacío. Si solo dice "no hay datos", agrega qué puede hacer la persona a continuación.',
    },
    review: [
      [
        "¿Qué es un wireframe?",
        "Un esquema de la pantalla con estructura y contenido, sin acabado visual",
        "La versión final",
        "Un cable",
        "Una animación",
      ],
      [
        "¿Para qué sirve convertir una pieza en componente?",
        "Para cambiarla una vez y que cambie en todas partes",
        "Para bloquearla",
        "Para que pese menos",
        "Para darle color",
      ],
      {
        open: "¿Por qué hacer varias alternativas antes de escoger?",
        expected:
          "Porque la primera suele repetir lo conocido y al comparar aparecen soluciones mejores.",
      },
    ],
    reviewMode: "practica",
  },
  "Tipografía, color y espaciado": {
    opening:
      "Nueve tamaños de letra, cinco azules casi iguales y espacios de 13, 17 y 22. Nadie sabe qué está mal. Todos sienten que algo está mal.",
    demo: [
      [
        "Los cinco azules lado a lado",
        '¿Cuál es el del botón? Ni yo sé. Dejo uno y le doy un trabajo: "acción". Si algo es azul, se toca.',
      ],
      [
        "Quito la línea y agrego aire",
        "Dos bloques pegados y una raya para separarlos. Borro la raya, subo el espacio a 32. Mejor. Y con menos cosas.",
      ],
    ],
    realCase:
      "En una orquesta de salsa cada instrumento tiene su papel. Si todos hacen solo al tiempo, no se oye mejor: se oye más duro.",
    closing:
      "Pocos tamaños, colores con oficio, una escala de espacio y todos los estados del botón. Y mide el contraste, no lo adivines.",
    mistakes: [
      ["Usar el color de acción para adornar", "Resérvalo para lo que se toca"],
      ['Confiar en que "sí se lee"', "Mide y anota el contraste"],
      ["Justificar el texto en el celular", "Alinéalo a la izquierda"],
    ],
    practices: [
      "Escribe la función junto a cada color",
      "Mira el diseño en un celular al sol",
      "Prueba el foco del teclado",
    ],
    activity: {
      objective: "Construir y aplicar un sistema visual pequeño.",
      minutes: 120,
      resources: ["Figma", "Un verificador de contraste"],
      criteria: [
        "Máximo seis colores con función",
        "Contrastes medidos y anotados",
        "Tres decisiones justificadas con la tarea",
      ],
      deliverable: 'Página "Sistema", wireframes aplicados y antes y después.',
      feedback:
        'Lee tus tres justificaciones. Tacha "moderno", "limpio" y "agradable". ¿Queda alguna razón? Con esa trabajas.',
    },
    review: [
      [
        "¿Qué es una escala de espacio?",
        "Un grupo corto de medidas que se repite en todo el diseño",
        "Una regla de madera",
        "El zoom",
        "El ancho de la pantalla",
      ],
      [
        "¿Qué debe decir la ficha de un color?",
        "Para qué se usa",
        "Quién lo inventó",
        "En qué año se puso de moda",
        "Su precio",
      ],
      {
        open: "¿Por qué pocos tamaños de letra funcionan mejor que muchos?",
        expected:
          "Porque cada tamaño comunica un nivel claro y la persona reconoce rápido qué es título y qué es texto.",
      },
    ],
    reviewMode: "practica",
  },
  "Prototipo navegable": {
    opening:
      "Tu prototipo tiene treinta pantallas y ninguna pregunta. Entonces no es un prototipo: es una colección. ¿Qué quieres averiguar?",
    demo: [
      [
        "Tabla de conexiones",
        '"Toco el turno de las 3, voy a confirmar." "Toco atrás, vuelvo a la lista." La escribo primero; conectar después es mecánico.',
      ],
      [
        "Hora elegida, hora confirmada",
        "Elegí 12:30, dice 3:00. En la prueba, la persona hablará de ese error y no de mi diseño. Lo arreglo ya.",
      ],
    ],
    realCase:
      "En el teatro, la pared de atrás es de cartón y nadie se queja. Pero si el actor va a abrir la puerta, esa puerta tiene que abrir.",
    closing:
      "Una pregunta, solo las pantallas que la responden, regresos, un camino que falla y datos coherentes.",
    mistakes: [
      ["Conectar todo", "Conecta lo que la tarea necesita"],
      ["Olvidar el botón de volver", "Prueba cada pantalla hacia adelante y hacia atrás"],
      ["Enviar un enlace que pide permiso", "Ábrelo antes en una ventana privada"],
    ],
    practices: [
      "Usa nombres y precios creíbles",
      "Simula la espera",
      "Haz una lista de lo que no funciona",
    ],
    activity: {
      objective: "Dejar listo un prototipo que responda una pregunta.",
      minutes: 100,
      resources: ["Figma o pantallas en papel", "Tu celular", "Una persona"],
      criteria: [
        "La pregunta está escrita",
        "Funcionan ida, regreso y un error",
        "Los datos coinciden en todas las pantallas",
      ],
      deliverable: "Enlace en modo lectura, tabla y lista de límites.",
      feedback:
        "Lee la pregunta y recorre el prototipo. ¿Alguna pantalla no ayuda a contestarla? Quítala antes de probar.",
    },
    review: [
      [
        "¿Qué es un prototipo?",
        "Una simulación para aprender antes de construir",
        "El producto terminado",
        "Un informe",
        "Una copia de seguridad",
      ],
      [
        "¿Qué se revisa antes de compartir el enlace?",
        "Que otra persona pueda abrirlo en modo lectura",
        "Que tenga música",
        "Que pese mucho",
        "Que incluya tu clave",
      ],
      {
        open: "¿Por qué los datos falsos deben ser creíbles y coherentes?",
        expected:
          "Porque una contradicción distrae a la persona y daña lo que quieres averiguar con la prueba.",
      },
    ],
    reviewMode: "practica",
  },
  "Prueba de usabilidad con cinco personas": {
    opening:
      'La persona lleva veinte segundos mirando la pantalla. El botón está ahí. Tú quieres gritar "¡ahí!". Muérdete la lengua. Esos veinte segundos valen oro.',
    demo: [
      [
        "Tarea convertida en situación",
        'No digo "toca reservar". Digo "el sábado tienes un matrimonio y quieres cortarte antes". Y me callo.',
      ],
      [
        "Tabla con severidad",
        "Tres creyeron tener turno y no tenían. Eso va de primero. Que a una no le gustó el verde, va de último.",
      ],
    ],
    realCase:
      "Cuando enseñas a un niño a amarrarse los zapatos y se los amarras tú, salen rápido de la casa. Y mañana no sabe.",
    closing:
      "Situaciones, silencio, notas de lo que hacen y problemas ordenados por gravedad. No pruebas a la persona: pruebas tu diseño.",
    mistakes: [
      ["Usar en la tarea la misma palabra del botón", "Describe la situación"],
      ["Ayudar cuando dudan", 'Devuelve la pregunta: "¿tú qué harías?"'],
      ["Reportar porcentajes con cinco personas", 'Di "tres de cinco"'],
    ],
    practices: [
      "Haz un piloto",
      "Aclara que no es un examen",
      "Corrige lo grave antes que lo vistoso",
    ],
    activity: {
      objective: "Observar a personas reales y corregir lo que de verdad estorba.",
      minutes: 240,
      resources: ["Prototipo", "Guion y consentimiento", "Cinco personas"],
      criteria: [
        "Las tareas no dan pistas",
        "Hay registro por participante con código",
        "Los tres cambios vienen de lo observado",
      ],
      deliverable: "Guion, tabla de problemas y antes y después.",
      feedback:
        "Vuelve a lo que habrías jurado que era claro. ¿Qué sabías tú que la persona no? Escríbelo; te va a volver a pasar.",
    },
    review: [
      [
        "¿Qué se anota durante una prueba de usabilidad?",
        "Lo que la persona hace, dice y dónde duda",
        "Solo si le gustó",
        "Su opinión del logotipo",
        "Tu explicación",
      ],
      [
        "¿Qué pesa al ordenar los problemas encontrados?",
        "Qué tanto impiden la tarea y a cuántas personas",
        "El color de la pantalla",
        "Quién los dijo",
        "La facilidad de dibujarlos",
      ],
      {
        open: "¿Para qué sirve una prueba piloto?",
        expected:
          "Para descubrir tareas confusas, fallas del prototipo o tiempos malos antes de usar las sesiones reales.",
      },
    ],
    reviewMode: "practica",
  },
  "Accesibilidad básica": {
    opening:
      "Ponte un guante en una mano, sal al sol y trata de pagar un recibo en el celular. Bienvenido. Así de cerca queda la accesibilidad.",
    demo: [
      [
        "Campo sin etiqueta",
        'El ejemplo gris dice "tu nombre". Escribo una letra y desaparece. ¿Qué pedía? Para un lector de pantalla quizá nunca estuvo.',
      ],
      [
        "Mensaje de error con salida",
        '"Dato inválido" no ayuda a nadie. "Falta el número: escribe los 10 dígitos del celular", sí.',
      ],
    ],
    realCase:
      "La rampa de la esquina se hizo para sillas de ruedas. Fíjate quién la usa: coches de bebé, maletas y el de los domicilios.",
    closing:
      "Que se perciba, se pueda operar, se entienda y funcione con distintas ayudas. Con eso cierras tu primer caso de diseño.",
    mistakes: [
      ["Avisar solo con color", "Suma texto o ícono"],
      ["Dejar la accesibilidad para el final", "Revísala en cada pantalla"],
      ["Confiar solo en una herramienta", "Prueba con teclado y lector de pantalla"],
    ],
    practices: [
      "Agranda la letra del celular y vuelve a mirar",
      "Pon etiqueta visible en cada campo",
      "Da áreas de toque amplias",
    ],
    activity: {
      objective: "Corregir barreras y presentar el proyecto del curso.",
      minutes: 360,
      resources: ["Prototipo y resultados de la prueba", "Lector de pantalla del celular"],
      criteria: [
        "Cuatro problemas de accesibilidad corregidos",
        "El caso muestra evidencia y límites",
        "No se atribuyen resultados sin medir",
      ],
      deliverable: "Prototipo, caso de estudio y presentación de cinco minutos.",
      feedback:
        "Cierra los ojos y recorre tu pantalla principal con el lector. Lo que no se entienda ahí es tu próxima corrección.",
    },
    review: [
      [
        "¿Qué hace un lector de pantalla?",
        "Lee en voz alta lo que hay en la interfaz",
        "Agranda las fotos",
        "Cambia el idioma",
        "Limpia la pantalla",
      ],
      [
        "¿Cuáles son los cuatro principios de accesibilidad web?",
        "Perceptible, operable, comprensible y robusto",
        "Rápido, bonito, barato y nuevo",
        "Claro, oscuro, grande y pequeño",
        "Texto, foto, audio y video",
      ],
      {
        open: "¿A quién beneficia la accesibilidad además de a personas con discapacidad?",
        expected:
          "A cualquiera en una situación difícil: con sol, con una mano ocupada, con mala conexión, cansado o con más edad.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
