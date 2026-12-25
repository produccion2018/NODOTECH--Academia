import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "celular",
    hello:
      "En esta carrera vas a llevar una cuenta de verdad durante un mes: planear, producir, conversar con la gente y explicar qué cambió.",
    hook: [
      "Detrás de cada cuenta hay alguien que contesta",
      "Un comentario a las once de la noche, una queja con razón, una foto que no debía publicarse. Este oficio mezcla creatividad con calma, y las dos se entrenan.",
    ],
    firstWeek: [
      "Elige una cuenta propia o consigue autorización escrita para practicar en otra",
      "Guarda capturas de cómo está hoy: serán tu punto de partida",
      "Observa una semana sin publicar: quién comenta y qué pregunta",
      "Mira la primera clase y compara dos cuentas del mismo rubro",
    ],
    ai: "Un asistente puede sugerirte ideas, títulos o correcciones. No escribe por ti las respuestas a personas molestas ni inventa comentarios, y todo lo que publiques pasa antes por tu lectura.",
    doubts: [
      ["¿Necesito cámara profesional?", "No. Un celular, luz de ventana y buen sonido alcanzan"],
      [
        "¿Y si no tengo una cuenta para trabajar?",
        "Crea una sobre un tema de tu barrio o ayuda a un conocido, con su permiso",
      ],
      ["¿Tengo que salir en cámara?", "No. Hay formatos con manos, voz, objetos y texto"],
    ],
    closing:
      "Las capturas del primer día son importantes. Dentro de seis meses te costará creer que empezaste ahí.",
  },
  intro: {
    photo: "publico",
    lead: "Un recorrido completo por el oficio: estrategia, producción, conversación, medición y momentos difíciles.",
    ideas: [
      [
        "El día repartido",
        {
          kind: "tabla",
          headers: ["Momento", "Tarea"],
          rows: [
            ["Al empezar", "Leer mensajes y comentarios"],
            ["Media mañana", "Producir o editar"],
            ["Tarde", "Publicar y conversar"],
            ["Una vez por semana", "Revisar números y ajustar"],
            ["Cuando toque", "Detener todo y atender un problema"],
          ],
        },
      ],
      [
        "Publicar no es gestionar",
        {
          kind: "comparacion",
          columns: [
            {
              title: "Solo publicar",
              items: [
                "Sube una pieza y se va",
                "No sabe quién responde",
                "Repite lo que hacen otros",
              ],
            },
            {
              title: "Gestionar",
              items: [
                "Sabe para qué publica",
                "Conversa y toma nota",
                "Cambia según lo que aprende",
              ],
            },
          ],
        },
      ],
    ],
    tools: [
      ["Celular y trípode sencillo", "Fotos y videos verticales"],
      ["Editor de diseño y de video", "Piezas con plantillas propias"],
      ["Hoja de cálculo", "Calendario, registro e informe"],
      ["Herramientas de cada red", "Programar, moderar y medir"],
      ["Documento de protocolos", "Respuestas, límites y crisis"],
    ],
    closing:
      "Aprenderás varias redes, pero no tienes que estar en todas. Saber decir «aquí no» también es parte del trabajo.",
  },
  project: {
    brief:
      "Gestionas durante un mes una cuenta propia o autorizada. Empiezas con un diagnóstico, produces doce piezas que responden a un objetivo, atiendes a la comunidad con un protocolo y terminas con un informe que le sirva a quien toma decisiones.",
    requirements: [
      "Autorización escrita del dueño de la cuenta y de quienes aparecen",
      "Diagnóstico con capturas y números del primer día",
      "Objetivo, público, voz y tres o cuatro pilares",
      "Calendario de cuatro semanas con espacio para imprevistos",
      "Doce piezas en al menos tres formatos, con subtítulos y texto alternativo",
      "Protocolo de atención con tiempos y límites",
      "Plan de crisis de una página",
      "Informe con propuesta para el mes siguiente",
    ],
    deliverables: [
      "Diagnóstico y estrategia",
      "Calendario y las doce piezas",
      "Protocolo y plan de crisis",
      "Informe mensual y presentación de ocho minutos",
    ],
    criteria: [
      "Cada pieza se puede relacionar con un pilar y con el objetivo",
      "Las respuestas a la gente siguen el protocolo",
      "Los números se comparan con el punto de partida",
      "Nada se publicó sin permiso",
    ],
  },
  milestones: [
    {
      after: "m7",
      title: "Diagnóstico, estrategia y calendario",
      objective: "Saber qué se va a hacer y por qué antes de producir.",
      steps: [
        "Analiza las últimas veinte publicaciones: tema, formato, respuesta y preguntas recibidas.",
        "Conversa con el dueño de la cuenta y acuerda un objetivo con número y fecha.",
        "Define público, voz con ejemplos y pilares.",
        "Arma el calendario de cuatro semanas y calcula las horas de cada pieza.",
      ],
      deliverable: "Documento de estrategia, calendario y autorización",
      criteria: [
        "El objetivo parte de un número actual",
        "La voz tiene ejemplos de sí y de no",
        "Las horas caben en tu semana",
      ],
      feedback:
        "Si tu calendario pide veinte horas semanales y tienes ocho, quita piezas en vez de prometer. Una frecuencia menor cumplida construye más confianza.",
      days: 75,
    },
    {
      after: "m11",
      title: "Seis piezas y revisión",
      objective: "Producir la primera mitad y corregir el proceso antes de seguir.",
      steps: [
        "Produce seis piezas en tres formatos siguiendo tu guía.",
        "Muéstralas a tres personas del público sin explicarlas.",
        "Corrige lo que no se entendió.",
        "Anota el tiempo real de producción y ajusta el calendario.",
      ],
      deliverable: "Seis piezas en versión inicial y corregida, con comentarios recibidos",
      criteria: [
        "Se entienden sin sonido y en pantalla pequeña",
        "Los cambios responden a comentarios",
        "Imágenes, música y personas tienen permiso",
      ],
      feedback:
        "Cuando alguien pregunta «¿de qué es esto?», el problema está en los primeros dos segundos o en la portada. Corrige eso antes que los colores.",
      days: 120,
    },
    {
      after: "m14",
      title: "Atención y medición en marcha",
      objective: "Mostrar que la cuenta conversa y aprende.",
      steps: [
        "Entrega el protocolo con quince respuestas modelo y cuándo no usarlas.",
        "Presenta diez conversaciones reales, sin nombres, o simuladas con rótulo.",
        "Compara los números de dos semanas con tu punto de partida.",
        "Propón un cambio basado en lo que viste.",
      ],
      deliverable: "Protocolo, conversaciones anonimizadas y tablero",
      criteria: [
        "Las respuestas suenan a la voz definida",
        "Las identidades están protegidas",
        "El cambio tiene un dato detrás",
      ],
      feedback:
        "Lee tus respuestas en voz alta. Si parecen copiadas y pegadas, agrega algo que solo aplique a esa persona: su pregunta, su producto, su horario.",
      days: 150,
    },
  ],
  modules: {
    m1: {
      photo: "aplicaciones",
      lead: "Miras las redes desde adentro: qué busca cada quien y qué hace en realidad un community manager.",
      why: [
        "Cambias de lado",
        "Hasta ahora eras público. Desde aquí te preguntas por qué una publicación te detuvo, quién la decidió y qué esperaba que hicieras.",
      ],
      ideas: [
        [
          "Con quién trabajas",
          {
            kind: "tabla",
            headers: ["Persona", "Qué le pides"],
            rows: [
              ["Dueño del negocio", "Objetivo, información y límites"],
              ["Ventas o atención", "Preguntas frecuentes y precios al día"],
              ["Diseño o video", "Piezas, si no las haces tú"],
              ["Público", "Paciencia, y a veces permiso"],
            ],
          },
        ],
        [
          "Lo que no te corresponde solo",
          [
            "Prometer descuentos",
            "Dar datos de clientes",
            "Responder asuntos legales",
            "Opinar por la marca sobre temas que no conversaron",
          ],
        ],
      ],
      before: ["Tienes una cuenta para practicar", "Guardaste las capturas del primer día"],
      project: "Acuerdas con el dueño de la cuenta tus funciones y pides la autorización escrita.",
      check: [
        "¿Qué te detuvo hoy mientras mirabas el celular?",
        "¿Quién aprueba lo que publicas?",
        "¿Qué harías si te piden borrar una crítica?",
      ],
      guide: {
        title: "Acuerdo de trabajo",
        objective: "dejar claro qué harás, con qué permisos y con qué límites.",
        minutes: 60,
        steps: [
          "Observa la cuenta y anota cinco preguntas para el dueño.",
          "Conversa sobre qué espera y qué le preocupa.",
          "Escribe en una página tareas, horarios, aprobaciones y accesos.",
          "Pide acceso con tu propio usuario, sin compartir contraseñas.",
          "Firmen la autorización, aunque sea alguien de confianza.",
        ],
        deliverable: "Acuerdo de una página",
        criteria: [
          "Define quién aprueba",
          "No hay contraseñas compartidas",
          "Incluye qué pasa cuando termine",
        ],
        feedback:
          "Si la cuenta es tuya, escribe igual el acuerdo contigo: horario, límite de tiempo y qué no publicarás.",
      },
    },
    m2: {
      photo: "lente",
      lead: "Usas Instagram con intención: perfil, historias, carruseles y videos con papeles distintos.",
      why: [
        "El perfil es la vitrina",
        "Alguien llega por un video y decide en segundos si sigue mirando. Biografía, destacadas y las primeras nueve piezas responden por ti.",
      ],
      ideas: [
        [
          "A cada formato, su tarea",
          {
            kind: "tabla",
            headers: ["Formato", "Sirve para"],
            rows: [
              ["Reel", "Que te conozca gente nueva"],
              ["Carrusel", "Explicar y que lo guarden"],
              ["Historia", "Conversar con quien ya te sigue"],
              ["Destacada", "Responder lo que siempre preguntan"],
            ],
          },
        ],
        [
          "Una biografía que contesta",
          {
            kind: "comparacion",
            columns: [
              { title: "Adorna", items: ["«Pasión por los sabores»"] },
              { title: "Contesta", items: ["«Almuerzos caseros en Manga · 11 a 3 · Pide aquí»"] },
            ],
          },
        ],
      ],
      before: ["Tienes el acuerdo de trabajo", "Conoces las preguntas que más recibe la cuenta"],
      project: "Reordenas el perfil para que se entienda en cinco segundos.",
      check: [
        "¿Qué ofreces, a quién y dónde, según tu biografía?",
        "¿Qué destacada falta?",
        "¿Cuál de tus piezas merece estar fija arriba?",
      ],
      guide: {
        title: "La prueba de los cinco segundos",
        objective: "mejorar un perfil observando a quien lo ve por primera vez.",
        minutes: 75,
        steps: [
          "Muestra el perfil cinco segundos a tres personas y pregunta qué ofrece.",
          "Reescribe la biografía con qué, para quién, dónde y qué hacer.",
          "Diseña tres destacadas con respuestas a preguntas reales.",
          "Elige las tres piezas fijas.",
          "Repite la prueba con otras tres personas.",
        ],
        deliverable: "Capturas de antes y después con las respuestas",
        criteria: [
          "La segunda ronda entiende mejor",
          "Las destacadas salen de preguntas reales",
          "El enlace funciona",
        ],
        feedback:
          "Si aún no entienden, quita emojis y frases de ambiente: dejan menos espacio para lo que importa.",
      },
    },
    m3: {
      photo: "periodico",
      lead: "Aprovechas lo que Facebook hace bien: comunidades, eventos y negocio de barrio.",
      why: [
        "No es la red de moda, y no importa",
        "Grupos de vecinos, compras locales, eventos y personas mayores siguen ahí. La pregunta no es si te gusta, sino si está tu público.",
      ],
      ideas: [
        [
          "Página, grupo y perfil",
          {
            kind: "tabla",
            headers: ["Espacio", "Para qué"],
            rows: [
              ["Página", "La voz oficial del negocio"],
              ["Grupo", "Conversación entre personas"],
              ["Perfil personal", "Tu vida, no un negocio"],
            ],
          },
        ],
        [
          "Reglas que evitan peleas",
          [
            "De qué se habla y de qué no",
            "Cuándo se permite vender",
            "Qué se borra y con qué aviso",
            "A quién acudir",
          ],
        ],
      ],
      before: ["Tu perfil principal está claro", "Sabes la edad y zona aproximadas del público"],
      project: "Decides con datos si la cuenta debe estar en Facebook y con qué espacio.",
      check: [
        "¿En qué grupos locales está ya tu público?",
        "¿Permiten las reglas de ese grupo lo que quieres publicar?",
        "¿Quién moderaría el fin de semana?",
      ],
      guide: {
        title: "Vecinos antes que anuncios",
        objective: "participar en una comunidad local sin invadirla.",
        minutes: 75,
        steps: [
          "Busca tres grupos de tu zona y lee sus reglas completas.",
          "Observa una semana qué preguntas se repiten.",
          "Contesta dos con información útil y sin vender.",
          "Redacta cinco reglas para un grupo propio.",
          "Escribe tu recomendación: página, grupo, ambos o ninguno.",
        ],
        deliverable: "Observaciones, reglas y recomendación",
        criteria: [
          "Se respetaron las reglas ajenas",
          "Las respuestas aportan",
          "La decisión puede ser no estar",
        ],
        feedback:
          "Si tu respuesta incluía un enlace a tu negocio, pregúntate si la habrías escrito igual sin él.",
      },
    },
    m4: {
      photo: "video",
      lead: "Aprendes el lenguaje de TikTok: empezar en el momento justo y contar algo en pocos segundos.",
      why: [
        "Nadie te espera",
        "El dedo ya está listo para seguir. La primera imagen y la primera frase deciden si el resto existe.",
      ],
      ideas: [
        [
          "Tres comienzos para un mismo video",
          {
            kind: "tabla",
            headers: ["Comienzo", "Ejemplo"],
            rows: [
              ["Resultado", "«Así quedó la silla»"],
              ["Error", "«Yo lijaba así y la dañé»"],
              ["Pregunta", "«¿Botarías esta silla?»"],
            ],
          },
        ],
        [
          "Tendencia con criterio",
          {
            kind: "flujo",
            steps: [
              "¿Tiene que ver contigo?",
              "¿Es respetuosa?",
              "¿Puedes usar ese sonido?",
              "¿Qué agregas tú?",
              "Graba o déjala pasar",
            ],
          },
        ],
      ],
      before: ["Grabas en vertical con luz suficiente", "Tienes dos temas que tu público pregunta"],
      project: "Produces dos videos nativos y comparas sus comienzos.",
      check: [
        "¿En qué segundo se fue la gente?",
        "¿El video se entiende sin sonido?",
        "¿Tu cuenta de negocio puede usar esa canción?",
      ],
      guide: {
        title: "Dos comienzos, un video",
        objective: "comprobar cuánto cambia un video con otra apertura.",
        minutes: 90,
        steps: [
          "Escribe un guion de veinte segundos sobre un proceso que conozcas.",
          "Graba el cuerpo una vez y dos comienzos distintos.",
          "Edita dos versiones con subtítulos.",
          "Muéstralas a seis personas, tres cada una, y pide que paren cuando se aburran.",
          "Anota el segundo exacto y elige.",
        ],
        deliverable: "Dos versiones y tabla de tiempos",
        criteria: ["Solo cambia el comienzo", "Los subtítulos se leen", "La música tiene permiso"],
        feedback:
          "Si todos paran en el mismo segundo, ahí hay una pausa o una explicación de más. Córtala.",
      },
    },
    m5: {
      photo: "videocamara",
      lead: "Descubres que YouTube también es un buscador y preparas videos que se encuentran meses después.",
      why: [
        "Aquí la gente viene a resolver algo",
        "«Cómo arreglar», «cómo se hace», «vale la pena». Un video que responde bien puede traer visitas durante años.",
      ],
      ideas: [
        [
          "Título y miniatura trabajan juntos",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Se repiten",
                items: ["Título: «Restaurar una silla»", "Miniatura: «Restaurar una silla»"],
              },
              {
                title: "Se completan",
                items: ["Título: «Restaurar una silla sin lijadora»", "Miniatura: antes y después"],
              },
            ],
          },
        ],
        [
          "Antes de publicar",
          [
            "¿Cumple lo que promete el título?",
            "¿Tiene capítulos?",
            "¿La descripción explica y enlaza?",
            "¿Los subtítulos están corregidos?",
          ],
        ],
      ],
      before: ["Sabes escribir un comienzo", "Identificaste preguntas que se repiten"],
      project: "Decides si la cuenta necesita videos largos y preparas uno completo en papel.",
      check: [
        "¿Qué escribiría alguien para encontrar tu video?",
        "¿Qué prometes en el título?",
        "¿Cuánto tiempo real te toma producirlo?",
      ],
      guide: {
        title: "El video que alguien va a buscar",
        objective: "preparar un video pensado para una búsqueda.",
        minutes: 90,
        steps: [
          "Escribe el comienzo de cinco preguntas en el buscador y anota lo que sugiere.",
          "Mira los tres primeros resultados de una y señala qué les falta.",
          "Escribe título, guion con capítulos y descripción.",
          "Diseña una miniatura legible en tamaño pequeño.",
          "Muestra título y miniatura a tres personas y pregunta qué esperan ver.",
        ],
        deliverable: "Guion, título, descripción y miniatura",
        criteria: [
          "Responde una búsqueda real",
          "Lo esperado coincide con el guion",
          "La miniatura no engaña",
        ],
        feedback:
          "Si esperan algo distinto, cambia el título antes que el guion: suele prometer de más.",
      },
    },
    m6: {
      photo: "pizarra",
      lead: "Pones orden: objetivo, público y pilares que te dicen qué publicar y qué dejar fuera.",
      why: [
        "«Hoy no sé qué subir»",
        "Esa frase desaparece cuando hay pilares. Y cuando alguien pide publicar algo fuera de lugar, tienes un argumento distinto de «no me gusta».",
      ],
      ideas: [
        [
          "Pilares de una floristería",
          {
            kind: "tabla",
            headers: ["Pilar", "Para qué", "Ejemplo"],
            rows: [
              ["Cuidado", "Que confíen", "«Tu orquídea no necesita hielo»"],
              ["Oficio", "Que valoren el precio", "Un ramo desde cero"],
              ["Ocasiones", "Que pidan a tiempo", "«Faltan 10 días»"],
            ],
          },
        ],
        [
          "Del objetivo a la pieza",
          {
            kind: "flujo",
            steps: [
              "Más encargos",
              "Falta confianza",
              "Pilar: oficio",
              "Video del armado",
              "«Encarga por mensaje»",
            ],
          },
        ],
      ],
      before: ["Conoces las posibilidades de cada red", "Tienes el diagnóstico con números"],
      project: "Escribes la estrategia de tu cuenta en una página y eliges las redes definitivas.",
      check: [
        "¿Qué pieza publicada no entra en ningún pilar?",
        "¿Tu objetivo tiene número y fecha?",
        "¿Qué red dejarás de lado?",
      ],
      guide: {
        title: "Estrategia que cabe en una página",
        objective: "tomar las decisiones que guiarán el mes.",
        minutes: 120,
        steps: [
          "Clasifica las últimas veinte publicaciones por tema y respuesta.",
          "Escribe el objetivo con su número de partida.",
          "Define tres o cuatro pilares y dos ideas para cada uno.",
          "Escribe la voz con tres ejemplos de sí y tres de no.",
          "Usa la página para aceptar o rechazar cinco ideas sueltas.",
        ],
        deliverable: "Estrategia y las cinco decisiones explicadas",
        criteria: [
          "Al menos una idea fue rechazada",
          "Los pilares responden al objetivo",
          "La voz se entiende por los ejemplos",
        ],
        feedback:
          "Si ninguna idea quedó fuera, tus pilares son tan amplios que no guían. Ponles un para qué.",
      },
    },
    m7: {
      photo: "calendario",
      lead: "Armas un calendario que sobreviva a una semana complicada.",
      why: [
        "Un calendario perfecto dura tres días",
        "Se enferma alguien, llueve, aparece una noticia triste. El bueno tiene huecos, piezas de reserva y permiso para detenerse.",
      ],
      ideas: [
        [
          "Producir por tandas",
          {
            kind: "flujo",
            steps: [
              "Lunes: ideas y guiones",
              "Martes: grabar todo",
              "Miércoles: editar",
              "Jueves: revisar y programar",
              "Viernes: conversar y medir",
            ],
          },
        ],
        [
          "Fechas con cuidado",
          {
            kind: "comparacion",
            columns: [
              { title: "Aporta", items: ["Fiesta local que el negocio vive", "Fecha del oficio"] },
              { title: "Sobra", items: ["Día internacional ajeno", "Duelo usado para vender"] },
            ],
          },
        ],
      ],
      before: ["Tu estrategia está aprobada", "Sabes cuánto tardas en una pieza"],
      project: "Entregas el calendario del mes. Es tu primera preentrega.",
      check: [
        "¿Cuántas piezas tienes de reserva?",
        "¿Quién aprueba y cuándo?",
        "¿Qué harías con lo programado si ocurre una tragedia?",
      ],
      guide: {
        title: "Un mes con aire",
        objective: "planear cuatro semanas realistas.",
        minutes: 100,
        steps: [
          "Suma tus horas disponibles por semana y reserva una cuarta parte para imprevistos.",
          "Reparte doce piezas entre pilares y formatos.",
          "Agrega responsable, fecha de aprobación y estado.",
          "Prepara dos piezas de reserva sin fecha.",
          "Simula una semana en la que pierdes dos días y reorganiza.",
        ],
        deliverable: "Calendario y versión reorganizada",
        criteria: ["Las horas alcanzan", "Los pilares están equilibrados", "Hay plan para pausar"],
        feedback:
          "Si al reorganizar todo se corrió, programa las aprobaciones antes. Casi siempre el atasco está ahí.",
      },
    },
    m8: {
      photo: "lapiz",
      lead: "Escribes textos breves que dicen algo, con ortografía cuidada y sin fórmulas gastadas.",
      why: [
        "«¡No te lo pierdas!»",
        "¿Perderme qué? Un buen texto da un dato, una imagen o una razón. El entusiasmo solo no convence a nadie.",
      ],
      ideas: [
        [
          "Quitar hasta que quede lo que importa",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Antes",
                items: [
                  "«Contamos con una amplia variedad de deliciosos postres para toda ocasión»",
                ],
              },
              { title: "Después", items: ["«Hoy hay torta de guayaba. Quedan nueve porciones»"] },
            ],
          },
          "Solo si de verdad quedan nueve.",
        ],
        [
          "Orden de un texto",
          {
            kind: "flujo",
            steps: ["Primera línea que detiene", "El dato", "El detalle humano", "Qué hacer"],
          },
        ],
      ],
      before: ["Tienes definida la voz", "Conoces el calendario de piezas"],
      project: "Escribes los textos de tus primeras seis piezas y haces el primer parcial.",
      check: [
        "¿Tu primera línea se entiende cortada?",
        "¿Qué palabra podría firmar cualquier competidor?",
        "¿Lo leíste en voz alta?",
      ],
      guide: {
        title: "Diez textos a dieta",
        objective: "aprender a recortar sin perder sentido.",
        minutes: 75,
        steps: [
          "Reúne diez textos de la cuenta o de otras del mismo rubro.",
          "Subraya datos concretos y tacha lo que diría cualquiera.",
          "Reescribe cada uno con la mitad de palabras.",
          "Escribe tres primeras líneas para el mejor.",
          "Pide a alguien que los lea en voz alta y corrige donde tropiece.",
        ],
        deliverable: "Tabla de antes y después",
        criteria: ["Cada texto tiene un dato", "La ortografía está revisada", "Se reconoce la voz"],
        feedback:
          "Si al recortar no quedó nada, el problema no era el texto: faltaba tener algo que decir. Vuelve al pilar.",
      },
    },
    m9: {
      photo: "colores",
      lead: "Diseñas piezas claras con una plantilla propia que ahorra tiempo y se reconoce.",
      why: [
        "Se ve en una pantalla de seis pulgadas y con sol",
        "Letra pequeña, texto sobre foto, cinco colores. Lo que en tu computador parecía elegante, en la calle no se lee.",
      ],
      ideas: [
        [
          "Una pieza, una jerarquía",
          {
            kind: "tabla",
            headers: ["Nivel", "Contiene"],
            rows: [
              ["1", "La idea en seis palabras o menos"],
              ["2", "El dato que la completa"],
              ["3", "La marca, pequeña"],
            ],
          },
        ],
        [
          "Prueba rápida de lectura",
          [
            "Aléjate dos metros",
            "Ponla en blanco y negro",
            "Redúcela a una miniatura",
            "Pregunta qué se lee primero",
          ],
        ],
      ],
      before: ["Los textos de las piezas están listos", "Tienes logo y colores autorizados"],
      project: "Creas tres plantillas y diseñas con ellas las piezas fijas.",
      check: [
        "¿Qué se lee primero?",
        "¿Hay suficiente contraste?",
        "¿Tienes licencia de fotos y letras?",
      ],
      guide: {
        title: "Tres plantillas para un mes",
        objective: "diseñar un sistema sencillo que se pueda repetir.",
        minutes: 120,
        steps: [
          "Dibuja en papel una plantilla para dato, otra para proceso y otra para aviso.",
          "Constrúyelas con márgenes, dos letras y tres colores.",
          "Diseña una pieza con cada una.",
          "Haz las cuatro pruebas de lectura.",
          "Pide a otra persona que haga una pieza con tu plantilla.",
        ],
        deliverable: "Plantillas y cuatro piezas",
        criteria: [
          "Se leen en miniatura",
          "La persona no necesitó ayuda",
          "El texto alternativo describe la idea",
        ],
        feedback:
          "Si la otra persona movió todo de sitio, tu plantilla tiene demasiada libertad: bloquea márgenes y tamaños.",
      },
    },
    m10: {
      photo: "video",
      lead: "Grabas y editas videos verticales con el celular, cuidando primero el sonido.",
      why: [
        "Se perdona una imagen regular, no un audio malo",
        "Un micrófono barato cerca de la boca mejora más un video que cualquier filtro.",
      ],
      ideas: [
        [
          "Planos que cuentan un proceso",
          {
            kind: "tabla",
            headers: ["Plano", "Muestra"],
            rows: [
              ["General", "Dónde estamos"],
              ["Medio", "Quién lo hace"],
              ["Detalle", "Las manos, el material"],
              ["Reacción", "Qué cambió"],
            ],
          },
        ],
        [
          "Editar es decidir",
          {
            kind: "flujo",
            steps: [
              "Elegir tomas",
              "Ordenar",
              "Cortar silencios",
              "Subtítulos",
              "Sonido",
              "Verlo mudo",
            ],
          },
        ],
      ],
      before: ["Escribes un guion corto", "Tienes permiso de las personas que saldrán"],
      project: "Grabas en una sola sesión el material de varias piezas del calendario.",
      check: [
        "¿Se entiende sin voz?",
        "¿Qué toma sobra?",
        "¿El texto queda tapado por los botones de la red?",
      ],
      guide: {
        title: "Una tarde, tres videos",
        objective: "grabar por tandas y editar con un orden claro.",
        minutes: 150,
        steps: [
          "Haz la lista de planos de tres videos y agrúpalos por lugar.",
          "Graba prueba de sonido y escúchala con audífonos.",
          "Graba cada plano cinco segundos más de lo necesario.",
          "Edita los tres siguiendo el mismo orden.",
          "Míralos sin sonido y corrige los subtítulos a mano.",
        ],
        deliverable: "Tres videos y lista de planos",
        criteria: [
          "El sonido es claro",
          "Los subtítulos no tienen errores",
          "Nada importante queda tapado",
        ],
        feedback:
          "Si te faltó un plano, no lo repares con texto en pantalla. Anótalo para tu próxima lista: así se aprende a grabar.",
      },
    },
    m11: {
      photo: "celular-web",
      lead: "Adaptas una misma idea a Reels y Shorts sin subir la copia idéntica a todas partes.",
      why: [
        "La misma idea, otra puerta",
        "En una red te descubren, en otra te buscan. Cambian la primera frase, el texto y la llamada, no la grabación completa.",
      ],
      ideas: [
        [
          "Un video, dos salidas",
          {
            kind: "tabla",
            headers: ["Qué cambia", "Reel", "Short"],
            rows: [
              ["Primera frase", "Curiosidad", "Respuesta directa"],
              ["Texto", "Invita a comentar", "Palabras que se buscan"],
              ["Siguiente paso", "Guardar o escribir", "Ver el video completo"],
            ],
          },
        ],
        [
          "Errores al reutilizar",
          [
            "Dejar la marca de agua de otra red",
            "Mencionar un botón que allí no existe",
            "Olvidar la portada",
            "Publicar todo el mismo minuto",
          ],
        ],
      ],
      before: ["Tienes tres videos editados", "Conoces la zona segura de cada pantalla"],
      project: "Completas seis piezas y presentas la segunda preentrega.",
      check: [
        "¿Qué cambiaste de una red a otra y por qué?",
        "¿Guardaste el original sin marcas?",
        "¿La portada se entiende en el perfil?",
      ],
      guide: {
        title: "Adaptar en veinte minutos",
        objective: "crear un método para reutilizar sin copiar.",
        minutes: 75,
        steps: [
          "Elige tu mejor video y guarda el original limpio.",
          "Escribe para cada red comienzo, texto y llamada.",
          "Edita ambas versiones con su portada.",
          "Cronometra cuánto tardaste.",
          "Escribe una lista de control para la próxima vez.",
        ],
        deliverable: "Dos versiones y lista de control",
        criteria: [
          "No hay marcas de agua ajenas",
          "Cada llamada existe en esa red",
          "La lista tiene menos de diez puntos",
        ],
        feedback:
          "Si tardaste más de una hora, la grabación no tenía dos comienzos posibles. La próxima vez graba ambos.",
      },
    },
    m12: {
      photo: "publico",
      lead: "Haces que la gente converse entre sí y moderas con reglas iguales para todos.",
      why: [
        "Una comunidad no es una lista de seguidores",
        "Lo es cuando alguien responde la duda de otro antes que tú. Eso se cuida, y se puede dañar en una tarde.",
      ],
      ideas: [
        [
          "¿Qué hago con este comentario?",
          {
            kind: "tabla",
            headers: ["Comentario", "Acción"],
            rows: [
              ["Crítica con razón", "Responder y resolver"],
              ["Desacuerdo respetuoso", "Dejarlo y conversar"],
              ["Insulto a otra persona", "Ocultar y avisar la regla"],
              ["Datos personales", "Quitar de inmediato"],
              ["Amenaza", "Guardar, reportar y escalar"],
            ],
          },
        ],
        [
          "Preguntas que abren conversación",
          {
            kind: "comparacion",
            columns: [
              { title: "Cierran", items: ["«¿Les gusta?»"] },
              { title: "Abren", items: ["«¿Qué cocinaba tu abuela los domingos?»"] },
            ],
          },
        ],
      ],
      before: ["Tienes piezas publicadas o listas", "Recuerdas los límites de tu acuerdo"],
      project:
        "Escribes las normas de la comunidad y empiezas a llevar el registro de conversaciones.",
      check: [
        "¿Aplicarías la misma regla a un amigo?",
        "¿Qué crítica borraste y no debías?",
        "¿Quién participa más y qué necesita?",
      ],
      guide: {
        title: "Moderar veinte comentarios",
        objective: "tomar decisiones consistentes y explicarlas.",
        minutes: 75,
        steps: [
          "Escribe seis normas en lenguaje sencillo.",
          "Reúne o inventa veinte comentarios variados, sin nombres.",
          "Decide para cada uno: responder, dejar, ocultar, reportar o escalar.",
          "Pide a otra persona que haga lo mismo por su cuenta.",
          "Comparen diferencias y ajusta las normas.",
        ],
        deliverable: "Normas y tabla con las dos decisiones",
        criteria: [
          "Las críticas legítimas se conservan",
          "Las diferencias llevaron a un ajuste",
          "Las amenazas se escalan",
        ],
        feedback:
          "Si dudaste en muchos, tu norma dice «respeto» y no explica qué significa. Agrega un ejemplo.",
      },
    },
    m13: {
      photo: "microfono",
      lead: "Atiendes preguntas y reclamos con rapidez, claridad y buen trato, aunque del otro lado no lo haya.",
      why: [
        "Todos los demás están leyendo",
        "La respuesta a un reclamo público no es solo para quien reclama. Cien personas silenciosas deciden ahí si confiar.",
      ],
      ideas: [
        [
          "Responder un reclamo",
          {
            kind: "flujo",
            steps: [
              "Reconoce lo ocurrido",
              "Pide el dato por privado",
              "Di qué harás y cuándo",
              "Cumple",
              "Cierra en público",
            ],
          },
        ],
        [
          "El mismo reclamo, dos respuestas",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Enciende",
                items: ["«Lamentamos los inconvenientes»", "«Usted no leyó las condiciones»"],
              },
              {
                title: "Calma",
                items: ["«Tu pedido llegó dos horas tarde y frío. Tienes razón en molestarte»"],
              },
            ],
          },
        ],
      ],
      before: ["Tus normas están publicadas", "Sabes a quién escalar cada tema"],
      project: "Escribes el protocolo de atención con tiempos, respuestas modelo y límites.",
      check: [
        "¿Qué dato nunca pides en público?",
        "¿Prometiste algo que no depende de ti?",
        "¿Cuándo una respuesta modelo no sirve?",
      ],
      guide: {
        title: "Quince respuestas y cuándo no usarlas",
        objective: "crear un protocolo que ayude sin sonar a robot.",
        minutes: 100,
        steps: [
          "Haz la lista de las quince preguntas o quejas más comunes.",
          "Escribe una respuesta para cada una con la voz de la marca.",
          "Marca qué parte debe cambiar siempre.",
          "Define tiempos de respuesta reales y horario.",
          "Ensaya con alguien que haga de cliente molesto durante diez minutos.",
        ],
        deliverable: "Protocolo y notas del ensayo",
        criteria: [
          "Los tiempos se pueden cumplir",
          "Los datos se piden en privado",
          "El ensayo produjo cambios",
        ],
        feedback:
          "Si durante el ensayo te defendiste, vuelve al primer paso: reconocer lo ocurrido no es admitir toda la culpa.",
      },
    },
    m14: {
      photo: "cuentas",
      lead: "Eliges pocos números, los comparas bien y los conviertes en una decisión.",
      why: [
        "«Subimos 300 % en alcance»",
        "¿Desde cuánto? ¿Y eso qué cambió? Un informe honesto cabe en una página y termina con una propuesta.",
      ],
      ideas: [
        [
          "Tres publicaciones, ¿cuál fue mejor?",
          {
            kind: "tabla",
            headers: ["Pieza", "Alcance", "Guardados", "Mensajes"],
            rows: [
              ["Frase del lunes", "4.000", "3", "0"],
              ["Cómo cuidar la orquídea", "900", "71", "4"],
              ["Ramo desde cero", "1.300", "22", "11"],
            ],
          },
          "Cifras inventadas. Depende del objetivo: si buscas encargos, la tercera.",
        ],
        [
          "Un porcentaje sin base engaña",
          [
            "De 2 a 6 mensajes es 200 % más, y son cuatro mensajes",
            "Compara semanas parecidas",
            "Di cuántas piezas analizaste",
            "Una coincidencia no es una causa",
          ],
        ],
      ],
      before: ["Tienes al menos dos semanas de actividad", "Conservas los números del primer día"],
      project: "Construyes el tablero y presentas la tercera preentrega.",
      check: [
        "¿Qué número está ligado al objetivo?",
        "¿Qué pieza te sorprendió?",
        "¿Qué dejarías de hacer?",
      ],
      guide: {
        title: "El informe de una página",
        objective: "contarle al dueño qué pasó y qué conviene hacer.",
        minutes: 90,
        steps: [
          "Copia los datos de cada pieza a una hoja con las mismas columnas.",
          "Calcula tasas y compáralas con el punto de partida.",
          "Escribe qué funcionó, qué no y qué no puedes saber.",
          "Propón un cambio para el mes siguiente con su indicador.",
          "Preséntalo en cinco minutos a alguien que no use redes.",
        ],
        deliverable: "Hoja de datos e informe",
        criteria: [
          "Los porcentajes muestran su base",
          "Se reconoce al menos un límite",
          "Hay una sola prioridad",
        ],
        feedback:
          "Si quien te escuchó preguntó «¿y entonces?», falta la recomendación en la primera línea.",
      },
    },
    m15: {
      photo: "mercado",
      lead: "Decides cuándo vale la pena pagar por difundir y preparas una campaña corta.",
      why: [
        "Impulsar por impulso",
        "El botón azul es tentador. Sin objetivo ni límite, compra vistas de gente que nunca vendrá.",
      ],
      ideas: [
        [
          "¿Pago por esta pieza?",
          {
            kind: "flujo",
            steps: [
              "¿Funcionó sin pagar?",
              "¿Lleva a una acción?",
              "¿Podemos atender más gente?",
              "¿Hay límite de gasto?",
              "Entonces sí",
            ],
          },
        ],
        [
          "Una campaña de siete días",
          {
            kind: "tabla",
            headers: ["Día", "Qué"],
            rows: [
              ["1–2", "Contar el problema"],
              ["3–4", "Mostrar el proceso y resolver dudas"],
              ["5–6", "Invitar a actuar"],
              ["7", "Agradecer y cerrar"],
            ],
          },
        ],
      ],
      before: ["Sabes qué pieza funcionó y con qué dato", "El dueño autoriza cualquier gasto"],
      project: "Planeas la campaña de cierre del mes, real o simulada.",
      check: [
        "¿Qué pasa si llegan veinte mensajes en una hora?",
        "¿Quién paga y con qué límite?",
        "¿Se nota que es publicidad?",
      ],
      guide: {
        title: "Siete días con un propósito",
        objective: "planear una campaña pequeña con principio y fin.",
        minutes: 100,
        steps: [
          "Escribe una meta con número y una acción única.",
          "Elige piezas existentes que sirvan y señala las que faltan.",
          "Define público, días y gasto máximo, aunque sea simulado.",
          "Prepara las respuestas para las preguntas que llegarán.",
          "Escribe cuándo la detendrías antes de tiempo.",
        ],
        deliverable: "Plan de campaña de dos páginas",
        criteria: ["Una sola acción", "Lo simulado está rotulado", "Hay capacidad para responder"],
        feedback:
          "Si necesitas crear siete piezas nuevas, la campaña es muy grande. Empieza por reutilizar las dos que ya funcionaron.",
      },
    },
    m16: {
      photo: "radio",
      lead: "Distingues una molestia de una crisis y actúas con orden cuando de verdad llega.",
      why: [
        "La peor respuesta se escribe con rabia o con miedo",
        "Un plan de una página, hecho un martes tranquilo, vale más que toda tu experiencia un sábado por la noche.",
      ],
      ideas: [
        [
          "¿Qué tan grave es?",
          {
            kind: "tabla",
            headers: ["Nivel", "Ejemplo", "Quién decide"],
            rows: [
              ["Molestia", "Un pedido tarde", "Tú, con el protocolo"],
              ["Alerta", "Varias quejas iguales en un día", "Tú y el dueño"],
              ["Crisis", "Alguien se enfermó", "El dueño, con asesoría"],
            ],
          },
        ],
        [
          "La primera hora",
          {
            kind: "flujo",
            steps: [
              "Pausar lo programado",
              "Guardar evidencia",
              "Averiguar los hechos",
              "Avisar a quien decide",
              "Un mensaje breve y cierto",
            ],
          },
        ],
      ],
      before: ["Tu protocolo está en uso", "Tienes los contactos de quienes deciden"],
      project:
        "Terminas el plan de crisis, haces el último parcial y presentas el informe del mes.",
      check: [
        "¿Qué publicación programada quedaría mal en una crisis?",
        "¿Qué no sabes todavía y no debes afirmar?",
        "¿Cuándo se da por cerrada?",
      ],
      guide: {
        title: "Simulacro de sábado",
        objective: "probar tu plan de crisis con reloj.",
        minutes: 90,
        steps: [
          "Escribe el plan en una página: niveles, contactos, primeras acciones y vocería.",
          "Pide a alguien que invente una situación grave y te la cuente por partes durante treinta minutos.",
          "Actúa según el plan y anota la hora de cada decisión.",
          "Redacta el primer mensaje público sin afirmar lo que no sabes.",
          "Revisen juntos qué faltó y corrige el plan.",
        ],
        deliverable: "Plan corregido y cronología del simulacro",
        criteria: [
          "Lo programado se pausó",
          "El mensaje separa hechos de lo que se investiga",
          "Se avisó a quien decide",
        ],
        feedback:
          "Si tu mensaje dice «nunca había ocurrido» o «no es nuestra culpa», quítalo. Todavía no lo sabes, y no ayuda a quien está afectado.",
      },
    },
  },
  exams: {
    m8: {
      title: "Parcial 1: redes, estrategia y textos",
      questions: [
        opcion(
          "Un amigo te pide manejar la cuenta de su negocio y te envía su contraseña. Lo correcto es",
          "pedir acceso con tu propio usuario y dejar un acuerdo",
          ["guardarla en un chat", "cambiarla sin avisar", "usarla solo de noche"],
          "Cada persona con su acceso; se puede retirar sin afectar la cuenta.",
        ),
        opcion(
          "Para contestar siempre la misma pregunta sobre horarios en Instagram conviene",
          "la biografía y una destacada",
          ["un reel diario", "borrar las preguntas", "un mensaje en otra red"],
          "Son espacios fijos que se consultan en cualquier momento.",
        ),
        opcion(
          "¿Qué pieza es mejor para que la gente la guarde?",
          "Un carrusel con pasos claros",
          ["Una frase motivadora", "Una foto sin texto", "Una historia de un segundo"],
          "Se guarda lo que se quiere volver a consultar.",
        ),
        opcion(
          "Un pilar de contenido es",
          "un tema con un propósito que se repite",
          ["una publicación fija", "el horario de publicación", "un anuncio pagado"],
          "Ordena qué publicar y para qué.",
        ),
        opcion(
          "¿Cuál objetivo está bien escrito?",
          "Pasar de 5 a 12 encargos por mensaje antes del 30 de junio",
          ["Crecer", "Que nos vean", "Publicar bonito"],
          "Tiene punto de partida, meta y fecha.",
        ),
        opcion(
          "Tu calendario pide 18 horas por semana y tienes 8. Debes",
          "reducir piezas",
          ["trabajar sin dormir", "copiar piezas ajenas", "publicar sin revisar"],
          "La frecuencia se decide según lo que se puede sostener.",
        ),
        opcion(
          "Hay una tragedia en la ciudad y tienes una promoción programada. Primero",
          "pausas lo programado",
          ["publicas igual", "agregas un lazo negro a la promoción", "subes el presupuesto"],
          "Lo programado puede resultar ofensivo en otro contexto.",
        ),
        opcion(
          "¿Qué texto tiene más información útil?",
          "«Hoy hay torta de guayaba hasta las 5»",
          ["«Los mejores postres»", "«¡No te lo pierdas!»", "«Pasión por lo dulce»"],
          "Da un dato concreto y un límite real.",
        ),
        vf(
          "Una marca debe estar en todas las redes para no perder público.",
          false,
          "Conviene elegir las que usa su público y se pueden atender bien.",
        ),
        opcion(
          "En YouTube, un título y una miniatura funcionan mejor si",
          "se completan sin prometer de más",
          ["dicen exactamente lo mismo", "ocultan el tema", "usan palabras de otro video"],
          "Juntos explican qué encontrará la persona.",
        ),
      ],
    },
    m16: {
      title: "Parcial 2: producción, comunidad y crisis",
      questions: [
        opcion(
          "¿Qué mejora más un video grabado con celular?",
          "Acercar el micrófono y elegir buena luz",
          ["Agregar diez filtros", "Grabarlo en horizontal", "Subir el volumen de la música"],
          "Que se oiga y se vea bien es la base.",
        ),
        opcion(
          "Vas a llevar un video de TikTok a Instagram. Debes",
          "usar el original sin marca de agua y adaptar texto y portada",
          ["subir la copia descargada", "cambiar solo el color", "publicarlo sin subtítulos"],
          "Cada red tiene su contexto y sus botones.",
        ),
        opcion(
          "Un cliente escribe: «mi pedido llegó frío». La mejor respuesta es",
          "reconocerlo, pedir el dato por privado y decir qué harás",
          [
            "borrar el comentario",
            "«Lamentamos los inconvenientes»",
            "explicarle que es un caso aislado",
          ],
          "Reconoce el hecho y abre una solución.",
        ),
        opcion(
          "Alguien publica en tu página el teléfono de otra persona. Hay que",
          "quitarlo de inmediato",
          ["dejarlo, es libertad de expresión", "responder con un emoji", "esperar a que lo pidan"],
          "Son datos personales expuestos sin permiso.",
        ),
        opcion(
          "Pasaste de 2 a 6 mensajes. Lo honesto es informar",
          "«4 mensajes más; la base es pequeña»",
          ["«crecimos 200 %», sin más", "«resultado histórico»", "nada"],
          "El porcentaje solo se entiende con su base.",
        ),
        opcion(
          "Si el objetivo es recibir encargos, el número que más importa es",
          "los mensajes con pedidos",
          ["los me gusta", "los seguidores", "las impresiones"],
          "Es la acción que se quería provocar.",
        ),
        opcion(
          "¿Cuándo conviene pagar por difundir una pieza?",
          "Cuando ya funcionó, lleva a una acción y hay límite de gasto",
          ["Cuando no la vio nadie", "Siempre", "Cuando el dueño está aburrido"],
          "Pagar amplía lo que funciona; no arregla lo que no.",
        ),
        opcion(
          "En la primera hora de una crisis NO se debe",
          "afirmar causas que aún no se conocen",
          ["guardar evidencia", "pausar publicaciones", "avisar a quien decide"],
          "Desmentirse después empeora todo.",
        ),
        vf(
          "Una crítica respetuosa y con razón debe borrarse para cuidar la imagen.",
          false,
          "Se responde. Borrarla suele generar más desconfianza.",
        ),
        opcion(
          "Para publicar un video donde sale una clienta necesitas",
          "su autorización para ese uso",
          ["que haya comprado algo", "que sea en un lugar público", "etiquetarla después"],
          "El permiso se pide antes y para algo concreto.",
        ),
      ],
    },
  },
});
