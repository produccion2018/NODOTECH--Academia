import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "mercado",
    hello:
      "Vas a hacer una campaña completa para alguien de tu ciudad: desde preguntar en la calle hasta explicar, con números, qué pasó.",
    hook: [
      "Nadie compra porque publicaste mucho",
      "Compra porque alguien entendió su problema y se lo resolvió a un precio que puede pagar. El anuncio es solo la última parte de esa historia.",
    ],
    firstWeek: [
      "Elige un negocio, proyecto o causa cercana y pide permiso para trabajar con él",
      "Visítalo y pregunta a tres clientes por qué volvieron",
      "Mira la primera clase con esas respuestas a mano",
      "Abre una hoja con dos columnas: «lo sé» y «lo supongo»",
    ],
    ai: "Puedes usar asistentes para proponer titulares, ordenar entrevistas o revisar ortografía. Los datos de clientes, los testimonios y las cifras nunca se inventan ni se generan: se consiguen o se rotulan como simulados.",
    doubts: [
      ["¿Tengo que invertir dinero?", "No. Los anuncios se pueden planear y simular"],
      [
        "¿Y si no conozco ningún negocio?",
        "Sirve una fundación, un grupo de barrio o el emprendimiento de un familiar",
      ],
      [
        "¿Hace falta saber matemáticas?",
        "Sumar, dividir y sacar porcentajes. Lo haremos con ejemplos",
      ],
    ],
    closing:
      "La columna «lo supongo» va a estar llena al principio. El trabajo de la primera etapa es ir pasando cosas a la otra.",
  },
  intro: {
    photo: "periodico",
    lead: "Primero entender y decidir; después anunciar, medir y corregir.",
    ideas: [
      [
        "El orden que evita gastar mal",
        {
          kind: "flujo",
          steps: [
            "¿Qué problema?",
            "¿De quién?",
            "¿Por qué tú?",
            "¿Dónde está esa persona?",
            "¿Qué le dices?",
            "¿Funcionó?",
          ],
        },
      ],
      [
        "Una misma panadería, dos campañas",
        {
          kind: "comparacion",
          columns: [
            {
              title: "Sin estrategia",
              items: ["«¡Los mejores panes!»", "A toda la ciudad", "Se mide en me gusta"],
            },
            {
              title: "Con estrategia",
              items: [
                "«Desayuno para la oficina, listo a las 7»",
                "A empresas a 2 km",
                "Se mide en pedidos",
              ],
            },
          ],
        },
      ],
    ],
    tools: [
      ["Hojas de cálculo", "Presupuesto, costos e indicadores"],
      ["Formularios y entrevistas", "Escuchar al mercado"],
      ["Search Console y Analytics", "Cómo te encuentran y qué hacen"],
      ["Google Ads y Meta Ads", "Planear anuncios, con o sin inversión"],
      ["Editor de diseño y correo", "Piezas y mensajes"],
    ],
    closing:
      "Todas las decisiones de la carrera caben en una frase: qué cambia, para quién y cómo lo sabremos. Úsala para revisar cada entrega.",
  },
  project: {
    brief:
      "Creas una campaña para una organización de tu ciudad que dé su autorización. Puede ser una campaña pequeña o una simulación bien hecha. En ambos casos hay público investigado, propuesta comprobable, piezas terminadas, página de destino, cuentas visibles y un informe que dice la verdad.",
    requirements: [
      "Diagnóstico con entrevistas y al menos dos fuentes públicas",
      "Un público principal elegido y otro descartado, con razones",
      "Propuesta de valor respaldada por una prueba",
      "Embudo con un indicador por paso",
      "Presupuesto calculado desde el margen del producto",
      "Regla escrita para detener la campaña",
      "Seis piezas y una página de destino",
      "Rótulo «real», «estimado» o «simulado» en cada cifra",
    ],
    deliverables: [
      "Estrategia en un máximo de diez páginas",
      "Piezas finales y página de destino",
      "Hoja de presupuesto e indicadores con fórmulas",
      "Informe y presentación de diez minutos a la organización",
    ],
    criteria: [
      "Se puede seguir el camino de cada decisión hasta su evidencia",
      "La meta se sostiene con cuentas y no con entusiasmo",
      "Los mensajes prometen lo que el negocio cumple",
      "El informe reconoce lo que no funcionó o lo que no se puede saber",
    ],
  },
  milestones: [
    {
      after: "m5",
      title: "Diagnóstico y público",
      objective: "Demostrar que conoces a quién le hablas y qué puede ofrecerle la organización.",
      steps: [
        "Haz cinco entrevistas a clientes o posibles clientes y resume patrones.",
        "Revisa tres competidores y dos fuentes públicas sobre el sector o la ciudad.",
        "Elige un público principal y explica a cuál renuncias.",
        "Escribe la propuesta de valor y la prueba que la sostiene.",
      ],
      deliverable: "Diagnóstico de cuatro páginas con anexos de entrevistas sin nombres",
      criteria: [
        "Las conclusiones citan evidencia",
        "Se renunció a un público",
        "La propuesta se puede comprobar",
      ],
      feedback:
        "Si tu propuesta dice «calidad y buen servicio», cualquiera podría firmarla. Vuelve a las entrevistas y busca la razón exacta por la que alguien regresó.",
      days: 80,
    },
    {
      after: "m8",
      title: "Estrategia y presencia base",
      objective: "Fijar objetivos, canales y marca antes de producir piezas.",
      steps: [
        "Dibuja el embudo y define un indicador por paso.",
        "Escribe tres objetivos con número, fecha y punto de partida.",
        "Elige dos canales y justifica por qué no otros.",
        "Entrega la guía de marca de una página y las mejoras de búsqueda propuestas.",
      ],
      deliverable: "Estrategia, guía de marca y lista de mejoras para buscadores",
      criteria: [
        "Hay punto de partida medido o declarado desconocido",
        "Los canales salen del público",
        "La guía permite que otro haga una pieza",
      ],
      feedback:
        "Si elegiste cuatro canales, calcula las horas semanales que piden. Con dos bien atendidos hay más resultado y puedes medir mejor.",
      days: 135,
    },
    {
      after: "m14",
      title: "Campaña lista para salir",
      objective: "Revisar piezas, cuentas y medición antes de publicar o simular.",
      steps: [
        "Presenta presupuesto con margen, costo máximo por cliente y regla de parada.",
        "Entrega las seis piezas y la página de destino.",
        "Prueba la medición completa con una visita tuya, o describe cómo se haría si es simulación.",
        "Pide la aprobación escrita de la organización.",
      ],
      deliverable: "Hoja de presupuesto, piezas, página y prueba de medición",
      criteria: [
        "El costo máximo sale del margen",
        "Pieza y página prometen lo mismo",
        "Se registra la acción que importa",
      ],
      feedback:
        "Revisa si el costo por cliente que esperas es menor que lo que ganas con él. Si no, cambia oferta, precio o canal antes de gastar.",
      days: 240,
    },
  ],
  modules: {
    m1: {
      photo: "publico",
      lead: "Ordenas las ideas básicas del marketing y aprendes a mirar un negocio completo.",
      why: [
        "Publicar es una parte pequeña",
        "Producto, precio, lugar de entrega y atención también son marketing. Ningún anuncio arregla un pedido que llega frío.",
      ],
      ideas: [
        [
          "Cuatro decisiones de un almuerzo",
          {
            kind: "tabla",
            headers: ["Decisión", "Pregunta"],
            rows: [
              ["Producto", "¿Qué trae y para quién?"],
              ["Precio", "¿Cuánto cuesta hacerlo y cuánto vale para esa persona?"],
              ["Plaza", "¿Dónde y a qué hora lo recibe?"],
              ["Promoción", "¿Cómo se entera?"],
            ],
          },
        ],
        [
          "Necesidad, deseo y compra",
          {
            kind: "flujo",
            steps: [
              "Tengo hambre",
              "Quiero algo casero",
              "Este queda cerca",
              "Lo pruebo",
              "Vuelvo o no",
            ],
          },
        ],
      ],
      before: ["Tienes una organización con la que practicar", "Hablaste con al menos un cliente"],
      project:
        "Haces la radiografía de la organización: qué vende, cómo lo entrega y qué dice de sí misma.",
      check: [
        "¿Cuál de las cuatro decisiones está más débil?",
        "¿Qué hace la gente antes de comprar?",
        "¿Qué quiere la organización en realidad: ventas, citas, donaciones?",
      ],
      guide: {
        title: "Cliente por un día",
        objective: "vivir la experiencia de compra antes de opinar sobre ella.",
        minutes: 90,
        steps: [
          "Busca a la organización en internet como si no la conocieras.",
          "Pregunta, compra o pide información y anota cada paso con su tiempo.",
          "Haz lo mismo con un competidor.",
          "Compara producto, precio, lugar y promoción.",
          "Escribe tres cosas que mejorarías sin gastar en anuncios.",
        ],
        deliverable: "Relato de las dos compras y tabla comparativa",
        criteria: [
          "Hay tiempos y hechos, no solo opiniones",
          "Se compararon los cuatro aspectos",
          "Las mejoras son realizables",
        ],
        feedback:
          "Si solo encontraste defectos de diseño, mira de nuevo la espera, las respuestas y la entrega. Ahí se pierden más ventas.",
      },
    },
    m2: {
      photo: "microfono",
      lead: "Consigues evidencia sin gastar una fortuna: datos públicos, preguntas buenas y pruebas pequeñas.",
      why: [
        "Tu familia va a decir que sí",
        "Preguntar «¿te gustaría?» produce respuestas amables. Preguntar «¿cuándo fue la última vez?» produce información.",
      ],
      ideas: [
        [
          "Preguntas que engañan y preguntas que sirven",
          {
            kind: "comparacion",
            columns: [
              { title: "Engañan", items: ["«¿Comprarías esto?»", "«¿Te parece buena idea?»"] },
              {
                title: "Sirven",
                items: [
                  "«¿Cómo lo resolviste la última vez?»",
                  "«¿Cuánto pagaste?»",
                  "«¿Qué casi te hace desistir?»",
                ],
              },
            ],
          },
        ],
        [
          "De lo barato a lo caro",
          {
            kind: "flujo",
            steps: [
              "Datos públicos",
              "Observar",
              "Entrevistar",
              "Encuestar",
              "Probar una oferta pequeña",
            ],
          },
        ],
      ],
      before: ["Conoces la experiencia de compra", "Tienes tu hoja de «lo sé» y «lo supongo»"],
      project: "Haces las primeras entrevistas y buscas datos públicos de tu ciudad.",
      check: [
        "¿Qué suposición se cayó?",
        "¿Cuántas personas dijeron lo mismo sin que se lo sugirieras?",
        "¿De qué fecha es el dato que citas?",
      ],
      guide: {
        title: "Cinco conversaciones",
        objective: "descubrir cómo decide la gente a la que quieres llegar.",
        minutes: 150,
        steps: [
          "Escribe seis preguntas sobre hechos pasados.",
          "Conversa con cinco personas durante diez minutos, con permiso para tomar notas.",
          "Anota frases textuales, sin nombres.",
          "Agrupa lo repetido y separa lo que dijo una sola persona.",
          "Busca un dato público que confirme o contradiga un hallazgo.",
        ],
        deliverable: "Resumen de patrones con frases y el dato público con su fuente",
        criteria: [
          "Las preguntas no sugieren respuesta",
          "Se distingue patrón de caso aislado",
          "La fuente tiene fecha y enlace",
        ],
        feedback:
          "Si las cinco personas son amigas tuyas, repite con dos desconocidas. La diferencia suele ser grande.",
      },
    },
    m3: {
      photo: "mapa",
      lead: "Divides un mercado en grupos y te atreves a elegir uno.",
      why: [
        "«Todo el mundo» no tiene dirección",
        "Un mensaje para todos no le habla a nadie. Elegir da miedo porque obliga a renunciar, y ahí empieza la estrategia.",
      ],
      ideas: [
        [
          "Un gimnasio, tres grupos",
          {
            kind: "tabla",
            headers: ["Grupo", "Busca", "Le estorba"],
            rows: [
              ["Mayores de 60", "Moverse sin dolor", "Música fuerte y prisa"],
              ["Trabajan en oficina", "Terminar en 40 minutos", "Horarios"],
              ["Compiten", "Equipos y peso", "Gente aprendiendo"],
            ],
          },
        ],
        [
          "¿Vale la pena este grupo?",
          [
            "¿Es suficiente gente cerca?",
            "¿Puedes llegar a ella?",
            "¿Le importa el problema?",
            "¿Puedes atenderla mejor que otros?",
          ],
        ],
      ],
      before: [
        "Tienes patrones de tus entrevistas",
        "Encontraste un dato de población o de sector",
      ],
      project: "Eliges el público principal de la campaña y escribes a quién no le hablarás.",
      check: [
        "¿Qué grupo dejaste fuera y por qué?",
        "¿Cuántas personas son, con qué fuente?",
        "¿Tu división explica conductas distintas o solo edades?",
      ],
      guide: {
        title: "Elegir y renunciar",
        objective: "tomar una decisión de público con argumentos.",
        minutes: 75,
        steps: [
          "Propón tres grupos a partir de lo que buscan y no solo de su edad.",
          "Puntúa cada uno del 1 al 5 en tamaño, acceso, interés y capacidad de atenderlo.",
          "Estima el tamaño con un dato público y muestra la cuenta.",
          "Elige uno y escribe la renuncia.",
          "Cuéntaselo al dueño de la organización y registra su reacción.",
        ],
        deliverable: "Tabla de puntaje, cuenta del tamaño y decisión",
        criteria: [
          "Los grupos se diferencian por lo que necesitan",
          "La cuenta se puede repetir",
          "La renuncia está escrita",
        ],
        feedback:
          "Si dos grupos obtuvieron el mismo puntaje, elige aquel con el que puedas hablar mañana mismo: aprenderás más rápido.",
      },
    },
    m4: {
      photo: "lapices",
      lead: "Resumes lo que averiguaste en una ficha de cliente que ayude a decidir.",
      why: [
        "María, 32 años, le gusta el café",
        "Esa ficha no sirve para nada. Una útil dice qué la hace dudar, a quién consulta y qué palabra usa para su problema.",
      ],
      ideas: [
        [
          "Ficha decorativa y ficha útil",
          {
            kind: "comparacion",
            columns: [
              { title: "Decorativa", items: ["Foto, signo y mascota", "Frase inspiradora"] },
              {
                title: "Útil",
                items: [
                  "«Pregunta el precio antes que nada»",
                  "«Compara con lo que le recomendó su hermana»",
                  "«Compra después de las 8 p. m.»",
                ],
              },
            ],
          },
        ],
        [
          "El camino de su decisión",
          {
            kind: "flujo",
            steps: ["Algo lo dispara", "Busca", "Compara", "Duda", "Decide", "Cuenta cómo le fue"],
          },
        ],
      ],
      before: ["Elegiste un público principal", "Guardas las frases textuales"],
      project: "Construyes la ficha que usarás para revisar cada pieza de la campaña.",
      check: [
        "¿Qué línea de la ficha viene de una entrevista?",
        "¿Qué objeción aparece justo antes de comprar?",
        "¿Qué decisión de campaña cambió gracias a la ficha?",
      ],
      guide: {
        title: "Una ficha con pruebas",
        objective: "representar a tu cliente sin inventarlo.",
        minutes: 60,
        steps: [
          "Reúne las frases de tus entrevistas.",
          "Completa situación, disparador, criterios, objeciones y canales.",
          "Marca cada línea como observada o supuesta.",
          "Consigue una conversación más para resolver una suposición.",
          "Escribe tres decisiones que la ficha te ayuda a tomar.",
        ],
        deliverable: "Ficha de una página y las tres decisiones",
        criteria: [
          "Lo supuesto está señalado",
          "Incluye objeciones reales",
          "No aparecen datos personales de nadie",
        ],
        feedback: "Si puedes borrar una línea sin que cambie ninguna decisión, bórrala.",
      },
    },
    m5: {
      photo: "fachada",
      lead: "Dices en una frase por qué alguien debería elegirte y lo respaldas.",
      why: [
        "«Calidad, confianza y servicio»",
        "Lo dicen todos, así que no lo dice nadie. Una buena propuesta nombra a alguien, un problema y una prueba.",
      ],
      ideas: [
        [
          "Una frase que se puede comprobar",
          {
            kind: "tabla",
            headers: ["Parte", "Taller de bicicletas"],
            rows: [
              ["Para quién", "Quienes van al trabajo en bici"],
              ["Problema", "No pueden quedarse sin ella una semana"],
              ["Promesa", "Reparada el mismo día"],
              ["Prueba", "Si no está lista a las 6, no pagas la mano de obra"],
            ],
          },
        ],
        [
          "Pásala por tres filtros",
          [
            "¿Un competidor podría decir lo mismo?",
            "¿A tu cliente le importa?",
            "¿El negocio lo cumple un lunes difícil?",
          ],
        ],
      ],
      before: ["Tu ficha muestra objeciones", "Conoces lo que dicen los competidores"],
      project: "Fijas la propuesta de la campaña y presentas el diagnóstico completo.",
      check: [
        "¿Qué prueba sostiene tu promesa?",
        "¿Qué dirían los competidores?",
        "¿Quién en el negocio confirmó que se puede cumplir?",
      ],
      guide: {
        title: "La frase en la puerta",
        objective: "escribir y probar una propuesta de valor.",
        minutes: 75,
        steps: [
          "Escribe tres versiones con para quién, problema, promesa y prueba.",
          "Pásalas por los tres filtros y descarta una.",
          "Muéstralas cinco segundos a cinco personas del público y pregunta qué ofrecen y a quién.",
          "Pregunta al negocio si puede cumplirlo en su peor día.",
          "Escribe la versión final.",
        ],
        deliverable: "Tres versiones, respuestas y versión final",
        criteria: [
          "Se probó con gente del público",
          "El negocio confirmó que lo cumple",
          "La prueba es concreta",
        ],
        feedback: "Si la gente repite tu frase con otras palabras y mejora, usa las suyas.",
      },
    },
    m6: {
      photo: "colores",
      lead: "Construyes una marca reconocible, con voz propia y sin copiar la de nadie.",
      why: [
        "Una marca es lo que recuerdan de ti",
        "El logo ayuda, pero lo que queda es la suma: cómo contestas, cómo se ve, qué cumples. La coherencia hace más que un buen dibujo.",
      ],
      ideas: [
        [
          "La misma respuesta con tres voces",
          {
            kind: "tabla",
            headers: ["Voz", "«No hay cupo hoy»"],
            rows: [
              ["Formal", "«Hoy no contamos con disponibilidad. ¿Le agendamos mañana?»"],
              ["Cercana", "«Hoy ya estamos llenos. ¿Te guardo uno para mañana?»"],
              ["Brusca", "«No hay»"],
            ],
          },
        ],
        [
          "Identidad mínima",
          [
            "Dos colores y uno de apoyo, con contraste",
            "Una letra para títulos y otra para texto",
            "Tres palabras que describen la voz",
            "Tres cosas que la marca nunca diría",
          ],
        ],
      ],
      before: [
        "Tu propuesta está confirmada",
        "Tienes permiso para usar el logo de la organización",
      ],
      project: "Escribes la guía de una página que hará coherentes todas tus piezas.",
      check: [
        "¿Reconocerían tu publicación sin el logo?",
        "¿Qué nunca diría la marca?",
        "¿Tus colores se leen sobre fondo claro y oscuro?",
      ],
      guide: {
        title: "La guía de una página",
        objective: "permitir que otra persona haga una pieza que parezca de la marca.",
        minutes: 100,
        steps: [
          "Reúne diez piezas actuales de la organización y marca lo que se repite.",
          "Decide colores, letras y voz respetando lo que ya reconocen los clientes.",
          "Escribe la misma respuesta difícil con la voz elegida.",
          "Pide a alguien que haga una publicación usando solo la guía.",
          "Corrige la guía según lo que interpretó mal.",
        ],
        deliverable: "Guía de una página y la pieza de prueba",
        criteria: [
          "Respeta la identidad existente",
          "Incluye ejemplos y no solo adjetivos",
          "La pieza ajena resulta reconocible",
        ],
        feedback:
          "Si la pieza salió distinta, seguro escribiste «moderno» o «amigable» sin un ejemplo al lado.",
      },
    },
    m7: {
      photo: "pizarra",
      lead: "Conviertes la investigación en un plan con objetivos, canales y prioridades.",
      why: [
        "Un plan dice también qué no se hará",
        "Sin prioridades, la semana se va en publicar por publicar. Con un embudo y tres números sabes dónde actuar.",
      ],
      ideas: [
        [
          "Dónde se pierde la gente",
          {
            kind: "barras",
            items: [
              { label: "Ven la publicación", value: 1000 },
              { label: "Entran a la página", value: 60 },
              { label: "Escriben", value: 12 },
              { label: "Compran", value: 3 },
            ],
          },
          "Cifras inventadas. ¿Conviene traer más visitas o mejorar la respuesta?",
        ],
        [
          "Deseo y objetivo",
          {
            kind: "comparacion",
            columns: [
              { title: "Deseo", items: ["«Crecer en redes»"] },
              {
                title: "Objetivo",
                items: ["«Pasar de 4 a 10 pedidos de oficina por semana antes del 30 de abril»"],
              },
            ],
          },
        ],
      ],
      before: ["Tienes público, propuesta y marca", "Conoces algún número actual del negocio"],
      project: "Escribes la estrategia: embudo, tres objetivos y dos canales.",
      check: [
        "¿En qué paso se pierde más gente?",
        "¿Qué dejarás de hacer?",
        "¿Cómo medirás cada objetivo sin herramientas caras?",
      ],
      guide: {
        title: "Estrategia en una hoja",
        objective: "resumir el plan de modo que quepa en una conversación.",
        minutes: 120,
        steps: [
          "Dibuja el embudo con los números que tengas y marca los desconocidos.",
          "Elige el paso más débil.",
          "Convierte los deseos del negocio en tres objetivos que se puedan comprobar.",
          "Selecciona dos canales y calcula las horas semanales.",
          "Explícaselo al negocio en cinco minutos y ajusta.",
        ],
        deliverable: "Hoja de estrategia y ajustes tras la conversación",
        criteria: [
          "Los objetivos se pueden comprobar",
          "Las horas son realistas",
          "Lo desconocido está señalado",
        ],
        feedback:
          "Si no hay ningún número de partida, tu primer objetivo es medir durante dos semanas. También es una decisión estratégica.",
      },
    },
    m8: {
      photo: "biblioteca",
      lead: "Logras que te encuentren quienes ya están buscando lo que ofreces.",
      why: [
        "Quien busca ya tiene la mitad decidida",
        "Responder mejor que nadie a una pregunta concreta trae visitas durante meses, sin pagar cada una.",
      ],
      ideas: [
        [
          "¿Qué quiere quien escribe esto?",
          {
            kind: "tabla",
            headers: ["Búsqueda", "Quiere", "Página que ayuda"],
            rows: [
              ["«cómo quitar óxido de la cadena»", "Aprender", "Guía"],
              ["«taller de bicicletas Cartagena»", "Ir o llamar", "Ficha con mapa y horario"],
              ["«cambio de pastillas precio»", "Comparar", "Tabla de precios"],
            ],
          },
        ],
        [
          "Lo que un buscador necesita",
          [
            "Un título que diga de qué trata",
            "Una página por tema",
            "Carga rápida en celular",
            "Enlaces que se entiendan",
            "Contenido escrito para personas",
          ],
        ],
      ],
      before: [
        "Tu estrategia tiene canales definidos",
        "Recuerdas las palabras de tus entrevistas",
      ],
      project: "Propones mejoras de búsqueda. Haces el primer parcial y presentas la estrategia.",
      check: [
        "¿Qué palabras usan tus clientes que tú no usabas?",
        "¿Tu ficha del negocio en Google está al día?",
        "¿Qué página responde mejor que la tuya, y por qué?",
      ],
      guide: {
        title: "Diez búsquedas reales",
        objective: "encontrar oportunidades y mejorar una página.",
        minutes: 120,
        steps: [
          "Escribe diez búsquedas con palabras de tus entrevistas.",
          "Hazlas en una ventana privada y anota qué aparece y qué quiere quien busca.",
          "Elige una donde los resultados respondan mal.",
          "Escribe o corrige una página para esa búsqueda: título, descripción, respuesta directa y datos.",
          "Revisa la velocidad en celular y la ficha del negocio.",
        ],
        deliverable: "Tabla de búsquedas, página propuesta y revisión de la ficha",
        criteria: [
          "La intención de cada búsqueda está identificada",
          "La página responde en el primer párrafo",
          "No repite palabras de forma forzada",
        ],
        feedback:
          "Los buscadores tardan en reflejar cambios. No prometas posiciones: entrega la mejora y la fecha en que se revisará.",
      },
    },
    m9: {
      photo: "celular-web",
      lead: "Entiendes cómo funciona pagar por aparecer en una búsqueda y cuándo conviene.",
      why: [
        "Cada clic se paga, sirva o no",
        "La diferencia entre invertir y perder está en qué palabras eliges, cuáles excluyes y qué encuentra la persona al llegar.",
      ],
      ideas: [
        [
          "La subasta, en simple",
          {
            kind: "flujo",
            steps: [
              "Alguien busca",
              "Compiten los anuncios",
              "Cuentan la oferta y la calidad",
              "Apareces",
              "Pagas si hay clic",
            ],
          },
        ],
        [
          "Palabras que cuestan y no venden",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Atraen a quien no compra",
                items: ["«curso gratis de mecánica»", "«empleo en taller»"],
              },
              { title: "Atraen a quien necesita", items: ["«arreglo de frenos hoy»"] },
            ],
          },
          "Las primeras se agregan como palabras negativas.",
        ],
      ],
      before: ["Reconoces la intención de una búsqueda", "Sabes cuánto gana el negocio por venta"],
      project: "Decides si tu campaña necesita búsqueda pagada y con qué palabras.",
      check: [
        "¿Qué palabra excluirías hoy?",
        "¿El anuncio y la página dicen lo mismo?",
        "¿Qué harías si nadie busca lo que vendes?",
      ],
      guide: {
        title: "Palabras con intención",
        objective: "preparar grupos de palabras y anuncios coherentes.",
        minutes: 90,
        steps: [
          "Reúne veinte búsquedas y agrúpalas por intención.",
          "Marca diez palabras negativas.",
          "Escribe dos anuncios para el grupo más cercano a la compra.",
          "Comprueba que la página de destino responde lo mismo que promete el anuncio.",
          "Calcula cuántos clics puedes pagar con un presupuesto inventado.",
        ],
        deliverable: "Grupos, negativas, anuncios y cuenta",
        criteria: [
          "Cada grupo tiene una sola intención",
          "Los anuncios no exageran",
          "La cuenta muestra su fórmula",
        ],
        feedback:
          "Si un grupo mezcla «precio» con «cómo hacerlo», sepáralo: son personas en momentos distintos.",
      },
    },
    m10: {
      photo: "calculadora",
      lead: "Planeas una campaña en Google Ads sabiendo cuánto puedes gastar y cuándo detenerte.",
      why: [
        "El presupuesto se calcula al revés",
        "No se empieza por «¿cuánto pongo?», sino por «¿cuánto gano con cada cliente?». De ahí sale lo máximo que puedes pagar por conseguirlo.",
      ],
      ideas: [
        [
          "Del margen al clic",
          {
            kind: "tabla",
            headers: ["Dato inventado", "Valor"],
            rows: [
              ["Ganancia por venta", "$40.000"],
              ["Máximo por cliente", "$20.000"],
              ["Compran 4 de cada 100 visitas", "4 %"],
              ["Máximo por clic", "$800"],
            ],
          },
          "20.000 × 0,04 = 800.",
        ],
        [
          "Regla de parada",
          [
            "Gasto máximo total",
            "Gasto sin ninguna venta que obliga a detener",
            "Quién lo revisa y cada cuánto",
            "Qué se cambia antes de seguir",
          ],
        ],
      ],
      before: ["Tienes grupos de palabras", "Conoces el margen o lo estimaste con el negocio"],
      project: "Armas la hoja de presupuesto de tu campaña, con su regla de parada.",
      check: [
        "¿Qué ocurre si compra la mitad de lo previsto?",
        "¿Qué acción cuenta como conversión?",
        "¿Quién tiene acceso a la forma de pago?",
      ],
      guide: {
        title: "La cuenta antes del anuncio",
        objective: "calcular un presupuesto defendible.",
        minutes: 100,
        steps: [
          "Pide o estima precio, costo y ganancia del producto; rotula lo estimado.",
          "Calcula el máximo por cliente y por clic con fórmulas.",
          "Haz tres escenarios: malo, esperado y bueno.",
          "Escribe la regla de parada con números.",
          "Arma la estructura de la campaña en borrador, sin activarla.",
        ],
        deliverable: "Hoja con escenarios y capturas del borrador",
        criteria: [
          "Cambiar el margen actualiza todo",
          "El escenario malo es soportable",
          "Nada se activó sin autorización",
        ],
        feedback:
          "Si el máximo por clic queda por debajo de lo que cuesta la palabra, la búsqueda pagada no es para ese producto. Es una conclusión valiosa.",
      },
    },
    m11: {
      photo: "celular",
      lead: "Diseñas anuncios para quien no te estaba buscando y aprendes a comparar versiones.",
      why: [
        "Aquí interrumpes",
        "En una búsqueda la persona pide; en redes está viendo fotos de su prima. Tienes un segundo para ser relevante o respetuosamente invisible.",
      ],
      ideas: [
        [
          "La estructura",
          {
            kind: "flujo",
            steps: [
              "Campaña: objetivo",
              "Conjunto: público y presupuesto",
              "Anuncio: pieza y texto",
            ],
          },
        ],
        [
          "Comparar bien dos anuncios",
          {
            kind: "comparacion",
            columns: [
              { title: "No enseña nada", items: ["Cambian foto, texto y público"] },
              {
                title: "Enseña",
                items: ["Cambia solo la primera frase", "Mismo público y mismo tiempo"],
              },
            ],
          },
        ],
      ],
      before: ["Tu hoja de presupuesto está lista", "Tienes la guía de marca"],
      project: "Preparas dos versiones de anuncio y el plan para compararlas.",
      check: [
        "¿Qué hipótesis prueba tu segunda versión?",
        "¿Cuántas acciones necesitas antes de decidir?",
        "¿Tu anuncio cumple las políticas del sector?",
      ],
      guide: {
        title: "Una sola diferencia",
        objective: "diseñar una prueba entre dos anuncios.",
        minutes: 90,
        steps: [
          "Escribe la hipótesis: «si digo X en lugar de Y, más personas harán Z, porque…».",
          "Diseña dos piezas que solo se diferencien en eso.",
          "Define público, duración y gasto máximo.",
          "Muéstraselas a seis personas del público y anota qué entienden.",
          "Escribe cómo decidirás, y qué harás si no hay diferencia clara.",
        ],
        deliverable: "Hipótesis, dos piezas y plan de comparación",
        criteria: [
          "Cambia un solo elemento",
          "La decisión está escrita antes",
          "Se contempla el empate",
        ],
        feedback:
          "Seis opiniones ayudan a entender, no a predecir ventas. Preséntalo así en tu informe.",
      },
    },
    m12: {
      photo: "lapiz",
      lead: "Creas contenido que alguien guardaría: textos, videos cortos y un calendario que puedas cumplir.",
      why: [
        "El contenido útil sigue trabajando mañana",
        "Una promoción muere en un día. La respuesta a una duda frecuente se comparte, se busca y ahorra mensajes.",
      ],
      ideas: [
        [
          "De una pregunta a cuatro piezas",
          {
            kind: "tabla",
            headers: ["Pregunta: «¿Cada cuánto reviso los frenos?»", "Pieza"],
            rows: [
              ["Explicación completa", "Artículo"],
              ["Señal de desgaste", "Video de 20 segundos"],
              ["Lista para guardar", "Carrusel"],
              ["Recordatorio", "Correo"],
            ],
          },
        ],
        [
          "Un texto que se lee",
          {
            kind: "flujo",
            steps: ["Lo importante primero", "Una idea por párrafo", "Un ejemplo", "Una acción"],
          },
        ],
      ],
      before: ["Conoces las dudas de tu público", "Definiste la voz de la marca"],
      project: "Produces las seis piezas de la campaña y su calendario.",
      check: [
        "¿Alguien guardaría esta pieza?",
        "¿Se entiende el video sin sonido?",
        "¿Quién autorizó aparecer?",
      ],
      guide: {
        title: "Seis piezas de una sola duda",
        objective: "producir contenido coherente sin empezar de cero cada vez.",
        minutes: 210,
        steps: [
          "Elige la duda más repetida en tus entrevistas.",
          "Escribe la respuesta completa y verifícala con el negocio.",
          "Conviértela en seis piezas de al menos tres formatos.",
          "Agrega subtítulos, texto alternativo y permisos de imagen.",
          "Prográmalas en un calendario y calcula cuánto tardaste en cada una.",
        ],
        deliverable: "Seis piezas, calendario y tiempos",
        criteria: [
          "La información fue confirmada",
          "Cada pieza funciona por separado",
          "El ritmo se puede sostener",
        ],
        feedback:
          "Si una pieza te tomó tres horas, simplifica el formato antes de ponerlo cada semana en el calendario.",
      },
    },
    m13: {
      photo: "periodico",
      lead: "Escribes correos que la gente aceptó recibir y que da gusto abrir.",
      why: [
        "Es el único canal que no depende de un algoritmo",
        "Pero es prestado: la gente te dio permiso para algo concreto. Si abusas, se va, y además incumples la ley de datos.",
      ],
      ideas: [
        [
          "Permiso de verdad",
          {
            kind: "comparacion",
            columns: [
              {
                title: "No es permiso",
                items: ["Lista comprada", "Casilla ya marcada", "Tarjeta recibida en un evento"],
              },
              {
                title: "Sí lo es",
                items: ["Eligió recibirlo", "Sabe para qué", "Puede salir en un clic"],
              },
            ],
          },
        ],
        [
          "Una bienvenida en tres correos",
          {
            kind: "tabla",
            headers: ["Cuándo", "Qué lleva"],
            rows: [
              ["Al inscribirse", "Lo prometido, sin rodeos"],
              ["Día 3", "La duda más común resuelta"],
              ["Día 7", "Una invitación clara"],
            ],
          },
        ],
      ],
      before: ["Tus piezas están escritas", "Conoces los datos que recoge la organización"],
      project: "Agregas a la campaña una secuencia corta de correos, con su texto de autorización.",
      check: [
        "¿Dónde consta que esa persona aceptó?",
        "¿El asunto cumple lo que promete?",
        "¿Cómo sale alguien de la lista?",
      ],
      guide: {
        title: "Tres correos de bienvenida",
        objective: "escribir una secuencia útil y respetuosa.",
        minutes: 90,
        steps: [
          "Redacta el formulario con finalidad y autorización de datos.",
          "Escribe los tres correos, cada uno con una sola acción.",
          "Prepara dos asuntos para el primero.",
          "Envíatelos a ti y a dos personas que acepten, y ábrelos en celular.",
          "Prueba la salida de la lista.",
        ],
        deliverable: "Formulario, tres correos y capturas en celular",
        criteria: [
          "La finalidad está explicada",
          "Cada correo pide una sola cosa",
          "La salida funciona",
        ],
        feedback:
          "Si el correo solo se entiende con imágenes, rehazlo: muchos programas las bloquean al principio.",
      },
    },
    m14: {
      photo: "monitor",
      lead: "Lees qué hace la gente en tu página y separas lo que importa de lo que adorna.",
      why: [
        "Doscientos me gusta y ninguna venta",
        "Medir de todo es otra forma de no saber nada. Se empieza por la decisión y se busca el dato que la cambia.",
      ],
      ideas: [
        [
          "Vanidad y decisión",
          {
            kind: "comparacion",
            columns: [
              { title: "Adorna", items: ["Seguidores", "Impresiones sueltas"] },
              {
                title: "Decide",
                items: ["Costo por pedido", "Porcentaje que escribe", "Cuántos vuelven"],
              },
            ],
          },
        ],
        [
          "Etiquetar para no adivinar",
          {
            kind: "tabla",
            headers: ["Etiqueta", "Ejemplo"],
            rows: [
              ["Fuente", "instagram"],
              ["Medio", "historia"],
              ["Campaña", "oficinas_abril"],
            ],
          },
          "Escríbelas siempre igual: «Instagram» e «instagram» cuentan aparte.",
        ],
      ],
      before: ["Tu campaña tiene un indicador por paso", "Tus piezas llevan a una página"],
      project: "Preparas la medición y presentas la campaña lista para salir.",
      check: [
        "¿Qué número te haría cambiar algo mañana?",
        "¿Pediste permiso para usar cookies?",
        "¿Qué no puedes saber con estos datos?",
      ],
      guide: {
        title: "Seguir una visita",
        objective: "comprobar que la medición registra lo que crees.",
        minutes: 90,
        steps: [
          "Define la acción que cuenta como éxito.",
          "Crea tres enlaces etiquetados con nombres consistentes.",
          "Haz el recorrido completo desde cada enlace.",
          "Busca tus visitas en el informe y anota lo que falta.",
          "Dibuja un tablero de cinco números, cada uno con la decisión que permite.",
        ],
        deliverable: "Enlaces, capturas y tablero dibujado",
        criteria: [
          "Las tres visitas se distinguen",
          "Cada número tiene una decisión",
          "Se respeta el consentimiento",
        ],
        feedback:
          "Si tu visita no aparece, puede ser un bloqueador, la falta de consentimiento o el tiempo de espera del informe. Anótalo: también afectará a tus datos reales.",
      },
    },
    m15: {
      photo: "teclado",
      lead: "Mejoras la página donde la gente decide, quitando dudas y pasos.",
      why: [
        "Traer el doble cuesta; perder la mitad es gratis",
        "Muchas campañas fallan en el último metro: un formulario largo, un precio escondido, un botón que dice «Enviar».",
      ],
      ideas: [
        [
          "Una página que contesta",
          {
            kind: "flujo",
            steps: [
              "¿Qué es?",
              "¿Es para mí?",
              "¿Cuánto cuesta?",
              "¿Puedo confiar?",
              "¿Qué hago ahora?",
            ],
          },
        ],
        [
          "Trucos que salen caros",
          [
            "«Solo queda 1» cuando no es cierto",
            "Un costo que aparece al final",
            "Hacer difícil decir que no",
            "Opiniones inventadas",
          ],
        ],
      ],
      before: ["Puedes medir la acción importante", "Tu anuncio y tu propuesta están escritos"],
      project: "Revisas la página de destino con personas reales antes de la campaña.",
      check: [
        "¿Qué campo del formulario sobra?",
        "¿Dónde aparece el precio?",
        "¿Qué duda queda sin contestar?",
      ],
      guide: {
        title: "El último metro",
        objective: "encontrar y quitar obstáculos de una página.",
        minutes: 90,
        steps: [
          "Pide a cuatro personas que completen la acción en su celular mientras piensan en voz alta.",
          "Anota dónde se detienen y qué preguntan.",
          "Ordena los obstáculos por cuánta gente los encontró.",
          "Corrige los dos primeros.",
          "Repite con dos personas nuevas.",
        ],
        deliverable: "Página antes y después, con las observaciones",
        criteria: [
          "Se observó sin ayudar",
          "Los cambios responden a obstáculos vistos",
          "No se usaron presiones falsas",
        ],
        feedback:
          "Si todos preguntan lo mismo, la respuesta va arriba, no en preguntas frecuentes.",
      },
    },
    m16: {
      photo: "publico",
      lead: "Reúnes todo en una campaña, la sigues con calma y cuentas la verdad sobre sus resultados.",
      why: [
        "El informe vale tanto como la campaña",
        "Un resultado malo bien explicado ahorra dinero el próximo mes. Uno bueno sin explicación no se puede repetir.",
      ],
      ideas: [
        [
          "Una campaña por fechas",
          {
            kind: "tabla",
            headers: ["Momento", "Qué se hace"],
            rows: [
              ["Dos semanas antes", "Piezas, página y medición probadas"],
              ["Primer día", "Revisar que todo funcione"],
              ["Cada tres días", "Mirar la regla de parada"],
              ["Al cierre", "Datos, conclusiones y siguiente paso"],
            ],
          },
        ],
        [
          "Conclusión y excusa",
          {
            kind: "comparacion",
            columns: [
              { title: "Excusa", items: ["«El algoritmo cambió»"] },
              {
                title: "Conclusión",
                items: [
                  "«De 80 visitas escribieron 2. El precio no aparecía. Se propone mostrarlo y repetir»",
                ],
              },
            ],
          },
        ],
      ],
      before: ["La organización aprobó las piezas", "La medición está comprobada"],
      project: "Ejecutas o simulas la campaña, haces el segundo parcial y presentas el informe.",
      check: [
        "¿Qué cifra es real y cuál simulada?",
        "¿Qué harías distinto con el mismo dinero?",
        "¿Qué sigue haciendo el negocio cuando te vayas?",
      ],
      guide: {
        title: "El informe que se entiende",
        objective: "cerrar la campaña con cuentas y una recomendación.",
        minutes: 150,
        steps: [
          "Reúne los datos del periodo o genera los simulados con supuestos escritos.",
          "Compara cada objetivo con su resultado.",
          "Escribe tres conclusiones con dato, explicación posible y qué falta para confirmarla.",
          "Propón una sola prioridad para el próximo mes.",
          "Preséntalo a la organización en diez minutos y anota sus preguntas.",
        ],
        deliverable: "Informe de tres páginas y preguntas recibidas",
        criteria: [
          "Cada cifra lleva su rótulo",
          "Se distingue dato de interpretación",
          "La prioridad tiene costo y responsable",
        ],
        feedback:
          "Si tus conclusiones empiezan por «se logró un gran alcance», cámbialas por lo que ocurrió con pedidos, citas o donaciones.",
      },
    },
  },
  exams: {
    m8: {
      title: "Parcial de la etapa 1: mercado y estrategia",
      questions: [
        opcion(
          "¿Qué pregunta de entrevista da mejor información?",
          "«¿Cómo resolviste esto la última vez?»",
          ["«¿Comprarías mi producto?»", "«¿Verdad que es buena idea?»", "«¿Te gusta el logo?»"],
          "Pregunta por un hecho y no por una intención amable.",
        ),
        opcion(
          "Tu público es «hombres y mujeres de 18 a 65 años». El problema es que",
          "no ayuda a decidir ni el mensaje ni el canal",
          ["faltan los niños", "es ilegal", "debe tener foto"],
          "Un segmento útil comparte una necesidad o una conducta.",
        ),
        opcion(
          "¿Cuál propuesta se puede comprobar?",
          "«Reparada el mismo día, o no pagas la mano de obra»",
          ["«Calidad superior»", "«Somos los mejores»", "«Pasión por tu bici»"],
          "Tiene una promesa concreta y una consecuencia.",
        ),
        opcion(
          "De 1.000 personas entran 60, escriben 12 y compran 3. El porcentaje de compra sobre quienes escriben es",
          "25 %",
          ["3 %", "5 %", "12 %"],
          "3 ÷ 12 = 0,25.",
        ),
        opcion(
          "¿Cuál es un objetivo bien escrito?",
          "Pasar de 4 a 10 pedidos semanales antes del 30 de abril",
          ["Tener más ventas", "Ser virales", "Mejorar la marca"],
          "Tiene punto de partida, meta y fecha.",
        ),
        opcion(
          "Alguien busca «taller de bicicletas abierto domingo». Lo que más le sirve es",
          "una ficha con horario, dirección y teléfono",
          ["la historia del taller", "un artículo largo", "un formulario de empleo"],
          "Quiere ir o llamar en ese momento.",
        ),
        opcion(
          "Una ficha de cliente útil incluye",
          "las dudas que aparecen antes de comprar",
          ["su signo zodiacal", "una foto de internet", "su color favorito"],
          "Las objeciones cambian mensajes y páginas.",
        ),
        vf(
          "Repetir muchas veces una palabra clave mejora la posición de una página.",
          false,
          "Empeora la lectura y los buscadores lo consideran una mala práctica.",
        ),
        opcion(
          "La organización ya tiene un logo reconocido por sus clientes. Lo adecuado es",
          "respetarlo y ordenar su uso",
          ["cambiarlo para que se note tu trabajo", "usar el de un competidor", "eliminarlo"],
          "El reconocimiento ganado tiene valor.",
        ),
        opcion(
          "No existe ningún dato de ventas anterior. Debes",
          "decirlo y empezar por medir",
          [
            "inventar un promedio",
            "usar los datos de otro negocio como propios",
            "fijar una meta al azar",
          ],
          "Sin punto de partida no se puede saber si hubo mejora.",
        ),
      ],
    },
    m16: {
      title: "Parcial de la etapa 2: campañas y medición",
      questions: [
        opcion(
          "Puedes pagar $15.000 por cliente y compra el 3 % de las visitas. El máximo por clic es",
          "$450",
          ["$5.000", "$45", "$1.500"],
          "15.000 × 0,03 = 450.",
        ),
        opcion(
          "Una palabra negativa sirve para",
          "no aparecer en búsquedas que no te interesan",
          ["hablar mal de un competidor", "bajar la calidad", "pausar la campaña"],
          "Evita pagar clics de quien busca otra cosa.",
        ),
        opcion(
          "Dos anuncios cambian foto, texto y público. Gana el segundo. ¿Qué aprendiste?",
          "No se sabe qué causó la diferencia",
          ["Que la foto es mejor", "Que el texto es mejor", "Que el público es mejor"],
          "Hay que cambiar un solo elemento por prueba.",
        ),
        opcion(
          "¿Qué lista de correos puedes usar?",
          "La de personas que aceptaron recibir ese contenido",
          ["Una comprada", "La de los asistentes a un evento ajeno", "Una encontrada en internet"],
          "La autorización debe ser previa y para esa finalidad.",
        ),
        opcion(
          "¿Cuál indicador ayuda a decidir si continuar un anuncio?",
          "Costo por pedido",
          ["Número de seguidores", "Color más visto", "Hora de creación"],
          "Se compara directamente con lo que ganas.",
        ),
        opcion(
          "La regla de parada debe escribirse",
          "antes de gastar",
          ["cuando se acabe el dinero", "después del informe", "solo si va mal"],
          "Así no se decide con el entusiasmo o la angustia del momento.",
        ),
        opcion(
          "El anuncio dice «desde $20.000» y la página no muestra precios. Es probable que",
          "la gente se vaya por falta de coherencia",
          ["suban las ventas", "baje el costo por clic", "mejore la confianza"],
          "La página debe cumplir lo que prometió el anuncio.",
        ),
        opcion(
          "«¡Solo quedan 2!» cuando hay cincuenta es",
          "una presión falsa que engaña",
          ["una buena práctica", "una métrica", "un dato de analítica"],
          "Daña la confianza y puede ser publicidad engañosa.",
        ),
        vf(
          "Un resultado simulado puede incluirse en el informe si está rotulado.",
          true,
          "Lo que no se puede hacer es presentarlo como real.",
        ),
        opcion(
          "«De 80 visitas escribieron 2; el precio no aparecía; propongo mostrarlo y repetir» es",
          "una conclusión con evidencia y siguiente paso",
          ["una excusa", "una métrica de vanidad", "un objetivo"],
          "Une dato, posible causa y acción.",
        ),
      ],
    },
  },
});
