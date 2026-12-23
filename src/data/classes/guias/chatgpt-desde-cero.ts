import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué es un asistente de IA y qué no es": {
    opening:
      "Le preguntas por el fundador de tu barrio. Te da nombre, fecha y hasta una anécdota. Todo suena perfecto. Todo es inventado. ¿Por qué haría eso una máquina?",
    demo: [
      [
        "Respuesta segura sobre un tema que conozco",
        "Subrayo tres datos y compruebo cada uno. Uno es falso, y está escrito con la misma confianza que los otros dos.",
      ],
      [
        "La misma pregunta en dos chats nuevos",
        "Salen versiones distintas. No busca en un archivador: arma la frase otra vez.",
      ],
    ],
    realCase:
      'Todos conocemos a alguien que nunca dice "no sé". Conversa rico, sabe de todo un poco y a veces inventa. Lo escuchas con gusto, pero no le confías la dosis de un remedio.',
    closing:
      "Predice palabras, no comprueba verdades. Es útil para redactar, ordenar e imaginar; los datos importantes los confirmas tú.",
    mistakes: [
      ["Creer que si suena seguro es cierto", "La seguridad del tono no dice nada del dato"],
      ["Usarlo como médico o abogado", "Sirve para preparar preguntas, no para decidir"],
      ["Pensar que siempre consulta internet", "Fíjate si muestra fuentes, y ábrelas"],
    ],
    practices: [
      "Empieza con temas que dominas para calibrarlo",
      "Pregúntate qué pasa si está mal",
      "Pide que diga lo que no sabe",
    ],
    activity: {
      objective: "Descubrir una respuesta inventada y entender cómo reconocerla.",
      minutes: 40,
      resources: ["Un asistente de IA", "Un tema que conozcas muy bien"],
      criteria: [
        "Las cinco respuestas tienen su comprobación",
        "Comparas la pregunta repetida en otro chat",
        "El párrafo dice cómo notarías el error sin conocer el tema",
      ],
      deliverable: "Tabla de cinco preguntas y párrafo de cierre.",
      feedback:
        "Si las cinco salieron bien, hiciste preguntas muy conocidas. Ve a algo más local: ahí empiezan los inventos.",
    },
    review: [
      [
        "¿En qué se especializa un modelo de lenguaje?",
        "En producir texto probable a partir de lo que recibe",
        "En comprobar noticias",
        "En navegar por tu computador",
        "En guardar archivos",
      ],
      [
        "¿Cuál de estas tareas le sienta mejor a un asistente?",
        "Proponer tres versiones de un saludo",
        "Confirmar la dosis de un medicamento",
        "Dar el saldo de tu cuenta",
        "Garantizar una fecha histórica",
      ],
      {
        open: "¿Por qué dos chats pueden responder distinto a lo mismo?",
        expected: "Porque cada respuesta se genera de nuevo eligiendo entre palabras probables.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Primer uso: conversación, historial y ajustes": {
    opening:
      'Buscas "chat gpt" en la tienda y salen veinte aplicaciones con el mismo ícono. Una cobra por semana. La primera decisión de este curso es entrar por la puerta correcta.',
    demo: [
      [
        "Página oficial escrita a mano en el navegador",
        "Escribo la dirección, no busco un anuncio. Reviso el desarrollador antes de instalar la aplicación.",
      ],
      [
        "Menú de memoria y controles de datos",
        "Miro qué guardó de mí. Borro una línea que no me gusta. Esto lo decido yo, no la configuración de fábrica.",
      ],
    ],
    realCase:
      "Cuando estrenas un cuaderno por materia, estudias mejor que con uno revuelto. Un chat por tema funciona igual: la charla de cocina no se mete en la tarea de historia.",
    closing:
      "Sitio oficial, clave propia, controles revisados y un chat por tema. Con la casa en orden, ahora sí conversamos.",
    mistakes: [
      ["Instalar la primera aplicación que aparece", "Verifica que sea del desarrollador oficial"],
      ["Usar un solo chat para todo", "Abre uno nuevo al cambiar de tema"],
      [
        "Creer que borrar el chat borra todo en el acto",
        "Lee cuánto tiempo conserva copias el servicio",
      ],
    ],
    practices: [
      "Ponle nombre a los chats que vas a volver a usar",
      "Revisa la memoria una vez al mes",
      "Activa la verificación en dos pasos",
    ],
    activity: {
      objective: "Configurar la cuenta con seguridad y entender qué recuerda.",
      minutes: 30,
      resources: ["Cuenta en el sitio oficial"],
      criteria: [
        "Anotas tus decisiones sobre los datos",
        "Hay dos chats con nombre",
        "Explicas qué respondió sobre el otro tema",
      ],
      deliverable: "Lista de decisiones y capturas sin datos personales.",
      feedback:
        "Si un chat supo algo del otro, mira la memoria: ahí está la explicación, y también el botón para cambiarla.",
    },
    review: [
      [
        "¿Por qué abrir un chat nuevo al cambiar de tema?",
        "Para que lo anterior no influya en la respuesta",
        "Porque se acaba la cuenta",
        "Para pagar menos siempre",
        "Porque el viejo se borra",
      ],
      [
        "¿Qué revisas antes de instalar la aplicación?",
        "Que el desarrollador sea el oficial",
        "Que tenga ícono bonito",
        "Que pese poco",
        "Que esté de primera en la lista",
      ],
      {
        open: "¿Qué diferencia hay entre el historial y la memoria?",
        expected:
          "El historial guarda las conversaciones; la memoria guarda datos sobre ti que usa en otras charlas.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Contexto, objetivo y formato de la respuesta": {
    opening:
      '"Hazme un texto sobre reciclaje." Te llega algo que parece sacado de una cartelera de 1998. No es culpa del asistente: le pediste nada y te dio nada.',
    demo: [
      [
        "Dos pedidos lado a lado",
        "A la izquierda, cinco palabras. A la derecha digo para quién, para qué, en qué formato y qué evitar. Miren la distancia entre las dos respuestas.",
      ],
      [
        "Un ejemplo de mi forma de escribir",
        'Pego un mensaje mío y le digo "en este tono". Una muestra vale más que tres adjetivos.',
      ],
    ],
    realCase:
      'Si llamas a una pastelería y dices "una torta", te hacen veinte preguntas. El asistente no pregunta: supone. Dile tú de cuántas porciones y si hay alguien alérgico.',
    closing:
      "Contexto, objetivo, formato y límites. No siempre los cuatro, pero cuando algo salga genérico, revisa cuál faltó.",
    mistakes: [
      ['Pedir "algo creativo"', "Describe para quién y qué debe lograr"],
      [
        "Escribir una página de instrucciones para algo simple",
        "Pregunta directo y ajusta después",
      ],
      ["Mezclar el material con la orden", "Sepáralo con comillas o etiquetas"],
    ],
    practices: [
      "Di qué debe hacer con ese texto quien lo lea",
      "Muestra un ejemplo bueno",
      "Pon límites que se puedan medir",
    ],
    activity: {
      objective: "Convertir pedidos vagos en instrucciones claras y comprobar la mejora.",
      minutes: 45,
      resources: ["Un asistente de IA", "Tres necesidades reales tuyas"],
      criteria: [
        "Cada pedido tiene versión rápida y completa",
        "Señalas qué parte faltaba",
        "Uno incluye un ejemplo del resultado",
      ],
      deliverable: "Tabla de tres filas con pedido vago, claro y mejora.",
      feedback:
        'En la columna "qué mejoró" evita "quedó mejor". Escribe qué puedes hacer ahora con el texto que antes no podías.',
    },
    review: [
      [
        '"Máximo 80 palabras y sin tecnicismos" es un ejemplo de…',
        "Límites",
        "Contexto",
        "Saludo",
        "Fuente",
      ],
      [
        '¿Qué aporta decir "es para vecinos mayores de 60 años"?',
        "Contexto sobre quién lo leerá",
        "Formato",
        "Una fuente",
        "Nada útil",
      ],
      {
        open: "¿Cuándo basta con una pregunta corta?",
        expected: "Cuando es sencilla y cualquier respuesta razonable te sirve.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Iterar: corregir y pedir mejoras": {
    opening:
      "La primera respuesta salió regular. Mucha gente la usa así. Otra mucha la bota y se rinde. Hoy te quedas en el medio, que es donde está lo bueno.",
    demo: [
      [
        'Corrección "está feo" frente a una precisa',
        "Con la primera cambia todo, hasta lo que me gustaba. Con la segunda señalo un párrafo, digo qué quiero y qué se conserva.",
      ],
      [
        "Pedido de crítica con un criterio",
        'No pregunto "¿te gusta?". Pregunto "¿qué objetaría alguien que ya fue a un taller así?". Ahora sí me sirve.',
      ],
    ],
    realCase:
      'A la modista no le dices "no me gusta el vestido". Le dices "súbele dos dedos al ruedo y deja la cintura igual".',
    closing:
      "Dónde, qué cambia y qué se queda. Pide opciones, pide críticas y termina tú: si no suena a ti, no está listo.",
    mistakes: [
      ["Repetir la misma corrección cinco veces", "Abre un chat nuevo con el pedido mejorado"],
      ['Preguntar "¿está bien?"', "Pide los tres puntos más débiles"],
      ["Aceptar todas las sugerencias", "Decide cuáles van contigo"],
    ],
    practices: [
      "Guarda la versión que te gustó antes de seguir",
      "Pide dos opciones y mezcla",
      "Lee el final en voz alta",
    ],
    activity: {
      objective: "Mejorar un texto real por rondas y dejarlo con tu voz.",
      minutes: 50,
      resources: ["Un texto que necesites de verdad", "Alguien que te conozca"],
      criteria: [
        "Cada ronda dice dónde, qué cambia y qué se conserva",
        "Aceptas o rechazas una crítica con razón",
        "Cambiaste al menos tres frases sin ayuda",
      ],
      deliverable: "Las versiones con tus partes señaladas.",
      feedback:
        'Si quien te conoce dijo "esto no lo escribiste tú", pregúntale en qué palabra lo notó. Empieza por esa.',
    },
    review: [
      [
        "¿Qué tres cosas dice una buena corrección?",
        "Dónde, qué cambiar y qué conservar",
        "Quién, cuándo y cuánto",
        "Hola, gracias y chao",
        "Título, fecha y firma",
      ],
      [
        "¿Qué gana pedir tres opciones en vez de una?",
        "Comparar y combinar lo mejor",
        "Gastar más tiempo",
        "Evitar leer",
        "Que acierte siempre",
      ],
      {
        open: "¿Por qué la edición final debe ser tuya?",
        expected:
          "Porque tú respondes por el texto y solo tú sabes si dice lo que piensas y suena a ti.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Resumir, explicar y estudiar con IA": {
    opening:
      "Leíste el resumen tres veces, todo te sonaba. Llegó el examen y la hoja en blanco. Reconocer no es recordar. Hoy ponemos al asistente a hacerte pensar.",
    demo: [
      [
        "Resumen con la frase que respalda cada idea",
        "Le pego el texto y le pido la cita. Busco una. No está en el original. La quito.",
      ],
      [
        "Ronda de preguntas con pistas",
        "Le digo: una por una, no me des la respuesta, dame una pista si fallo. Fallo la segunda. Ahí es donde aprendo.",
      ],
    ],
    realCase:
      "Ver a alguien levantar pesas no te hace crecer los brazos. Leer un resumen que hizo otro, tampoco.",
    closing:
      "Trae tu fuente, pide explicaciones desde lo que ya sabes, practica recordando y explica sin mirar. Y respeta las reglas de tu institución.",
    mistakes: [
      ["Pedir un resumen de algo que no le diste", "Pega el texto y exige que se limite a él"],
      ["Pedir la respuesta apenas te trabas", "Pide una pista primero"],
      ["Entregar lo que escribió como propio", "Pregunta qué se permite y declara la ayuda"],
    ],
    practices: [
      "Estudia en días distintos",
      "Pide un ejemplo de tu vida diaria",
      "Cierra el chat y explica en voz alta",
    ],
    activity: {
      objective: "Estudiar un tema real usando el asistente como tutor.",
      minutes: 75,
      resources: ["Un texto confiable de dos a cuatro páginas", "Grabadora del celular"],
      criteria: [
        "Comprobaste tres afirmaciones del resumen",
        "El audio explica el tema sin leer",
        "Anotas cuántas recordaste al día siguiente",
      ],
      deliverable: "Audio de dos minutos y tabla de preguntas con lo recordado.",
      feedback:
        'Escucha tu audio: donde dijiste "la cosa esa" está lo que falta estudiar. Vuelve solo a ese punto.',
    },
    review: [
      [
        "¿Qué es la práctica de recuperación?",
        "Intentar recordar sin mirar el material",
        "Releer muchas veces",
        "Subrayar con colores",
        "Copiar apuntes",
      ],
      [
        "¿Qué pides para una explicación a tu medida?",
        "Que parta de algo que ya conoces",
        "Que use palabras largas",
        "Que sea la más corta posible",
        "Que no tenga ejemplos",
      ],
      {
        open: "¿Cómo usas al asistente sin que te haga la tarea?",
        expected: "Pidiéndole preguntas, pistas y correcciones sobre lo que tú intentaste primero.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Verificar datos y detectar errores": {
    opening:
      "Compartiste un dato en el grupo de la familia. Media hora después, tu prima manda la fuente real. No era cierto. Quince segundos de verificación te habrían salvado.",
    demo: [
      [
        "Texto con ocho afirmaciones subrayadas",
        "Separo lo que se puede comprobar de lo que es opinión. Empiezo por la que más daño haría si fuera falsa.",
      ],
      [
        "Fuente original abierta",
        "El enlace existe. Lo abro. Habla del tema, pero no dice esa cifra. Existir no es respaldar.",
      ],
    ],
    realCase:
      "Tres vecinos te cuentan el mismo chisme y los tres lo oyeron de doña Rosa. No tienes tres testigos: tienes a doña Rosa.",
    closing:
      "Separa, prioriza, abre la fuente y rehaz las cuentas. Lo que no se confirma se quita o se dice que no se confirmó.",
    mistakes: [
      ["Preguntarle al mismo asistente si está seguro", "Sal del chat a comprobar"],
      ["Conformarse con que el enlace abra", "Lee si de verdad dice eso"],
      ["Dejar pasar porcentajes que suman 110", "Rehaz los cálculos"],
    ],
    practices: [
      "Busca quién produjo el dato primero",
      "Anota la fecha de consulta",
      "Verifica más lo que más quieres creer",
    ],
    activity: {
      objective: "Verificar un texto generado y reescribirlo solo con lo comprobado.",
      minutes: 60,
      resources: ["Un asistente de IA", "Fuentes oficiales de tu ciudad o del DANE"],
      criteria: [
        "Subrayaste ocho afirmaciones",
        "Cinco tienen fuente externa y fecha",
        "El texto final solo usa lo confirmado",
      ],
      deliverable: "Tabla de verificación y texto corregido con fuentes.",
      feedback:
        '"Sin confirmar" es un resultado válido y honesto. Si no usaste esa categoría ni una vez, revisa si fuiste generoso.',
    },
    review: [
      [
        "¿Qué es una fuente primaria?",
        "La que produjo el dato originalmente",
        "La primera del buscador",
        "La más compartida",
        "La más larga",
      ],
      [
        "¿Qué haces con una cifra importante que no logras confirmar?",
        "La quito o aclaro que no está confirmada",
        "La publico igual",
        "La redondeo",
        'La atribuyo a "expertos"',
      ],
      {
        open: "¿Por qué empezar por la afirmación de mayor consecuencia?",
        expected: "Porque el tiempo es limitado y un error ahí hace más daño.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Privacidad: qué no compartir": {
    opening:
      "Imagina que lo que acabas de escribir en el chat aparece en un cartel frente a tu trabajo. ¿Te da igual? Perfecto. ¿Se te heló la espalda? Entonces no lo escribas.",
    demo: [
      [
        "Reclamo con nombre, cédula y dirección",
        "Cambio cada dato por una etiqueta: cliente, documento, barrio. La carta sale igual de buena y nadie quedó expuesto.",
      ],
      [
        'Texto sobre "el único dentista de la vereda"',
        "No dije el nombre y todos saben quién es. Anonimizar no es solo borrar nombres.",
      ],
    ],
    realCase:
      'Le cuentas al taxista que tu jefe es insoportable, sin decir quién es. Al bajarte te dice: "salúdeme a don Hernán". Los detalles también hablan.',
    closing:
      "Pide lo mismo sin exponer a nadie. Lo ajeno no te pertenece, la clave filtrada se cambia y la autoría se cuenta con honestidad.",
    mistakes: [
      ["Pegar el contrato de la empresa para resumirlo", "Usa solo herramientas autorizadas"],
      ["Borrar el chat y dar por resuelta una clave expuesta", "Cambia la clave de inmediato"],
      ["Quitar el nombre y dejar los detalles únicos", "Cambia también lugar, oficio y fechas"],
    ],
    practices: [
      "Usa etiquetas como [CLIENTE]",
      "Pregunta a alguien si puede adivinar de quién se trata",
      "Escribe una nota de transparencia",
    ],
    activity: {
      objective: "Anonimizar textos y cerrar tu guía de estudio con transparencia.",
      minutes: 120,
      resources: ["Tus actividades anteriores", "Alguien que intente adivinar"],
      criteria: [
        "Quien leyó no pudo deducir a la persona",
        "Las afirmaciones de la guía están verificadas",
        "La nota dice qué hizo la IA y qué hiciste tú",
      ],
      deliverable: "Tres textos anonimizados y la guía de estudio completa.",
      feedback:
        "La nota de transparencia no te quita mérito. Mira tu lista de decisiones: elegir, comprobar y corregir es el trabajo.",
    },
    review: [
      [
        "¿Qué es anonimizar?",
        "Quitar o cambiar lo que permita reconocer a la persona",
        "Traducir el texto",
        "Ponerle clave",
        "Borrar el chat",
      ],
      [
        "¿Cuál de estos datos nunca debe ir en un chat?",
        "Una contraseña",
        "Un título inventado",
        "Una receta",
        "Una pregunta de historia",
      ],
      {
        open: "¿Qué se hace si se compartió un dato ajeno por error?",
        expected:
          "Borrarlo donde se pueda, avisar a quien corresponda y tomar medidas para que no se repita.",
      },
    ],
    reviewMode: "con-ia",
  },
};

export default guides;
