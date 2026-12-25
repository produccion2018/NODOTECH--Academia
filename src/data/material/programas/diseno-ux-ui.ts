import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "lapices",
    hello:
      "Vas a diseñar un servicio digital que alguien de tu comunidad necesite, y vas a verlo usar por personas que no te conocen.",
    hook: [
      "¿Empujar o halar?",
      "Si una puerta necesita un letrero, algo falló en el diseño. Con las pantallas pasa igual: cuando alguien se equivoca, primero se mira la pantalla y no a la persona.",
    ],
    firstWeek: [
      "Fotografía tres objetos o avisos que confundan a la gente",
      "Mira la primera clase y explica con ella uno de tus ejemplos",
      "Crea tu cuenta gratuita de Figma, pero todavía no la uses",
      "Compra o recicla un cuaderno sin líneas: será tu herramienta principal",
    ],
    ai: "Puedes usar un asistente para preparar borradores de preguntas o revisar textos. Las entrevistas y las pruebas se hacen con personas: un modelo no puede reemplazar a tus usuarios ni inventar lo que dijeron.",
    doubts: [
      ["¿Hay que saber dibujar?", "No. Rectángulos y flechas son suficientes"],
      ["¿Tengo que programar?", "No, aunque aprenderás a entregar tu diseño a quien programa"],
      [
        "¿Con quién hago las pruebas?",
        "Con vecinos, compañeros o familiares que se parezcan a quienes usarán el servicio, con su permiso",
      ],
    ],
    closing:
      "Guarda todos los borradores, sobre todo los malos. En tu portafolio vale más mostrar por qué cambiaste que mostrar solo el final.",
  },
  intro: {
    photo: "plano",
    lead: "La primera etapa casi no toca la pantalla: escucha, ordena y dibuja. La segunda le da forma, la prueba y la entrega.",
    ideas: [
      [
        "Experiencia e interfaz",
        {
          kind: "comparacion",
          columns: [
            {
              title: "Experiencia",
              items: ["¿Pudo pedir la cita?", "¿Cuánto le costó?", "¿Volvería?"],
            },
            { title: "Interfaz", items: ["¿Se ve el botón?", "¿Se lee?", "¿Responde al tocarlo?"] },
          ],
        },
      ],
      [
        "Diseñar es dar vueltas",
        {
          kind: "flujo",
          steps: ["Escuchar", "Definir", "Dibujar", "Probar", "Corregir", "Probar otra vez"],
        },
      ],
    ],
    tools: [
      ["Papel y lápiz", "Pensar rápido y descartar sin pena"],
      ["Figma", "Dibujar, prototipar y entregar"],
      ["Guion de entrevista y de prueba", "No influir en las respuestas"],
      ["Verificador de contraste", "Comprobar que se lea"],
      ["Tu celular", "Ver el diseño donde se va a usar"],
    ],
    closing:
      "Es normal querer saltar a Figma en la primera semana. Resiste: una pantalla linda para el problema equivocado también es un error.",
  },
  project: {
    brief:
      "Diseñas un servicio digital para una necesidad de tu comunidad: pedir cita en un centro de salud, prestar libros, avisar del agua. Investigas, propones, pruebas dos veces y lo entregas listo para que otra persona lo programe. Terminas con un caso de portafolio que cuenta el proceso con honestidad.",
    requirements: [
      "Cinco conversaciones o más con personas que viven el problema",
      "Una persona tipo y un recorrido basados en ellas",
      "Mapa de contenidos y flujo principal con sus errores",
      "Bocetos de baja fidelidad probados",
      "Sistema visual pequeño con componentes",
      "Prototipo navegable para celular y computador",
      "Dos rondas de prueba con cambios entre una y otra",
      "Revisión de contraste, tamaño, foco y textos",
    ],
    deliverables: [
      "Archivo de Figma ordenado",
      "Informe de las dos rondas sin nombres",
      "Especificaciones para desarrollo",
      "Caso de portafolio de una página larga",
    ],
    criteria: [
      "Cada decisión importante remite a algo observado",
      "Se ven cambios concretos entre rondas",
      "Los estados de error, vacío y carga están diseñados",
      "Los participantes no se pueden identificar",
    ],
  },
  milestones: [
    {
      after: "m5",
      title: "Investigación y problema",
      objective: "Demostrar que el problema existe y a quién le ocurre.",
      steps: [
        "Presenta tu guion y las notas de cinco conversaciones, sin nombres.",
        "Agrupa los hallazgos y señala cuántas personas mencionaron cada uno.",
        "Construye una persona tipo con lo observado.",
        "Escribe el problema en una frase, sin mencionar la solución.",
      ],
      deliverable: "Informe de tres páginas con notas anonimizadas",
      criteria: [
        "Hay patrones y no solo citas llamativas",
        "La frase del problema no incluye «una app»",
        "Las personas dieron permiso",
      ],
      feedback:
        "Si tu frase dice «necesitan una aplicación que…», ya elegiste la solución. Reescríbela con lo que intentan lograr y qué se los impide.",
      days: 85,
    },
    {
      after: "m8",
      title: "Estructura y bocetos probados",
      objective: "Validar el recorrido antes de pensar en colores.",
      steps: [
        "Entrega el mapa de contenidos y el flujo principal con al menos dos errores posibles.",
        "Dibuja los bocetos de todas las pantallas del flujo.",
        "Prueba los bocetos con tres personas.",
        "Corrige y muestra ambas versiones.",
      ],
      deliverable: "Mapa, flujo y dos versiones de bocetos",
      criteria: [
        "El flujo contempla errores",
        "Los textos son reales y no de relleno",
        "Hubo cambios tras la prueba",
      ],
      feedback:
        "Si nadie se confundió, quizá explicaste demasiado. Repite la prueba leyendo solo la tarea y quedándote en silencio.",
      days: 140,
    },
    {
      after: "m15",
      title: "Prototipo listo para la segunda ronda",
      objective: "Tener una versión completa, accesible y ordenada para probar.",
      steps: [
        "Entrega el prototipo para celular y computador con sus estados.",
        "Muestra el sistema visual: colores, letras, espacios y componentes.",
        "Adjunta la revisión de accesibilidad.",
        "Prepara el guion de la segunda ronda con tres tareas y qué esperas aprender.",
      ],
      deliverable: "Archivo de Figma, revisión de accesibilidad y guion",
      criteria: [
        "Se puede completar el flujo sin que intervengas",
        "Los componentes se reutilizan de verdad",
        "El contraste cumple",
      ],
      feedback:
        "Abre el prototipo en tu celular y recórrelo con el pulgar antes de entregar. Muchos botones que parecían cómodos en la pantalla grande quedan fuera de alcance.",
      days: 245,
    },
  ],
  modules: {
    m1: {
      photo: "colores",
      lead: "Entrenas el ojo: por qué unas cosas se entienden de un vistazo y otras cansan.",
      why: [
        "No es cuestión de gusto",
        "Alinear, agrupar y contrastar tiene efectos que se pueden comprobar. Con esas palabras dejarás de decir «algo no me cuadra».",
      ],
      ideas: [
        [
          "Cuatro herramientas y lo que hacen",
          {
            kind: "tabla",
            headers: ["Principio", "Efecto"],
            rows: [
              ["Jerarquía", "Dice por dónde empezar"],
              ["Cercanía", "Dice qué va junto"],
              ["Alineación", "Da orden sin rayas"],
              ["Contraste", "Señala lo distinto"],
            ],
          },
        ],
        [
          "El mismo aviso, dos veces",
          {
            kind: "comparacion",
            columns: [
              { title: "Todo grita", items: ["Cinco tamaños", "Tres colores", "Todo centrado"] },
              { title: "Uno habla", items: ["Fecha grande", "Lugar debajo", "Detalles aparte"] },
            ],
          },
        ],
      ],
      before: ["Tienes tres fotos de cosas que confunden", "Un cuaderno a mano"],
      project: "Empiezas a mirar tu comunidad buscando servicios que confundan.",
      check: [
        "¿Qué viste primero en este aviso?",
        "¿Qué dos elementos están separados y deberían ir juntos?",
        "¿Qué podrías quitar?",
      ],
      guide: {
        title: "Rediseña un aviso de tu barrio",
        objective: "aplicar los principios a algo que ya existe.",
        minutes: 75,
        steps: [
          "Fotografía un aviso confuso y escribe qué debería lograr.",
          "Dibuja en papel tres versiones usando solo negro.",
          "Elige una y hazla con dos tamaños de letra y un color.",
          "Muestra el original y tu versión, cinco segundos cada uno, a cuatro personas distintas.",
          "Pregunta qué recuerdan y compara.",
        ],
        deliverable: "Original, bocetos, versión final y respuestas",
        criteria: [
          "Se conservó toda la información necesaria",
          "Las respuestas se anotaron textualmente",
          "Puedes nombrar el principio detrás de cada cambio",
        ],
        feedback:
          "Si recordaron tu color y no la fecha, el contraste está en el lugar equivocado. Pásalo al dato importante.",
      },
    },
    m2: {
      photo: "publico",
      lead: "Miras la experiencia completa: lo que pasa antes, durante y después de la pantalla.",
      why: [
        "La cita se pidió en dos minutos y se esperó tres horas",
        "La aplicación funcionó; la experiencia, no. Diseñar es también notar lo que ocurre fuera del celular.",
      ],
      ideas: [
        [
          "Usable, útil, deseable",
          {
            kind: "tabla",
            headers: ["Pregunta", "Si falla"],
            rows: [
              ["¿Resuelve algo?", "Nadie vuelve"],
              ["¿Se puede usar?", "Abandonan a la mitad"],
              ["¿Da confianza?", "Prefieren llamar"],
              ["¿Pueden todos?", "Dejas gente fuera"],
            ],
          },
        ],
        [
          "Errores con buen trato",
          {
            kind: "comparacion",
            columns: [
              { title: "Culpa", items: ["«Dato inválido»"] },
              { title: "Ayuda", items: ["«A la fecha le falta el año. Ejemplo: 14/05/1980»"] },
            ],
          },
        ],
      ],
      before: [
        "Usas los principios para explicar un diseño",
        "Tienes una lista de servicios que confunden",
      ],
      project: "Eliges el servicio que vas a mejorar y observas cómo se usa hoy.",
      check: [
        "¿Qué ocurre antes de abrir la aplicación?",
        "¿En qué paso la gente pide ayuda?",
        "¿A quién le resulta imposible usarlo?",
      ],
      guide: {
        title: "Acompañar un trámite",
        objective: "observar una experiencia real sin intervenir.",
        minutes: 100,
        steps: [
          "Elige un trámite que alguien vaya a hacer de todos modos y pide permiso para acompañar.",
          "Anota cada paso, su duración, dudas y ayudas que recibió.",
          "No corrijas ni opines hasta el final.",
          "Marca los tres momentos más difíciles.",
          "Pregunta qué esperaba que ocurriera en cada uno.",
        ],
        deliverable: "Relato por pasos y tres momentos difíciles",
        criteria: [
          "Se describen hechos antes que opiniones",
          "No hay datos privados de la persona",
          "Se incluye lo que pasó fuera de la pantalla",
        ],
        feedback:
          "Si tus notas dicen «se confundió», agrega qué hizo exactamente: a dónde miró, qué tocó, qué dijo.",
      },
    },
    m3: {
      photo: "celular",
      lead: "Reconoces las piezas de una interfaz y aprendes a cuidar botones, formularios y espacios.",
      why: [
        "Lo conocido se usa sin pensar",
        "La gente trae costumbres de otras aplicaciones. Romperlas por originalidad les cobra a ellos un esfuerzo que nadie pidió.",
      ],
      ideas: [
        [
          "Un botón tiene más de una cara",
          {
            kind: "tabla",
            headers: ["Estado", "Le dice a la persona"],
            rows: [
              ["Normal", "Puedes tocarme"],
              ["Con foco", "Estás aquí"],
              ["Cargando", "Te oí, espera"],
              ["Desactivado", "Falta algo; di qué"],
            ],
          },
        ],
        [
          "Formulario corto",
          {
            kind: "flujo",
            steps: [
              "¿Hace falta este dato?",
              "Etiqueta siempre visible",
              "Teclado adecuado",
              "Error junto al campo",
              "Confirmación clara",
            ],
          },
        ],
      ],
      before: ["Observaste a alguien usando un servicio", "Sabes nombrar jerarquía y cercanía"],
      project: "Haces el inventario de pantallas del servicio actual y marcas sus problemas.",
      check: [
        "¿Qué campo se puede quitar?",
        "¿Se nota cuál es el botón principal?",
        "¿Qué pasa después de tocarlo?",
      ],
      guide: {
        title: "Un formulario más humano",
        objective: "rediseñar un formulario real quitando esfuerzo.",
        minutes: 90,
        steps: [
          "Elige un formulario público y captura sus campos, sin enviar datos.",
          "Marca cuáles son necesarios y para qué.",
          "Dibuja una versión con menos campos y mejores etiquetas.",
          "Escribe los mensajes de error y de confirmación.",
          "Pide a dos personas que lo completen en papel y anota sus dudas.",
        ],
        deliverable: "Antes y después con los mensajes escritos",
        criteria: [
          "Los campos eliminados tienen razón",
          "Cada error dice cómo corregir",
          "Las etiquetas no desaparecen al escribir",
        ],
        feedback:
          "Si alguien preguntó «¿aquí qué pongo?», la etiqueta usa palabras de la institución. Cámbialas por las que diría esa persona.",
      },
    },
    m4: {
      photo: "microfono",
      lead: "Preguntas y observas de manera que la gente te diga lo que hace y no lo que quieres oír.",
      why: [
        "«¿Te gustaría una app para eso?» Siempre dirán que sí",
        "Y después nadie la descarga. Preguntar por la última vez que ocurrió da respuestas menos amables y más útiles.",
      ],
      ideas: [
        [
          "Reescribir una pregunta",
          {
            kind: "comparacion",
            columns: [
              { title: "Sugiere", items: ["«¿Es difícil pedir la cita?»"] },
              { title: "Abre", items: ["«Cuéntame la última vez que pediste una cita»"] },
            ],
          },
        ],
        [
          "De notas a hallazgos",
          {
            kind: "flujo",
            steps: [
              "Una nota por idea",
              "Agrupar por parecido",
              "Nombrar el grupo",
              "Contar personas",
              "Escribir el hallazgo",
            ],
          },
        ],
      ],
      before: ["Elegiste el servicio", "Conoces a personas que lo usan"],
      project: "Haces tus cinco conversaciones y ordenas lo que aprendiste.",
      check: [
        "¿Quién habló más, tú o la otra persona?",
        "¿Qué te sorprendió?",
        "¿A quién no has escuchado?",
      ],
      guide: {
        title: "Cinco conversaciones, un muro",
        objective: "investigar y resumir sin adornar.",
        minutes: 210,
        steps: [
          "Escribe un guion con saludo, permiso y siete preguntas abiertas.",
          "Ensáyalo con alguien y quita las que sugieren respuesta.",
          "Conversa con cinco personas distintas en edad o experiencia.",
          "Pasa cada idea a una nota y agrúpalas en una pared o una mesa.",
          "Escribe cinco hallazgos con cuántas personas lo mencionaron.",
        ],
        deliverable: "Guion, foto del agrupamiento y hallazgos",
        criteria: [
          "Las cinco dieron permiso",
          "Los hallazgos no son soluciones",
          "Hay al menos una opinión que contradice la tuya",
        ],
        feedback:
          "Si todos los hallazgos confirman tu idea inicial, vuelve a leer las notas buscando lo que te incomodó.",
      },
    },
    m5: {
      photo: "lapiz",
      lead: "Resumes a quién diseñas en una ficha honesta que el equipo pueda recordar.",
      why: [
        "«El usuario» es alguien distinto en cada cabeza",
        "Para ti es tu hermana; para quien programa, su jefe. Una persona tipo hace que todos hablen de la misma.",
      ],
      ideas: [
        [
          "Qué entra y qué sobra",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Entra",
                items: ["«Comparte el celular con su hija»", "«Llega en bus, sin datos»"],
              },
              { title: "Sobra", items: ["«Le gusta el helado»", "Una foto de modelo"] },
            ],
          },
        ],
        [
          "Usarla para decidir",
          {
            kind: "tabla",
            headers: ["Idea", "¿Le sirve a Nelly?"],
            rows: [
              ["Enviar un PDF de 8 MB", "No: no tiene datos"],
              ["Mensaje con fecha y lugar", "Sí"],
              ["Crear cuenta con correo", "No usa correo"],
            ],
          },
          "Nelly es un ejemplo inventado.",
        ],
      ],
      before: ["Tienes hallazgos con conteo", "Separas dato de suposición"],
      project: "Creas la persona principal y presentas la investigación.",
      check: [
        "¿Qué frase viene de alguien real?",
        "¿A quién dejas fuera con esta persona?",
        "¿Qué idea tuya no resiste la pregunta?",
      ],
      guide: {
        title: "Presenta a alguien que no existe",
        objective: "construir una persona tipo a partir de patrones.",
        minutes: 60,
        steps: [
          "Escoge los patrones que más se repiten.",
          "Escribe situación, meta, obstáculos, recursos y una frase observada.",
          "Marca lo supuesto con un signo.",
          "Usa la ficha para aceptar o rechazar seis ideas.",
          "Escribe a quién no representa y qué harás al respecto.",
        ],
        deliverable: "Ficha y seis decisiones",
        criteria: [
          "No se puede reconocer a una persona real",
          "Lo supuesto está marcado",
          "Al menos dos ideas se rechazaron",
        ],
        feedback:
          "Si aceptaste las seis ideas, la ficha es demasiado amplia. Agrega sus límites: tiempo, dinero, conexión, vista.",
      },
    },
    m6: {
      photo: "mapa",
      lead: "Dibujas el recorrido completo de una persona, con sus emociones y los huecos entre canales.",
      why: [
        "Los problemas viven entre una pantalla y otra",
        "En la fila, en la llamada, en el papel que piden de sorpresa. El recorrido los hace visibles para todos.",
      ],
      ideas: [
        [
          "Una fila del recorrido",
          {
            kind: "tabla",
            headers: ["Momento", "Hace", "Siente", "Oportunidad"],
            rows: [
              ["Antes", "Pregunta a una vecina", "Duda", "Requisitos claros"],
              ["Durante", "Llena el formulario dos veces", "Fastidio", "Guardar lo escrito"],
              ["Después", "No sabe si quedó", "Ansiedad", "Confirmación por mensaje"],
            ],
          },
        ],
        [
          "Dónde actuar primero",
          {
            kind: "flujo",
            steps: [
              "Marca los puntos bajos",
              "¿A cuántos afecta?",
              "¿Puedes cambiarlo?",
              "Elige uno",
              "Escríbelo como reto",
            ],
          },
        ],
      ],
      before: ["Tu persona principal está definida", "Observaste el servicio actual"],
      project: "Trazas el recorrido actual y eliges el momento que vas a transformar.",
      check: [
        "¿Qué pasa el día anterior?",
        "¿Quién más participa, aunque no se vea?",
        "¿Qué momento bajo no depende de una pantalla?",
      ],
      guide: {
        title: "El recorrido en la pared",
        objective: "mapear una experiencia y encontrar la mejor oportunidad.",
        minutes: 90,
        steps: [
          "Escribe los momentos desde que nace la necesidad hasta una semana después.",
          "Agrega qué hace, qué usa, con quién habla y cómo se siente, según tus notas.",
          "Señala los vacíos donde no tienes información y pregúntale a alguien.",
          "Marca los tres puntos más bajos.",
          "Convierte uno en un reto que empiece por «¿Cómo podríamos…?».",
        ],
        deliverable: "Recorrido y reto elegido",
        criteria: [
          "Incluye antes y después",
          "Las emociones se apoyan en citas u observación",
          "El reto no contiene la solución",
        ],
        feedback:
          "Si la línea de emociones es plana, estás describiendo el proceso de la institución. Vuelve a contarlo en primera persona.",
      },
    },
    m7: {
      photo: "biblioteca",
      lead: "Ordenas contenidos con la lógica de quien busca y dibujas el camino, incluidos los tropiezos.",
      why: [
        "La institución se organiza por oficinas; la gente, por necesidades",
        "Nadie sabe si su duda es de «Gestión documental». Sabe que perdió un papel.",
      ],
      ideas: [
        [
          "Nombres que se entienden",
          {
            kind: "comparacion",
            columns: [
              { title: "De la institución", items: ["Trámites", "Gestión documental"] },
              { title: "De la gente", items: ["Pedir una cita", "Recuperar un certificado"] },
            ],
          },
        ],
        [
          "Un flujo con sus desvíos",
          {
            kind: "flujo",
            steps: [
              "Elige fecha",
              "¿Hay cupo?",
              "No: otras fechas cercanas",
              "Sí: confirma",
              "Recibe un mensaje",
            ],
          },
        ],
      ],
      before: ["Elegiste el reto", "Tienes la lista de contenidos necesarios"],
      project: "Defines el mapa de tu servicio y el flujo de la tarea principal.",
      check: [
        "¿Qué nombre usarían tus entrevistados?",
        "¿Qué ocurre si alguien se equivoca a la mitad?",
        "¿Cuántas decisiones pides en cada pantalla?",
      ],
      guide: {
        title: "Tarjetas sobre la mesa",
        objective: "descubrir cómo agrupa la gente tus contenidos.",
        minutes: 90,
        steps: [
          "Escribe veinte contenidos en tarjetas de papel.",
          "Pide a cuatro personas, por separado, que las agrupen y pongan nombre a cada grupo.",
          "Fotografía cada resultado y compara coincidencias.",
          "Dibuja el mapa con los nombres que más se repitieron.",
          "Dibuja el flujo principal con dos errores y cómo se sale de ellos.",
        ],
        deliverable: "Fotos, mapa y flujo",
        criteria: [
          "Los nombres vienen de la gente",
          "El flujo siempre tiene salida",
          "Las tarjetas dudosas están señaladas",
        ],
        feedback:
          "Una tarjeta que cada quien puso en un lugar distinto quizá deba aparecer en dos, o llamarse de otra forma.",
      },
    },
    m8: {
      photo: "plano",
      lead: "Dibujas pantallas rápidas y feas a propósito, para discutir la idea y no el color.",
      why: [
        "Nadie critica con franqueza algo que se ve terminado",
        "Un dibujo a lápiz invita a decir «esto no lo entiendo». Y cambiarlo cuesta un minuto.",
      ],
      ideas: [
        [
          "Ocho en ocho minutos",
          {
            kind: "flujo",
            steps: [
              "Dobla la hoja en ocho",
              "Un minuto por idea",
              "No borres",
              "Marca lo mejor de cada una",
              "Combina",
            ],
          },
        ],
        [
          "Qué lleva un boceto útil",
          [
            "Textos reales, aunque sean provisionales",
            "Un botón principal evidente",
            "Qué pasa al tocar",
            "La versión con datos y la versión vacía",
          ],
        ],
      ],
      before: ["El flujo está dibujado con sus errores", "Los nombres del menú vienen de la gente"],
      project: "Bocetas todas las pantallas del flujo, las pruebas y haces el primer parcial.",
      check: [
        "¿Qué idea descartaste y por qué?",
        "¿Se entiende sin que expliques?",
        "¿Dibujaste la pantalla vacía?",
      ],
      guide: {
        title: "Prototipo de papel",
        objective: "probar un flujo completo sin computador.",
        minutes: 150,
        steps: [
          "Haz el ejercicio de ocho ideas para la pantalla principal.",
          "Dibuja cada pantalla del flujo en una hoja del tamaño de un celular.",
          "Con tres personas, haz tú de computador: cambia la hoja cuando toquen algo.",
          "Anota dónde tocaron sin que hubiera respuesta.",
          "Dibuja la segunda versión.",
        ],
        deliverable: "Ocho ideas, primera y segunda versión, y notas",
        criteria: [
          "No explicaste durante la prueba",
          "Los textos son reales",
          "Los cambios responden a las notas",
        ],
        feedback:
          "Si tocaron algo que no era un botón, tenían una expectativa. Pregúntate si convendría que lo fuera.",
      },
    },
    m9: {
      photo: "prototipo",
      lead: "Conectas pantallas para que alguien pueda usar tu idea antes de que exista.",
      why: [
        "Contarlo no es lo mismo que tocarlo",
        "Un prototipo revela en diez minutos lo que una reunión no descubre en dos horas.",
      ],
      ideas: [
        [
          "¿Qué tan terminado?",
          {
            kind: "tabla",
            headers: ["Quieres saber", "Basta con"],
            rows: [
              ["¿Entienden el recorrido?", "Papel o grises"],
              ["¿Encuentran la opción?", "Pantallas con textos reales"],
              ["¿Da confianza?", "Aspecto final"],
            ],
          },
        ],
        [
          "Lo que un prototipo debe tener",
          [
            "Un comienzo claro",
            "El camino principal completo",
            "Un error y su salida",
            "Un final que confirme",
          ],
        ],
      ],
      before: ["Tus bocetos se corrigieron tras la prueba", "Tienes cuenta en Figma"],
      project: "Pasas el flujo a un prototipo navegable en grises.",
      check: [
        "¿Qué pregunta responderá este prototipo?",
        "¿Se puede volver atrás desde cada pantalla?",
        "¿Qué dejaste sin construir a propósito?",
      ],
      guide: {
        title: "Primer recorrido tocable",
        objective: "construir un prototipo pequeño con una pregunta clara.",
        minutes: 120,
        steps: [
          "Escribe la pregunta que quieres responder.",
          "Construye en Figma solo las pantallas necesarias, en grises.",
          "Conéctalas, con regreso y un error.",
          "Recórrelo en tu celular.",
          "Pásaselo a alguien con una sola tarea y mira en silencio.",
        ],
        deliverable: "Enlace al prototipo, pregunta y respuesta obtenida",
        criteria: [
          "No hay callejones sin salida",
          "Se probó en celular",
          "La pregunta quedó respondida o reformulada",
        ],
        feedback:
          "Si construiste veinte pantallas, seguramente respondías cinco preguntas a la vez. Elige la más riesgosa y recorta.",
      },
    },
    m10: {
      photo: "celular-web",
      lead: "Diseñas para que el contenido se acomode a pantallas pequeñas, grandes y a las del medio.",
      why: [
        "No existe «la versión móvil»",
        "Existe gente con un celular viejo, una tableta prestada o la letra agrandada. El diseño se adapta a todos o le falla a alguien.",
      ],
      ideas: [
        [
          "Qué cambia al crecer",
          {
            kind: "tabla",
            headers: ["Elemento", "Celular", "Computador"],
            rows: [
              ["Menú", "Abajo o desplegable", "Arriba, a la vista"],
              ["Tarjetas", "Una columna", "Tres"],
              ["Acción principal", "Al alcance del pulgar", "Junto al contenido"],
              ["Tabla", "Lista de fichas", "Tabla completa"],
            ],
          },
        ],
        [
          "Prioridad antes que tamaño",
          {
            kind: "flujo",
            steps: [
              "Ordena por importancia",
              "Diseña para 360",
              "Mira qué sobra de espacio",
              "Reacomoda, no estires",
            ],
          },
        ],
      ],
      before: ["Tienes prototipo del camino principal", "Conoces los contenidos por importancia"],
      project: "Diseñas el flujo en celular y en computador.",
      check: [
        "¿Qué desaparece en celular, y de verdad sobraba?",
        "¿Hasta qué ancho se lee bien una línea?",
        "¿Qué ocurre a 768 píxeles?",
      ],
      guide: {
        title: "La misma pantalla, tres anchos",
        objective: "adaptar por contenido y no por aparato.",
        minutes: 100,
        steps: [
          "Escribe la lista de elementos de tu pantalla principal, por importancia.",
          "Diséñala a 360 píxeles.",
          "Adáptala a 768 y a 1280 usando una retícula.",
          "Prueba con un nombre muy largo y una letra 50 % más grande.",
          "Anota cada decisión de reacomodo.",
        ],
        deliverable: "Tres versiones y notas",
        criteria: [
          "El orden de importancia se mantiene",
          "Los textos largos no rompen nada",
          "Las líneas no pasan de unos 75 caracteres",
        ],
        feedback:
          "Si en computador quedó un gran vacío, no agrandes todo. Limita el ancho del texto y usa el espacio para acompañar o para respirar.",
      },
    },
    m11: {
      photo: "maquina-escribir",
      lead: "Eliges y combinas letras para que se lea cómodo y se note el orden.",
      why: [
        "Casi todo lo que diseñas es texto",
        "Tamaño, interlineado y largo de línea hacen más por la experiencia que cualquier ilustración.",
      ],
      ideas: [
        [
          "Una escala corta",
          {
            kind: "tabla",
            headers: ["Uso", "Tamaño", "Interlineado"],
            rows: [
              ["Título", "32", "38"],
              ["Subtítulo", "22", "28"],
              ["Texto", "16", "24"],
              ["Nota", "14", "20"],
            ],
          },
        ],
        [
          "Antes de elegir una letra",
          [
            "¿Tiene tildes, ñ y signos de apertura?",
            "¿Se distinguen I, l y 1?",
            "¿Se lee a 14 píxeles?",
            "¿Permite su licencia este uso?",
          ],
        ],
      ],
      before: ["Tu flujo existe en dos tamaños", "Los textos ya son reales"],
      project: "Defines la escala tipográfica y reemplazas todos los tamaños sueltos.",
      check: [
        "¿Cuántos tamaños distintos tienes?",
        "¿Se distingue el orden en grises?",
        "¿Qué pasa con una palabra de veinte letras?",
      ],
      guide: {
        title: "De nueve tamaños a cuatro",
        objective: "ordenar los textos de tu diseño.",
        minutes: 75,
        steps: [
          "Cuenta cuántos tamaños y pesos usas ahora.",
          "Prueba dos familias con un párrafo real de tu proyecto, con ñ y tildes.",
          "Define una escala de cuatro o cinco pasos.",
          "Guárdala como estilos en Figma y aplícala.",
          "Lee una pantalla en el celular a la distancia normal del brazo.",
        ],
        deliverable: "Conteo de antes y después, y estilos",
        criteria: [
          "Todo texto usa un estilo",
          "La letra del cuerpo mide 16 o más",
          "La licencia está anotada",
        ],
        feedback:
          "Si necesitas un tamaño más para que se note un título, prueba primero con peso o espacio.",
      },
    },
    m12: {
      photo: "colores",
      lead: "Construyes una paleta con funciones claras y compruebas que se pueda leer.",
      why: [
        "El color no puede ser el único mensajero",
        "Una parte de las personas no distingue bien rojo y verde. Y al sol, nadie distingue dos grises parecidos.",
      ],
      ideas: [
        [
          "Colores por función",
          {
            kind: "tabla",
            headers: ["Función", "Cuánto"],
            rows: [
              ["Fondo y superficie", "La mayor parte"],
              ["Texto", "Dos tonos"],
              ["Acción", "Uno, y solo para acciones"],
              ["Aviso, error, éxito", "Siempre con icono o texto"],
            ],
          },
        ],
        [
          "Contraste mínimo",
          {
            kind: "comparacion",
            columns: [
              { title: "Texto normal", items: ["4,5 a 1"] },
              { title: "Texto grande e iconos", items: ["3 a 1"] },
            ],
          },
        ],
      ],
      before: ["La jerarquía funciona en grises", "Tienes la escala tipográfica"],
      project: "Defines la paleta y la aplicas al prototipo.",
      check: [
        "¿Qué significa este color en tu interfaz?",
        "¿Se entiende el error sin ver el rojo?",
        "¿El color de acción aparece donde no hay acción?",
      ],
      guide: {
        title: "Paleta con pruebas",
        objective: "crear una paleta que pase todas las comprobaciones.",
        minutes: 90,
        steps: [
          "Elige un color principal con una razón ligada al servicio.",
          "Genera tonos claros y oscuros para fondos y textos.",
          "Mide el contraste de cada pareja que vayas a usar.",
          "Mira tu pantalla en blanco y negro y con un simulador de daltonismo.",
          "Corrige y documenta qué parejas están permitidas.",
        ],
        deliverable: "Paleta con tabla de contraste y capturas de las pruebas",
        criteria: [
          "Todas las parejas usadas cumplen",
          "Los avisos no dependen del color",
          "Cada color tiene una función",
        ],
        feedback:
          "Si tu color de marca no alcanza para texto, no lo fuerces: úsalo en superficies y elige un tono más oscuro para leer.",
      },
    },
    m13: {
      photo: "teclas",
      lead: "Diseñas para personas que ven poco, no usan ratón, oyen mal o están pasando un día difícil.",
      why: [
        "Todos necesitamos accesibilidad alguna vez",
        "Un brazo enyesado, un bebé en brazos, el sol en la pantalla. Lo que ayuda a alguien con discapacidad nos ayuda a todos.",
      ],
      ideas: [
        [
          "Quién se beneficia",
          {
            kind: "tabla",
            headers: ["Decisión", "Ayuda a"],
            rows: [
              ["Subtítulos", "Personas sordas y quien va en bus"],
              ["Botones grandes", "Quien tiembla y quien camina"],
              ["Lenguaje claro", "Quien lee con dificultad y quien tiene prisa"],
              ["Orden lógico", "Quien usa lector de pantalla"],
            ],
          },
        ],
        [
          "Revisión en cinco pasos",
          {
            kind: "flujo",
            steps: [
              "Contraste",
              "Tamaño para tocar",
              "Orden de foco",
              "Textos alternativos",
              "Sin depender del color",
            ],
          },
        ],
      ],
      before: ["Tu paleta pasó las pruebas de contraste", "El prototipo tiene estados de error"],
      project: "Revisas tu prototipo y escribes las notas de accesibilidad para desarrollo.",
      check: [
        "¿En qué orden avanzaría el teclado?",
        "¿Qué diría un lector de pantalla en este icono?",
        "¿Tus zonas de toque miden al menos 44 píxeles?",
      ],
      guide: {
        title: "Usarlo de otra manera",
        objective: "experimentar barreras y corregirlas.",
        minutes: 90,
        steps: [
          "Usa durante diez minutos un sitio conocido solo con teclado y otro con el lector de pantalla de tu celular.",
          "Anota qué te detuvo.",
          "Revisa tu prototipo con los cinco pasos.",
          "Numera sobre la pantalla el orden de foco y escribe los textos alternativos.",
          "Corrige los tres problemas más graves.",
        ],
        deliverable: "Notas de la experiencia y pantallas anotadas",
        criteria: [
          "El orden de foco sigue la lectura",
          "Los textos alternativos describen la función",
          "Las correcciones se ven",
        ],
        feedback:
          "Probar con los ojos cerrados no te convierte en experto en la vida de una persona ciega. Si puedes, pide la opinión de alguien que use lector de pantalla a diario.",
      },
    },
    m14: {
      photo: "archivo",
      lead: "Reúnes decisiones repetidas en piezas con nombre, para diseñar más rápido y sin contradicciones.",
      why: [
        "Siete botones casi iguales",
        "Cada uno se diseñó un martes distinto. Un sistema evita volver a decidir lo mismo y ayuda a quien programa.",
      ],
      ideas: [
        [
          "De lo pequeño a lo completo",
          {
            kind: "flujo",
            steps: [
              "Valores: color, espacio, letra",
              "Componentes: botón, campo",
              "Patrones: formulario",
              "Pantallas",
            ],
          },
        ],
        [
          "La ficha de un componente",
          {
            kind: "tabla",
            headers: ["Parte", "Botón principal"],
            rows: [
              ["Cuándo", "Una sola acción importante por pantalla"],
              ["Cuándo no", "Para enlaces dentro de un texto"],
              ["Estados", "Normal, foco, cargando, desactivado"],
              ["Texto", "Verbo: «Pedir cita», no «Aceptar»"],
            ],
          },
        ],
      ],
      before: ["Tienes estilos de texto y color", "Tu prototipo tiene varias pantallas"],
      project: "Conviertes las piezas repetidas en un sistema pequeño y documentado.",
      check: [
        "¿Cuántas versiones del mismo botón encontraste?",
        "¿Qué componente se usa una sola vez y no debería serlo?",
        "¿Alguien más sabría cuándo usarlo?",
      ],
      guide: {
        title: "Inventario y limpieza",
        objective: "pasar de piezas sueltas a un sistema de diez componentes o menos.",
        minutes: 120,
        steps: [
          "Recorta todos los botones, campos y tarjetas de tu diseño y júntalos.",
          "Agrupa los que cumplen la misma función y elige uno.",
          "Crea los componentes con sus estados.",
          "Escribe la ficha de tres.",
          "Pide a otra persona que arme una pantalla nueva solo con tu sistema.",
        ],
        deliverable: "Inventario, componentes y pantalla ajena",
        criteria: [
          "Las versiones repetidas se unificaron",
          "Las fichas dicen cuándo no usarlos",
          "La pantalla ajena se ve coherente",
        ],
        feedback:
          "Si la otra persona tuvo que inventar una pieza, decide: ¿falta en el sistema o ya existía y no la encontró? Son problemas distintos.",
      },
    },
    m15: {
      photo: "pantalla",
      lead: "Usas Figma con orden: componentes, autoajuste, prototipo y entrega clara a desarrollo.",
      why: [
        "«¿Cuál es la versión final?»",
        "Un archivo desordenado hace perder horas a todos. La entrega es parte del diseño: si no se entiende, no se construye como lo pensaste.",
      ],
      ideas: [
        [
          "Un archivo que se explica solo",
          [
            "Página 1: portada con estado y fecha",
            "Página 2: componentes",
            "Página 3: pantallas finales por flujo",
            "Página 4: exploraciones, aparte",
          ],
        ],
        [
          "Lo que hay que decirle a desarrollo",
          {
            kind: "tabla",
            headers: ["Situación", "Indica"],
            rows: [
              ["No hay datos", "Texto y acción"],
              ["Tarda", "Qué se muestra"],
              ["Texto muy largo", "Se corta o baja de línea"],
              ["Pantalla intermedia", "Qué se reacomoda"],
            ],
          },
        ],
      ],
      before: [
        "El sistema tiene componentes con estados",
        "La revisión de accesibilidad está hecha",
      ],
      project: "Ordenas el archivo, terminas el prototipo y presentas la tercera preentrega.",
      check: [
        "¿Encontraría alguien la pantalla final en un minuto?",
        "¿Se ajusta el botón si cambia el texto?",
        "¿Qué pregunta te haría quien programa?",
      ],
      guide: {
        title: "Entregar sin reunión",
        objective: "preparar un archivo que otra persona pueda construir.",
        minutes: 120,
        steps: [
          "Organiza las páginas y nombra capas y marcos.",
          "Usa autoajuste en botones, tarjetas y listas, y prueba textos largos.",
          "Agrega notas de estados, medidas y comportamiento.",
          "Entrégaselo a alguien, mejor si programa, y pídele que describa cómo funcionaría.",
          "Corrige lo que entendió distinto.",
        ],
        deliverable: "Archivo ordenado y lista de aclaraciones",
        criteria: [
          "Los estados están incluidos",
          "Los componentes no se rompen al cambiar el texto",
          "Las dudas quedaron resueltas en el archivo",
        ],
        feedback:
          "Cada pregunta que contestes por chat es una nota que faltaba. Escríbela en el archivo, no solo en la conversación.",
      },
    },
    m16: {
      photo: "video",
      lead: "Miras a personas usar tu diseño, aceptas lo que ves y cambias lo que no funcionó.",
      why: [
        "Tú ya sabes dónde está todo",
        "Por eso eres la peor persona para juzgarlo. Cinco observaciones honestas valen más que cincuenta opiniones.",
      ],
      ideas: [
        [
          "Una tarea que no da pistas",
          {
            kind: "comparacion",
            columns: [
              { title: "Da la respuesta", items: ["«Toca “Pedir cita” y elige el lunes»"] },
              {
                title: "Plantea la situación",
                items: ["«Tu mamá necesita un control la próxima semana»"],
              },
            ],
          },
        ],
        [
          "Ordenar lo observado",
          {
            kind: "tabla",
            headers: ["Problema", "Personas", "Gravedad", "Acción"],
            rows: [
              ["No ven el mes siguiente", "4 de 5", "Impide terminar", "Ahora"],
              ["Dudan del ícono", "2 de 5", "Retrasa", "Después"],
              ["Prefieren azul", "1 de 5", "Gusto", "Anotar"],
            ],
          },
          "Resultados inventados.",
        ],
      ],
      before: ["El prototipo está completo", "Tienes guion con tres tareas"],
      project: "Haces la segunda ronda, los últimos cambios, el parcial y tu caso de portafolio.",
      check: [
        "¿En qué momento quisiste ayudar?",
        "¿Qué cambio nació de una observación concreta?",
        "¿Qué no pudiste comprobar?",
      ],
      guide: {
        title: "Segunda ronda, con humildad",
        objective: "probar, decidir y contar qué cambió.",
        minutes: 210,
        steps: [
          "Haz una prueba piloto y corrige el guion.",
          "Prueba con cinco personas nuevas, con permiso y sin grabar rostros si no hace falta.",
          "Ordena los problemas por personas y gravedad.",
          "Corrige los que impiden terminar y muestra antes y después.",
          "Escribe el caso: problema, decisiones, error más importante, resultado y límites.",
        ],
        deliverable: "Tabla de hallazgos, cambios y caso de portafolio",
        criteria: [
          "Se compara con la primera ronda",
          "El caso muestra un error propio",
          "No se exageran resultados ni se identifica a nadie",
        ],
        feedback:
          "Evita frases como «mejoró la experiencia en un 80 %» con cinco personas. Di «en la primera ronda terminaron dos de cinco; en la segunda, cuatro»: es más corto y más creíble.",
      },
    },
  },
  exams: {
    m8: {
      title: "Parcial de la etapa 1: entender y ordenar",
      questions: [
        opcion(
          "Un formulario muestra el dato y su etiqueta muy separados, y la gente los confunde. Falla",
          "la cercanía",
          ["la tipografía", "el color de marca", "la velocidad"],
          "Lo relacionado debe verse junto.",
        ),
        opcion(
          "¿Qué pregunta investiga mejor?",
          "«Cuéntame la última vez que pediste una cita»",
          ["«¿Usarías una app para citas?»", "«¿Verdad que es difícil?»", "«¿Te gusta el azul?»"],
          "Pide un hecho y no sugiere respuesta.",
        ),
        opcion(
          "Un hallazgo de investigación es",
          "«Tres de cinco personas no supieron si la cita quedó registrada»",
          ["«Hay que hacer una app»", "«El botón debe ser verde»", "«La gente es distraída»"],
          "Describe lo observado sin proponer solución ni culpar.",
        ),
        opcion(
          "¿Qué línea aporta más a una persona tipo?",
          "«Comparte el celular con su hija»",
          ["«Le gusta viajar»", "«Es Leo»", "«Sonríe mucho»"],
          "Cambia decisiones de diseño.",
        ),
        opcion(
          "«Una app para que Nelly pida citas» no es una buena definición del problema porque",
          "ya contiene la solución",
          ["es muy corta", "tiene un nombre propio", "no menciona el color"],
          "El problema se escribe con la meta y el obstáculo.",
        ),
        opcion(
          "Un menú dice «Gestión documental» y la gente no lo abre. Lo mejor es",
          "usar las palabras con que la gente nombra su necesidad",
          ["agrandar la letra", "ponerlo en rojo", "agregar un tutorial"],
          "La organización debe seguir la lógica de quien busca.",
        ),
        opcion(
          "En un ejercicio de tarjetas, un contenido terminó en cuatro grupos distintos. Eso indica que",
          "su nombre o su lugar no es claro",
          ["la gente se equivocó", "hay que borrar el resto", "el ejercicio no sirve"],
          "Es una señal para renombrar o mostrarlo en más de un sitio.",
        ),
        opcion(
          "¿Por qué se boceta en papel primero?",
          "Es barato descartar y la gente opina con franqueza",
          ["Porque es más bonito", "Porque Figma es de pago", "Porque reemplaza las pruebas"],
          "Permite explorar varias ideas sin apego.",
        ),
        vf(
          "Un buen flujo muestra también qué ocurre cuando algo sale mal.",
          true,
          "Los errores son parte de la experiencia.",
        ),
        opcion(
          "El mejor mensaje para una fecha incompleta es",
          "«Falta el año. Ejemplo: 14/05/1980»",
          ["«Error 32»", "«Dato inválido»", "«Intente nuevamente»"],
          "Dice qué pasa y cómo corregirlo.",
        ),
      ],
    },
    m16: {
      title: "Parcial de la etapa 2: diseñar, probar y entregar",
      questions: [
        opcion(
          "¿Qué contraste mínimo necesita un texto de tamaño normal?",
          "4,5 a 1",
          ["2 a 1", "3 a 1", "1 a 1"],
          "Es el nivel AA de las pautas WCAG para texto normal.",
        ),
        opcion(
          "Un campo con error solo cambia su borde a rojo. Falta",
          "un texto o icono que lo explique",
          ["un rojo más fuerte", "una animación", "quitar el borde"],
          "El color no puede ser la única señal.",
        ),
        opcion(
          "Al pasar de celular a computador conviene",
          "reacomodar según la importancia",
          ["estirar todo al ancho", "mostrar otro servicio", "reducir la letra"],
          "El espacio extra se usa para ordenar y acompañar.",
        ),
        opcion(
          "Encuentras siete botones casi iguales. Lo indicado es",
          "unificarlos en un componente con sus estados",
          ["crear uno más", "dejarlos, dan variedad", "cambiarles el nombre"],
          "Un sistema evita decidir lo mismo muchas veces.",
        ),
        opcion(
          "¿Qué texto es mejor para un botón que agenda?",
          "«Pedir cita»",
          ["«Aceptar»", "«OK»", "«Clic aquí»"],
          "Un verbo dice qué va a ocurrir.",
        ),
        opcion(
          "Tarea bien planteada para una prueba:",
          "«Tu mamá necesita un control la próxima semana»",
          ["«Toca el botón verde»", "«¿Te gusta esta pantalla?»", "«Encuentra el menú Citas»"],
          "Describe una situación sin revelar dónde tocar.",
        ),
        opcion(
          "Durante la prueba la persona se detiene y te mira. Lo mejor es",
          "esperar y preguntar qué está pensando",
          ["señalarle el botón", "tomar el celular", "terminar la prueba"],
          "Ahí está la información que buscas.",
        ),
        opcion(
          "¿Qué problema corriges primero?",
          "El que impidió terminar a cuatro de cinco",
          [
            "El color que no le gustó a una",
            "Un icono que hizo dudar a dos",
            "El que más te molesta a ti",
          ],
          "Se prioriza por gravedad y por cuántas personas afecta.",
        ),
        vf(
          "Entregar a desarrollo consiste en enviar las pantallas finales.",
          false,
          "Hacen falta estados, comportamiento, medidas y textos.",
        ),
        opcion(
          "En tu caso de portafolio, con cinco participantes, es honesto escribir",
          "«Pasaron de dos a cuatro las personas que terminaron»",
          [
            "«La usabilidad subió un 100 %»",
            "«A todo el mundo le encantó»",
            "«Está científicamente probado»",
          ],
          "Muestra el dato y el tamaño de la muestra.",
        ),
      ],
    },
  },
});
