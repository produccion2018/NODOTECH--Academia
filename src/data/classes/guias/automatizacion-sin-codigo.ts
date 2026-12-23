import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Tareas repetitivas y su costo de tiempo": {
    opening:
      "Copiar, pegar, copiar, pegar. Son solo diez minutos. Tres veces al día. Veinte días al mes. Haz la cuenta: son diez horas. Más de un día de trabajo, cada mes, copiando.",
    demo: [
      [
        "Tabla con minutos por veces",
        "No ordeno por lo que más me fastidia, sino por el total del mes. La ganadora no es la que yo pensaba.",
      ],
      [
        "Informe semanal con una pregunta al lado",
        "¿Quién lo lee? Nadie. No lo automatizo: lo elimino. La automatización más rápida es dejar de hacerlo.",
      ],
    ],
    realCase:
      "Imagina un puesto de arepas que anota pedidos en tres cuadernos. El problema no es la falta de un robot, es que sobran dos cuadernos.",
    closing:
      "Registra, calcula, elimina, simplifica y solo entonces automatiza. Escribe los pasos y también las excepciones.",
    mistakes: [
      ["Automatizar un proceso desordenado", "Ordénalo primero; si no, tendrás desorden veloz"],
      ["Calcular solo los minutos y olvidar los errores", "Suma también el tiempo de corregir"],
      [
        "Elegir la tarea más difícil para empezar",
        "Busca una frecuente, clara y con pocas excepciones",
      ],
    ],
    practices: [
      "Mide una semana real",
      "Escribe el proceso como si se lo entregaras a alguien nuevo",
      "Repite el cálculo un mes después",
    ],
    activity: {
      objective: "Encontrar la tarea que vale la pena automatizar con números propios.",
      minutes: 50,
      resources: ["Registro de cinco días", "Hoja de cálculo"],
      criteria: [
        "Cada tarea tiene total mensual",
        "Cada una está clasificada en las cuatro opciones",
        "La elegida tiene pasos y dos excepciones",
      ],
      deliverable: "Tabla, descripción del proceso y cálculo de recuperación.",
      feedback:
        "Si no marcaste ninguna para eliminar, vuelve a mirar. Casi siempre hay una que sobrevive por costumbre.",
    },
    review: [
      [
        "¿Qué se intenta antes de automatizar?",
        "Eliminar o simplificar la tarea",
        "Comprar un programa",
        "Contratar a alguien",
        "Pedir más tiempo",
      ],
      [
        "¿Qué hace buena a una tarea para automatizar?",
        "Reglas claras y mucha repetición",
        "Que sea única",
        "Que dependa del ánimo",
        "Que nadie la entienda",
      ],
      {
        open: "¿Cómo se calcula el tiempo de recuperación?",
        expected:
          "Se divide el tiempo invertido en construir el flujo entre el tiempo que ahorra cada mes.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Disparadores, acciones y datos": {
    opening:
      "Suena el timbre y tú abres la puerta. Acabas de ejecutar una automatización: un disparador, una acción y un dato, quién está afuera.",
    demo: [
      [
        "Frase con cuando, haz y con",
        "Cuando llega una inscripción, agrega una fila con nombre y grupo. Con eso ya dibujo tres cajas.",
      ],
      [
        "Caja con un dato en rojo",
        "Quiero saludar por el nombre, pero el correo que llega no lo trae. Mejor descubrirlo en papel que a las once de la noche.",
      ],
    ],
    realCase:
      'En un restaurante, el pedido dispara la cocina, y la comanda lleva los datos. Si el mesero olvida anotar "sin cebolla", el plato sale con cebolla. El cocinero no adivina.',
    closing: "Qué arranca, qué hace y con qué datos. Primero papel, después herramienta.",
    mistakes: [
      ["Dibujar solo las acciones", "Anota qué datos entran y salen de cada paso"],
      ["Revisar cada minuto cuando existe un aviso", "Prefiere el disparador por aviso"],
      ["Dar permiso total a la herramienta", "Autoriza solo lo que el flujo necesita"],
    ],
    practices: [
      "Escribe el flujo en una frase",
      "Trata teléfonos y códigos como texto",
      "Pide a otro que lea tu dibujo",
    ],
    activity: {
      objective: "Diseñar tres flujos completos antes de abrir una herramienta.",
      minutes: 45,
      resources: ["Papel y marcadores", "Alguien que revise tu dibujo"],
      criteria: [
        "Hay un flujo por cada tipo de disparador",
        "Cada caja dice qué recibe y qué entrega",
        "Los datos faltantes tienen solución",
      ],
      deliverable: "Tres dibujos y lista de permisos.",
      feedback:
        "Lo que tu compañero preguntó al ver el dibujo es el nombre que le falta a alguna caja.",
    },
    review: [
      [
        "¿Qué es un disparador?",
        "El evento que inicia el flujo",
        "El último paso",
        "Un error",
        "Una contraseña",
      ],
      ['"Todos los lunes a las 8" es un disparador por…', "Horario", "Aviso", "Revisión", "Acción"],
      {
        open: "¿Qué significa mapear datos?",
        expected: "Indicar qué dato de un paso va en qué campo del siguiente.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Primer flujo: formulario a hoja de cálculo": {
    opening:
      "Hoy sale el primero. En una hora, alguien va a llenar un formulario en su celular y tú vas a ver aparecer la fila sola. No es magia, pero la primera vez se siente así.",
    demo: [
      [
        "Formulario con lista en vez de texto",
        'Si dejo escribir, llegan "Mañana", "mañana" y "en la mñn". Con una lista llega una sola palabra.',
      ],
      [
        "Historial de una ejecución",
        "Abro la burbuja de cada paso y miro qué entró y qué salió. Aquí se encuentran nueve de cada diez problemas.",
      ],
    ],
    realCase:
      "En una rifa, si cada quien anota su número en el papelito que quiera, el sorteo es un caos. Con una planilla de casillas, no.",
    closing:
      "Preguntas cerradas, encabezados fijos, pruebas raras y activar. Si algo se pierde, el historial te dice dónde.",
    mistakes: [
      ["Olvidar activarlo", "Probarlo a mano no lo deja funcionando"],
      ["Cambiar encabezados después de conectar", "Vuelve a revisar el mapeo"],
      ['Probar solo con "Juan Pérez"', "Usa tildes, vacíos y textos largos"],
    ],
    practices: [
      "Agrega una columna Estado",
      "Usa datos ficticios",
      "Anota lo esperado antes de probar",
    ],
    activity: {
      objective: "Poner en marcha un flujo real entre un formulario y una hoja.",
      minutes: 75,
      resources: [
        "Cuenta gratuita de una herramienta de automatización",
        "Formulario y hoja de cálculo",
      ],
      criteria: [
        "Las cinco pruebas llegan bien",
        "Hay una pregunta de lista",
        "La respuesta del celular aparece en el historial",
      ],
      deliverable: "Tabla de pruebas y captura del historial.",
      feedback:
        "Mira la fila del campo vacío. ¿Corrió los demás datos de lugar? Si pasó, ya encontraste tu primer error interesante.",
    },
    review: [
      [
        "¿Qué te muestra el historial de ejecuciones?",
        "Los datos que entraron y salieron de cada paso",
        "Tus contraseñas",
        "El precio del plan",
        "Los usuarios conectados",
      ],
      [
        "¿Por qué probar dos envíos seguidos?",
        "Para ver que no se mezclen ni se pierdan",
        "Para gastar créditos",
        "Para probar el celular",
        "No hace falta",
      ],
      {
        open: "¿Qué diferencia hay entre probar un flujo y activarlo?",
        expected:
          "Probar lo ejecuta una vez a mano; activarlo hace que responda solo a cada evento.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Avisos por correo y condiciones": {
    opening:
      "El flujo manda un correo por cada inscripción. El lunes lo leíste. El martes también. El viernes creaste una carpeta para no verlos. Un aviso que nadie lee es ruido con horario.",
    demo: [
      [
        "Dos asuntos en la bandeja",
        '"Nueva notificación" y "Cupo lleno: Tatiana quedó en espera, grupo tarde". Con el segundo ya sé qué hacer sin abrirlo.',
      ],
      [
        "Rutas con una puerta de más",
        'Mañana, tarde y otra. Envío "noche" a propósito y cae en la tercera. Sin ella, se habría perdido sin decir nada.',
      ],
    ],
    realCase:
      "En una clínica, no todo suena con sirena. Hay cosas que van al timbre y cosas que van a la cartelera. Si todo sonara igual, nadie correría.",
    closing: "Asunto que dice qué hacer, rutas con salida por defecto y menos avisos pero mejores.",
    mistakes: [
      ["Comparar números guardados como texto", "Conviértelos antes"],
      ["No tener ruta por defecto", "Agrega una que te avise del caso raro"],
      ["Probar con correos de clientes", "Usa solo tu dirección"],
    ],
    practices: [
      "Termina el correo con el siguiente paso",
      "Junta lo que no es urgente en un resumen",
      "Revisa dos veces el destinatario",
    ],
    activity: {
      objective: "Enviar avisos útiles según las condiciones de cada caso.",
      minutes: 60,
      resources: ["Tu flujo anterior", "Alguien ajeno al proyecto"],
      criteria: [
        "Cada ruta fue probada, incluida la inesperada",
        "El asunto dice qué pasó",
        "Quien lo leyó supo qué hacer",
      ],
      deliverable: "Captura de las rutas, textos de los correos y tu regla de avisos.",
      feedback:
        'Si tu lector preguntó "¿y yo qué hago?", mueve la acción a la primera línea del correo.',
    },
    review: [
      [
        "¿Qué hace un filtro en un flujo?",
        "Deja pasar solo lo que cumple una condición",
        "Borra correos",
        "Ordena la hoja",
        "Cambia la clave",
      ],
      [
        "¿Qué debe decir un buen asunto de aviso?",
        "Qué pasó y sobre qué caso",
        '"Importante"',
        "La fecha solamente",
        "El nombre de la herramienta",
      ],
      {
        open: "¿Cómo decides si algo se avisa al instante?",
        expected:
          "Si alguien debe actuar pronto y la demora causa un problema; lo demás va en un resumen.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Pruebas y manejo de errores": {
    opening:
      "El flujo lleva tres semanas perfecto. El jueves alguien renombra una columna. El lunes descubres cuarenta inscripciones perdidas. Hoy hacemos que te enteres el jueves.",
    demo: [
      [
        "Conexión desactivada a propósito",
        "Lo rompo yo, con calma, un martes. Miro qué error sale y si el aviso llega. Llegó. Ahora confío.",
      ],
      [
        "Búsqueda antes de crear",
        "Primero pregunto si ese envío ya existe. Si existe, lo actualizo. Reintentar ya no me duplica a nadie.",
      ],
    ],
    realCase:
      "Los simulacros de evacuación se hacen un día de sol. Nadie quiere descubrir que la puerta estaba cerrada el día del temblor.",
    closing:
      "Rompe tú primero. Datos, permisos o temporales: cada error pide algo distinto. Y ten un plan manual de cuatro líneas.",
    mistakes: [
      ["Reintentar un correo mal escrito", "Reintentar no arregla datos; mándalo a revisión"],
      ["Reintentar sin buscar duplicados", "Comprueba primero con un identificador"],
      ["Confiar en que alguien notará el silencio", "Compara cantidades cada semana"],
    ],
    practices: [
      "Escribe el resultado esperado antes",
      "Provoca la falla del aviso",
      "Cuenta respuestas contra filas",
    ],
    activity: {
      objective: "Encontrar y corregir fallas antes de que las encuentre la realidad.",
      minutes: 75,
      resources: ["Tu flujo", "Hoja de casos de prueba"],
      criteria: [
        "Diez casos con esperado y obtenido",
        "Corregiste tres",
        "El aviso de falla llegó de verdad",
      ],
      deliverable: "Tabla de casos y plan manual.",
      feedback:
        "Si tus diez casos pasaron a la primera, fueron amables. Pídele a alguien que invente el número once.",
    },
    review: [
      [
        "El servicio está caído y vuelve en diez minutos. ¿Qué clase de error es?",
        "Temporal",
        "De datos",
        "De permiso",
        "De diseño",
      ],
      [
        "¿Para qué sirve un plan manual?",
        "Para seguir atendiendo mientras el flujo está dañado",
        "Para no automatizar",
        "Para despedir gente",
        "Para ahorrar créditos",
      ],
      {
        open: "¿Cómo detectas que se perdieron registros sin ningún aviso?",
        expected:
          "Comparando cada cierto tiempo cuántas respuestas entraron con cuántas filas hay.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Documentar el flujo para otras personas": {
    opening:
      "Te vas de vacaciones. El flujo falla el miércoles. Te llaman a la playa. ¿Quieres evitarlo? Una página. Eso es todo lo que hace falta.",
    demo: [
      [
        "Pasos llamados HTTP 3 y Router 2",
        'Los renombro: "Buscar si ya existe", "Separar por grupo". El mismo flujo ahora se lee como una receta.',
      ],
      [
        "Compañera siguiendo la ficha sin mí",
        "Me quedo callado y anoto dónde se detiene. Cada pausa es una línea que faltaba.",
      ],
    ],
    realCase:
      'La receta de tu abuela dice "harina, la que pida". Ella sabía cuánta. Tú no. Documentar es escribir cuánta.',
    closing:
      "Qué hace, quién responde, qué conecta, qué puede fallar, cómo se pausa y qué cambió. Y la prueba es que otro pueda.",
    mistakes: [
      ["Copiar claves en la ficha", "Escribe dónde están guardadas"],
      ["Documentar al final, de memoria", "Hazlo mientras construyes"],
      ["Notas que repiten lo evidente", "Explica por qué tomaste esa decisión"],
    ],
    practices: [
      "Fecha cada cambio",
      "Tapa datos personales en las capturas",
      "Enlaza la ficha desde el propio flujo",
    ],
    activity: {
      objective: "Entregar un flujo que otra persona pueda entender y modificar.",
      minutes: 60,
      resources: ["Tu flujo", "Una persona que no lo conozca"],
      criteria: [
        "La ficha cabe en una página",
        "Todos los pasos tienen nombre claro",
        "Alguien agregó una opción sin ayuda",
      ],
      deliverable: "Ficha inicial, ficha corregida y lista de dudas.",
      feedback: "Compara tus dos versiones. Lo que agregaste en la segunda es lo que creías obvio.",
    },
    review: [
      [
        "¿Qué responde el registro de cambios?",
        "Qué se modificó, cuándo y por qué",
        "Cuántos usuarios hay",
        "Cuánto cuesta",
        "Qué clave se usa",
      ],
      [
        "¿Cuándo está lista la documentación?",
        "Cuando otra persona logra usarla sola",
        "Cuando tiene diez páginas",
        "Cuando la firma el jefe",
        "Cuando tiene capturas",
      ],
      {
        open: "¿Qué nota conviene dejar dentro de un flujo?",
        expected: "La razón de una decisión que no se ve, por ejemplo por qué se espera un minuto.",
      },
    ],
    reviewMode: "con-ia",
  },
  "Permisos y datos personales": {
    opening:
      'Tu formulario del taller de cocina pide cédula, dirección y fecha de nacimiento. Alguien comparte la hoja con "cualquiera que tenga el enlace". Ya sabes cómo sigue esta historia.',
    demo: [
      [
        'Preguntas con una columna "para qué"',
        "Dirección: no sé. La quito. Fecha de nacimiento: solo necesito saber si es mayor de edad. Cambio la pregunta.",
      ],
      [
        "Permisos de la hoja",
        "Quito el enlace abierto y agrego a tres personas. La profesora solo ve; no necesita borrar.",
      ],
    ],
    realCase:
      "Si un vecino te deja las llaves para regar las matas, no le sacas copia ni invitas gente. Los datos son esas llaves.",
    closing:
      "Pide menos, explica para qué, limita quién ve y borra a tiempo. Con esto entregas un flujo útil y decente.",
    mistakes: [
      ["Marcar de antemano la casilla de aceptación", "La persona debe marcarla"],
      ["Usar los datos para algo distinto", "Pide otra autorización"],
      ["Borrar de la hoja y olvidar el historial", "La herramienta también conserva copias"],
    ],
    practices: [
      "Una razón por cada pregunta",
      "Revisa accesos cuando alguien sale del grupo",
      "Pon fecha de borrado",
    ],
    activity: {
      objective: "Cerrar el proyecto con datos mínimos, accesos claros y una demostración.",
      minutes: 120,
      resources: ["Tu flujo, ficha y pruebas", "Guía de la SIC sobre datos personales"],
      criteria: [
        "Cada pregunta tiene motivo",
        "La tabla de accesos incluye a la herramienta",
        "La demostración muestra una falla resuelta",
      ],
      deliverable: "Proyecto completo y demostración de tres minutos.",
      feedback:
        "Vuelve a tu cálculo de horas de la primera clase. Ponle al lado el tiempo real que tomó construirlo y di con honestidad si valió la pena.",
    },
    review: [
      [
        "¿Qué es recoger el mínimo de datos?",
        "Pedir solo lo necesario para el propósito informado",
        "Pedir todo una sola vez",
        "No pedir nada nunca",
        "Pedirlo por teléfono",
      ],
      [
        "¿Qué permiso le das a quien solo consulta la hoja?",
        "Lector",
        "Editor",
        "Propietario",
        "Enlace público",
      ],
      {
        open: "¿Qué debe explicar el texto de autorización?",
        expected:
          "Quién recoge los datos, para qué, cuánto tiempo y cómo pedir que se corrijan o eliminen.",
      },
    ],
    reviewMode: "con-ia",
  },
};

export default guides;
