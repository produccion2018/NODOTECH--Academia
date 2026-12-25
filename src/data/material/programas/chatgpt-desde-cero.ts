import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "robot",
    hello:
      "En dos semanas vas a saber qué pedirle a un asistente de IA, cómo pedirlo y, sobre todo, cuándo no creerle.",
    hook: [
      "Suena seguro incluso cuando se equivoca",
      "Un asistente escribe con la misma soltura un dato cierto y uno inventado. La habilidad que vas a llevarte no es escribir trucos: es revisar.",
    ],
    firstWeek: [
      "Crea tu cuenta y revisa los ajustes de privacidad antes de escribir nada",
      "Elige el tema de tu guía de estudio: algo que ya conozcas un poco",
      "Haz tu primera conversación y guarda la respuesta sin corregirla",
      "Subraya en ella todo lo que tendrías que comprobar",
    ],
    ai: "Aquí la IA es el tema, así que la vas a usar en casi todas las clases. La regla es una: lo que entregues debe mostrar qué te dio, qué comprobaste y qué cambiaste.",
    doubts: [
      [
        "¿Tengo que pagar?",
        "No. El curso se hace con la versión gratuita, que tiene límites de uso",
      ],
      ["¿Sirve para otros asistentes?", "Sí. Pedir bien y verificar funciona igual en todos"],
      ["¿Aprenderá de lo que escribo?", "Depende de tus ajustes; se revisan en la segunda clase"],
    ],
    closing:
      "Escoge un tema que domines a medias. Si no sabes nada, no notarás los errores; si lo sabes todo, te aburrirás.",
  },
  intro: {
    photo: "maquina-escribir",
    lead: "Un asistente de IA redacta, resume y explica a partir de lo que le pides. No sabe si lo que dice es verdad.",
    ideas: [
      [
        "El mismo tema, dos pedidos",
        {
          kind: "comparacion",
          columns: [
            {
              title: "«Háblame del sueño»",
              items: ["Texto general", "Sirve para nadie en particular"],
            },
            {
              title:
                "«Explica a un grupo de 15 años por qué dormir ayuda a memorizar, en 5 frases y sin tecnicismos»",
              items: ["Público, tema, extensión y tono", "Se puede evaluar si cumplió"],
            },
          ],
        },
      ],
      [
        "El ciclo que vas a repetir",
        {
          kind: "flujo",
          steps: ["Pedir", "Leer completo", "Marcar lo dudoso", "Comprobar fuera", "Corregir"],
        },
        "Comprobar fuera significa buscar en una fuente, no preguntarle otra vez al asistente.",
      ],
    ],
    tools: [
      ["Un asistente de IA", "Conversar, resumir y reescribir"],
      ["Buscador y sitios oficiales", "Comprobar cada dato"],
      ["Documento propio", "Guardar pedidos, respuestas y correcciones"],
    ],
    closing:
      "Prepara un documento con tres columnas: lo que pedí, lo que respondió y lo que corregí. Es el registro que respalda tu proyecto.",
  },
  project: {
    brief:
      "Vas a hacer una guía de estudio de dos o tres páginas sobre un tema elegido por ti, pensada para una persona concreta. La IA ayuda; el criterio lo pones tú, y se nota en lo que corregiste.",
    requirements: [
      "Persona destinataria descrita en dos líneas",
      "Explicación del tema, un ejemplo propio y cinco preguntas con respuesta",
      "Al menos cinco datos comprobados, cada uno con su fuente",
      "Mínimo dos errores o imprecisiones que encontraste en las respuestas",
      "Ningún dato personal tuyo ni de otras personas en los pedidos",
    ],
    deliverables: [
      "La guía en PDF o documento",
      "Registro de pedidos, respuestas y correcciones",
      "Párrafo donde cuentas qué parte no le habrías podido delegar",
    ],
    criteria: [
      "La persona descrita puede estudiar solo con la guía",
      "Las fuentes existen y dicen lo que se les atribuye",
      "Las correcciones están explicadas",
      "El ejemplo es tuyo y encaja con el tema",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Borrador con registro",
      objective: "Tener la guía completa en borrador y a la vista todo lo que falta comprobar.",
      steps: [
        "Describe a la persona que la va a usar y qué ya sabe.",
        "Pide la explicación en al menos dos vueltas, y guarda qué cambió entre una y otra.",
        "Marca en amarillo cada dato que se pueda comprobar: fechas, cifras, nombres, causas.",
        "Escribe tú el ejemplo principal.",
      ],
      deliverable: "Borrador con los datos marcados y el registro de pedidos",
      criteria: [
        "Se nota la mejora entre versiones",
        "Hay al menos cinco datos marcados",
        "El ejemplo no lo escribió el asistente",
      ],
      feedback:
        "Si casi nada está marcado, vuelve a leer como quien desconfía: todo número, nombre propio o «siempre» merece una marca.",
      days: 9,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "chip",
      lead: "Sabes qué tienes delante y dejas la herramienta configurada antes de confiarle algo.",
      why: [
        "Predice palabras, no consulta la verdad",
        "Entender eso explica casi todo: por qué redacta tan bien, por qué inventa una cita y por qué dos personas reciben respuestas distintas.",
      ],
      ideas: [
        [
          "Buscador o asistente",
          {
            kind: "tabla",
            headers: ["Necesitas", "Mejor", "Porque"],
            rows: [
              ["El horario de una oficina", "Buscador", "Es un dato vigente con dueño"],
              ["Reescribir un correo tenso", "Asistente", "Es una tarea de redacción"],
              ["Entender un tema", "Los dos", "Uno explica, el otro respalda"],
            ],
          },
        ],
        [
          "Una conversación, un tema",
          [
            "Lo que escribiste antes influye en lo que sigue",
            "Si cambias de tema, abre otra conversación",
            "Ponle un nombre que puedas encontrar después",
          ],
        ],
      ],
      before: [
        "Tienes un correo para crear la cuenta",
        "Puedes dedicar media hora a leer los ajustes con calma",
      ],
      project: "Eliges el tema y la persona de tu guía, y dejas la cuenta configurada.",
      check: [
        "¿Por qué puede inventar un libro que no existe?",
        "¿Qué tarea tuya no le darías?",
        "¿Dónde se revisa si tus conversaciones se usan para mejorar el servicio?",
      ],
      guide: {
        title: "Ponlo a prueba en lo que conoces",
        objective: "descubrir con un tema tuyo dónde acierta y dónde falla.",
        minutes: 45,
        steps: [
          "Elige algo que conozcas bien: tu barrio, tu oficio, una receta de tu familia.",
          "Hazle cinco preguntas, de la más general a la más específica.",
          "Califica cada respuesta: correcta, incompleta o falsa. Escribe por qué.",
          "Pregúntale de dónde sacó uno de los datos y comprueba si esa fuente existe.",
          "Decide el tema de tu guía y descríbele a quién va dirigida.",
        ],
        deliverable: "Tabla con cinco preguntas, su calificación y el tema elegido",
        criteria: [
          "Las calificaciones tienen motivo",
          "La fuente se buscó fuera del asistente",
          "La persona destinataria es concreta",
        ],
        feedback:
          "Si todas salieron correctas, preguntaste cosas demasiado generales: baja al detalle que solo sabe alguien del lugar o del oficio.",
      },
    },
    "modulo-2": {
      photo: "escritorio",
      lead: "Aprendes a pedir con contexto y a mejorar una respuesta sin empezar de cero.",
      why: [
        "Una respuesta floja suele ser un pedido incompleto",
        "El asistente no sabe para quién escribes, qué ya intentaste ni cuánto espacio tienes. Si no lo dices, lo supone.",
      ],
      ideas: [
        [
          "Cuatro piezas de un buen pedido",
          {
            kind: "tabla",
            headers: ["Pieza", "Ejemplo"],
            rows: [
              ["Contexto", "Tengo una papelería frente a un colegio"],
              ["Objetivo", "Avisar que abrimos los sábados"],
              ["Formato", "Mensaje de WhatsApp de 40 palabras"],
              ["Límite", "Sin emojis ni signos de exclamación"],
            ],
          },
        ],
        [
          "Corregir con precisión",
          {
            kind: "comparacion",
            columns: [
              { title: "Vago", items: ["«Hazlo mejor»", "«No me gusta»"] },
              {
                title: "Útil",
                items: ["«Quita el segundo párrafo»", "«Cambia el ejemplo por uno de cocina»"],
              },
            ],
          },
        ],
      ],
      before: ["Ya tienes tema y persona destinataria", "Guardas tus conversaciones con nombre"],
      project: "Escribes el borrador completo de la guía, con registro de cada vuelta.",
      check: [
        "¿Qué pieza le falta a «escríbeme un correo para mi jefe»?",
        "¿Cuándo conviene empezar una conversación nueva en lugar de corregir?",
        "¿Cómo le pides que te haga preguntas para estudiar sin darte las respuestas?",
      ],
      guide: {
        title: "Tres versiones de la misma explicación",
        objective: "ver con tus ojos qué cambia cuando cambia el pedido.",
        minutes: 60,
        steps: [
          "Pide la explicación de tu tema en una sola frase corta y guárdala.",
          "Repite con contexto, objetivo, formato y límite.",
          "Corrige la segunda con dos indicaciones precisas, una por mensaje.",
          "Compara las tres con la persona destinataria en mente y elige párrafos.",
          "Pide cinco preguntas de repaso, respóndelas tú y recién entonces pide la corrección.",
        ],
        deliverable: "Las tres versiones con comentarios y tus respuestas a las preguntas",
        criteria: [
          "Los pedidos muestran las cuatro piezas",
          "Cada corrección cambia una sola cosa",
          "Explicas por qué elegiste cada párrafo",
        ],
        feedback:
          "Si las tres se parecen, el contexto fue genérico: agrega qué ya sabe esa persona y qué suele confundir.",
      },
    },
    "modulo-3": {
      photo: "candado",
      lead: "Compruebas lo que recibiste y decides qué información nunca debe salir de tus manos.",
      why: [
        "Quien firma eres tú",
        "Si un dato falso llega a tu informe, nadie le reclama al asistente. Verificar es la parte del trabajo que no se delega.",
      ],
      ideas: [
        [
          "Señales de que hay que comprobar",
          [
            "Una cifra muy exacta sin fuente",
            "Una cita entre comillas",
            "Una ley, una fecha o un precio",
            "Una respuesta que confirma justo lo que querías",
          ],
        ],
        [
          "Qué no se pega en el chat",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Nunca",
                items: ["Claves y códigos", "Cédulas e historias médicas", "Datos de clientes"],
              },
              {
                title: "Con cambios",
                items: ["Un correo, sin nombres", "Un informe, con cifras cambiadas"],
              },
            ],
          },
        ],
      ],
      before: [
        "Tu borrador está completo y con los datos marcados",
        "Leíste la corrección de la preentrega",
      ],
      project: "Compruebas cada dato marcado, corriges y cierras la guía.",
      check: [
        "¿Por qué preguntarle «¿estás seguro?» no es verificar?",
        "¿Cómo le quitas los datos personales a un texto antes de pegarlo?",
        "¿Qué haces si dos fuentes se contradicen?",
      ],
      guide: {
        title: "Auditoría de tu guía",
        objective: "dejar cada dato con respaldo o fuera del texto.",
        minutes: 70,
        steps: [
          "Pasa los datos marcados a una tabla con tres columnas: dato, fuente, veredicto.",
          "Busca cada uno en una fuente que responda por él: una entidad, un libro, un estudio.",
          "Corrige los que estén mal y elimina los que no puedas respaldar.",
          "Revisa tu registro de pedidos y tacha cualquier dato personal que se haya colado.",
          "Dale la guía a alguien parecido a tu persona destinataria y anota sus dudas.",
        ],
        deliverable: "Tabla de comprobación y la guía corregida",
        criteria: [
          "Cada dato tiene veredicto",
          "Al menos dos correcciones reales",
          "El registro no expone a nadie",
        ],
        feedback:
          "Si una fuente solo repite el texto con las mismas palabras, puede ser una copia: busca quién lo dijo primero.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: ChatGPT desde cero",
      questions: [
        opcion(
          "Un asistente cita un artículo con autor, año y revista, pero no aparece en ninguna parte. Lo más probable es que",
          "haya combinado palabras verosímiles de una cita que no existe",
          ["el artículo sea secreto", "tu buscador falle", "la cuenta gratuita oculte fuentes"],
          "Genera texto probable. Una cita con buena forma no garantiza que exista.",
        ),
        opcion(
          "¿Para cuál tarea conviene empezar por una fuente oficial y no por el asistente?",
          "Saber el plazo vigente de un trámite",
          ["Acortar un párrafo", "Proponer títulos", "Explicar una idea con otra comparación"],
          "Un plazo cambia y tiene una entidad que responde por él.",
        ),
        opcion(
          "A «hazme un texto para mi negocio» le faltan sobre todo",
          "contexto, objetivo y formato",
          ["signos de admiración", "palabras técnicas", "un saludo"],
          "Sin esos datos el asistente los supone.",
        ),
        opcion(
          "La respuesta es buena, pero el tercer párrafo sobra. Lo más eficiente es",
          "pedir que elimine ese párrafo y conserve lo demás",
          ["empezar de cero", "escribir «mejóralo»", "pedir la misma respuesta otra vez"],
          "Una corrección precisa conserva lo que ya sirve.",
        ),
        vf(
          "Preguntarle «¿estás seguro?» es una forma válida de verificar un dato.",
          false,
          "Puede cambiar de opinión o insistir sin nueva evidencia. Se verifica con una fuente externa.",
        ),
        opcion(
          "Quieres ayuda para responder a una clienta molesta. Antes de pegar su mensaje debes",
          "quitar nombre, teléfono y todo lo que la identifique",
          ["traducirlo", "ponerlo en mayúsculas", "avisarle a la IA que es confidencial"],
          "Decir que es confidencial no impide que el dato salga de tu control.",
        ),
        opcion(
          "Para estudiar de verdad con un asistente, ¿qué ayuda más?",
          "Que te pregunte y corrija después de que respondas",
          [
            "Que escriba el resumen y tú lo leas una vez",
            "Que haga la tarea completa",
            "Que responda con más palabras",
          ],
          "Recordar antes de ver la respuesta fija lo aprendido.",
        ),
        opcion(
          "Llevas una hora hablando de cocina y pasas a pedir un correo laboral. El tono sale raro porque",
          "lo anterior sigue influyendo; conviene una conversación nueva",
          ["se agotó la batería", "el correo es muy largo", "los asistentes no redactan correos"],
          "El contexto acumulado pesa en la respuesta.",
        ),
        opcion(
          "Dos fuentes confiables dan cifras distintas del mismo tema. Lo correcto es",
          "mirar fecha y forma de medir, y explicar la diferencia",
          ["promediarlas", "elegir la mayor", "pedirle a la IA que decida"],
          "Muchas diferencias vienen de años o definiciones distintas.",
        ),
        vf(
          "Si el asistente se equivoca en un dato de tu guía, la responsabilidad de corregirlo es de quien la entrega.",
          true,
          "La herramienta no firma el trabajo.",
        ),
      ],
    },
  },
});
