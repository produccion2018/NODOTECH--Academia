import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "lapiz",
    hello:
      "Vas a diseñar una app sencilla empezando por donde casi nadie empieza: escuchando a quien la va a usar.",
    hook: [
      "No eres tu usuario",
      "Lo que para ti es evidente, para otra persona es un laberinto. Diseñar es descubrir esa diferencia a tiempo, cuando corregir cuesta un borrador y no un mes.",
    ],
    firstWeek: [
      "Elige un problema pequeño que tenga gente que conoces",
      "Observa a alguien pedir una cita o pagar un servicio desde el celular, sin ayudarle",
      "Anota en qué momento dudó",
      "Consigue tres personas que tengan ese problema",
    ],
    ai: "La IA puede ordenar tus notas o proponer textos de botones. No puede reemplazar una entrevista: si te inventa usuarios, diseñarás para nadie.",
    doubts: [
      ["¿Tengo que saber dibujar?", "Con cuadros, líneas y letra clara alcanza"],
      ["¿Figma se paga?", "El plan gratuito basta para el curso"],
      ["¿Voy a programar?", "No. Entregas un prototipo que se recorre como si fuera la app"],
    ],
    closing:
      "Guarda una hoja en blanco para la primera clase: vas a separar lo que se ve de lo que se vive al usar un producto.",
  },
  intro: {
    photo: "pizarra",
    lead: "UX se ocupa de que algo sirva y se entienda. UI, de cómo se ve y responde. Aquí trabajas las dos.",
    ideas: [
      [
        "El recorrido del curso",
        {
          kind: "flujo",
          steps: ["Escuchar", "Definir el problema", "Dibujar", "Prototipar", "Probar", "Corregir"],
        },
        "Las flechas también van hacia atrás: probar suele devolverte al dibujo.",
      ],
      [
        "Lo mismo, bien y mal resuelto",
        {
          kind: "comparacion",
          columns: [
            {
              title: "Cuesta",
              items: ["«Error 402»", "El botón cambia de lugar", "Borra lo escrito"],
            },
            {
              title: "Ayuda",
              items: [
                "«La tarjeta venció. Prueba con otra»",
                "Siempre en el mismo sitio",
                "Conserva lo escrito",
              ],
            },
          ],
        },
      ],
    ],
    tools: [
      ["Papel y marcador", "Las primeras ideas, rápidas y descartables"],
      ["Figma", "Pantallas y prototipo navegable"],
      ["Grabadora con permiso", "Entrevistas y pruebas"],
    ],
    closing:
      "Escoge un problema que puedas observar esta semana. Una app para astronautas suena bien, pero no vas a poder entrevistar a ninguno.",
  },
  project: {
    brief:
      "Diseñas el prototipo navegable de una app sencilla para un problema real y lo pruebas con personas. Lo más valioso de la entrega no es la primera versión: es la segunda y las razones del cambio.",
    requirements: [
      "Problema escrito a partir de al menos tres entrevistas",
      "Flujo principal de inicio a fin, con un caso de error",
      "Bocetos en papel antes de la versión digital",
      "Entre seis y diez pantallas conectadas",
      "Contraste suficiente y botones fáciles de tocar",
      "Prueba con cinco personas y tres cambios que hayan nacido de ella",
    ],
    deliverables: [
      "Enlace al prototipo",
      "Hallazgos de la prueba con evidencia y sin nombres",
      "Comparación antes y después de los tres cambios",
    ],
    criteria: [
      "Se puede completar la tarea principal sin explicación",
      "Cada decisión remite a algo observado",
      "El caso de error ayuda a seguir",
      "Los cambios resuelven lo que encontró la prueba",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Problema, flujo y bocetos",
      objective: "Validar la idea en papel, cuando cambiarla es barato.",
      steps: [
        "Resume las entrevistas en tres hallazgos con una cita cada uno.",
        "Escribe el problema en una frase: quién, qué intenta y qué se lo impide.",
        "Dibuja el flujo principal con su punto de decisión y su error.",
        "Haz los bocetos de cada pantalla y pásalos a grises en Figma.",
      ],
      deliverable: "Hallazgos, problema, flujo y bocetos en un solo documento",
      criteria: [
        "El problema no menciona la solución",
        "El flujo tiene inicio, fin y error",
        "Los bocetos cubren todos los pasos",
      ],
      feedback:
        "Si tu problema empieza con «falta una app que…», todavía describe una solución. Reescríbelo con lo que la persona intenta lograr y revisa si los bocetos siguen teniendo sentido.",
      days: 18,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "biblioteca",
      lead: "Entrevistas, observas y conviertes tus notas en un problema que vale la pena resolver.",
      why: [
        "Una buena solución al problema equivocado",
        "Es el fracaso más común y el más caro. Tres conversaciones de veinte minutos suelen alcanzar para evitarlo.",
      ],
      ideas: [
        [
          "Pregunta por lo que pasó",
          {
            kind: "tabla",
            headers: ["En vez de", "Pregunta"],
            rows: [
              ["¿Usarías una app para esto?", "¿Cómo lo resolviste la última vez?"],
              ["¿Es difícil?", "Muéstrame cómo lo haces"],
              ["¿Te gustaría más rápido?", "¿Qué fue lo que más tardó?"],
            ],
          },
        ],
        [
          "De la nota al problema",
          {
            kind: "flujo",
            steps: ["Citas textuales", "Grupos parecidos", "Patrón", "Problema en una frase"],
          },
        ],
      ],
      before: ["Elegiste un problema que puedes observar", "Hay tres personas dispuestas a hablar"],
      project: "Haces las entrevistas y escribes el problema que tu app va a resolver.",
      check: [
        "¿Qué hizo la gente que contradice lo que dijo?",
        "¿Tu problema menciona alguna pantalla? No debería",
        "¿A quién decides no diseñarle?",
      ],
      guide: {
        title: "Escuchar antes de dibujar",
        objective: "encontrar un problema con evidencia.",
        minutes: 120,
        needs: ["Guion de cinco preguntas", "Autorización para grabar o tomar notas"],
        steps: [
          "Escribe cinco preguntas sobre la última vez que ocurrió el problema.",
          "Entrevista a tres personas. Cuando callen, espera cinco segundos antes de seguir.",
          "Copia cada idea en un papelito distinto.",
          "Agrúpalos sin decidir de antemano los nombres de los grupos.",
          "Escribe el problema y léeselo a una de las personas: ¿se reconoce?",
        ],
        deliverable: "Grupos con sus citas y el problema en una frase",
        criteria: [
          "Las citas son textuales y anónimas",
          "El problema tiene persona, intención y obstáculo",
          "Al menos dos personas lo comparten",
        ],
        feedback:
          "Si las respuestas fueron cortas, tus preguntas se podían contestar con sí o no. Cámbialas por «cuéntame» y «muéstrame».",
      },
    },
    "modulo-2": {
      photo: "plano",
      lead: "Ordenas el recorrido, lo dibujas en gris y al final eliges letra y color.",
      why: [
        "El color llega de último por una razón",
        "Si muestras una pantalla bonita, te hablarán del tono de azul. Si muestras un boceto, te dirán que falta un paso.",
      ],
      ideas: [
        [
          "Un flujo con su tropiezo",
          {
            kind: "flujo",
            steps: [
              "Elige servicio",
              "Elige hora",
              "¿Sigue libre?",
              "Sí: confirma",
              "No: ofrece la más cercana",
            ],
          },
          "Diseñar la parte del «no» es lo que distingue a un producto cuidado.",
        ],
        [
          "Tres decisiones visuales",
          {
            kind: "tabla",
            headers: ["Decisión", "Punto de partida"],
            rows: [
              ["Letra", "Una familia, 16 px para leer"],
              ["Espacio", "Múltiplos de 8"],
              ["Color", "Uno para la acción principal y grises"],
            ],
          },
        ],
      ],
      before: ["Tu problema tiene evidencia", "Creaste tu cuenta de Figma"],
      project: "Dibujas el flujo y las pantallas en papel y en gris. Es la preentrega.",
      check: [
        "¿Cuántos toques lleva completar la tarea?",
        "¿Qué ve la persona si no hay resultados?",
        "¿Qué elemento mira primero en cada pantalla?",
      ],
      guide: {
        title: "Ocho bocetos en ocho minutos",
        objective: "explorar opciones antes de casarte con la primera.",
        minutes: 90,
        steps: [
          "Escribe el flujo principal como una lista de pasos y marca dónde puede fallar.",
          "Dobla una hoja en ocho y dibuja ocho versiones de la pantalla más importante, un minuto por cada una.",
          "Elige lo mejor de dos y haz una versión más cuidada.",
          "Pásala a Figma solo con grises y texto real.",
          "Pídele a alguien que te diga qué tocaría. No le expliques.",
        ],
        deliverable: "Foto de los ocho bocetos y las pantallas en gris",
        criteria: [
          "Las ocho opciones son diferentes entre sí",
          "Los textos son reales",
          "El paso con error está dibujado",
        ],
        feedback:
          "Si te trabaste en el cuarto boceto, es normal: las primeras ideas son las obvias. Prueba cambiar el orden o quitar un elemento.",
      },
    },
    "modulo-3": {
      photo: "celular-web",
      lead: "Conectas las pantallas, se las das a cinco personas y te callas.",
      why: [
        "Cinco personas y un silencio incómodo",
        "Cuando alguien no encuentra el botón, todo tu cuerpo quiere señalarlo. No lo hagas: ese silencio es el dato que viniste a buscar.",
      ],
      ideas: [
        [
          "Una tarea bien pedida",
          {
            kind: "comparacion",
            columns: [
              { title: "Da la respuesta", items: ["«Toca el botón Reservar»"] },
              {
                title: "Deja actuar",
                items: ["«Necesitas cita para el jueves en la tarde. ¿Qué harías?»"],
              },
            ],
          },
        ],
        [
          "Qué arreglar primero",
          {
            kind: "tabla",
            headers: ["Problema", "Cuántas personas", "Prioridad"],
            rows: [
              ["No pudo terminar", "3 de 5", "Primero"],
              ["Dudó y siguió", "4 de 5", "Segundo"],
              ["No le gustó el color", "1 de 5", "Puede esperar"],
            ],
          },
        ],
      ],
      before: ["Corregiste el flujo según la preentrega", "Tienes a quién invitar a la prueba"],
      project: "Terminas el prototipo, lo pruebas, haces los cambios y escribes los hallazgos.",
      check: [
        "¿Cuál de tus cambios nació de algo que viste?",
        "¿Se puede usar tu prototipo con una mano?",
        "¿Qué hallazgo decidiste no atender y por qué?",
      ],
      guide: {
        title: "Prueba y segunda versión",
        objective: "mejorar tu prototipo con evidencia.",
        minutes: 150,
        needs: ["Prototipo conectado", "Hoja para anotar por persona y tarea"],
        steps: [
          "Escribe tres tareas sin usar las palabras que aparecen en tus botones.",
          "Haz una prueba piloto con alguien y corrige lo que no funcione del prototipo.",
          "Observa a cinco personas. Anota lo que hacen, no lo que opinas.",
          "Cuenta cuántas tuvieron cada problema y ordénalos.",
          "Haz tres cambios y comprueba el más importante con una persona nueva.",
        ],
        deliverable: "Tabla de observaciones y las pantallas antes y después",
        criteria: [
          "Se registran hechos y no gustos",
          "Los tres cambios vienen de la tabla",
          "El contraste y el tamaño de los botones están revisados",
        ],
        feedback:
          "Si nadie tuvo problemas, tus tareas daban pistas. Reescríbelas como situaciones y prueba con dos personas más.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Introducción a UX/UI",
      questions: [
        opcion(
          "Una app se ve impecable, pero nadie logra cancelar un pedido. El problema es sobre todo de",
          "UX",
          ["tipografía", "marca", "velocidad de internet"],
          "La apariencia es buena; la experiencia de completar una tarea falla.",
        ),
        opcion(
          "¿Cuál pregunta de entrevista da mejor información?",
          "Cuéntame la última vez que sacaste una cita médica",
          [
            "¿Verdad que es complicado sacar citas?",
            "¿Usarías mi app?",
            "¿Del 1 al 10, cuánto te gusta la salud?",
          ],
          "Pide un hecho y no sugiere la respuesta.",
        ),
        opcion(
          "¿Cuál está escrito como problema y no como solución?",
          "Los padres se enteran tarde de las reuniones del colegio y no pueden organizarse",
          [
            "Falta una app de avisos escolares",
            "Necesitamos notificaciones",
            "El colegio debe tener un botón de alertas",
          ],
          "Dice quién, qué quiere y qué lo impide, sin imponer la forma.",
        ),
        opcion(
          "Se empieza con bocetos en gris porque",
          "la conversación se centra en el orden y los pasos",
          ["el color es caro", "Figma no permite color al inicio", "el gris es más elegante"],
          "Lo visual distrae cuando aún se decide la estructura.",
        ),
        opcion(
          "¿Qué tamaño de texto es un buen punto de partida para leer en un celular?",
          "16 px",
          ["9 px", "11 px", "32 px"],
          "Por debajo cuesta leer; 32 px se reserva para títulos.",
        ),
        opcion(
          "Durante una prueba, la persona pregunta «¿toco aquí?». Lo mejor es responder",
          "«¿Qué esperas que pase?»",
          ["«Sí, ahí»", "«No, el otro»", "«Es muy fácil, inténtalo»"],
          "Devuelve la pregunta sin dar pistas y revela lo que entiende.",
        ),
        vf(
          "Si a cuatro de cinco personas les cuesta el mismo paso, conviene cambiar el diseño antes que escribir un instructivo.",
          true,
          "Cuando la mayoría tropieza en el mismo lugar, la causa está en la pantalla.",
        ),
        opcion(
          "Un mensaje de error útil dice",
          "qué pasó y cómo seguir",
          ["un código numérico", "«Algo salió mal»", "quién tiene la culpa"],
          "La persona necesita saber qué hacer ahora.",
        ),
        opcion(
          "Texto gris claro sobre blanco se ve elegante, pero",
          "muchas personas no lo pueden leer",
          ["gasta más batería", "no se puede exportar", "no combina con botones"],
          "El contraste mínimo recomendado para texto normal es 4,5 a 1.",
        ),
        opcion(
          "En la prueba, una persona dijo que prefería otro color y tres no pudieron terminar. ¿Qué atiendes primero?",
          "Lo que impidió terminar",
          ["El color, porque es rápido", "Las dos cosas a la vez", "Ninguna, faltan personas"],
          "Se ordena por gravedad y por cuántas personas lo sufrieron.",
        ),
      ],
    },
  },
});
