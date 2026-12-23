import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué es el marketing digital": {
    opening:
      "Una pastelería publica todos los días. Tiene cuatro mil seguidores y las mismas ocho ventas de siempre. ¿Le falta publicar más? No. Tiene un hueco en el camino.",
    demo: [
      [
        "Cinco etapas dibujadas como una escalera",
        "Conocer, considerar, comprar, volver, recomendar. Pongo números en cada peldaño y se ve dónde se caen.",
      ],
      [
        "Mensaje de prueba como cliente",
        'Escribo "¿hacen envíos?" un martes a las seis. Me contestan el jueves. Ahí estaba el hueco, y no era de publicidad.',
      ],
    ],
    realCase:
      "Una tienda con vitrina linda y puerta trabada pierde igual. La gente mira, empuja, no abre y sigue al local de al lado.",
    closing:
      "Sigue a la persona completa, ubica dónde se pierde y escoge canales que te pertenezcan. Publicar es una parte, no el trabajo entero.",
    mistakes: [
      ["Medir solo seguidores", "Cuenta conversaciones y ventas"],
      ["Depender de un solo canal ajeno", "Construye también una lista o una página propia"],
      ["Presentar suposiciones como datos", "Márcalas y sal a comprobarlas"],
    ],
    practices: [
      "Haz la prueba como cliente cada mes",
      "Arregla primero lo más cercano a la compra",
      "Pide permiso para analizar un negocio",
    ],
    activity: {
      objective: "Diagnosticar el recorrido de un cliente en un negocio real.",
      minutes: 75,
      resources: ["Un negocio pequeño, con permiso", "Celular"],
      criteria: [
        "Las cinco etapas están descritas",
        "Hay evidencia del punto de pérdida",
        "Los supuestos están marcados",
      ],
      deliverable: "Diagnóstico de una página.",
      feedback:
        "Tu propia prueba como cliente es evidencia. Si no la usaste para señalar el hueco, vuelve a leer lo que anotaste.",
    },
    review: [
      [
        "¿Qué etapa sigue después de que alguien conoce un negocio?",
        "Considerar si le sirve",
        "Recomendarlo",
        "Volver",
        "Reclamar",
      ],
      [
        "¿Cuál es un canal pagado?",
        "Un anuncio en un buscador",
        "Una reseña de un cliente",
        "Tu lista de correos",
        "Tu página",
      ],
      {
        open: "¿Por qué conviene tener canales propios?",
        expected:
          "Porque no dependen de las reglas o cambios de otra plataforma y puedes contactar a tu gente directamente.",
      },
    ],
    reviewMode: "practica",
  },
  "Público objetivo y buyer persona": {
    opening:
      '"¿Quién es tu cliente?" "Todo el mundo." Entonces tu mensaje también es para todo el mundo, y nadie siente que le están hablando.',
    demo: [
      [
        "Dos preguntas a una clienta",
        '"¿Comprarías esto?" Me dice que sí por amable. "¿Cuándo fue la última vez que lo necesitaste?" Ahí empieza a contarme de verdad.',
      ],
      [
        "Ficha con dos colores",
        "Verde para lo que me dijeron, naranja para lo que imagino. Si todo quedó naranja, no es una persona: es un personaje.",
      ],
    ],
    realCase:
      "Un amigo que te conoce te regala un libro que te encanta. Un compañero de oficina te regala un pocillo. La diferencia es haber escuchado.",
    closing:
      "Pregunta por el pasado, anota frases textuales, busca lo que se repite y separa evidencia de suposición.",
    mistakes: [
      ["Inventar edad, foto y pasatiempos", "Escribe solo lo que cambia una decisión"],
      ['Preguntar "¿te gustaría…?"', "Pregunta qué hizo la última vez"],
      ["Entrevistar solo a la familia", "Busca a quien ya compró algo parecido"],
    ],
    practices: [
      "Guarda silencio después de preguntar",
      "Copia las palabras exactas",
      "Actualiza el perfil cada seis meses",
    ],
    activity: {
      objective: "Construir un perfil de cliente a partir de cinco conversaciones.",
      minutes: 120,
      resources: ["Cinco personas que compren algo parecido", "Cuaderno"],
      criteria: [
        "Las preguntas son sobre experiencias pasadas",
        "Hay tres frases textuales sin nombres",
        "El perfil separa evidencia y supuestos",
      ],
      deliverable: "Notas resumidas, perfil y dos decisiones.",
      feedback:
        "Mira tus dos decisiones. Si las habrías tomado sin hablar con nadie, vuelve a las frases: algo te sorprendió y lo dejaste pasar.",
    },
    review: [
      [
        "¿Qué es una buyer persona?",
        "El retrato de un cliente típico basado en conversaciones y datos",
        "Un comprador famoso",
        "Un vendedor",
        "Una base de correos",
      ],
      [
        '¿Cómo completas "cuando…, quiero…, para…"?',
        "Con la situación, la necesidad y el resultado que busca el cliente",
        "Con el precio",
        "Con el eslogan",
        "Con la fecha de la campaña",
      ],
      {
        open: "¿Qué debes pedir antes de tomar notas en una entrevista?",
        expected: "Permiso, explicando para qué se usarán y cómo se protegerán los datos.",
      },
    ],
    reviewMode: "practica",
  },
  "Propuesta de valor": {
    opening:
      '"Calidad, servicio y compromiso." ¿De qué negocio estoy hablando? Exacto: de cualquiera. Hoy escribes una frase que solo pueda firmar el tuyo.',
    demo: [
      [
        'Característica y la pregunta "¿y eso para qué?"',
        "Horno de leña. ¿Y para qué? Queda crocante. ¿Y para qué? Llega bien aunque lo pidas a domicilio. Esa última es la que vende.",
      ],
      [
        "Prueba de cinco segundos",
        'Muestro la frase, la tapo y pregunto. "Algo de comida, creo." No sirve. Voy por la segunda versión.',
      ],
    ],
    realCase:
      "Compites con más gente de la que crees. El rival de un almuerzo a domicilio no es solo otro restaurante: es la coca que alguien trae de la casa.",
    closing:
      "Para quién, qué resuelve, por qué tú y con qué prueba. Y solo promesas que puedas cumplir un lunes con lluvia.",
    mistakes: [
      ["Usar palabras que cualquiera firma", "Agrega un dato propio y comprobable"],
      ["Prometer 30 minutos sin haberlo medido", "Mide primero"],
      ["Inventar reseñas mientras llegan las reales", "Pide opiniones a clientes de verdad"],
    ],
    practices: [
      "Escribe con las palabras de tus entrevistados",
      "Enseña una prueba junto a la promesa",
      "Prueba con quien no te conozca",
    ],
    activity: {
      objective: "Escribir y probar una propuesta de valor respaldada.",
      minutes: 70,
      resources: ["Tus entrevistas", "Tres personas para la prueba"],
      criteria: [
        "Cinco características convertidas en beneficio",
        "La comparación incluye una alternativa distinta",
        "La versión ganadora tiene prueba",
      ],
      deliverable: "Frase ganadora, su prueba y la promesa que descartaste.",
      feedback:
        "La promesa que descartaste dice mucho de tu negocio. Pregúntate qué tendría que cambiar para poder cumplirla algún día.",
    },
    review: [
      [
        "¿Qué diferencia una característica de un beneficio?",
        "La característica es lo que tiene; el beneficio, lo que logra el cliente",
        "Son lo mismo",
        "El beneficio es el precio",
        "La característica es gratis",
      ],
      [
        "¿Qué respalda mejor una promesa?",
        "Una prueba, como un tiempo medido o una garantía",
        "Un signo de exclamación",
        "Una foto genérica",
        "Un adjetivo más fuerte",
      ],
      {
        open: "¿Cómo compruebas que tu frase se entiende?",
        expected:
          "Mostrándola unos segundos a alguien que no conoce el negocio y preguntando qué vende, para quién y por qué elegirlo.",
      },
    ],
    reviewMode: "practica",
  },
  "Sitio web y SEO básico": {
    opening:
      'Se tapó el lavaplatos. Escribes "plomero cerca" y llamas al primero que contesta. No al mejor: al que apareció y tenía teléfono. ¿Tu negocio aparece?',
    demo: [
      [
        "Búsqueda en ventana privada",
        "Escribo como escribiría un cliente. Miro el mapa, los tres primeros y qué ofrecen. Mi negocio no está, porque su ficha no tiene categoría.",
      ],
      [
        "Título y descripción de la página",
        '"Inicio" no le dice nada a nadie. "Plomería de urgencia en Manga, 24 horas" responde antes del clic.',
      ],
    ],
    realCase:
      "Si tu local no tiene letrero ni número, puedes tener el mejor pan del barrio. El que viene por primera vez va a comprar en la esquina.",
    closing:
      "Piensa en qué escribe la gente, completa la ficha del mapa y haz una página que responda. Los resultados toman semanas, así que empieza hoy.",
    mistakes: [
      ["Repetir la palabra clave veinte veces", "Escribe para la persona, con naturalidad"],
      ['Poner "Inicio" como título', "Di qué haces y dónde"],
      ["Pelear con una reseña negativa", "Agradece, reconoce y ofrece solución"],
    ],
    practices: [
      "Mantén horario y teléfono al día",
      "Sube fotos reales y recientes",
      "Pide reseñas sin ofrecer nada a cambio",
    ],
    activity: {
      objective: "Mejorar la forma en que un negocio aparece cuando lo buscan.",
      minutes: 80,
      resources: ["Ventana privada del navegador", "Ficha del negocio en el mapa"],
      criteria: [
        "Diez búsquedas con intención",
        "La lista de la ficha está completa",
        "Las tres mejoras tienen orden y razón",
      ],
      deliverable: "Capturas, textos propuestos y tres mejoras.",
      feedback:
        "Si tu primera mejora cuesta dinero, revisa si no hay una gratis antes. Casi siempre hay un horario mal puesto.",
    },
    review: [
      [
        "¿Qué es el SEO?",
        "El trabajo para aparecer mejor en los resultados no pagados de un buscador",
        "Un anuncio",
        "Una red social",
        "Un tipo de dominio",
      ],
      [
        "¿Qué es la intención de búsqueda?",
        "Lo que la persona quiere lograr con lo que escribe",
        "El número de clics",
        "El idioma",
        "El navegador",
      ],
      {
        open: "¿Qué debe responder la parte superior de una página de negocio?",
        expected: "Qué ofrece, para quién o dónde, por qué confiar y cómo contactarlo.",
      },
    ],
    reviewMode: "practica",
  },
  "Redes sociales y contenido": {
    opening:
      "Facebook, Instagram, TikTok, X, LinkedIn y un canal de WhatsApp. Una sola persona. Seis cuentas abandonadas. ¿Y si escoges una y la haces bien?",
    demo: [
      [
        "Tres preguntas para elegir red",
        "¿Está mi cliente ahí? ¿Puedo hacer ese formato cada semana? ¿Me lleva a la compra? Dos noes y se descarta.",
      ],
      [
        'Comentario "¿precio?"',
        'Contesto con el precio, a la vista de todos. "Te escribo al interno" es una puerta que mucha gente no abre.',
      ],
    ],
    realCase:
      "En la plaza de mercado, el que grita todo el día no vende más que quien contesta bien cuando le preguntan si el mango está maduro.",
    closing:
      "Una red, una tarea por publicación y conversaciones atendidas como persona. La constancia posible le gana al entusiasmo de una semana.",
    mistakes: [
      ["Copiar la misma pieza en cinco redes", "Haz una bien para donde está tu gente"],
      ["Esconder el precio", "Contéstalo en público"],
      ["Publicar la foto de un cliente sin preguntar", "Pide permiso y guárdalo"],
    ],
    practices: [
      "Calcula las horas antes de prometer",
      "Guarda respuestas que suenen a ti",
      "Termina con una acción clara",
    ],
    activity: {
      objective: "Planear una semana de contenido con propósito y respuestas listas.",
      minutes: 80,
      resources: ["Tu diagnóstico y tu perfil de cliente"],
      criteria: [
        "Justificas una red y descartas otra",
        "Las cuatro piezas dicen etapa y acción",
        "El tiempo semanal es realista",
      ],
      deliverable: "Plan de cuatro piezas, dos textos completos y cinco respuestas.",
      feedback:
        'Lee tus respuestas de WhatsApp en voz alta. "Estimado cliente, su solicitud es importante" no la diría nadie en el mostrador.',
    },
    review: [
      [
        "¿Qué tarea puede tener una publicación?",
        "Resolver una duda antes de la compra",
        "Llenar el calendario",
        "Repetir el logotipo",
        "Mostrar todos los productos",
      ],
      [
        "¿Qué limita más el plan de una persona que trabaja sola?",
        "El tiempo que puede sostener cada semana",
        "El número de filtros",
        "El tamaño del logotipo",
        "Las tendencias",
      ],
      {
        open: "¿Cómo decides en qué red estar?",
        expected:
          "Mirando dónde están tus clientes, qué formato puedes sostener y si te acerca a la compra.",
      },
    ],
    reviewMode: "practica",
  },
  "Correo electrónico": {
    opening:
      "Un día la red social cambia una regla y tus cuatro mil seguidores dejan de verte. Tu lista de 200 correos sigue ahí. Esa sí es tuya.",
    demo: [
      [
        "Dos asuntos en el celular",
        '"Boletín número 14" y "El pan de mañana sale a las 6". Tapo el remitente. ¿Cuál abres?',
      ],
      [
        "Embudo de un correo",
        "200 entregados, 24 clics, 11 reservas. Doce por ciento hizo clic y casi la mitad reservó. El botón funciona; hay que mejorar el asunto o el texto.",
      ],
    ],
    realCase:
      "Una carta con tu nombre a mano se abre. Un volante bajo la puerta, no. Las dos son papel.",
    closing:
      "Con permiso, con un solo objetivo, con asunto que diga algo y con salida fácil. Una bienvenida bien escrita trabaja mientras duermes.",
    mistakes: [
      ["Comprar una lista", "No hay permiso y daña tu reputación"],
      ["Poner cinco botones", "Una acción por correo"],
      ["Confiar en la tasa de apertura", "Es aproximada; mira clics y reservas"],
    ],
    practices: [
      "Envíatelo primero y ábrelo en el celular",
      "Di cada cuánto escribirás y cúmplelo",
      "Pon la salida a la vista",
    ],
    activity: {
      objective: "Escribir una secuencia de bienvenida con permiso y leer sus resultados.",
      minutes: 80,
      resources: ["Tu propio correo", "Una herramienta de envíos, opcional"],
      criteria: [
        "El formulario explica para qué y cada cuánto",
        "Los tres correos tienen todas sus partes",
        "Los dos porcentajes son correctos",
      ],
      deliverable: "Formulario, tres correos, asuntos alternos y cálculo.",
      feedback:
        "24 de 200 es 12 %, y 11 de 24 es casi 46 %. Si dividiste 11 entre 200, mediste otra cosa: qué parte de todos reservó.",
    },
    review: [
      [
        "¿Qué necesitas para enviar un correo promocional?",
        "Autorización de la persona y forma de salir",
        "Solo su dirección",
        "Una lista comprada",
        "Nada",
      ],
      [
        "¿Qué es la vista previa de un correo?",
        "La línea que se ve junto al asunto en la bandeja",
        "La firma",
        "El adjunto",
        "La versión impresa",
      ],
      {
        open: "¿Para qué sirve una secuencia de bienvenida?",
        expected:
          "Para presentarse y ayudar justo cuando la persona mostró interés, sin escribir a mano cada vez.",
      },
    ],
    reviewMode: "practica",
  },
  "Publicidad paga: cómo funciona": {
    opening:
      "Un clic a seiscientos pesos parece regalado. Compra uno de cada cincuenta. Haz la cuenta: treinta mil por cliente. Y tu ganancia era veinte. Acabas de pagar por trabajar.",
    demo: [
      [
        "Calculadora con costo y proporción",
        "Seiscientos por cincuenta. Cambio cincuenta por veinte y el mismo clic ya deja ganancia. A veces no hay que pagar menos, sino convencer mejor.",
      ],
      [
        "Dos anuncios con una sola diferencia",
        "Misma foto, mismo público, otro texto. Si cambio todo, ganará alguno y no sabré por qué.",
      ],
    ],
    realCase:
      "En una subasta de ganado no siempre se lo lleva el que grita más duro. También cuenta quién paga cumplido. Los anuncios valoran además qué tan útil resulta el tuyo.",
    closing:
      "Primero los números, después el anuncio. Una prueba pequeña, con tope y con la decisión escrita antes de empezar.",
    mistakes: [
      ["Celebrar clics baratos", "Mira el costo por cliente"],
      ["Mandar el anuncio a la página de inicio", "Llévalo a lo que prometiste"],
      ["Subir el presupuesto por ilusión", "Define antes cuándo sigues y cuándo paras"],
    ],
    practices: [
      "Calcula el margen con todos los costos",
      "Cambia una sola cosa por prueba",
      "Revisa el límite diario y mensual",
    ],
    activity: {
      objective: "Diseñar una prueba publicitaria con números, sin gastar.",
      minutes: 80,
      resources: ["Precio, costo y margen de un producto", "Calculadora"],
      criteria: [
        "El tope por cliente sale del margen",
        "Las versiones cambian en una sola cosa",
        "Hay reglas para seguir, cambiar o parar",
      ],
      deliverable: "Plan de prueba con los tres escenarios.",
      feedback:
        "12.000, 30.000 y 60.000 por cliente, con el mismo clic. Mira cuál escenario soporta tu margen: esa es la proporción que tu página tiene que lograr.",
    },
    review: [
      [
        "¿Qué es el costo por cliente?",
        "Lo invertido dividido entre los clientes conseguidos",
        "El precio del clic",
        "El salario del vendedor",
        "El presupuesto diario",
      ],
      [
        "¿Cuándo conviene un anuncio en buscador?",
        "Cuando la persona ya está buscando la solución",
        "Cuando nadie conoce el producto",
        "Siempre",
        "Nunca en negocios pequeños",
      ],
      {
        open: "¿De dónde sale el máximo que puedes pagar por un cliente?",
        expected:
          "De la ganancia que deja ese cliente, considerando si vuelve a comprar, menos lo que necesitas conservar.",
      },
    ],
    reviewMode: "practica",
  },
  "Objetivos e indicadores": {
    opening:
      '"Este mes quiero vender más." Vendiste una más. ¿Lo lograste? Técnicamente, sí. Por eso ese objetivo no sirve.',
    demo: [
      [
        "Cuenta hacia atrás en el tablero",
        "Veinte ventas, una de cada cuatro conversaciones, ochenta conversaciones, y así hasta las vistas. De pronto la meta tiene tareas.",
      ],
      [
        "Mejorar un solo escalón",
        "Si convierto una de cada tres, bajo de ochenta a sesenta conversaciones. Ese escalón cuesta menos que conseguir mil vistas más.",
      ],
    ],
    realCase:
      '"Voy a ponerme en forma" dura hasta el miércoles. "Voy a caminar treinta minutos, lunes, miércoles y viernes" ya tiene zapatos puestos.',
    closing:
      "Un objetivo con número y fecha, uno de resultado, dos de avance y enlaces que digan de dónde vino cada quien.",
    mistakes: [
      ["Escoger diez indicadores", "Tres bastan para decidir"],
      ["Mirar solo el resultado final", "Los de avance avisan a tiempo"],
      ["Escribir el UTM de formas distintas", "Todo en minúscula y con la misma palabra"],
    ],
    practices: [
      "Marca qué proporciones son supuestas",
      "Registra el mismo día cada semana",
      "Anota qué harás si vas por debajo",
    ],
    activity: {
      objective: "Definir un objetivo con cuenta hacia atrás y un registro semanal.",
      minutes: 70,
      resources: ["Hoja de cálculo", "Tu negocio elegido"],
      criteria: [
        "El objetivo pasa los cinco filtros",
        "La cuenta distingue datos y supuestos",
        "Hay tres enlaces o palabras clave por canal",
      ],
      deliverable: "Tablero mínimo en una hoja.",
      feedback:
        "Mira cuál proporción te dio más alivio al mejorarla un poco. Ese es el lugar donde conviene trabajar esta semana.",
    },
    review: [
      [
        "¿Qué es un indicador de resultado?",
        "El que dice si se logró el objetivo, como las ventas",
        "El que avisa antes",
        "El número de publicaciones",
        "La hora de envío",
      ],
      [
        "¿Qué significa que un objetivo tenga plazo?",
        "Que indica para cuándo se debe cumplir",
        "Que es difícil",
        "Que lo aprueba el jefe",
        "Que se puede medir",
      ],
      {
        open: "¿Para qué sirve contar hacia atrás desde la meta?",
        expected:
          "Para saber cuántas conversaciones, visitas o vistas se necesitan y si eso es realista.",
      },
    ],
    reviewMode: "practica",
  },
  "Leer resultados y ajustar": {
    opening:
      'La versión A vendió tres y la B, cinco. "¡Ganó la B!" ¿Seguro? Lanza una moneda ocho veces y dime si cinco caras prueban algo.',
    demo: [
      [
        "Rutina de los lunes",
        "Miro el objetivo, encuentro el escalón roto, escribo una hipótesis y cambio una sola cosa. Quince minutos, no toda la mañana.",
      ],
      [
        "Regla escrita antes de empezar",
        '"Si en dos semanas no hay diez conversaciones, cambio el mensaje." La escribí sin emoción. Por eso le hago caso.',
      ],
    ],
    realCase:
      "Cuando la sopa queda simple, le pones una pizca de sal y pruebas. Quien le echa sal, comino, limón y ají a la vez nunca sabrá qué le faltaba.",
    closing:
      "Mira, supón, cambia una cosa y espera. Con eso entregas un plan de un mes que alguien puede seguir de verdad.",
    mistakes: [
      ["Decidir con ocho ventas", "Espera más casos o di que es una señal débil"],
      ["Cambiar todo porque una semana fue mala", "Compara periodos parecidos"],
      ["Presentar supuestos como resultados", "Llévalos en una lista aparte"],
    ],
    practices: [
      'Escribe la hipótesis con "si… entonces…"',
      "Fija la regla para parar antes de empezar",
      "Guarda un registro de cambios",
    ],
    activity: {
      objective: "Entregar un plan de un mes con piezas, números y reglas de decisión.",
      minutes: 180,
      resources: ["Todos los trabajos del curso"],
      criteria: [
        "Máximo dos canales justificados",
        "Objetivo, presupuesto y tope por cliente coinciden",
        "Los supuestos están en una lista",
      ],
      deliverable: "Plan de un mes y tres piezas listas.",
      feedback:
        "Dale el plan a quien atiende el negocio y pregúntale qué haría el lunes. Si duda, al calendario le faltan nombres.",
    },
    review: [
      [
        "¿Qué es una prueba A/B?",
        "Mostrar dos versiones al mismo tiempo a grupos parecidos",
        "Comparar dos semanas",
        "Publicar dos veces",
        "Preguntar a dos amigos",
      ],
      ["¿Cuántas cosas se cambian por prueba?", "Una", "Todas", "Tres", "Ninguna"],
      {
        open: "¿Cómo se escribe una hipótesis comprobable?",
        expected: "Diciendo qué se cambia, qué se espera que pase y con qué dato se sabrá.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
