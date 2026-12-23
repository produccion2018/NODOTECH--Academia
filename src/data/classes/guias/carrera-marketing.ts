import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Investigación de mercados": {
    opening:
      "Todos tus amigos dicen que tu idea es buenísima. Ninguno la ha comprado. ¿A quién le crees: a lo que dicen o a lo que hacen?",
    demo: [
      [
        "Decisión escrita antes de investigar",
        '"Si menos de tres de diez pagan el anticipo, no abro." Con esto en la pared, la investigación ya no puede engañarme.',
      ],
      [
        "Tabla de competidores con una fila rara",
        'Agrego "lavarlos en casa". Es gratis y le gana a todos. Ese también es competencia.',
      ],
    ],
    realCase:
      "Antes de abrir un restaurante, hay quien se sienta tres mañanas en la esquina a contar cuánta gente pasa y qué lleva en la mano. No cuesta nada y dice más que cien encuestas.",
    closing:
      "Primero la decisión, luego lo que ya existe, después conversar y al final una prueba barata donde alguien haga algo, no solo opine.",
    mistakes: [
      ["Encuestar solo a quienes te siguen", "Busca también a quien no te conoce"],
      ["Copiar un dato sin fecha ni fuente", "Anótalas o no lo uses"],
      ["Investigar para confirmar", "Escribe qué resultado te haría parar"],
    ],
    practices: [
      "Pregunta por la última vez que pasó",
      "Cuenta a los competidores indirectos",
      "Declara cuántas personas consultaste",
    ],
    activity: {
      objective: "Decidir sobre una idea con evidencia reunida en cinco días.",
      minutes: 240,
      resources: ["Datos públicos del DANE o la cámara de comercio", "Cinco personas"],
      criteria: [
        "La decisión se escribió antes",
        "Hay tres datos con fuente y fecha",
        "La prueba cuesta poco y mide una acción",
      ],
      deliverable: "Página de hallazgos, límites y decisión.",
      feedback:
        "Si decidiste seguir, ¿qué hallazgo te habría frenado? Si no encuentras ninguno, investigaste para convencerte.",
    },
    review: [
      [
        "¿Qué es una fuente secundaria?",
        "Información que alguien ya recogió y publicó",
        "Una entrevista tuya",
        "Una opinión",
        "Una encuesta propia",
      ],
      [
        "¿Qué vale más como evidencia de interés?",
        "Que alguien separe o pague",
        'Que diga "qué buena idea"',
        "Que dé me gusta",
        "Que comparta un emoji",
      ],
      {
        open: "¿Qué es un competidor indirecto?",
        expected: "Una alternativa distinta con la que la persona resuelve la misma necesidad.",
      },
    ],
    reviewMode: "practica",
  },
  "Segmentar el público": {
    opening:
      "Dos mujeres de 34 años viven en el mismo edificio. Una compra flores cada viernes; la otra, solo cuando alguien se muere. ¿Son el mismo segmento?",
    demo: [
      [
        "Clientes separados por ocasión",
        "Dejo de mirar la edad y miro para qué compran. Aparecen tres grupos que necesitan mensajes distintos.",
      ],
      [
        "El mismo aviso escrito dos veces",
        "Para quien compra por gusto y para quien tiene afán. Si los dos avisos me quedaron iguales, no eran dos segmentos.",
      ],
    ],
    realCase:
      "En la plaza hay puestos que abren a las tres de la mañana para tenderos y otros a las nueve para familias. Venden el mismo tomate. No venden lo mismo.",
    closing:
      "Divide por comportamiento, comprueba que el grupo sea alcanzable y rentable, elige uno y di en voz alta a quién no te diriges por ahora.",
    mistakes: [
      ["Dividir solo por edad y estrato", "Pregunta qué hace distinto cada grupo"],
      ["Escoger el segmento más grande sin poder atenderlo", "Mira tu capacidad"],
      ["Excluir personas por origen o condición", "Es inaceptable y puede ser ilegal"],
    ],
    practices: [
      "Ponle a cada grupo un nombre que describa lo que hace",
      "Comprueba un supuesto con dos conversaciones",
      "Revisa la elección cada seis meses",
    ],
    activity: {
      objective: "Elegir un segmento con argumentos y poner a prueba un supuesto.",
      minutes: 90,
      resources: ["Un negocio del barrio", "Dos personas del segmento"],
      criteria: [
        "Hay cuatro segmentos por comportamiento o necesidad",
        "La tabla responde las cinco preguntas",
        "Señalas el supuesto que resultó falso",
      ],
      deliverable: "Tabla, dos avisos y el supuesto corregido.",
      feedback:
        "Si ningún supuesto falló, quizá preguntaste lo fácil. ¿Qué daba más miedo preguntar?",
    },
    review: [
      [
        "¿Qué es un segmento?",
        "Un grupo con necesidades o comportamientos parecidos",
        "Todo el mercado",
        "Un cliente",
        "Un canal",
      ],
      [
        "¿Qué hace útil a un segmento?",
        "Que responda distinto y puedas llegar a él",
        "Que tenga nombre en inglés",
        "Que sea enorme",
        "Que nadie más lo mire",
      ],
      {
        open: "¿Por qué elegir un segmento implica renunciar?",
        expected:
          "Porque el tiempo y el dinero son limitados y un mensaje para todos no le habla con claridad a nadie.",
      },
    ],
    reviewMode: "practica",
  },
  "Estrategia digital": {
    opening:
      '"Nuestra estrategia es estar en redes." Eso es como decir que tu viaje consiste en tener carro. ¿A dónde vas? ¿Por qué camino? ¿Qué dejas en casa?',
    demo: [
      [
        "Recorrido con la etapa débil en rojo",
        "Preguntan noventa, compran seis. No necesito más gente: necesito contestar mejor. El plan empieza ahí.",
      ],
      [
        'Columna "no haremos"',
        "Escribo dos cosas que me gustan y que no caben. Es la parte del plan que más discusiones ahorra.",
      ],
    ],
    realCase:
      "Con seis horas a la semana y seis canales, le das una hora a cada uno. Una mata regada con una gota diaria se seca igual.",
    closing:
      "Diagnóstico, una etapa que mejorar, pocos canales, horas reales y una lista de renuncias. Todo en una página.",
    mistakes: [
      ["Confundir táctica con estrategia", '"Hacer reels" es una táctica; di para qué'],
      ["Copiar el plan de una marca grande", "Parte de tus horas y tu dinero"],
      ["Planear sin números actuales", "Consigue cuatro, aunque sean aproximados"],
    ],
    practices: [
      "Escribe el origen de cada cifra",
      "Cuida un medio propio",
      "Revisa el plan cada mes, no cada día",
    ],
    activity: {
      objective: "Escribir y defender una estrategia de una página.",
      minutes: 150,
      resources: ["Una organización a la que puedas preguntar"],
      criteria: [
        "Cuatro números con su origen",
        "Máximo tres canales y dos renuncias",
        "Las horas semanales son reales",
      ],
      deliverable: "Plan corregido después de las objeciones.",
      feedback:
        "La objeción que más te molestó es la que hay que contestar en el plan. No la dejes para la reunión.",
    },
    review: [
      [
        "¿Qué responde una estrategia?",
        "Qué se quiere lograr, por dónde y qué se deja de hacer",
        "Qué color usar",
        "A qué hora publicar",
        "Quién diseña",
      ],
      [
        "¿Cuál es un medio propio?",
        "Tu lista de correos",
        "Un anuncio",
        "Una nota de prensa",
        "El perfil de un aliado",
      ],
      {
        open: "¿Cómo se identifica la etapa débil del recorrido?",
        expected:
          "Comparando cuántas personas pasan de una etapa a la siguiente y revisando la evidencia de por qué se detienen.",
      },
    ],
    reviewMode: "practica",
  },
  "SEO: palabras clave y contenido": {
    opening:
      'Alguien busca "cómo limpiar gamuza" y llega a tu página de venta de zapatos. Se va en cuatro segundos. No le mentiste, pero tampoco le contestaste.',
    demo: [
      [
        "Quince consultas en tres columnas",
        'Aprender, comparar, comprar. "Cómo limpiar" va en la primera. No le ofrezco un carrito: le doy una guía.',
      ],
      [
        "Primer párrafo reescrito",
        'Quito "bienvenidos a nuestra página". Contesto la pregunta en dos líneas. El que tenía afán ya ganó.',
      ],
    ],
    realCase:
      'Una señora en la ferretería no pide "sistemas de fijación". Pide "una puntilla que no dañe la pared". Escribe tu página con las palabras de ella.',
    closing:
      "Una página por intención, lenguaje de clientes, experiencia propia y paciencia. Mide en meses, no en días.",
    mistakes: [
      ["Meter varias intenciones en una página", "Separa y enlaza"],
      ["Creerle a quien garantiza el primer lugar", "Nadie lo controla; desconfía"],
      ["Escribir lo mismo que los cinco primeros", "Agrega fotos, medidas o casos tuyos"],
    ],
    practices: [
      "Anota las preguntas textuales de clientes",
      "Revisa la página en un celular barato",
      "Actualiza lo que ya funciona antes de crear más",
    ],
    activity: {
      objective: "Mejorar una página para responder una intención concreta.",
      minutes: 120,
      resources: ["Una página real, con permiso", "Buscador en ventana privada"],
      criteria: [
        "Quince consultas clasificadas",
        "Título, descripción y primer párrafo reescritos",
        "Hay dos elementos de experiencia propia",
      ],
      deliverable: "Antes, después y plan de medición a dos meses.",
      feedback:
        "Tapa el nombre del negocio en tu texto. Si podría ser de cualquier competidor, falta la experiencia propia.",
    },
    review: [
      [
        "¿Qué es una consulta de cola larga?",
        "Una búsqueda larga y específica",
        "Una muy popular",
        "Un anuncio",
        "Un error de escritura",
      ],
      [
        "¿Qué muestra una impresión en los informes de búsqueda?",
        "Que tu página apareció en los resultados",
        "Que alguien compró",
        "Que la imprimieron",
        "Que hicieron clic",
      ],
      {
        open: "¿Qué diferencia una búsqueda para aprender de una para comprar?",
        expected:
          "En la primera se espera una explicación; en la segunda, precio, disponibilidad y una forma de adquirir.",
      },
    ],
    reviewMode: "practica",
  },
  "Google Ads: campaña de búsqueda": {
    opening:
      "Eres cerrajero. Pagaste doscientos clics y te llamaron tres personas para preguntar por un curso de cerrajería. Google hizo lo que le pediste. Hoy le pides mejor.",
    demo: [
      [
        "Informe de búsquedas reales",
        '"Curso", "gratis", "sueldo de cerrajero". Las agrego como negativas. Tres palabras y el dinero deja de irse por ahí.',
      ],
      [
        "Dos grupos, dos páginas",
        '"Abrir carro" y "cambiar chapa" son dos angustias distintas. Cada una con su anuncio y su página.',
      ],
    ],
    realCase:
      "Pagas a alguien para repartir volantes de comida para gatos. Se para frente a un colegio. Reparte todos. ¿Trabajó? Sí. ¿Sirvió? Pregúntale dónde se paró.",
    closing:
      "Grupos pequeños, palabras negativas, un anuncio que repite lo buscado y una página que lo cumple. Y el tope por cliente, escrito antes.",
    mistakes: [
      ["Usar concordancia amplia sin vigilar", "Empieza más cerrado y revisa las búsquedas"],
      ["Mandar todo a la portada", "Una página para cada grupo"],
      ["No medir llamadas", "Define la conversión antes de encender"],
    ],
    practices: [
      "Respeta 30 y 90 caracteres",
      "Revisa búsquedas dos veces por semana",
      "Recuerda que un día puede gastar más que el promedio",
    ],
    activity: {
      objective: "Diseñar una campaña de búsqueda completa sin gastar dinero.",
      minutes: 110,
      resources: ["Papel u hoja de cálculo", "Buscador"],
      criteria: [
        "Títulos y descripciones cumplen el largo",
        "Hay ocho negativas",
        "El costo máximo por cliente está calculado",
      ],
      deliverable: "Estructura de campaña y cinco búsquedas equivocadas resueltas.",
      feedback:
        "Cuenta los caracteres otra vez, con espacios. En pantalla un título de 32 no se recorta con cariño: simplemente no entra.",
    },
    review: [
      [
        "¿Qué es una palabra clave negativa?",
        "Una que evita que tu anuncio aparezca en ciertas búsquedas",
        "Una grosería",
        "Una que nadie busca",
        "La más cara",
      ],
      [
        "¿Qué además del precio influye en la subasta?",
        "Qué tan útil y pertinente es el anuncio y su página",
        "El color del logotipo",
        "La edad de la empresa",
        "El número de seguidores",
      ],
      {
        open: "¿Qué diferencia hay entre palabra clave y término de búsqueda?",
        expected:
          "La palabra clave la eliges tú; el término es lo que la persona escribió de verdad.",
      },
    ],
    reviewMode: "practica",
  },
  "Meta Ads: campaña paso a paso": {
    opening:
      'Elegiste "tráfico" y te llegaron ochocientas visitas. Cero mensajes. La plataforma hizo exactamente lo que le pediste: gente que hace clic, no gente que escribe.',
    demo: [
      [
        "Tres niveles como tres cajas",
        "Arriba el objetivo, en medio a quién y cuánto, abajo qué ve. Si sé en qué caja está el problema, dejo de tocar las otras dos.",
      ],
      [
        "Tres anuncios con ideas distintas",
        "Uno muestra el problema, otro el proceso, otro un cliente. Cambiar el color del botón no es otra idea.",
      ],
    ],
    realCase:
      "Plantas un fríjol y lo desentierras cada hora a ver si creció. Así trata mucha gente a sus campañas.",
    closing:
      "Objetivo correcto, ideas de verdad distintas, regla de decisión escrita y manos quietas hasta que haya datos.",
    mistakes: [
      ["Editar cada hora", "Espera el plazo que definiste"],
      ["Prometer resultados personales o de salud", "Revisa las políticas; además, no es honesto"],
      ["Ignorar la frecuencia", "Si sube y los resultados caen, cambia la pieza"],
    ],
    practices: [
      "Escribe qué significa ganar antes de empezar",
      "Pide permiso por cada imagen",
      "Prueba primero con cinco personas",
    ],
    activity: {
      objective: "Preparar una campaña completa con una prueba bien planteada.",
      minutes: 130,
      resources: ["Un servicio local", "Cinco personas"],
      criteria: [
        "Objetivo de negocio y de campaña están justificados",
        "Las tres piezas tienen ideas distintas",
        "La regla tiene días, dinero y criterio",
      ],
      deliverable: "Campaña en documento, respuestas y cambios.",
      feedback:
        "Si las cinco personas entendieron tres cosas diferentes en una misma pieza, esa pieza tiene tres mensajes. Deja uno.",
    },
    review: [
      ["¿Qué se define en el nivel de campaña?", "El objetivo", "La foto", "La edad", "El texto"],
      [
        "¿Qué es la frecuencia de un anuncio?",
        "Cuántas veces en promedio lo vio cada persona",
        "Los días que dura",
        "Los clics",
        "La hora de inicio",
      ],
      {
        open: "¿Por qué probar ideas y no solo colores?",
        expected:
          "Porque una idea distinta cambia lo que la persona entiende o siente; un detalle rara vez explica un resultado.",
      },
    ],
    reviewMode: "practica",
  },
  "Correos automáticos y segmentos": {
    opening:
      'Compró el martes. El miércoles le llegó "¿todavía lo estás pensando?". Una automatización sin salidas no parece eficiente: parece distraída.',
    demo: [
      [
        "Dibujo con entradas y salidas",
        "Aquí entra, aquí espera dos días y aquí, si compra, se va. Esa flecha de salida es la que casi siempre falta.",
      ],
      [
        "Tres segmentos, tres mensajes",
        "Quien compró dos veces no necesita que le explique quién soy. Quien nunca abrió, quizá necesita que lo deje ir.",
      ],
    ],
    realCase:
      "Un buen mesero no te ofrece la carta cuando ya estás comiendo postre. Mira en qué momento de la comida vas.",
    closing:
      "Bienvenida con un propósito por correo, salida al comprar, segmentos que cambian el mensaje, horario legal y baja a la vista.",
    mistakes: [
      ["Olvidar la condición de salida", "Revisa si compró antes de cada envío"],
      ["Segmentar y mandar lo mismo", "Si no cambia el mensaje, no separes"],
      ["Esconder el enlace de baja", "Es un derecho y además evita quejas de spam"],
    ],
    practices: [
      "Un propósito por correo",
      "Configura días y horas permitidos en Colombia",
      "Prueba con tu propia dirección",
    ],
    activity: {
      objective: "Diseñar una secuencia de bienvenida que respete a la persona.",
      minutes: 120,
      resources: ["Una organización real", "Tu propio correo"],
      criteria: [
        "Cuatro correos completos con asuntos de máximo 50 caracteres",
        "El dibujo muestra salidas y domingo",
        "Tres segmentos con mensaje distinto",
      ],
      deliverable: "Textos, dibujo y cambios después de la prueba de asuntos.",
      feedback:
        "Lee los cuatro seguidos, como si llegaran a tu bandeja. Si el tercero repite al primero, quedaron tres.",
    },
    review: [
      [
        "¿Qué es un correo automático?",
        "Uno que se envía cuando ocurre un evento definido",
        "Uno escrito por un robot siempre",
        "Un correo sin asunto",
        "Un reenvío",
      ],
      [
        "¿Qué hace que un segmento de correo tenga sentido?",
        "Que reciba un mensaje diferente",
        "Que tenga muchos nombres",
        "Que sea alfabético",
        "Que lo pida el jefe",
      ],
      {
        open: "¿Qué debe permitir siempre un correo promocional?",
        expected: "Dejar de recibirlo de forma sencilla y que esa decisión se respete.",
      },
    ],
    reviewMode: "practica",
  },
  "Analítica con Google Analytics": {
    opening:
      "Abres los informes: usuarios, sesiones, país, dispositivo, hora. Pasó una hora. Cierras. ¿Qué vas a cambiar mañana? Nada. Empecemos al revés.",
    demo: [
      [
        "Pregunta, evento y decisión en una fila",
        '"¿Qué canal trae reservas?" El evento es reserva enviada. La decisión: a dónde van mis horas.',
      ],
      [
        "Fuentes ordenadas por tasa",
        "La de mil visitas trae las mismas compras que la de doscientas. La pequeña está haciendo mejor el trabajo.",
      ],
    ],
    realCase:
      "En el supermercado hay una cámara en la puerta y otra en la caja. Mirar solo la puerta te dice que hay mucha gente. No te dice si compraron.",
    closing:
      "Pregunta primero, pocos eventos clave, enlaces con nombre parejo y humildad: los datos siempre están un poco incompletos.",
    mistakes: [
      ["Marcar todo como evento clave", "Solo lo que representa valor"],
      ["Poner UTM dentro de tu propio sitio", "Borra de dónde llegó la persona"],
      ["Enviar correos o cédulas a Analytics", "Nunca datos que identifiquen"],
    ],
    practices: [
      "Escribe una lista única de nombres",
      "Todo en minúscula",
      "Termina cada informe con una acción",
    ],
    activity: {
      objective: "Medir una campaña respondiendo preguntas concretas.",
      minutes: 110,
      resources: ["Un sitio propio o la cuenta de demostración de Google"],
      criteria: [
        "Tres preguntas con evento y decisión",
        "Cinco enlaces siguen la misma lista",
        "El informe termina en una acción",
      ],
      deliverable: "Informe de diez líneas y razones de datos incompletos.",
      feedback:
        '¿Tu acción se puede empezar mañana? "Mejorar el tráfico" no. "Publicar dos veces donde la tasa fue mayor", sí.',
    },
    review: [
      [
        "¿Qué es un evento clave?",
        "Una acción importante para el negocio, marcada para seguirla",
        "Cualquier clic",
        "Una fecha especial",
        "Un error",
      ],
      [
        "¿Qué indica utm_source?",
        "De dónde vino la visita",
        "Cuánto costó",
        "Quién la diseñó",
        "La hora",
      ],
      {
        open: "¿Por qué Analytics no ve a todas las personas?",
        expected: "Porque algunas no aceptan cookies, usan bloqueadores o cambian de dispositivo.",
      },
    ],
    reviewMode: "practica",
  },
  "Conversión y página de destino": {
    opening:
      'El anuncio decía "cita hoy mismo". La página habla de la historia de la empresa, fundada en 1987. Entre el clic y esa foto antigua, se te fue el cliente.',
    demo: [
      [
        "Página con las fricciones marcadas",
        "Menú con nueve salidas, formulario de once campos, envío que aparece al final. Quito una por una y la dejo respirar.",
      ],
      [
        "Prueba de cinco segundos",
        '"¿Qué ofrecen?" "Creo que seguros." Era una odontología. El titular no hizo su trabajo.',
      ],
    ],
    realCase:
      "Vas a pagar un parqueadero y te piden el correo, la encuesta y descargar la aplicación. Solo querías salir.",
    closing:
      "Una promesa, una acción, pruebas reales y ninguna trampa. Quitar suele rendir más que agregar.",
    mistakes: [
      ["Poner tres botones distintos", "Una acción principal"],
      ["Usar contadores falsos de urgencia", "Si no es cierto, no va"],
      ["Declarar ganadora una versión con 40 visitas", "Espera más datos"],
    ],
    practices: [
      "Repite en el titular lo que prometió el anuncio",
      "Muestra el costo total desde el comienzo",
      "Pide solo los datos que usarás",
    ],
    activity: {
      objective: "Rediseñar una página para que cumpla la promesa del anuncio.",
      minutes: 110,
      resources: ["Un anuncio real y su página", "Papel o Figma", "Cinco personas"],
      criteria: [
        "Cada fricción está señalada",
        "Hay una sola acción",
        "La prueba A/B dice qué cambia y qué decide",
      ],
      deliverable: "Antes, después y respuestas.",
      feedback:
        "Si las personas acertaron con ambas versiones, el titular nunca fue el problema. Vuelve a mirar el formulario.",
    },
    review: [
      [
        "¿Qué es una fricción en una página?",
        "Todo lo que dificulta o frena la acción",
        "Un color fuerte",
        "Un botón",
        "Una visita",
      ],
      [
        "¿Cómo se calcula la tasa de conversión?",
        "Acciones logradas divididas entre visitas",
        "Visitas entre días",
        "Clics por precio",
        "Ventas menos gastos",
      ],
      {
        open: "¿Qué es un patrón engañoso?",
        expected:
          "Un diseño que empuja a la persona a hacer algo que no quería, como esconder la opción de cancelar.",
      },
    ],
    reviewMode: "practica",
  },
  "Planear una campaña completa": {
    opening:
      "Quieres treinta ventas. Tu página convierte el tres por ciento. Necesitas mil visitas. Tienes para doscientas. Mejor saberlo hoy que el día 28.",
    demo: [
      [
        "Cuenta inversa frente al presupuesto",
        "No alcanza. Tengo tres salidas: bajar la meta, mejorar la página o buscar visitas gratis. Escojo, no cruzo los dedos.",
      ],
      [
        "Cinco piezas y una sola idea",
        "Las pongo en la mesa sin logotipo. ¿Se nota que son hermanas? Si una parece prima lejana, la rehago.",
      ],
    ],
    realCase:
      "En una comparsa, cada quien baila distinto, pero nadie duda de que van juntos. Mismo ritmo, mismos colores, una sola historia.",
    closing:
      "Brief, idea, fases, dinero, medición y cierre. Con esto terminas la carrera y puedes empezar a trabajar.",
    summary: [
      "El brief fija objetivo, público, dinero y plazo.",
      "Una sola idea guía todas las piezas.",
      "La medición se prepara antes de salir y el cierre deja aprendizajes escritos.",
    ],
    mistakes: [
      ["Diseñar piezas antes del brief", "Primero acuerda objetivo, público y límites"],
      ['Decir "últimos cupos" cuando sobran', "Di la verdad; se nota y se paga"],
      ["No programar el cierre", "Reserva desde ya el día del informe"],
    ],
    practices: [
      "Separa datos reales y supuestos",
      "Revisa enlaces y teléfonos antes de salir",
      "Guarda las ideas descartadas con su razón",
    ],
    activity: {
      objective: "Crear y defender una campaña completa para una organización real.",
      minutes: 900,
      resources: ["Una organización de tu ciudad", "Todo lo aprendido en la carrera"],
      criteria: [
        "El brief fue aprobado por la organización",
        "Cinco piezas comparten concepto",
        "Defiendes dos decisiones descartadas",
      ],
      deliverable: "Carpeta con campaña y presentación de diez minutos.",
      feedback:
        "Pregunta a la organización qué parte usaría mañana. Esa respuesta pesa más que cualquier calificación, incluida la nuestra.",
    },
    review: [
      [
        "¿Qué es un brief?",
        "El documento que resume objetivo, público, mensaje, límites y recursos",
        "Un anuncio corto",
        "Un contrato",
        "Una factura",
      ],
      [
        "¿Qué mantiene unidas las piezas de una campaña?",
        "Un mismo concepto",
        "El mismo tamaño",
        "El mismo canal",
        "La misma foto",
      ],
      {
        open: "¿Qué cuenta el cierre de una campaña?",
        expected:
          "Qué se logró frente a la meta, cuánto costó, qué se aprendió y qué se recomienda.",
      },
    ],
    reviewMode: "practica",
  },
  "Marca y branding": {
    opening:
      "Cierra los ojos y piensa en la tienda donde siempre te fían. ¿Viste el logotipo? No. Viste a la persona. Eso es la marca.",
    demo: [
      [
        "Promesa firmada por el competidor",
        "Le pongo su nombre a mi frase y sigue siendo cierta. Entonces no es mía. La borro y empiezo por lo que dijeron los clientes.",
      ],
      [
        "Cinco puntos de contacto en fila",
        'Fachada, WhatsApp, bolsa, factura, reclamo. El WhatsApp contesta "precio?" con un "ok". Ahí se está cayendo.',
      ],
    ],
    realCase:
      "Un amigo que siempre llega tarde puede comprarse la camisa más elegante. Sigue siendo el que llega tarde.",
    closing:
      "Primero la promesa, luego cómo se ve y cómo habla, y todos los días cumplirla. El logotipo es la firma, no la carta.",
    summary: [
      "La marca es lo que la gente espera de ti, no el logotipo.",
      "Primero se define la promesa y luego cómo se ve y cómo habla.",
      "Se gana o se pierde en cada contacto con el cliente.",
    ],
    mistakes: [
      ["Empezar por el logotipo", "Empieza por la promesa"],
      ['Decir que eres "joven, cercano e innovador"', "Pon límites y ejemplos de sí y de no"],
      ["Imprimir antes de consultar el nombre", "Busca primero en el registro de marcas"],
    ],
    practices: [
      "Usa las palabras de los clientes",
      "Arregla primero el peor contacto",
      "Haz una guía que quepa en dos páginas",
    ],
    activity: {
      objective: "Definir la marca de un negocio pequeño a partir de lo que dicen sus clientes.",
      minutes: 120,
      resources: ["Un negocio, con permiso", "Tres clientes"],
      criteria: [
        "Un competidor no podría firmar la promesa",
        "Cada rasgo tiene límite y ejemplos",
        "Cinco contactos revisados y un arreglo barato",
      ],
      deliverable: "Guía de máximo dos páginas.",
      feedback:
        "Devuélvele la guía al dueño y mira qué subraya. Lo que no toque, probablemente era para ti y no para el negocio.",
    },
    review: [
      [
        "¿Qué es posicionar una marca?",
        "Lograr que se la asocie con algo concreto frente a otras",
        "Ponerla de primera en Google",
        "Pintar la fachada",
        "Registrar el dominio",
      ],
      [
        "¿Qué es un punto de contacto?",
        "Cada momento en que alguien se encuentra con la marca",
        "El teléfono",
        "El vendedor estrella",
        "El logotipo",
      ],
      {
        open: "¿Por qué ponerle límites a un rasgo de personalidad?",
        expected: "Para que distintas personas lo entiendan igual y no lo lleven al extremo.",
      },
    ],
    reviewMode: "practica",
  },
  "El embudo: dónde se pierde la gente": {
    opening:
      "De cada cien personas que te escriben, compran tres. Suena terrible. Pero ¿y si ochenta nunca recibieron respuesta? Entonces no te falta clientela: te falta contestar.",
    demo: [
      [
        "Embudo de un taller con números",
        "400 vieron, 80 escribieron, 35 recibieron respuesta, 20 compraron. El hueco grande está en mi propia casa.",
      ],
      [
        "Simulación con diez puntos más",
        "Mejoro la respuesta y cuento cuántos llegan al final. Hago lo mismo con la primera etapa. Comparo personas, no porcentajes.",
      ],
    ],
    realCase:
      "Un balde con tres huecos. Puedes abrir más la llave o tapar el hueco grande. La cuenta del agua te dirá qué tan buena fue tu idea.",
    closing:
      "Etapas que se cuenten, paso a paso, y arregla donde se pierden más personas que sí puedes recuperar.",
    summary: [
      "Un embudo son etapas que se pueden contar.",
      "La tasa de paso compara cada etapa con la anterior.",
      "Se arregla primero la fuga que más personas recuperables pierde.",
    ],
    mistakes: [
      ['Etapas vagas como "interesado"', "Usa acciones: escribió, pidió precio, pagó"],
      [
        "Irse por el porcentaje más bajo sin pensar",
        "Mira cuántas personas son y si depende de ti",
      ],
      ["Presentar estimados como medidos", "Márcalos"],
    ],
    practices: [
      "Cuenta el mismo periodo en todas las etapas",
      "Cambia una sola cosa",
      "Escribe el número que decidirá",
    ],
    activity: {
      objective: "Encontrar la fuga más importante de un recorrido y diseñar una prueba.",
      minutes: 80,
      resources: ["Datos de un negocio, feria o inscripción", "Calculadora"],
      criteria: [
        "Entre cuatro y seis etapas contables",
        "Los estimados están marcados",
        "La prueba tiene cambio, tiempo y número",
      ],
      deliverable: "Embudo, cálculos y prueba.",
      feedback:
        "Compara la fuga que elegiste con la que habrías elegido antes de calcular. Si cambió, el embudo ya pagó su trabajo.",
    },
    review: [
      [
        "¿Qué es la tasa de paso entre dos etapas?",
        "La parte de quienes avanzan de una a la siguiente",
        "El total de ventas",
        "La velocidad de respuesta",
        "El costo",
      ],
      [
        "¿Qué etapa se puede contar con claridad?",
        '"Pidió una cotización"',
        '"Le gustó"',
        '"Está pensando"',
        '"Es buen cliente"',
      ],
      {
        open: "¿Por qué la gente no avanza siempre en línea recta?",
        expected:
          "Porque compara, se va, vuelve por otro canal o entra directamente en una etapa avanzada.",
      },
    ],
    reviewMode: "practica",
  },
  "Presupuesto de una campaña": {
    opening:
      "Vendes a cincuenta, entregar te cuesta treinta y cinco. Te quedan quince. Si conseguir al cliente te cuesta veintidós, cada venta te empobrece siete mil pesos. Y tú, feliz.",
    demo: [
      [
        "Margen y tope en dos líneas",
        "Precio menos costos es margen. El tope por cliente tiene que caber ahí, con algo que me quede. Lo escribo grande.",
      ],
      [
        "Dos finales de la misma campaña",
        "Uno bueno, uno malo. En el malo, ¿qué día paro? Lo decido hoy, con la cabeza fría.",
      ],
    ],
    realCase:
      "Quien va al casino con cincuenta mil en el bolsillo y la tarjeta en casa pierde, máximo, cincuenta mil. La regla se pone antes de entrar.",
    closing:
      "Todo cuenta, también tu tiempo. Margen, tope, reparto con reserva y reglas para parar.",
    summary: [
      "El costo incluye anuncios, piezas, herramientas y tiempo.",
      "El margen por venta marca cuánto se puede pagar por un cliente.",
      "Se guarda una reserva y se escribe cuándo parar.",
    ],
    mistakes: [
      ["Olvidar tus horas", "Ponles un valor"],
      ["Repartir 200.000 en cinco canales", "Concentra en uno o dos"],
      [
        "Calcular el diario y no el mensual",
        "Google puede gastar hasta el doble en un día y ajusta en el mes",
      ],
    ],
    practices: [
      "Deja una reserva",
      "Escribe las reglas con cifras",
      "Actualiza los costos reales cada semana",
    ],
    activity: {
      objective: "Preparar un presupuesto mensual que se pueda defender con cuentas.",
      minutes: 90,
      resources: ["Costos reales o averiguados", "Hoja de cálculo"],
      criteria: [
        "El margen y el tope muestran la operación",
        "Incluye tiempo y reserva",
        "Hay tres reglas con cifras",
      ],
      deliverable: "Presupuesto y simulación de dos finales.",
      feedback:
        "Si tu meta no alcanzó y la bajaste, explícalo sin pena. Es la línea que más tranquiliza a quien pone la plata.",
    },
    review: [
      [
        "¿Qué es el margen de una venta?",
        "Lo que queda después de restar lo que cuesta entregarla",
        "El precio total",
        "El impuesto",
        "El descuento",
      ],
      [
        "¿Para qué sirve una reserva en el presupuesto?",
        "Para imprevistos o para reforzar lo que funcione",
        "Para el logotipo",
        "Para no gastarla nunca",
        "Para pagar multas",
      ],
      {
        open: "¿Por qué escribir la regla de parar antes de empezar?",
        expected: "Porque durante la campaña la ilusión o el miedo dificultan decidir con calma.",
      },
    ],
    reviewMode: "practica",
  },
  "Informe de resultados que se entiende": {
    opening:
      'Doce páginas, diecinueve gráficos, y la dueña pregunta: "entonces, ¿vendimos más o no?". Esa era la primera línea. Faltaba en las doce páginas.',
    demo: [
      [
        "Primera frase del informe",
        '"Llegamos a 24 de 30 ventas y cada una costó menos de lo previsto." Ya puede dejar de leer si quiere.',
      ],
      [
        "Dato e hipótesis con dos colores",
        '"Los jueves vendimos más" es un dato. "Porque pagan quincena" es una idea. Le pongo un "creemos".',
      ],
    ],
    realCase:
      "Cuando el médico entra con los exámenes, nadie quiere oír primero cómo funciona el laboratorio.",
    closing:
      "La respuesta primero, cinco números con comparación, lo que falló y tres acciones con dueño y fecha.",
    summary: [
      "La respuesta va en la primera línea.",
      "Pocos números, cada uno con su comparación.",
      "Lo que falló también se cuenta, y se cierra con acciones con responsable y fecha.",
    ],
    mistakes: [
      ['Decir "creció 100 %" cuando pasó de 3 a 6', "Da también las cantidades"],
      ["Esconder lo que falló", "Cuéntalo con lo que aprendiste"],
      ['Recomendar "mejorar las redes"', "Di qué, quién y cuándo"],
    ],
    practices: [
      "Compara con meta y periodo anterior",
      "Escribe para alguien con dos minutos",
      "Guarda los detalles en un anexo",
    ],
    activity: {
      objective: "Escribir un informe de una página que permita decidir.",
      minutes: 80,
      resources: ["Datos de una campaña real o de ejemplo, rotulados", "Un lector"],
      criteria: [
        "La primera frase responde al objetivo",
        "Máximo cinco métricas comparadas",
        "Tres acciones completas",
      ],
      deliverable: "Informe de una página y cambios tras la prueba.",
      feedback:
        'Pide a tu lector que repita la primera acción. Si dice "que hay que hacer algo con el correo", todavía no es una acción.',
    },
    review: [
      [
        "¿Con qué empieza un buen informe?",
        "Con la respuesta a si se cumplió el objetivo",
        "Con la metodología",
        "Con las gracias",
        "Con todos los gráficos",
      ],
      [
        "¿Qué necesita un número en un informe?",
        "Una comparación",
        "Dos decimales",
        "Un color",
        "Un signo",
      ],
      {
        open: "¿Cómo distingues un hallazgo de una hipótesis?",
        expected:
          "El hallazgo se ve en los datos; la hipótesis propone una razón que todavía se debe comprobar.",
      },
    ],
    reviewMode: "practica",
  },
  "Posicionamiento: el lugar que ocupas en la mente": {
    opening:
      '"¿Dónde almuerzo?" "Si tienes afán, donde Nelly." Nadie te dijo que fuera la mejor cocinera. Te dijeron cuándo ir. Nelly tiene algo que muchas marcas pagan por conseguir.',
    demo: [
      [
        "Una cruz vacía y cuatro negocios",
        'Pongo "rápido" arriba y "demorado" abajo. Ubico a cada uno donde lo pusieron los estudiantes, no donde dice su letrero.',
      ],
      [
        "La frase con el nombre del vecino",
        '"Comida deliciosa con el mejor servicio", firma el de al lado. Le queda perfecta. Entonces no es nuestra.',
      ],
    ],
    realCase:
      "En todo grupo de amigos hay uno al que llamas si te varas y otro si quieres bailar. Ninguno puso un aviso. Se ganaron el puesto a punta de repetirlo.",
    closing:
      "Pregunta qué lugar ocupas, dibuja el mapa, elige un espacio que alguien quiera, renuncia a algo y demuéstralo antes de anunciarlo.",
    summary: [
      "El posicionamiento está en la cabeza del cliente, no en tu folleto.",
      "El mapa compara opciones con dos criterios que al cliente le importan.",
      "Elegir un lugar obliga a renunciar a otros y a demostrarlo.",
    ],
    mistakes: [
      ['Poner "calidad" como eje del mapa', "Usa criterios donde las opciones se separen"],
      ["Ubicar a los competidores a ojo", "Pregunta a quienes les compran"],
      ["Anunciar un lugar que todavía no cumples", "Cambia primero la operación"],
    ],
    practices: [
      "Anota las palabras exactas de los clientes",
      "Escribe tus renuncias",
      "Repite las preguntas a los tres meses",
    ],
    activity: {
      objective: "Descubrir y proponer una posición creíble para un negocio.",
      minutes: 110,
      resources: ["Cuatro negocios del mismo tipo", "Seis clientes"],
      criteria: [
        "Los ejes salen de las respuestas",
        "El espacio libre tiene evidencia",
        "Hay dos pruebas y dos renuncias",
      ],
      deliverable: "Mapa, declaración, pruebas y renuncias.",
      feedback:
        "Mira tus renuncias. Si ninguna te dolió un poco, probablemente el negocio sigue queriendo ser para todo el mundo.",
    },
    review: [
      [
        "¿Qué representa un mapa de posicionamiento?",
        "Cómo percibe la gente varias opciones según dos criterios",
        "Las calles donde están los locales",
        "El recorrido de un pedido",
        "El plan de anuncios",
      ],
      [
        "¿Qué hace creíble una posición?",
        "Una prueba que la gente pueda ver o vivir",
        "Repetirla en mayúsculas",
        "Un logotipo nuevo",
        "Muchos adjetivos",
      ],
      {
        open: "¿Por qué se dice que posicionarse es renunciar?",
        expected:
          "Porque para ser la opción clara en algo hay que dejar de intentar ser la respuesta para todos y para todo.",
      },
    ],
    reviewMode: "practica",
  },
  "SEM: cuándo pagar por aparecer en el buscador": {
    opening:
      'Diez de la noche, el agua te llega a los tobillos y buscas "plomero". ¿Lees un artículo de doce párrafos sobre tuberías? Llamas al primero que conteste. A veces hay que pagar por ser ese primero.',
    demo: [
      [
        "Página de resultados con colores",
        "Marco en amarillo lo patrocinado y en verde lo orgánico. Mucha gente no sabía que había dos. Desde hoy no se te vuelve a pasar.",
      ],
      [
        "La cuenta en cuatro renglones",
        "300 clics, 15 contactos, 6 clientes, 45.000 por cada uno. Ahora sí puedo contestar si es caro.",
      ],
    ],
    realCase:
      'Un puesto en la feria cuesta y dura tres días. La tienda de la esquina tardó cinco años en ser "la de siempre". Muchos negocios necesitan las dos cosas.',
    closing:
      "SEM para aparecer hoy, SEO para seguir apareciendo mañana, calidad para no pagar de más y una cuenta escrita para saber cuándo parar.",
    summary: [
      "SEM es pagar por aparecer; SEO es ganarse el lugar con el tiempo.",
      "Un anuncio útil y relacionado con la búsqueda puede costar menos.",
      "El costo por cliente se compara con el margen antes de invertir más.",
    ],
    mistakes: [
      ["Creer que gana quien más paga", "Mejora anuncio y página"],
      ["Pagar por búsquedas donde nadie quiere comprar", "Revisa la intención"],
      ["Apagar el SEO porque los anuncios funcionan", "Empieza a construir lo propio"],
    ],
    practices: [
      "Escribe los supuestos de tu cuenta",
      "Prueba con poco dinero",
      "Define la regla de pausa antes de encender",
    ],
    activity: {
      objective: "Elegir entre SEO, SEM o ambos con argumentos y números.",
      minutes: 80,
      resources: ["Buscador en ventana privada", "Calculadora"],
      criteria: [
        "Se distinguen anuncios y orgánicos",
        "La cuenta muestra sus supuestos",
        "La regla de pausa tiene un número",
      ],
      deliverable: "Decisión para tres negocios y cuenta completa de uno.",
      feedback:
        "¿Qué pasó al bajar la tasa de contacto a la mitad? El costo por cliente se duplicó. Mira entonces dónde conviene poner el esfuerzo: en más clics o en contestar mejor.",
    },
    review: [
      [
        "¿Qué diferencia hay entre un resultado orgánico y uno patrocinado?",
        "Por el patrocinado se paga; al orgánico se llega por utilidad",
        "El orgánico es de comida",
        "El patrocinado es gratis",
        "Ninguna",
      ],
      [
        "¿Qué mide el CPC?",
        "Lo que cuesta cada clic en el anuncio",
        "Los clientes por ciudad",
        "La calidad del logotipo",
        "El tiempo en la página",
      ],
      {
        open: "¿Cómo pueden ayudar los anuncios al SEO?",
        expected:
          "Muestran rápido qué palabras traen clientes, y con eso decides qué páginas vale la pena crear.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
