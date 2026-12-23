import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Objetivo de la cuenta y tono de voz": clase({
    description:
      "Decides para qué existe tu cuenta y cómo habla, para que cada publicación parezca de la misma persona.",
    objectives: [
      "Escribir el propósito de una cuenta en una frase",
      "Redactar una biografía que explique y dirija",
      "Definir un tono con ejemplos de sí y no",
    ],
    topics: ["Propósito", "Biografía", "Voz y tono", "Guía de estilo"],
    concepts: [
      ["Voz de marca", "Personalidad estable con la que habla una cuenta."],
      [
        "Tono",
        "Cómo se adapta esa voz a cada momento: una queja no se responde como un cumpleaños.",
      ],
      ["Biografía del perfil", "Texto corto que dice qué ofreces, a quién y qué hacer después."],
      ["Guía de estilo", "Acuerdos escritos sobre palabras, emojis, colores y respuestas."],
    ],
    theory: `Alguien entra a tu perfil por primera vez. En pocos segundos decide si se queda. No va a leer veinte publicaciones para adivinar de qué se trata.

## Para qué existe

Completa: "Esta cuenta ayuda a ___ a ___ y espera que ___". Por ejemplo: "ayuda a personas de Cartagena a cuidar plantas en apartamentos pequeños y espera que visiten el vivero". Esa frase te servirá de filtro. Si una idea no ayuda a esa persona con ese tema, no va, aunque esté de moda.

Una cuenta puede vender, enseñar, reunir una comunidad o mostrar tu trabajo. Escoge un objetivo principal.

## El perfil

- **Nombre**: incluye lo que haces, porque se usa en las búsquedas. "Vivero Raíz | Plantas en Cartagena".
- **Foto**: logo simple o rostro que se distinga en tamaño pequeño.
- **Biografía**: qué, para quién, dónde y una acción.
- **Enlace**: uno que lleve a lo que prometes.
- **Fijados**: tres publicaciones que respondan lo que más preguntan.

## Voz

Imagina que la cuenta es una persona. ¿Es la vecina que sabe de plantas o la profesora de botánica? Ninguna es mejor, pero mezclarlas confunde. Escoge tres rasgos y define su límite: "cercana, pero no confianzuda"; "experta, pero sin tecnicismos"; "con humor, pero nunca sobre el cliente".

Lo que más ayuda es una tabla con ejemplos: así decimos, así no. Con ella otra persona, o una herramienta de inteligencia artificial, puede escribir contigo sin que se note el cambio.

## El tono cambia

Con la misma voz celebras una venta y respondes a quien recibió una planta seca. En la segunda no hay bromas ni emojis: hay disculpa, solución y plazo. Decide eso antes de que ocurra.`,
    example: `VIVERO RAÍZ (ejemplo inventado)

Propósito
Ayuda a personas de Cartagena a tener plantas vivas en
apartamentos pequeños y espera que visiten el vivero.

Biografía
Plantas que aguantan el calor de Cartagena
Consejos para apartamentos pequeños
Pie de la Popa, lunes a sábado
Escríbenos y te decimos cuál te sirve

Rasgo      Así decimos                    Así no
Cercana    "Tu planta tiene sed"          "Hola bebé, compra ya"
Experta    "Le falta luz"                 "Presenta etiolación"
Honesta    "Esta no aguanta sol directo"  "Es imposible que muera"`,
    exampleLanguage: "text",
    slidesTitle: "Objetivo de la cuenta y tono de voz",
    slides: [
      {
        title: "Pocos segundos para entender",
        points: ["¿De qué se trata?", "¿Es para mí?", "¿Qué hago ahora?"],
      },
      {
        title: "Una frase que filtra ideas",
        diagram: {
          kind: "flujo",
          steps: ["Ayuda a quién", "A lograr qué", "Y espera que hagan qué"],
        },
        note: "Si una idea no pasa por la frase, no se publica.",
      },
      {
        title: "El perfil trabaja por ti",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Ejemplo"],
          rows: [
            ["Nombre", "Vivero Raíz: plantas en Cartagena"],
            ["Biografía", "Plantas que aguantan el calor"],
            ["Acción", "Escríbenos y te decimos cuál te sirve"],
            ["Fijados", "Precios, ubicación, cómo elegir"],
          ],
        },
      },
      {
        title: "Tres rasgos con límite",
        points: [
          "Cercana, pero no confianzuda.",
          "Experta, pero sin tecnicismos.",
          "Con humor, pero nunca sobre el cliente.",
        ],
      },
      {
        title: "Se aprende con ejemplos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Así decimos", items: ['"Le falta luz"', '"Esta no aguanta sol directo"'] },
            { title: "Así no", items: ['"Presenta etiolación"', '"Es imposible que muera"'] },
          ],
        },
      },
      {
        title: "Misma voz, otro momento",
        diagram: {
          kind: "tabla",
          headers: ["Momento", "Tono"],
          rows: [
            ["Nueva colección", "Alegre"],
            ["Llegó seca", "Serio: disculpa, solución y plazo"],
            ["Pregunta repetida", "Paciente"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un propósito principal.",
          "Un perfil que se entiende solo.",
          "Voz con ejemplos, tono según el momento.",
        ],
      },
    ],
    activity: {
      title: "Dale voz a tu cuenta",
      instructions: `Elige un negocio, proyecto o tema con el que trabajarás todo el curso. Entrega:

- La frase de propósito.
- Nombre, biografía, acción y tres publicaciones que fijarías.
- Tres rasgos de voz, cada uno con su límite.
- Una tabla con cinco ejemplos de "así decimos" y "así no".
- Dos respuestas: a un elogio y a un reclamo.

Muestra solo el perfil a alguien durante cinco segundos y pregunta de qué trata. Escribe su respuesta y lo que cambiaste.`,
    },
    questions: [
      opcion(
        "¿Para qué sirve la frase de propósito?",
        "Para decidir qué ideas se publican y cuáles no",
        [
          "Para ponerla en cada publicación",
          "Para subir de seguidores al instante",
          "Para reemplazar la biografía",
        ],
        "Es un filtro de trabajo.",
      ),
      opcion(
        "¿Qué biografía es más útil?",
        "Plantas que aguantan el calor de Cartagena. Escríbenos y te decimos cuál te sirve",
        ["Pasión, amor y sueños", "Cuenta oficial", "Los mejores del mercado"],
        "Dice qué ofrece, dónde y qué hacer.",
      ),
      opcion(
        "¿Cuál es la diferencia entre voz y tono?",
        "La voz es estable y el tono se adapta al momento",
        ["Son lo mismo", "La voz es solo para video", "El tono lo define la red social"],
        "Una misma personalidad puede celebrar y también disculparse.",
      ),
      opcion(
        "Un cliente recibió su planta dañada. ¿Qué respuesta conviene?",
        "Lamento lo ocurrido. Mañana te llevamos otra o te devolvemos el dinero",
        ["Jajaja, pobre planta", "Lee las políticas", "Todas se mueren algún día"],
        "Reconoce el problema y da una solución con plazo.",
      ),
      vf(
        'Una tabla de "así decimos" y "así no" ayuda a que varias personas escriban con la misma voz.',
        true,
        "Los ejemplos son más claros que los adjetivos.",
      ),
    ],
    resources: [["Instagram: configurar tu perfil", "https://help.instagram.com"]],
  }),

  "Pilares de contenido": clase({
    description:
      "Defines tres a cinco temas que dan identidad a la cuenta y aprendes a sacar muchas ideas de cada uno.",
    objectives: [
      "Elegir pilares donde se cruzan tu público y tu conocimiento",
      "Repartir contenido entre pilares",
      "Generar ideas a partir de preguntas reales",
      "Convertir una idea en varias piezas",
    ],
    topics: ["Qué es un pilar", "Fuentes de ideas", "Reparto", "Reutilizar"],
    concepts: [
      ["Pilar de contenido", "Tema amplio y permanente del que salen muchas publicaciones."],
      ["Ángulo", "Punto de vista concreto para tratar un tema: error, comparación, historia."],
      ["Banco de ideas", "Lista donde guardas ideas con su pilar y su fuente."],
      ["Contenido permanente", "El que sigue siendo útil meses después."],
    ],
    theory: `"No sé qué publicar" casi nunca es falta de creatividad. Es falta de estructura. Con pilares, la pregunta cambia de "¿qué hago hoy?" a "¿qué toca de este tema?".

## Elegirlos

Un buen pilar está donde se cruzan tres cosas: lo que le importa a tu público, lo que sabes o puedes mostrar y lo que ayuda a tu objetivo. "Memes de fútbol" puede gustar, pero no acerca a nadie a un vivero.

Tres a cinco bastan. Para el vivero: cuidados, plantas para cada espacio, detrás del vivero y clientes. Comprueba cada uno: ¿se te ocurren diez ideas en cinco minutos? Si no, es demasiado estrecho.

## Ideas que ya existen

- Preguntas que te hacen en el local o por mensaje.
- Comentarios en cuentas parecidas.
- Las sugerencias del buscador cuando empiezas a escribir.
- Errores que ves repetirse.

Una pregunta repetida es un tema validado. Anótala con las palabras de la persona.

## Un tema, muchos ángulos

"Regar plantas" puede ser: el error más común, cómo saber si tiene sed, mito y realidad, comparación de tres riegos, la historia de una planta recuperada, una lista para vacaciones. Son seis piezas sin repetir ninguna.

También puedes cambiar de formato: un video largo da tres clips, un carrusel y un correo. No publiques todo el mismo día. Reutilizar no es copiar el trabajo de otros: si te inspiras en alguien, dale crédito y aporta algo propio.

## Reparto

Asigna un porcentaje a cada pilar según tu objetivo y revísalo cada mes. Si "clientes" siempre queda en cero, faltan fotos y permisos, no ideas.`,
    example: `PILARES DEL VIVERO

Pilar               Para qué                 Parte   Idea
Cuidados            Que confíen              40 %    3 señales de sed
Plantas por espacio Que sepan cuál comprar   30 %    Baño sin ventana
Detrás del vivero   Que nos conozcan         15 %    Cómo llega un cactus
Clientes            Que se animen            15 %    El balcón de Marta

Una pregunta: "¿Por qué se le ponen amarillas las hojas?"
  Error      Regar todos los días sin mirar la tierra
  Pasos      Prueba del dedo en 10 segundos
  Mito       "Amarilla siempre es falta de agua"
  Historia   La sábila que volvió en tres semanas`,
    exampleLanguage: "text",
    slidesTitle: "Pilares de contenido",
    slides: [
      {
        title: "No falta creatividad",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin pilares", items: ["¿Qué publico hoy?"] },
            { title: "Con pilares", items: ['¿Qué idea de "cuidados" toca hoy?'] },
          ],
        },
      },
      {
        title: "Donde se cruzan tres cosas",
        diagram: {
          kind: "flujo",
          steps: [
            "Le importa al público",
            "Lo puedo mostrar",
            "Ayuda a mi objetivo",
            "Es un pilar",
          ],
        },
      },
      {
        title: "Cuatro pilares de un vivero",
        diagram: {
          kind: "barras",
          items: [
            { label: "Cuidados", value: 40 },
            { label: "Plantas por espacio", value: 30 },
            { label: "Detrás del vivero", value: 15 },
            { label: "Clientes", value: 15 },
          ],
          unit: "%",
        },
      },
      {
        title: "Las ideas ya te las dieron",
        points: [
          "Preguntas en el local.",
          "Mensajes repetidos.",
          "Sugerencias del buscador.",
          "Errores frecuentes.",
        ],
      },
      {
        title: "Un tema, seis ángulos",
        diagram: {
          kind: "tabla",
          headers: ["Ángulo", "Regar plantas"],
          rows: [
            ["Error", "Regar todos los días"],
            ["Pasos", "Prueba del dedo"],
            ["Mito", "Amarilla es falta de agua"],
            ["Comparación", "Tres formas de regar"],
            ["Historia", "La sábila que volvió"],
            ["Lista", "Antes de irte de vacaciones"],
          ],
        },
      },
      {
        title: "Una grabación, varias piezas",
        diagram: {
          kind: "flujo",
          steps: ["Video de 5 minutos", "3 clips", "1 carrusel", "1 correo"],
        },
        note: "Repártelas en varias semanas.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Tres a cinco pilares.",
          "Preguntas reales antes que ocurrencias.",
          "Cambia el ángulo, no inventes desde cero.",
        ],
      },
    ],
    activity: {
      title: "Banco de treinta ideas",
      instructions: `Define tres a cinco pilares para tu cuenta con su propósito y porcentaje. Descarta uno que te gustaba y explica por qué.

Después crea un banco de 30 ideas en una hoja con estas columnas: idea, pilar, ángulo, formato, etapa del cliente y fuente.

- Al menos diez deben venir de preguntas reales.
- Escoge un tema y desarrolla seis ángulos.
- Marca cinco que seguirán siendo útiles en un año.

Señala tres ideas que necesitan permiso, fotos o verificación antes de publicarse.`,
    },
    questions: [
      opcion(
        "¿Cuál es un buen pilar para un vivero?",
        "Cuidado de plantas en apartamentos pequeños",
        ["Memes de fútbol", "Todo lo que esté de moda", "La planta de la maceta azul del balcón"],
        "Le importa al público, el vivero lo domina y da para muchas ideas.",
      ),
      opcion(
        "Tres clientes preguntaron lo mismo esta semana. ¿Qué tienes?",
        "Un tema validado para publicar",
        ["Un problema con los clientes", "Una razón para no contestar", "Nada útil"],
        "Si tres preguntaron, muchos más tienen la misma duda.",
      ),
      opcion(
        "¿Qué es un ángulo?",
        "Una manera concreta de tratar un tema",
        ["La posición del celular", "Un filtro de color", "Una red social"],
        "El mismo tema puede contarse como error, lista, historia o comparación.",
      ),
      opcion(
        "Grabaste un video de cinco minutos. ¿Cómo lo aprovechas?",
        "Saco clips, un carrusel y un correo para distintos días",
        [
          "Lo publico y borro el archivo",
          "Lo repito igual cinco días seguidos",
          "Lo subo completo a todas partes a la vez",
        ],
        "Cada formato llega a personas y momentos distintos.",
      ),
      vf(
        "Reutilizar contenido significa copiar publicaciones de otras cuentas.",
        false,
        "Es aprovechar el tuyo. Si te inspiras en alguien, dale crédito y aporta algo propio.",
      ),
    ],
    resources: [
      [
        "Google Trends: temas e interés de búsqueda",
        "https://trends.google.com/trends/?hl=es&geo=CO",
      ],
    ],
  }),

  "Calendario editorial": clase({
    description:
      "Organizas un mes de publicaciones con fechas, responsables y espacio para lo imprevisto.",
    objectives: [
      "Construir un calendario con la información necesaria",
      "Calcular una frecuencia sostenible",
      "Producir por tandas",
      "Prever fechas, revisiones y crisis",
    ],
    topics: ["Columnas útiles", "Frecuencia", "Producción por tandas", "Imprevistos"],
    concepts: [
      [
        "Calendario editorial",
        "Plan que indica qué se publica, cuándo, dónde y quién responde por ello.",
      ],
      [
        "Producción por tandas",
        "Hacer juntas tareas iguales, como escribir todos los textos en una sesión.",
      ],
      [
        "Estado",
        "Punto en el que va una pieza: idea, en producción, revisión, programada, publicada.",
      ],
      [
        "Fecha límite interna",
        "Día en que la pieza debe estar lista, antes del día de publicación.",
      ],
    ],
    theory: `Un calendario no es una lista de días del calendario comercial. El Día Mundial del Emoji no le interesa a quien busca una planta para el baño. Parte de tus pilares y objetivos, y agrega solo las fechas que tengan sentido.

## Qué debe tener

Fecha, red, pilar, idea, formato, texto, archivo, acción, responsable y estado. Una hoja de cálculo es suficiente. La columna "estado" es la que más se usa: de un vistazo muestra si la pieza del jueves existe o sigue siendo un deseo.

## ¿Cuántas veces por semana?

No hay un número mágico. Calcula lo que cuesta: si un video toma tres horas y una foto una, y tienes cinco horas semanales, dos videos ya no caben. Tres piezas constantes durante tres meses enseñan más que siete en una semana y silencio en la siguiente.

Reserva también tiempo para contestar. Publicar sin responder es hablar solo.

## Por tandas

Cambiar de tarea cansa. Agrupa:

- Un día para escribir los textos del mes.
- Un día para grabar y tomar fotos.
- Un día para diseñar.
- Media hora para programar.

Meta Business Suite permite programar gratis en Facebook e Instagram. Programar no significa desaparecer: alguien debe estar atento.

## Deja espacio

Llena alrededor del 80 %. El resto es para una pregunta interesante, un producto que llegó o un error que hay que aclarar.

Decide cuándo pausar. Una promoción alegre el día de una emergencia en la ciudad hace daño. El plan debe decir quién detiene las publicaciones programadas.

Antes de programar, que otra persona revise ortografía, precio, fecha, enlace y permisos de imagen. Cinco minutos evitan una disculpa pública.`,
    example: `Fecha  Pilar     Idea                 Formato   Responsable  Estado
Mar 3  Cuidados  3 señales de sed     Carrusel  Leo          Programada
Jue 5  Espacios  Baño sin ventana     Video     Nina         En revisión
Sáb 7  Clientes  El balcón de Marta   Foto      Leo          Falta permiso
Mar 10 (libre)   Para lo que surja

Costo semanal
  1 video (3 h) + 1 carrusel (1,5 h) + 1 foto (0,5 h)
  + responder (2 h) = 7 horas

Revisión: ortografía · precio · fecha · enlace · permisos`,
    exampleLanguage: "text",
    slidesTitle: "Calendario editorial",
    slides: [
      {
        title: "Un plan, no un almanaque",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Relleno", items: ["Día Mundial del Emoji"] },
            {
              title: "Con sentido",
              items: ["Día de la Madre, plantas para regalar", "Temporada de lluvias, cómo regar"],
            },
          ],
        },
      },
      {
        title: "Las columnas que se usan",
        diagram: {
          kind: "tabla",
          headers: ["Fecha", "Pilar", "Idea", "Responsable", "Estado"],
          rows: [
            ["Mar 3", "Cuidados", "3 señales de sed", "Leo", "Programada"],
            ["Jue 5", "Espacios", "Baño sin ventana", "Nina", "En revisión"],
            ["Sáb 7", "Clientes", "Balcón de Marta", "Leo", "Falta permiso"],
          ],
        },
      },
      {
        title: "¿Cuánto cabe en tu semana?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Video", value: 3 },
            { label: "Responder", value: 2 },
            { label: "Carrusel", value: 1.5 },
            { label: "Foto", value: 0.5 },
          ],
          unit: "horas",
        },
        note: "Son 7 horas. Si solo tienes 5, algo sale del plan.",
      },
      {
        title: "Trabaja por tandas",
        diagram: {
          kind: "flujo",
          steps: ["Escribir todo", "Grabar todo", "Diseñar todo", "Programar todo"],
        },
      },
      {
        title: "Llena el 80 %",
        points: ["El resto es para lo que surja.", "Una pregunta, una novedad, una aclaración."],
      },
      {
        title: "El botón de pausa",
        points: ["¿Quién detiene lo programado?", "¿En qué casos?", "¿Cómo se avisa al equipo?"],
      },
      {
        title: "Antes de programar",
        diagram: {
          kind: "flujo",
          steps: ["Ortografía", "Precio y fecha", "Enlace", "Permisos", "Listo"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Frecuencia según horas reales.",
          "Tandas y estados.",
          "Espacio libre y revisión.",
        ],
      },
    ],
    activity: {
      title: "Calendario de cuatro semanas",
      instructions: `Arma el calendario del próximo mes para tu cuenta con todas las columnas de la clase.

- Calcula cuánto tarda cada formato y tu tiempo disponible. Ajusta la frecuencia.
- Ubica al menos doce piezas según el porcentaje de cada pilar.
- Marca dos espacios libres y máximo dos fechas especiales con justificación.
- Define tus días de trabajo por tandas.
- Escribe la lista de revisión y el plan de pausa.

Este calendario será la base del proyecto final. Indica qué piezas dependen de otra persona.`,
    },
    questions: [
      opcion(
        "Tienes cinco horas semanales y cada video toma tres. ¿Qué haces?",
        "Planeo un video y piezas más cortas, con tiempo para responder",
        ["Programo siete videos", "Dejo de contestar mensajes", "Publico solo cuando pueda"],
        "La frecuencia debe caber en tu tiempo real.",
      ),
      opcion(
        "¿Qué columna muestra si la pieza del jueves está lista?",
        "Estado",
        ["Pilar", "Red", "Color"],
        "Permite ver qué falta antes de que sea tarde.",
      ),
      opcion(
        "¿Por qué dejar espacios libres?",
        "Para responder a novedades y preguntas",
        ["Para publicar menos", "Porque la red lo exige", "Para gastar menos datos"],
        "Un plan completamente lleno no puede reaccionar.",
      ),
      opcion(
        "Ocurre una emergencia en la ciudad y tienes una promoción alegre programada. ¿Qué haces?",
        "La pauso y reviso el resto",
        ["La dejo, ya estaba programada", "La publico antes", "Agrego un emoji triste"],
        "Por eso el plan indica quién detiene las publicaciones.",
      ),
      vf(
        "Hay que publicar algo en cada día mundial para estar vigente.",
        false,
        "Solo las fechas que tengan relación con tu público y tu tema.",
      ),
    ],
    resources: [
      [
        "Meta Business Suite: programar publicaciones",
        "https://www.facebook.com/business/tools/meta-business-suite",
      ],
    ],
  }),

  "Textos que se leen: copywriting básico": clase({
    description:
      "Escribes textos que detienen el dedo, se entienden rápido y piden una sola acción.",
    objectives: [
      "Escribir una primera línea que genere interés honesto",
      "Ordenar un texto con problema, solución y acción",
      "Editar para decir lo mismo en menos palabras",
      "Hacer textos accesibles",
    ],
    topics: ["Primera línea", "Estructura", "Edición", "Accesibilidad"],
    concepts: [
      ["Copywriting", "Escribir para que una persona entienda y actúe."],
      ["Gancho", "Primera frase o segundo que da una razón para seguir."],
      ["PAS", "Estructura de problema, agravante y solución."],
      ["Texto alternativo", "Descripción de una imagen para quien usa lector de pantalla."],
    ],
    theory: `La mayoría solo verá tu primera línea antes de "ver más". Si dice "Hola, ¿cómo están? Hoy les queremos contar que…", ya se fueron.

## Empieza por lo interesante

- **Problema concreto**: "Tu planta no necesita más agua. Necesita menos".
- **Pregunta que duele un poco**: "¿Cuántas sábilas has matado?".
- **Dato o resultado**: "Tres semanas después, volvió".
- **Promesa precisa**: "Cómo saber en 10 segundos si tiene sed".

El gancho debe cumplirse. "No vas a creer lo que pasó" y luego nada es un truco que funciona una vez.

## Una estructura para el resto

**Problema**: hojas amarillas. **Agravante**: riegas más y empeora. **Solución**: mete el dedo dos centímetros; si está húmedo, espera. **Acción**: "Guarda esto para el domingo".

El agravante describe una consecuencia real; no busca asustar ni avergonzar. Con temas de salud, cuerpo o dinero, sé especialmente cuidadoso.

## Escribir es borrar

Escribe rápido y corta después. Quita "queremos informarte que", "muy", "realmente". Cambia sustantivos por verbos: "realizar la compra" es "comprar". Habla de "tú" más que de "nosotros". Reemplaza adjetivos por detalles: en vez de "excelente calidad", "viva dos meses después o te la cambiamos".

Lee en voz alta. Donde te quedes sin aire, falta un punto.

## Que lo lean todas las personas

- Párrafos de una o dos líneas.
- Emojis al final y pocos; un lector de pantalla nombra cada uno.
- Etiquetas con mayúsculas internas: \`#PlantasEnCasa\`.
- Texto alternativo que diga lo importante.

Unas pocas etiquetas relacionadas con el tema bastan.

Si usas inteligencia artificial, dale tu tabla de voz y verifica los datos. Los textos sin detalles propios se parecen todos.`,
    example: `ANTES (47 palabras)
¡Hola a todos! 🌿✨ Esperamos que estén muy bien. En esta
oportunidad queremos contarles que contamos con una excelente
variedad de plantas de la mejor calidad, ideales para todo tipo
de espacios. No duden en contactarnos para mayor información.
¡Los esperamos! Síguenos, comenta y comparte con tus amigos.

DESPUÉS
¿Tu baño no tiene ventana?

La zamioculca aguanta con la luz del bombillo y se riega
cada dos o tres semanas.

Desde $35.000 en Pie de la Popa.
Escribe BAÑO y te mostramos las que hay hoy.

Texto alternativo: planta de hojas verdes brillantes sobre
el lavamanos de un baño sin ventana.`,
    exampleLanguage: "text",
    slidesTitle: "Textos que se leen",
    slides: [
      {
        title: "La primera línea decide",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Se van", items: ['"Hola a todos, esperamos que estén bien"'] },
            { title: "Siguen", items: ['"Tu planta no necesita más agua. Necesita menos."'] },
          ],
        },
      },
      {
        title: "Cuatro formas de empezar",
        diagram: {
          kind: "tabla",
          headers: ["Forma", "Ejemplo"],
          rows: [
            ["Problema", "Se le ponen amarillas las hojas"],
            ["Pregunta", "¿Cuántas sábilas has matado?"],
            ["Resultado", "Tres semanas después, volvió"],
            ["Promesa", "Cómo saber en 10 segundos si tiene sed"],
          ],
        },
      },
      {
        title: "Problema, agravante, solución",
        diagram: {
          kind: "flujo",
          steps: ["Hojas amarillas", "Riegas más y empeora", "Prueba del dedo", "Guarda esto"],
        },
      },
      {
        title: "Cambia adjetivos por pruebas",
        diagram: {
          kind: "tabla",
          headers: ["En vez de", "Escribe"],
          rows: [
            ["Excelente calidad", "Viva dos meses después o la cambiamos"],
            ["Amplio horario", "Hasta las 8 p. m."],
            ["Precios bajos", "Desde $35.000"],
          ],
        },
      },
      {
        title: "Borra sin miedo",
        diagram: {
          kind: "tabla",
          headers: ["Largo", "Corto"],
          rows: [
            ["Realizar la compra", "Comprar"],
            ["Queremos informarte que abrimos", "Abrimos"],
            ["No duden en contactarnos", "Escríbenos"],
          ],
        },
      },
      {
        title: "Que lo lean todas las personas",
        points: [
          "Párrafos cortos.",
          "Pocos emojis, al final.",
          "`#PlantasEnCasa`, no `#plantasencasa`.",
          "Texto alternativo.",
        ],
      },
      {
        title: "Una acción",
        points: ['"Escribe BAÑO y te mostramos las que hay hoy."'],
        note: "Fácil, concreta y dice qué recibirás.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Empieza por lo interesante y cúmplelo.",
          "Detalles antes que adjetivos.",
          "Lee en voz alta y corta.",
        ],
      },
    ],
    activity: {
      title: "Seis textos listos",
      instructions: `Escoge seis piezas de tu calendario y escribe el texto completo de cada una, con gancho, desarrollo, acción y texto alternativo.

- Usa cuatro tipos de gancho diferentes.
- Aplica la estructura de problema, agravante y solución en dos.
- Muestra un texto antes y después de editarlo. Reduce al menos un tercio de las palabras.
- Escribe diez ganchos para una sola idea y elige uno.

Lee todos en voz alta. Comprueba que cada promesa, precio y dato sea cierto y siga tu tabla de voz.`,
    },
    questions: [
      opcion(
        "¿Qué primera línea funciona mejor?",
        "¿Tu baño no tiene ventana? Esta planta aguanta",
        [
          "Hola a todos, esperamos que estén bien",
          "En esta oportunidad queremos informarles",
          "¡¡¡ATENCIÓN!!!",
        ],
        "Nombra una situación y ofrece una salida.",
      ),
      opcion(
        '¿Cómo reemplazas "excelente calidad"?',
        "Si no está viva en dos meses, te la cambiamos",
        ["La mejor calidad del mercado", "Calidad premium superior", "Muy excelente calidad"],
        "Un hecho comprobable convence más que un adjetivo.",
      ),
      opcion(
        "En PAS, ¿qué es la A?",
        "El agravante: qué pasa si el problema sigue",
        ["La acción", "El anuncio", "La audiencia"],
        "Muestra una consecuencia real sin exagerar.",
      ),
      opcion(
        "¿Por qué se escribe #PlantasEnCasa con mayúsculas internas?",
        "Para que los lectores de pantalla y las personas separen las palabras",
        ["Porque la red lo exige", "Porque da más seguidores", "Porque es una marca"],
        "Mejora la lectura y no cambia los resultados de la etiqueta.",
      ),
      vf(
        "Un gancho puede prometer algo que la publicación no cumple, porque lo importante es el clic.",
        false,
        "Se pierde la confianza. El gancho debe ser cierto.",
      ),
    ],
    resources: [["Fundéu: dudas y recomendaciones de español", "https://www.fundeu.es"]],
  }),

  "Diseño de piezas con plantillas": clase({
    description:
      "Creas plantillas propias para que tus piezas se reconozcan y se lean bien en un celular.",
    objectives: [
      "Aplicar jerarquía, contraste, alineación y espacio",
      "Crear un sistema con pocos colores y letras",
      "Diseñar un carrusel que se entienda",
      "Usar imágenes con derecho a hacerlo",
    ],
    topics: ["Cuatro principios", "Sistema visual", "Carrusel", "Derechos de imagen"],
    concepts: [
      ["Jerarquía visual", "Orden en que se leen los elementos según su tamaño, peso y posición."],
      ["Plantilla", "Diseño base que se repite cambiando el contenido."],
      ["Zona segura", "Área donde los botones de la aplicación no tapan el contenido."],
      ["Licencia", "Condiciones para usar una imagen, música o letra creada por otra persona."],
    ],
    theory: `Tu pieza se verá en una pantalla de seis pulgadas, en un bus, durante dos segundos. Diseña para eso y no para tu monitor.

## Cuatro principios

- **Jerarquía**: una cosa grande, no cinco. El titular debe leerse primero.
- **Contraste**: texto claro sobre fondo oscuro o al revés. Sobre una foto, pon una capa de color.
- **Alineación**: todo se apoya en una línea invisible. Centrar cada cosa por su lado se ve desordenado.
- **Espacio**: el vacío no se desperdicia; separa y da importancia.

Prueba rápida: reduce la pieza al tamaño de una uña. Si no lees el titular, es pequeño o hay demasiado texto.

## Tu sistema

Dos letras, tres colores, un margen. Nada más. En Canva o Figma, ambos con planes gratuitos, crea cuatro plantillas: consejo, producto, frase de cliente y portada de carrusel. Cambia solo el contenido. Después de unas semanas, la gente te reconocerá sin leer el nombre.

Partir de una plantilla ajena está bien. Pero cámbiala hasta que parezca tuya, porque miles usan la misma.

## Carrusel

Cada lámina, una idea:

- **Portada**: la promesa, grande.
- **Láminas**: un paso cada una, numerado.
- **Cierre**: resumen y acción.

Si una lámina necesita letra pequeña, son dos láminas. Los formatos verticales, como 4:5, ocupan más pantalla que el cuadrado. En historias y videos 9:16 deja libres la parte de arriba y la de abajo, donde aparecen botones.

## No todo lo que está en Google es gratis

Usa tus fotos, bancos con licencia como Unsplash o Pexels, o los elementos de tu herramienta, y lee las condiciones. Las fotos propias suelen dar más confianza que un modelo sonriente. Con imágenes hechas por inteligencia artificial, no muestres como real un producto o cliente que no existe.`,
    example: `CARRUSEL "¿Tu planta tiene sed?"  1080 × 1350

1  Portada     ¿SED O EXCESO DE AGUA?
               Descúbrelo en 10 segundos
2  Paso 1      Mete el dedo 2 cm en la tierra     [foto]
3  Está seca   Riega despacio hasta que drene     [foto]
4  Está húmeda Espera tres días y repite          [foto]
5  Cierre      Guarda esto para el domingo

SISTEMA
  Colores   verde oscuro, crema, naranja solo para la acción
  Letras    una para títulos, otra para texto
  Margen    90 px en los cuatro lados
  Contraste crema sobre verde oscuro`,
    exampleLanguage: "text",
    slidesTitle: "Diseño de piezas con plantillas",
    slides: [
      {
        title: "Seis pulgadas, dos segundos",
        points: ["En un bus.", "Con brillo.", "Con una mano."],
      },
      {
        title: "Cuatro principios",
        diagram: {
          kind: "tabla",
          headers: ["Principio", "Pregunta"],
          rows: [
            ["Jerarquía", "¿Qué se lee primero?"],
            ["Contraste", "¿Se lee al sol?"],
            ["Alineación", "¿Qué línea comparten?"],
            ["Espacio", "¿Puede respirar?"],
          ],
        },
      },
      {
        title: "La prueba de la uña",
        diagram: {
          kind: "flujo",
          steps: [
            "Reduce la pieza",
            "Mira dos segundos",
            "¿Leíste el titular?",
            "Si no, menos texto y más grande",
          ],
        },
      },
      {
        title: "Un sistema pequeño",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Letras", items: ["Una para títulos", "Una para texto"] },
            { title: "Colores", items: ["Principal", "Fondo", "Acción"] },
            { title: "Plantillas", items: ["Consejo", "Producto", "Cliente", "Portada"] },
          ],
        },
      },
      {
        title: "Un carrusel, una idea por lámina",
        diagram: {
          kind: "flujo",
          steps: ["Portada con promesa", "Paso 1", "Paso 2", "Resultado", "Acción"],
        },
      },
      {
        title: "Tamaños frecuentes",
        diagram: {
          kind: "tabla",
          headers: ["Uso", "Proporción", "Píxeles"],
          rows: [
            ["Publicación vertical", "4:5", "1080 × 1350"],
            ["Historia y video corto", "9:16", "1080 × 1920"],
            ["Cuadrado", "1:1", "1080 × 1080"],
          ],
        },
        note: "En 9:16 deja libres los extremos. Confirma el tamaño en cada red, porque cambia.",
      },
      {
        title: "¿Puedo usar esta foto?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Tuya", "Con licencia", "Con permiso escrito"] },
            { title: "No", items: ['"La encontré en Google"', "Con marca de agua recortada"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una cosa grande por pieza.",
          "Pocos colores, siempre iguales.",
          "Revisa en el celular.",
        ],
      },
    ],
    activity: {
      title: "Cuatro plantillas y un carrusel",
      instructions: `En Canva, Figma u otra herramienta:

- Define dos letras, tres colores y un margen.
- Crea cuatro plantillas: consejo, producto, frase de cliente y portada.
- Diseña un carrusel de cinco a siete láminas para una idea de tu calendario.
- Aplica la prueba de la uña y comprueba el contraste.
- Anota el origen y la licencia de cada imagen.

Envíalo a tu celular y pide a dos personas que lo miren. ¿Qué leyeron primero? Entrega una versión corregida y explica un cambio de jerarquía.`,
    },
    questions: [
      opcion(
        "Al reducir la pieza no se lee el titular. ¿Qué haces?",
        "Aumento el titular y quito texto",
        ["Agrego otro color", "Pongo una sombra más grande", "La publico igual"],
        "Si no se lee en pequeño, tampoco se leerá en el celular.",
      ),
      opcion(
        "Un texto blanco sobre una foto clara no se distingue. ¿Qué principio falla?",
        "Contraste",
        ["Alineación", "Licencia", "Reparto"],
        "Una capa oscura sobre la foto suele resolverlo.",
      ),
      opcion(
        "Una lámina del carrusel necesita letra muy pequeña. ¿Qué haces?",
        "La divido en dos láminas",
        ["Uso letra cursiva", "Escribo todo en mayúsculas", "Quito el margen"],
        "Cada lámina lleva una sola idea.",
      ),
      opcion(
        "¿Qué imagen puedes usar con tranquilidad?",
        "Una foto propia de tu producto",
        ["Una de Google sin revisar", "Una con la marca de agua recortada", "La de un competidor"],
        "Tienes los derechos y además muestra lo que vendes.",
      ),
      vf(
        "Repetir pocos colores y letras ayuda a que te reconozcan.",
        true,
        "La constancia visual crea familiaridad.",
      ),
    ],
    resources: [
      ["Canva: lecciones de diseño gratuitas", "https://www.canva.com/design-school/"],
      [
        "Creative Commons: tipos de licencias",
        "https://creativecommons.org/share-your-work/cclicenses/",
      ],
    ],
  }),

  "Videos cortos con el celular": clase({
    description:
      "Grabas y editas un video claro con lo que tienes: una ventana, un celular y un guion de cinco líneas.",
    objectives: [
      "Escribir un guion corto con gancho, desarrollo y cierre",
      "Cuidar luz, sonido y encuadre",
      "Editar cortes, ritmo y subtítulos",
      "Usar música y personas con permiso",
    ],
    topics: ["Guion", "Luz y sonido", "Edición", "Permisos"],
    concepts: [
      ["Plano de apoyo", "Imagen de detalle que acompaña la voz: manos, producto, lugar."],
      ["Encuadre", "Lo que queda dentro de la imagen y cómo se ubica."],
      ["Corte", "Paso de una toma a otra. Quita pausas y repeticiones."],
      ["Retención", "Cuánto del video ven las personas antes de irse."],
    ],
    theory: `Un video modesto que resuelve algo gana casi siempre a uno hermoso que no dice nada. No esperes a tener una cámara.

## Primero el guion

Para treinta segundos alcanzan unas 70 u 80 palabras. Divide:

- **0 a 3 s**: gancho. Muestra el problema, no tu logo.
- **3 a 25 s**: dos o tres pasos.
- **Final**: resultado y una acción.

Escribe en una columna lo que dices y en otra lo que se ve. Si dices "mete el dedo" y se ve tu cara, falta un plano de apoyo.

## Grabar

- **Luz**: ponte de cara a una ventana, nunca de espaldas.
- **Sonido**: es lo que más importa. Un cuarto con telas y el celular a menos de un metro. Un micrófono de solapa ayuda, pero no es obligatorio.
- **Imagen**: limpia el lente. Graba vertical con el celular apoyado en libros. Deja los ojos en el tercio superior.
- **Tomas**: graba por frases y repite solo la que falló. Agrega cinco planos de detalle.

Haz una prueba de diez segundos y escúchala antes de grabar todo.

## Editar

CapCut, InShot o el editor de la propia red alcanzan. Corta los silencios y el "eee". Cambia de plano cuando cambie la idea, no por nervios. Pon subtítulos: mucha gente mira sin sonido y las personas sordas los necesitan. Corrige los automáticos; "riego" se convierte en "ruego" con facilidad.

Evita destellos rápidos, que pueden provocar crisis en personas con epilepsia fotosensible.

## Permisos

Pide autorización a quien aparece. Usa la biblioteca de música de la red y verifica que admita uso comercial: las cuentas de empresa suelen tener un catálogo distinto. Y no te pongas en riesgo por una toma.`,
    example: `GUION: ¿Tu planta tiene sed?   28 segundos

Tiempo  Digo                                 Se ve
0-3     Tu planta no quiere más agua.        Hoja amarilla, de cerca
3-9     Antes de regar, mete el dedo         Mano en la tierra
        dos centímetros.
9-16    ¿Seca? Riega hasta que salga         Agua por el drenaje
        agua por debajo.
16-22   ¿Húmeda? Espera tres días.           Dedo con tierra
22-28   Guarda esto para el domingo.         Planta sana

Tomas: 5 frases + 5 detalles. Subtítulos revisados.
Música: biblioteca de la red, apta para uso comercial.`,
    exampleLanguage: "text",
    slidesTitle: "Videos cortos con el celular",
    slides: [
      { title: "Claro antes que perfecto", points: ["Un celular, una ventana, una idea."] },
      {
        title: "Treinta segundos",
        diagram: {
          kind: "flujo",
          steps: ["0-3 s: el problema", "3-25 s: dos o tres pasos", "25-30 s: resultado y acción"],
        },
        note: "Unas 70 u 80 palabras.",
      },
      {
        title: "Lo que digo y lo que se ve",
        diagram: {
          kind: "tabla",
          headers: ["Digo", "Se ve"],
          rows: [
            ["Tu planta no quiere más agua", "Hoja amarilla"],
            ["Mete el dedo dos centímetros", "Mano en la tierra"],
            ["Riega hasta que drene", "Agua por debajo"],
          ],
        },
      },
      {
        title: "Luz de ventana",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Bien", items: ["De cara a la ventana"] },
            { title: "Mal", items: ["De espaldas", "Solo bombillo arriba"] },
          ],
        },
      },
      {
        title: "El sonido manda",
        points: [
          "Cuarto con telas.",
          "Celular a menos de un metro.",
          "Prueba de diez segundos y escucha.",
        ],
      },
      {
        title: "Editar es quitar",
        diagram: {
          kind: "flujo",
          steps: [
            "Quita silencios",
            "Agrega detalles",
            "Subtítulos",
            "Corrige errores",
            "Revisa sin sonido",
          ],
        },
      },
      {
        title: "Con permiso",
        diagram: {
          kind: "tabla",
          headers: ["Elemento", "Necesitas"],
          rows: [
            ["Persona", "Su autorización"],
            ["Menor de edad", "La de sus responsables"],
            ["Música", "Licencia para uso comercial"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Guion en dos columnas.",
          "Luz de frente y buen sonido.",
          "Subtítulos siempre revisados.",
        ],
      },
    ],
    activity: {
      title: "Un video de treinta segundos",
      instructions: `Produce un video vertical para una idea de tu calendario:

- Guion en dos columnas, de máximo 80 palabras.
- Prueba de luz y sonido.
- Una toma por frase y al menos cuatro planos de detalle.
- Edición con cortes, subtítulos corregidos y un cierre con una acción.

Míralo una vez sin sonido y otra sin mirar la pantalla. ¿Se entiende en ambos casos? Entrega el guion, el video y dos cosas que harías distinto. Si aparece alguien más, incluye constancia de que aceptó, sin publicar sus datos. Puedes usar solo manos y objetos si prefieres no mostrarte.`,
    },
    questions: [
      opcion(
        "¿Qué debe ocurrir en los primeros tres segundos?",
        "Mostrar el problema o la promesa",
        ["Presentar el logo animado", "Saludar y contar quién eres", "Dejar la pantalla negra"],
        "Es cuando la persona decide si sigue.",
      ),
      opcion(
        "¿Dónde te ubicas para aprovechar la luz de una ventana?",
        "De cara a ella",
        ["De espaldas a ella", "Debajo de un bombillo, lejos", "En la sombra"],
        "De espaldas, la cámara te deja oscuro.",
      ),
      opcion(
        "¿Por qué se revisan los subtítulos automáticos?",
        "Porque confunden palabras y pueden cambiar el sentido",
        [
          "Porque están prohibidos",
          "Porque hacen pesado el video",
          "Porque solo funcionan en inglés",
        ],
        "También son necesarios para quienes ven sin sonido o no oyen.",
      ),
      opcion(
        'Dices "mete el dedo en la tierra" y se ve tu cara. ¿Qué falta?',
        "Un plano de apoyo con la mano",
        ["Más volumen", "Un filtro", "Una transición giratoria"],
        "La imagen debe mostrar lo que se explica.",
      ),
      vf(
        "Si una canción está disponible en la aplicación, siempre se puede usar para promocionar un negocio.",
        false,
        "Muchas tienen licencia solo para uso personal. Revisa el catálogo comercial.",
      ),
    ],
    resources: [
      [
        "TikTok: biblioteca de música comercial",
        "https://support.tiktok.com/es/business-and-creator/creator-and-business-accounts/commercial-use-of-music-on-tiktok",
      ],
    ],
  }),

  "Mejores momentos y formatos por red": clase({
    description:
      "Descubres cuándo publicar con tus propios datos y adaptas una idea a cada red sin copiar y pegar.",
    objectives: [
      "Probar horarios con un método simple",
      "Adaptar una idea a distintos formatos",
      "Entender qué señales usan las recomendaciones",
    ],
    topics: ["Horarios", "Formatos", "Recomendaciones", "Adaptar"],
    concepts: [
      [
        "Algoritmo de recomendación",
        "Reglas con las que una red ordena lo que muestra a cada persona.",
      ],
      ["Formato", "Forma de la pieza: historia, carrusel, video corto, en vivo."],
      ["Interacción", "Acción sobre una pieza: guardar, compartir, comentar, responder."],
      ["Adaptar", "Cambiar la forma de una idea para que funcione en otro lugar."],
    ],
    theory: `"Publica los miércoles a las 11". Esa receta sale de promedios de millones de cuentas de otros países. La tuya tiene otra gente, en otra ciudad, con otra rutina.

## Encuentra tu horario

Mira en las estadísticas cuándo está conectada tu audiencia y piensa en su día: transporte, almuerzo, noche. Elige dos horarios y pruébalos cuatro semanas con contenidos parecidos. Compara el conjunto, no una publicación suelta.

El horario ayuda, pero no rescata una mala idea. En los videos recomendados importa menos, porque siguen circulando días después. En las historias importa más, porque duran 24 horas. Publica cuando alguien pueda contestar.

## Cada formato, un trabajo

- **Video corto**: llegar a gente nueva.
- **Carrusel**: explicar y que lo guarden.
- **Historia**: conversar con quienes ya te siguen. Encuestas, preguntas, avisos.
- **En vivo**: resolver dudas o mostrar un proceso.
- **Estado o canal de WhatsApp**: avisar a clientes.

## Qué decide la red

Nadie fuera de cada empresa conoce la fórmula completa y además cambia. Lo que las propias plataformas explican es que intentan predecir qué te va a interesar, según lo que ves, compartes, guardas y comentas. No busques el truco. Haz algo que una persona quiera ver completo y mandarle a otra.

Desconfía de quien vende seguidores o "secretos del algoritmo". Los seguidores comprados no compran y dañan tus proporciones.

## Adaptar no es pegar

La misma idea del riego puede ser un video de 28 segundos en TikTok, un carrusel en Instagram, una foto con texto útil en un grupo de Facebook y una nota profesional en LinkedIn si vendes a empresas. Cambia el inicio, la proporción, el texto y la acción. Exporta sin marcas de agua de otra red.

Las medidas y límites cambian; consúltalos en la ayuda oficial antes de producir.`,
    example: `IDEA: "¿Sed o exceso de agua?"

Red        Formato           Cambio principal
TikTok     Video 28 s        Empieza con la hoja amarilla
Instagram  Carrusel 5        Pasos para guardar
Historias  Encuesta          "¿Riegas todos los días?" Sí / No
Facebook   Foto en un grupo  Responde dudas en comentarios
WhatsApp   Estado            "Hoy revisamos tu planta gratis"

PRUEBA DE HORARIO, 4 semanas, 8 carruseles parecidos
           Alcance promedio   Guardados promedio
12:30      410                12
19:30      640                21
Decisión: 19:30 y volver a revisar en dos meses.`,
    exampleLanguage: "text",
    slidesTitle: "Momentos y formatos por red",
    slides: [
      {
        title: "La hora perfecta de otro",
        points: ["Promedio mundial no es tu barrio.", "Tus estadísticas y tu gente deciden."],
      },
      {
        title: "Una prueba sencilla",
        diagram: {
          kind: "flujo",
          steps: ["Dos horarios", "Contenido parecido", "Cuatro semanas", "Comparar promedios"],
        },
      },
      {
        title: "Resultado de la prueba",
        diagram: {
          kind: "barras",
          items: [
            { label: "12:30", value: 410 },
            { label: "19:30", value: 640 },
          ],
          unit: "personas alcanzadas",
        },
        note: "Promedio de cuatro carruseles por horario.",
      },
      {
        title: "Cada formato, un trabajo",
        diagram: {
          kind: "tabla",
          headers: ["Formato", "Para"],
          rows: [
            ["Video corto", "Llegar a gente nueva"],
            ["Carrusel", "Explicar y que lo guarden"],
            ["Historia", "Conversar"],
            ["En vivo", "Resolver dudas"],
          ],
        },
      },
      {
        title: "No hay fórmula secreta",
        points: [
          "Las redes predicen qué te va a interesar.",
          "Miran qué ves, guardas, compartes y comentas.",
        ],
        note: "Haz algo que alguien quiera mandarle a otra persona.",
      },
      {
        title: "Una idea, cinco formas",
        diagram: {
          kind: "flujo",
          steps: [
            "TikTok: video",
            "Instagram: carrusel",
            "Historia: encuesta",
            "Facebook: foto y dudas",
            "WhatsApp: aviso",
          ],
        },
      },
      {
        title: "Seguidores comprados",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Parece", items: ["10.000 seguidores"] },
            { title: "Es", items: ["Nadie compra", "Nadie comenta", "Datos inútiles"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Prueba con tus datos.",
          "Elige formato por objetivo.",
          "Adapta inicio, forma y acción.",
        ],
      },
    ],
    activity: {
      title: "Una idea en tres lugares",
      instructions: `Toma una idea de tu calendario y adáptala a tres formatos o redes. Para cada versión entrega el inicio, la proporción, el texto, la acción y qué cambiaste.

Diseña una prueba de horario de cuatro semanas:

- Dos horarios y la razón de cada uno.
- Qué mantendrás igual.
- Qué medida compararás.
- Cómo decidirás.

Consulta en la ayuda oficial de una red las medidas actuales de sus formatos y anota la fecha de consulta. Actualiza tu calendario con el horario y el formato de cada pieza.`,
    },
    questions: [
      opcion(
        "¿Cómo eliges el mejor horario?",
        "Probando con mi audiencia y comparando varias publicaciones",
        [
          "Copiando una lista de internet",
          "Publicando siempre a medianoche",
          "Con una sola publicación exitosa",
        ],
        "Tus datos describen a tu gente; un promedio mundial, no.",
      ),
      opcion(
        "¿Qué formato sirve para conversar con quienes ya te siguen?",
        "Historias con preguntas o encuestas",
        ["Un cartel impreso", "Un archivo adjunto", "La foto de perfil"],
        "Son rápidas y facilitan la respuesta directa.",
      ),
      opcion(
        "¿Qué cambia al adaptar una idea a otra red?",
        "Inicio, proporción, texto y acción",
        ["Solo el nombre del archivo", "Nada", "El propósito de la cuenta"],
        "La idea se conserva y la forma se ajusta al lugar.",
      ),
      opcion(
        "¿Por qué no conviene comprar seguidores?",
        "Porque no compran ni participan y distorsionan tus datos",
        ["Porque son muy caros", "Porque llegan lento", "Porque solo hay en inglés"],
        "Un número grande sin personas interesadas no ayuda a tu objetivo.",
      ),
      vf(
        "Publicar a la hora correcta garantiza que una mala idea funcione.",
        false,
        "El horario ayuda un poco; lo principal es que sea útil o interesante.",
      ),
    ],
    resources: [
      ["Instagram: cómo funciona la clasificación del contenido", "https://help.instagram.com"],
      ["TikTok: cómo se recomienda el contenido", "https://support.tiktok.com/es"],
    ],
  }),

  "Métricas que importan": clase({
    description:
      "Lees las estadísticas de tu cuenta para decidir qué repetir, qué cambiar y qué dejar, y completas tu calendario.",
    objectives: [
      "Relacionar cada métrica con un objetivo",
      "Calcular la tasa de interacción por alcance",
      "Comparar piezas con justicia",
      "Escribir un informe mensual con decisiones",
    ],
    topics: ["Métrica y objetivo", "Tasas", "Comparar piezas", "Informe mensual"],
    concepts: [
      ["Alcance", "Cantidad de personas distintas que vieron una pieza."],
      ["Impresiones o visualizaciones", "Veces que se mostró, aunque sea a la misma persona."],
      ["Tasa de interacción", "Interacciones divididas por alcance, en porcentaje."],
      ["Informe mensual", "Resumen corto de resultados, aprendizajes y decisiones."],
    ],
    theory: `Las aplicaciones muestran decenas de números y todos parecen importantes. Vuelve al propósito de la primera clase: ¿qué esperabas que la gente hiciera?

## Una métrica para cada trabajo

- **Que te descubran**: alcance, sobre todo de personas que no te siguen.
- **Que les sirva**: guardados y compartidos.
- **Que confíen**: respuestas, comentarios con preguntas, retención del video.
- **Que actúen**: mensajes, clics, visitas al local, ventas.

Los "me gusta" cuestan poco y dicen poco. Un comentario "¿tienen domicilio?" vale más que cien corazones.

## Compara con justicia

La pieza A tuvo 90 interacciones con 3.000 personas alcanzadas. La B, 50 con 800. A parece mejor, pero en proporción es 3 % contra 6,3 %. La B le interesó más a quien la vio y quizá merece otra oportunidad con mejor inicio.

Compara también el mismo formato: un video y una historia no juegan el mismo partido. Usa siempre la misma fórmula, porque cada herramienta calcula la "interacción" a su manera.

## Lee en grupos

Una publicación puede ser suerte. Agrupa las doce del mes por pilar, formato y gancho. ¿Qué tienen en común las tres mejores? ¿Y las tres peores? Lee los comentarios: ahí está el porqué.

## Un informe de una página

- Objetivo y resultado, con el mes anterior.
- Las tres piezas mejores y una explicación posible.
- Qué no funcionó.
- Tres decisiones: repetir, cambiar, dejar.

Si nadie decide nada después de leerlo, el informe sobra.

No midas tu valor con estos números. Un mes malo es información sobre unas piezas, no sobre ti. Define horarios para revisar y también para descansar; no hay obligación de contestar insultos. Oculta, bloquea y sigue.`,
    example: `Pieza                Pilar     Alcance  Guard.+comp.+com.  Tasa   Mensajes
3 señales de sed     Cuidados  3.000    90                 3,0 %  4
Baño sin ventana     Espacios    800    50                 6,3 %  11
El balcón de Marta   Clientes  1.200    24                 2,0 %  6
Frase motivadora     (ninguno)   900     5                 0,6 %  0

LECTURA
  "Baño sin ventana" llegó a menos gente y trajo más mensajes.
DECISIONES
  Repetir  Plantas por espacio: cocina, oficina, balcón con sol
  Cambiar  "Señales de sed": agregar una acción para escribir
  Dejar    Frases motivadoras`,
    exampleLanguage: "text",
    slidesTitle: "Métricas que importan",
    slides: [
      {
        title: "¿Qué esperabas que hicieran?",
        diagram: {
          kind: "tabla",
          headers: ["Objetivo", "Mira"],
          rows: [
            ["Descubrir", "Alcance de no seguidores"],
            ["Servir", "Guardados y compartidos"],
            ["Confiar", "Preguntas y retención"],
            ["Actuar", "Mensajes, visitas, ventas"],
          ],
        },
      },
      {
        title: "Cien corazones o una pregunta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Agradable", items: ["100 me gusta"] },
            { title: "Valioso", items: ['"¿Tienen domicilio?"'] },
          ],
        },
      },
      {
        title: "La proporción cambia la historia",
        diagram: {
          kind: "tabla",
          headers: ["Pieza", "Alcance", "Interacciones", "Tasa"],
          rows: [
            ["A", "3.000", "90", "3,0 %"],
            ["B", "800", "50", "6,3 %"],
          ],
        },
      },
      {
        title: "Mensajes por pieza",
        diagram: {
          kind: "barras",
          items: [
            { label: "Baño sin ventana", value: 11 },
            { label: "El balcón de Marta", value: 6 },
            { label: "3 señales de sed", value: 4 },
            { label: "Frase motivadora", value: 0 },
          ],
          unit: "mensajes",
        },
        note: "La de más mensajes no fue la de más alcance.",
      },
      {
        title: "Lee en grupos",
        diagram: {
          kind: "flujo",
          steps: ["12 piezas", "Tres mejores", "Tres peores", "¿Qué tienen en común?"],
        },
      },
      {
        title: "Una página, tres decisiones",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Repetir", items: ["Plantas por espacio"] },
            { title: "Cambiar", items: ['Añadir una acción a "señales de sed"'] },
            { title: "Dejar", items: ["Frases motivadoras"] },
          ],
        },
      },
      {
        title: "Cuida tu cabeza",
        points: [
          "Horario para revisar.",
          "Horario para descansar.",
          "A los insultos, bloquear y seguir.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "La métrica sale del objetivo.",
          "Compara tasas y formatos iguales.",
          "Un informe termina en decisiones.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: un mes con doce piezas",
      instructions: `Entrega el calendario completo de un mes para tu cuenta:

- Propósito, voz y pilares en una página.
- Doce piezas con fecha, red, formato, pilar, texto final, acción, texto alternativo y estado.
- Al menos cuatro diseñadas y una en video, con tus plantillas.
- Registro de permisos y licencias.
- Medida de éxito por pieza y formato del informe mensual.

Incluye una lectura de práctica con los datos de esta clase o los de tu cuenta: tres hallazgos y tres decisiones. No inventes métricas como si fueran reales; si son de ejemplo, dilo. Puedes entregar sin publicar.`,
    },
    questions: [
      opcion(
        "Una pieza tuvo 50 interacciones y 800 de alcance. ¿Cuál es su tasa aproximada?",
        "6,3 %",
        ["50 %", "16 %", "0,6 %"],
        "50 ÷ 800 × 100 = 6,25.",
      ),
      opcion(
        "Tu objetivo es recibir pedidos. ¿Qué métrica pesa más?",
        "Mensajes de personas interesadas",
        ["Me gusta", "Número de publicaciones", "Emojis recibidos"],
        "Está más cerca de la acción que buscas.",
      ),
      opcion(
        "¿Qué diferencia hay entre alcance e impresiones?",
        "El alcance cuenta personas; las impresiones, veces mostradas",
        ["Son iguales", "El alcance cuenta ventas", "Las impresiones son solo en papel"],
        "Una persona puede ver la misma pieza varias veces.",
      ),
      opcion(
        "¿Cómo debe terminar un informe mensual?",
        "Con decisiones: repetir, cambiar o dejar",
        ["Con más gráficos", "Con una disculpa", "Con la lista de seguidores"],
        "Si no cambia nada, no hacía falta el informe.",
      ),
      vf(
        "Una sola publicación exitosa demuestra qué funciona siempre.",
        false,
        "Pudo ser suerte. Busca patrones en grupos de piezas.",
      ),
    ],
    resources: [
      [
        "Meta Business Suite: estadísticas",
        "https://www.facebook.com/business/tools/meta-business-suite",
      ],
    ],
  }),
};

export default content;
