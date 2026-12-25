import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "prototipo",
    hello:
      "Eso que copias y pegas todos los días puede hacerse solo. Vas a construirlo tú, sin programar.",
    hook: [
      "Cinco minutos, ocho veces al día",
      "Son más de trece horas al mes copiando datos de un lado a otro. Automatizar no empieza con una herramienta: empieza por notar en qué se va el tiempo.",
    ],
    firstWeek: [
      "Lleva durante tres días una lista de lo que repites",
      "Mide con el reloj la tarea que más se repite",
      "Dibuja esa tarea paso por paso en una hoja",
      "Pregunta a quien la hace contigo qué sale mal con más frecuencia",
    ],
    ai: "Un asistente puede ayudarte a ordenar los pasos o a entender un mensaje de error. No le pegues datos de clientes ni las claves de tus cuentas para que «lo revise».",
    doubts: [
      [
        "¿Se paga la herramienta?",
        "El curso se hace con lo que permiten los planes gratuitos; tienen límites que verás en clase",
      ],
      ["¿Me puede borrar algo?", "Trabajas con copias y datos de prueba hasta que funcione"],
      ["¿Y si un día falla?", "Fallará. Por eso hay una clase dedicada a enterarse y recuperarse"],
    ],
    closing:
      "No elijas la tarea más grande. Elige una pequeña, frecuente y aburrida: tendrás resultado en tres semanas.",
  },
  intro: {
    photo: "linea-tiempo",
    lead: "Automatizar es dejar escrito qué debe pasar cuando ocurre algo, para que ocurra igual cada vez.",
    ideas: [
      [
        "Todo flujo se lee igual",
        {
          kind: "flujo",
          steps: [
            "Cuando llega una solicitud",
            "Si es urgente",
            "Anótala en la hoja",
            "Avisa a la responsable",
          ],
        },
        "Un disparador, una condición y dos acciones: es el corazón de tu proyecto.",
      ],
      [
        "Qué conviene automatizar",
        {
          kind: "comparacion",
          columns: [
            {
              title: "Buena candidata",
              items: ["Se repite mucho", "Siempre igual", "Un error se nota y se arregla"],
            },
            {
              title: "Mala candidata",
              items: ["Pide criterio o tacto", "Cambia cada vez", "Un error causa daño serio"],
            },
          ],
        },
      ],
    ],
    tools: [
      ["Formulario en línea", "Recibir solicitudes con el mismo formato"],
      ["Hoja de cálculo", "Registrar cada una"],
      ["Plataforma de automatización", "Conectar las dos y enviar avisos"],
      ["Correo", "Avisar a la persona responsable"],
    ],
    closing:
      "Trae a la primera clase la tarea que mediste. Vamos a decidir con números si vale la pena automatizarla.",
  },
  project: {
    brief:
      "Construyes un flujo que recibe solicitudes desde un formulario, las registra en una hoja y avisa a quien debe atenderlas. Tiene que seguir funcionando cuando falta un dato, cuando alguien envía dos veces y cuando tú no estás.",
    requirements: [
      "Formulario con campos obligatorios y opciones cerradas donde se pueda",
      "Registro con fecha, estado y un número por solicitud",
      "Una condición que cambie a quién o cómo se avisa",
      "Tratamiento de solicitudes repetidas",
      "Aviso cuando el flujo falla",
      "Solo los permisos necesarios en cada cuenta conectada",
    ],
    deliverables: [
      "Video de hasta cinco minutos con un caso correcto y uno con error",
      "Tabla de pruebas con seis casos",
      "Documento de una página para quien lo mantenga",
      "Cálculo del tiempo antes y después",
    ],
    criteria: [
      "Los seis casos dan el resultado esperado",
      "Un fallo se nota sin que nadie lo busque",
      "Otra persona puede seguir el documento",
      "No aparecen datos reales de clientes",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Flujo funcionando con casos normales",
      objective:
        "Ver el recorrido completo con datos de prueba antes de ocuparte del mantenimiento.",
      steps: [
        "Entrega el dibujo del proceso con su disparador, datos y acciones.",
        "Construye el flujo del formulario a la hoja y al correo.",
        "Envía tres solicitudes: una completa, una sin teléfono y una repetida.",
        "Anota qué pasó en cada una, aunque haya salido mal.",
      ],
      deliverable: "Dibujo del proceso, captura del flujo y resultado de las tres pruebas",
      criteria: [
        "El dibujo y el flujo coinciden",
        "Los datos son de prueba",
        "Los fallos se cuentan, no se esconden",
      ],
      feedback:
        "Una prueba que falló no baja la nota: ignorarla sí. Empieza por la solicitud repetida, porque es la que más confunde a quien recibe los avisos.",
      days: 14,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "calendario",
      lead: "Encuentras la tarea que de verdad vale la pena y la entiendes antes de tocar una herramienta.",
      why: [
        "Automatizar un desorden produce desorden más rápido",
        "Si dos personas hacen la tarea de forma distinta, primero hay que acordar cómo se hace. El flujo solo repetirá lo que decidan.",
      ],
      ideas: [
        [
          "¿Vale la pena?",
          {
            kind: "tabla",
            headers: ["Tarea", "Minutos × veces al mes", "Total"],
            rows: [
              ["Copiar solicitudes", "5 × 160", "13 h 20 min"],
              ["Cerrar el mes", "90 × 1", "1 h 30 min"],
              ["Responder reclamos", "10 × 12", "2 h, y pide tacto"],
            ],
          },
          "Cifras de ejemplo. Usa las tuyas.",
        ],
        [
          "Tres palabras para todo",
          {
            kind: "tabla",
            headers: ["Palabra", "Pregunta que responde"],
            rows: [
              ["Disparador", "¿Qué lo pone en marcha?"],
              ["Dato", "¿Qué información viaja?"],
              ["Acción", "¿Qué queda hecho?"],
            ],
          },
        ],
      ],
      before: ["Tienes tu lista de tareas repetidas", "Mediste al menos una con reloj"],
      project:
        "Escoges la tarea de tu proyecto y calculas cuánto tiempo consume hoy: es el «antes» de tu medición.",
      check: [
        "¿Cuánto tiempo al mes se lleva tu tarea?",
        "¿Qué datos necesita sí o sí para empezar?",
        "¿Qué parte debería seguir haciendo una persona?",
      ],
      guide: {
        title: "Radiografía de una tarea",
        objective: "dejar en papel lo que después vas a construir.",
        minutes: 50,
        steps: [
          "Haz la tarea una vez y anota cada clic, copia y decisión.",
          "Marca en rojo dónde dudas y en verde lo que siempre es igual.",
          "Escribe el disparador, la lista de datos y las acciones.",
          "Anota tres cosas que pueden salir mal.",
          "Multiplica minutos por repeticiones al mes y decide si sigue siendo buena candidata.",
        ],
        deliverable: "Hoja con el proceso, los tres riesgos y el cálculo",
        criteria: [
          "Cualquiera puede repetir la tarea leyendo la hoja",
          "El cálculo usa tiempos medidos",
          "Las decisiones están separadas de los pasos mecánicos",
        ],
        feedback:
          "Si casi todo quedó en rojo, la tarea pide criterio: automatiza solo la parte verde o elige otra.",
      },
    },
    "modulo-2": {
      photo: "cables",
      lead: "Conectas formulario, hoja y correo, y después intentas romperlo.",
      why: [
        "Funcionar una vez no es funcionar",
        "La primera prueba siempre usa datos perfectos. La gente real deja campos vacíos, escribe el correo mal y toca «enviar» dos veces.",
      ],
      ideas: [
        [
          "Condición antes de avisar",
          {
            kind: "flujo",
            steps: [
              "Llega la solicitud",
              "¿Es urgente?",
              "Sí: correo a la responsable",
              "No: resumen al final del día",
            ],
          },
          "Un aviso por cada cosa termina en avisos que nadie lee.",
        ],
        [
          "Prueba lo que duele",
          {
            kind: "tabla",
            headers: ["Caso", "Qué debería pasar"],
            rows: [
              ["Completo", "Se registra y avisa"],
              ["Sin teléfono", "Se registra y marca «incompleto»"],
              ["Enviado dos veces", "Una sola fila"],
              ["Hoja borrada o sin permiso", "Llega un aviso de falla"],
            ],
          },
        ],
      ],
      before: [
        "Tienes el proceso dibujado",
        "Creaste cuentas de prueba o copias para no tocar datos reales",
      ],
      project: "Construyes el flujo completo y entregas las tres primeras pruebas.",
      check: [
        "¿Qué diferencia hay entre una condición y una acción?",
        "¿Cómo reconoces que una solicitud está repetida?",
        "¿Cómo te enteras de que el flujo dejó de funcionar?",
      ],
      guide: {
        title: "Seis envíos para romper tu flujo",
        objective: "encontrar los fallos antes que tus usuarios.",
        minutes: 90,
        needs: ["Formulario y hoja de prueba", "Un correo tuyo para recibir avisos"],
        steps: [
          "Escribe seis casos con lo que debería pasar en cada uno. Hazlo antes de probar.",
          "Envía los tres normales y compara.",
          "Envía uno incompleto, uno repetido y uno con texto larguísimo.",
          "Quita por un momento el permiso de la hoja y observa si alguien se entera.",
          "Corrige y repite solo los que fallaron.",
        ],
        deliverable: "Tabla con caso, esperado, obtenido y arreglo",
        criteria: [
          "Lo esperado se escribió primero",
          "Incluye la falla de permiso",
          "Los casos corregidos se volvieron a probar",
        ],
        feedback:
          "Si el historial dice «correcto» y la hoja está vacía, mira qué datos entraron en cada paso: suele haber un campo con otro nombre.",
      },
    },
    "modulo-3": {
      photo: "cerraduras",
      lead: "Dejas el flujo en condiciones de vivir sin ti: explicado, con permisos justos y con alguien a cargo.",
      why: [
        "Un flujo que solo tú entiendes es un problema aplazado",
        "El día que faltes o cambies de trabajo, alguien verá un error y no sabrá si apagarlo, esperar o llamar.",
      ],
      ideas: [
        [
          "Una página que salva",
          [
            "Qué hace y para quién",
            "Qué cuentas usa y quién es dueño de cada una",
            "Qué hacer si falla, en tres pasos",
            "Cómo apagarlo sin perder solicitudes",
          ],
        ],
        [
          "Permiso justo",
          {
            kind: "comparacion",
            columns: [
              { title: "Demasiado", items: ["Acceso a todo el correo y a todos los archivos"] },
              { title: "Suficiente", items: ["Enviar correos", "Editar solo esa hoja"] },
            ],
          },
        ],
      ],
      before: ["Tu flujo pasa los casos normales", "Atendiste los comentarios de la preentrega"],
      project:
        "Escribes el documento, ajustas permisos y mides el «después» para compararlo con tu primer cálculo.",
      check: [
        "¿Qué pasa con tu flujo si cambias tu contraseña?",
        "¿Cuánto tiempo conviene guardar los datos de cada solicitud?",
        "¿Quién más puede ver la hoja y por qué?",
      ],
      guide: {
        title: "Entrégalo a otra persona",
        objective: "comprobar que el flujo se puede mantener sin su autor.",
        minutes: 70,
        steps: [
          "Escribe el documento de una página con las cuatro partes.",
          "Revisa cada conexión y quita permisos que no se usan.",
          "Pide a alguien que, solo con el documento, encuentre una solicitud y explique qué haría ante una falla. No le ayudes.",
          "Corrige el documento donde se trabó.",
          "Mide la tarea de nuevo y compárala con el tiempo inicial.",
        ],
        deliverable: "Documento corregido, lista de permisos y comparación de tiempos",
        criteria: [
          "La otra persona encontró la solicitud",
          "Cada permiso tiene su razón",
          "La comparación incluye el tiempo de mantenimiento",
        ],
        feedback: "Si la persona preguntó algo, esa respuesta va en el documento: no era obvia.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Automatización sin código",
      questions: [
        opcion(
          "¿Qué tarea conviene automatizar primero?",
          "Pasar cada solicitud del formulario a la hoja, 20 veces al día",
          [
            "Consolar a un cliente molesto",
            "Elegir a quién contratar",
            "Un informe que se hace una vez al año",
          ],
          "Es frecuente, igual cada vez y un error se corrige fácil.",
        ),
        opcion(
          "Una tarea toma 6 minutos y se hace 50 veces al mes. Consume",
          "5 horas al mes",
          ["30 minutos al mes", "3 horas al mes", "50 minutos al mes"],
          "6 × 50 = 300 minutos, que son 5 horas.",
        ),
        opcion(
          "«Cuando se envía el formulario» es",
          "el disparador",
          ["una acción", "una condición", "un dato"],
          "Es lo que pone en marcha el flujo.",
        ),
        opcion(
          "Se quiere avisar solo por solicitudes de más de 500.000 pesos. Hace falta",
          "una condición sobre el valor",
          ["otro formulario", "un segundo disparador", "más permisos"],
          "La condición decide si continúa el camino del aviso.",
        ),
        opcion(
          "Alguien toca «enviar» dos veces y aparecen dos filas. La mejor solución es",
          "comparar un dato que identifique la solicitud antes de registrar",
          [
            "pedirle a la gente que tenga cuidado",
            "borrar duplicados cada mes",
            "quitar el formulario",
          ],
          "El flujo debe reconocer lo repetido por sí mismo.",
        ),
        vf(
          "Si las tres primeras pruebas salieron bien con datos completos, el flujo está listo.",
          false,
          "Faltan los casos incompletos, repetidos y las fallas de conexión.",
        ),
        opcion(
          "El flujo dejó de registrar hace una semana y nadie lo notó. Faltaba",
          "un aviso cuando ocurre un error",
          ["una hoja más grande", "un formulario más corto", "otra cuenta de correo"],
          "Una falla silenciosa es la más costosa.",
        ),
        opcion(
          "La plataforma pide leer todo tu correo para enviar un aviso. ¿Qué haces?",
          "Busco una conexión que solo permita enviar",
          [
            "Acepto, es más rápido",
            "Comparto mi contraseña en su lugar",
            "Uso el correo de un compañero",
          ],
          "Cada permiso de más agranda el daño posible.",
        ),
        opcion(
          "¿Qué dato no puede faltar en el documento del flujo?",
          "Qué hacer cuando falla y a quién avisar",
          ["La historia de la herramienta", "Las claves de las cuentas", "El color del formulario"],
          "Las claves nunca van en el documento.",
        ),
        opcion(
          "Para saber si valió la pena se compara",
          "el tiempo medido antes con el de después, incluido el mantenimiento",
          [
            "la cantidad de pasos del flujo",
            "lo que prometía la herramienta",
            "cuántas aplicaciones se conectaron",
          ],
          "Sin medir antes no hay forma de saberlo.",
        ),
      ],
    },
  },
});
