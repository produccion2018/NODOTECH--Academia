import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Cómo funciona un computador": {
    opening:
      '"El computador está lento." ¿Le compras memoria, un disco o uno nuevo? Quien no mide, gasta. Hoy vas a preguntarle al equipo dónde le duele.',
    demo: [
      [
        "Administrador de tareas con la memoria casi llena",
        "El procesador está descansando y la memoria al tope. Cierro dos programas y todo respira. No era la CPU.",
      ],
      [
        "Viaje de un documento",
        "Del disco a la memoria, de la memoria al procesador y de vuelta. Si se va la luz antes de guardar, lo de la memoria se pierde.",
      ],
    ],
    realCase:
      "En una cocina, la nevera es el disco, el mesón es la memoria y el cocinero es el procesador. Un mesón pequeño hace esperar al mejor cocinero.",
    closing:
      "CPU, RAM, disco y red. Mide cada uno, decide con el dato y anota qué equipo tienes: sin inventario no hay seguridad.",
    mistakes: [
      ["Confundir memoria con almacenamiento", "La RAM se vacía al apagar; el disco no"],
      ["Terminar procesos al azar", "Averigua primero para qué sirve"],
      ["Comprar antes de medir", "Registra uso en reposo y con trabajo normal"],
    ],
    practices: [
      "Compara siempre dos momentos",
      "Guarda la ficha de cada equipo",
      "Divide megabits entre ocho para estimar descargas",
    ],
    activity: {
      objective: "Diagnosticar dos equipos con medidas y proponer una mejora justificada.",
      minutes: 60,
      resources: ["Dos equipos autorizados", "Administrador de tareas o equivalente"],
      criteria: [
        "Hay medidas en reposo y en uso",
        "Explicas tres procesos",
        "La mejora responde al recurso que se agota",
      ],
      deliverable: "Dos fichas sin números de serie ni datos personales.",
      feedback:
        "Si propusiste más RAM, señala el número que lo prueba. Si no lo hay, tu mejora es una corazonada.",
    },
    review: [
      [
        "¿Qué hace la CPU?",
        "Ejecuta las instrucciones de los programas",
        "Guarda archivos para siempre",
        "Emite la señal wifi",
        "Enfría el equipo",
      ],
      [
        "¿Qué ventaja tiene un SSD frente a un disco mecánico?",
        "Lee y escribe mucho más rápido",
        "Tiene más megabits",
        "No necesita copias",
        "No usa energía",
      ],
      {
        open: "¿Para qué necesita seguridad un inventario de equipos?",
        expected: "Para saber qué hay que proteger, actualizar y revisar cuando aparece una falla.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Qué hace un sistema operativo": {
    opening:
      "Le prestas el computador a un primo para una tarea y vuelve con tres barras nuevas en el navegador. No es que sea experto. Es que tu cuenta podía hacer de todo, y él también.",
    demo: [
      [
        "Cuenta estándar intentando instalar",
        "Aparece la ventana que pide permiso. Esa molestia de dos segundos es la que detiene a un programa que llegó escondido.",
      ],
      [
        "Tabla de grupos y carpetas",
        "Doy permiso al grupo contabilidad, no a Marta. Cuando Marta cambie de área, muevo a Marta, no reviso cuarenta carpetas.",
      ],
    ],
    realCase:
      "El que barre el banco tiene llave de la puerta, no de la bóveda. No es desconfianza, es que no la necesita para barrer.",
    closing:
      "El sistema reparte recursos y decide quién puede qué. Cuenta estándar para el día, administradora para lo puntual, y mínimo privilegio.",
    mistakes: [
      ["Trabajar siempre como administrador", "Crea una cuenta estándar para el diario"],
      ["Dar permisos persona por persona", "Usa grupos"],
      ["Dejar accesos de quien ya cambió de cargo", "Revísalos en cada cambio"],
    ],
    practices: [
      "Lee la ventana de permiso antes de aceptar",
      "Revisa las cuentas cada trimestre",
      "Anota la fecha de fin de soporte",
    ],
    activity: {
      objective: "Revisar cuentas y permisos aplicando el mínimo privilegio.",
      minutes: 70,
      resources: ["Tu equipo o uno autorizado"],
      criteria: [
        "Identificas las cuentas administradoras",
        "La tabla cubre tres grupos y cuatro carpetas",
        "Propones retirar un acceso con motivo",
      ],
      deliverable: "Tabla de permisos y hallazgos.",
      feedback:
        "Tras dos días con cuenta estándar, ¿cuántas veces te pidió permiso? Suele sorprender lo poco que hace falta ser administrador.",
    },
    review: [
      [
        "¿Qué es un proceso?",
        "Un programa en ejecución",
        "Un archivo comprimido",
        "Un usuario",
        "Un cable",
      ],
      [
        "¿Qué cuenta conviene para el uso diario?",
        "Una estándar",
        "La administradora",
        "La de invitado sin clave",
        "Una compartida",
      ],
      {
        open: "¿Qué riesgo tiene un sistema sin soporte?",
        expected: "Las fallas nuevas quedan sin corregir y cualquiera puede aprovecharlas.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Asegurar un equipo con Windows": {
    opening:
      "Se te queda el portátil en un taxi. ¿Pierdes un equipo o pierdes un equipo y todos los datos de tus clientes? La respuesta se decide hoy, no en el taxi.",
    demo: [
      [
        "Estado del cifrado del disco",
        "Consulto, veo que está activo y busco dónde quedó la clave de recuperación. No la muestro: solo confirmo que existe y que no está en el mismo equipo.",
      ],
      [
        "Un archivo llamado factura.pdf.exe",
        "Con las extensiones ocultas parecía un PDF. Las muestro y se le cae el disfraz.",
      ],
    ],
    realCase:
      "Antes de volar, un piloto con veinte años de experiencia sigue leyendo la lista. No porque olvide, sino porque un día cualquiera olvidaría.",
    closing:
      "Una línea base es una lista corta, aplicada y comprobada. Cada excepción con razón, responsable y fecha.",
    mistakes: [
      ["Guardar la clave de recuperación en el mismo disco", "Guárdala aparte"],
      ["Cambiar ajustes sin copia previa", "Haz la copia primero"],
      ["Marcar un punto como listo sin comprobarlo", "Verifica después de reiniciar"],
    ],
    practices: [
      "Registra el estado antes y después",
      "Quita lo que no se usa",
      "Vuelve a revisar cada tres meses",
    ],
    activity: {
      objective: "Aplicar y verificar una lista de configuración segura.",
      minutes: 90,
      resources: ["Tu equipo", "Copia de seguridad reciente"],
      criteria: [
        "Los doce puntos tienen antes y después",
        "La clave de recuperación está ubicada y no se muestra",
        "Hay una excepción justificada",
      ],
      deliverable: "Lista fechada con excepción y próxima revisión.",
      feedback:
        "Una excepción sin fecha se vuelve permanente. Si la tuya no la tiene, agrégala ahora.",
    },
    review: [
      [
        "¿Qué es una línea base de seguridad?",
        "Un conjunto mínimo de ajustes que todo equipo debe cumplir",
        "Un cable de red",
        "La primera clave",
        "Un antivirus",
      ],
      [
        "¿Qué hace BitLocker?",
        "Cifra el disco",
        "Bloquea páginas",
        "Actualiza programas",
        "Mide la batería",
      ],
      {
        open: "¿Qué datos debe tener una excepción a la configuración?",
        expected: "El motivo, quién responde, la medida que compensa y la fecha en que se revisa.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Primeros pasos en Linux": {
    opening:
      "Una pantalla negra, un cursor que titila y ningún botón. Asusta. En una hora le vas a hacer tres preguntas a un archivo de mil líneas y te va a contestar en un segundo.",
    demo: [
      [
        "Registro filtrado con grep y contado",
        "Pido las líneas que dicen fallo, las cuento y busco la dirección que más se repite. Sin abrir el archivo.",
      ],
      [
        "ls -l con permisos señalados",
        "Tres grupos de tres letras: dueño, grupo y los demás. Cambio a 600 y solo yo lo leo.",
      ],
    ],
    realCase:
      'Es como pedirle a un bibliotecario "los libros de historia, ordenados por año, solo los tres primeros". Cada barra vertical le pasa la pila al siguiente.',
    closing:
      "Muévete, mira, filtra y une comandos pequeños. No pegues con sudo lo que no entiendes y olvida el 777.",
    mistakes: [
      ["Usar chmod 777 para que funcione", "Da solo el permiso que falta"],
      ["Ejecutar rm sin mirar la ruta", "Haz ls primero con la misma ruta"],
      ["Vivir como root", "Usa tu cuenta y sudo cuando haga falta"],
    ],
    practices: [
      "Lee man antes de probar una opción",
      "Usa el tabulador para completar",
      "Guarda los comandos con comentarios",
    ],
    activity: {
      objective: "Investigar un registro y administrar permisos desde la terminal.",
      minutes: 80,
      resources: ["Máquina virtual o WSL"],
      criteria: [
        "Las tres preguntas tienen comando y respuesta",
        "Explicas 600 y 644",
        "Resolviste el permiso denegado sin 777",
      ],
      deliverable: "Archivo de comandos comentados y una captura.",
      feedback:
        "Un mismo resultado se logra de varias formas. La mejor es la que puedas explicar dentro de un mes.",
    },
    review: [
      ["¿Qué comando muestra en qué carpeta estás?", "pwd", "cd", "ls", "who"],
      [
        '¿Qué hace grep "fallo" registro.log?',
        "Muestra las líneas que contienen esa palabra",
        "Borra el archivo",
        "Lo renombra",
        "Lo comprime",
      ],
      {
        open: "¿Qué hace sudo?",
        expected:
          "Ejecuta un comando con permisos de administrador, por eso se usa solo cuando se entiende lo que hará.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "TCP/IP: capas, puertos y paquetes": {
    opening:
      "Tu computador tiene ahora mismo decenas de conversaciones abiertas. ¿Con quién? Hoy vas a mirar la lista y a reconocer a cada invitado.",
    demo: [
      [
        "Listado de puertos en escucha de mi equipo",
        "Uno dice 127.0.0.1: solo yo puedo entrar. Otro dice 0.0.0.0: cualquiera de mi red. Averiguo qué programa es el segundo.",
      ],
      [
        "Saludo de TCP en tres pasos",
        "¿Me oyes? Te oigo, ¿y tú? Te oigo. Recién ahí empieza la conversación. UDP no saluda: habla.",
      ],
    ],
    realCase:
      "Un edificio tiene una dirección y muchos apartamentos. La IP te lleva a la portería; el puerto, a la puerta. El 443 es la que casi siempre está abierta.",
    closing:
      "Cuatro capas, dos formas de transportar y puertos con nombre. Lo que escucha y no conoces, se investiga.",
    mistakes: [
      ["Cerrar un puerto sin saber quién lo usa", "Identifica el programa primero"],
      ['Pensar que UDP es "malo"', "Es adecuado cuando importa más la rapidez que repetir"],
      ["Creer que HTTPS oculta con quién hablas", "Protege el contenido, no todo el sobre"],
    ],
    practices: [
      "Escucha solo en local lo que no compartes",
      "Diagnostica por capas, de abajo hacia arriba",
      "Revisa la lista de puertos cada mes",
    ],
    activity: {
      objective: "Reconocer los servicios que tu equipo expone.",
      minutes: 70,
      resources: ["Tu equipo", "Herramientas del navegador"],
      criteria: [
        "Cinco puertos tienen programa identificado",
        "Cada uno está clasificado como local o de red",
        "Los tres casos señalan la capa",
      ],
      deliverable: "Dibujo, tabla y casos resueltos.",
      feedback:
        "Si encontraste un programa que no recordabas haber instalado, esa línea justificó toda la actividad.",
    },
    review: [
      [
        "¿Qué garantiza TCP que UDP no?",
        "Entrega ordenada y con confirmación",
        "Cifrado",
        "Anonimato",
        "Más velocidad siempre",
      ],
      [
        "¿Qué identifica un puerto?",
        "Un servicio o programa dentro de un equipo",
        "Una ciudad",
        "Un cable físico",
        "Un usuario",
      ],
      {
        open: "¿Qué diferencia hay entre escuchar en 127.0.0.1 y en 0.0.0.0?",
        expected:
          "En el primero solo se conecta el mismo equipo; en el segundo, cualquiera que llegue por la red.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Cortafuegos y segmentación": {
    opening:
      "La cámara barata del pasillo tiene una falla conocida. Eso es malo. Lo grave es que está en la misma red que la contabilidad.",
    demo: [
      [
        "Plano con tres zonas y flechas",
        "Dibujo solo las flechas que necesito. De invitados a trabajo no hay ninguna. Lo que no se dibuja, no pasa.",
      ],
      [
        "Reglas leídas de arriba abajo",
        'Pongo "permitir todo" de primera y el resto sobra. La bajo, dejo "denegar todo" al final y vuelvo a probar.',
      ],
    ],
    realCase:
      "Un barco tiene compartimentos estancos. Si se abre un hueco, se inunda uno. Sin divisiones, un hueco pequeño hunde el barco entero.",
    closing:
      "Permitir lo necesario, negar lo demás, separar por riesgo y probar ambos lados: lo que debe pasar y lo que no.",
    mistakes: [
      ["Escribir reglas sin motivo ni fecha", "Nadie se atreverá a borrarlas"],
      ["Olvidar permitir DNS", "La red parecerá caída"],
      ["Abrir el escritorio remoto a internet", "Usa VPN con segundo factor"],
    ],
    practices: [
      "Ordena de lo específico a lo general",
      "Prueba también lo prohibido",
      "Revisa las reglas cada seis meses",
    ],
    activity: {
      objective: "Diseñar zonas y reglas, y demostrar que funcionan.",
      minutes: 80,
      resources: ["Papel o herramienta de diagramas", "Tu router, si lo permite"],
      criteria: [
        "Zonas y comunicaciones están justificadas",
        "Máximo diez reglas en orden",
        "Hay dos pruebas permitidas y tres prohibidas",
      ],
      deliverable: "Plano, tabla de reglas y resultados.",
      feedback:
        "Tapa la columna de motivos y pide a alguien que adivine para qué es cada regla. Donde no pueda, el nombre no ayuda.",
    },
    review: [
      [
        "¿Qué hace un cortafuegos?",
        "Permite o bloquea conexiones según reglas",
        "Apaga incendios",
        "Cifra discos",
        "Acelera el wifi",
      ],
      [
        "¿Qué busca la segmentación?",
        "Que un problema no se extienda a toda la red",
        "Que haya más cables",
        "Que todos vean todo",
        "Que se use menos IP",
      ],
      {
        open: "¿Por qué se termina con una regla que niega todo?",
        expected:
          "Para que cualquier conexión que nadie pensó quede bloqueada en lugar de permitida.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Cifrado y datos personales": {
    opening:
      "Un formulario para participar en una rifa pide cédula, estado civil, grupo sanguíneo y religión. ¿Para una rifa? Lo más seguro que puedes hacer con un dato es no pedirlo.",
    demo: [
      [
        "Un byte alterado en un contenido cifrado",
        "Intento abrirlo y falla. No me muestra algo parecido: me avisa que lo tocaron. Eso es cifrado con autenticación.",
      ],
      [
        "Cédulas convertidas a huella",
        "Parece anónimo. Pero las cédulas son números conocidos: pruebo todos y encuentro cuál es. Una huella no es un disfraz.",
      ],
    ],
    realCase:
      "Cifrar es guardar algo en una caja con llave. Sacar una huella es tomarle la impresión digital. De la caja recuperas el objeto; de la impresión, no.",
    closing:
      "Pide menos, clasifica, cifra lo que debes recuperar, usa huella para comprobar y borra a tiempo. La ley colombiana pide autorización y finalidad.",
    mistakes: [
      ["Enviar el archivo y la clave por el mismo canal", "Manda la clave por otro medio"],
      ["Llamar anónimo a un dato con huella", "Sigue siendo personal si se puede relacionar"],
      ['Guardar "por si acaso"', "Define cuándo se elimina"],
    ],
    practices: [
      "Pregunta para qué sirve cada campo",
      "Usa librerías conocidas, no cifrados propios",
      "Escribe la autorización en lenguaje claro",
    ],
    activity: {
      objective: "Mejorar un formulario y proteger los datos que sí se necesitan.",
      minutes: 80,
      resources: ["Un formulario en blanco", "Node.js para el ejemplo"],
      criteria: [
        "Cada campo tiene finalidad y clasificación",
        "Eliminaste o cambiaste dos",
        "Explicas qué pasó al alterar el byte",
      ],
      deliverable: "Formulario mejorado, dibujo del recorrido y explicación.",
      feedback:
        'Lee tu autorización a alguien mayor de tu casa. Si te pregunta "¿y eso para qué?", la finalidad no quedó clara.',
    },
    review: [
      [
        "¿Qué diferencia al cifrado de una huella o hash?",
        "El cifrado se puede revertir con la clave; la huella no",
        "La huella es más larga",
        "El cifrado no usa clave",
        "No hay diferencia",
      ],
      [
        "¿Cuál es un dato sensible según la ley colombiana?",
        "El estado de salud",
        "El nombre de una empresa",
        "El precio de un producto",
        "La hora del evento",
      ],
      {
        open: "¿Qué es la finalidad en el tratamiento de datos?",
        expected:
          "El motivo concreto e informado por el que se piden, y al que se debe limitar su uso.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Gestión de vulnerabilidades": {
    opening:
      "El reporte trae 312 fallas y tu equipo son dos personas. Si empiezas por la primera de la lista, vas a perder. ¿Cuál va primero?",
    demo: [
      [
        "Dos fallas en la balanza",
        "Una tiene 9,8 y está en un equipo apagado. La otra 7,5 y la están usando hoy contra sitios como el mío. Empiezo por la segunda.",
      ],
      [
        "Cierre con evidencia",
        'No escribo "listo". Pego la versión nueva y el resultado del segundo análisis. Recién ahí la cierro.',
      ],
    ],
    realCase:
      "En urgencias no atienden por orden de llegada ni por quién grita más. Miran quién corre más peligro. Tu lista de fallas necesita el mismo triage.",
    closing:
      "Inventario, prioridad por riesgo real, responsable, plazo, medida temporal y comprobación. Sin comprobación no hay cierre.",
    mistakes: [
      ["Ordenar solo por la nota de gravedad", "Suma exposición, explotación y datos"],
      ['Dejar "pendiente de parche" sin nada más', "Aplica una medida temporal"],
      ["Cerrar porque se instaló", "Verifica con un nuevo análisis"],
    ],
    practices: [
      "Empieza por lo expuesto a internet",
      "Pon fecha y nombre a cada corrección",
      "Suscríbete a los avisos de tus proveedores",
    ],
    activity: {
      objective: "Priorizar fallas y demostrar que dos quedaron corregidas.",
      minutes: 90,
      resources: ["Inventario propio o ficticio", "Avisos oficiales de los fabricantes"],
      criteria: [
        "Cinco fallas priorizadas con cuatro criterios",
        "Cada una tiene medida temporal",
        "Dos correcciones verificadas",
      ],
      deliverable: "Plan de corrección con evidencias.",
      feedback:
        "Si tu orden final es idéntico al de la gravedad, revisa: probablemente no miraste qué equipo está expuesto.",
    },
    review: [
      [
        "¿Qué es una vulnerabilidad?",
        "Una debilidad que podría ser aprovechada",
        "Un ataque en curso",
        "Un virus",
        "Un usuario",
      ],
      [
        "¿Qué mide CVSS?",
        "La gravedad técnica de una falla",
        "El precio de arreglarla",
        "El número de equipos",
        "La velocidad del ataque",
      ],
      {
        open: "¿Qué es una medida temporal o compensatoria?",
        expected:
          "Una acción que reduce el riesgo mientras llega la corrección definitiva, como restringir el acceso.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Laboratorio propio y ética": {
    opening:
      "Tienes curiosidad y las herramientas están a un clic. La diferencia entre una carrera y una denuncia es una hoja firmada. Hoy construyes un lugar donde sí puedes equivocarte.",
    demo: [
      [
        "Red interna entre dos máquinas virtuales",
        "Intento salir a internet desde la vulnerable y no puede. Eso es lo que quiero ver. Tomo la captura.",
      ],
      [
        "Alcance escrito",
        "Qué, cuándo, quién autoriza y qué está prohibido. Lo firmo aunque el laboratorio sea mío, para que se vuelva costumbre.",
      ],
    ],
    realCase:
      "Un cerrajero practica con chapas que compró, no con las del vecindario. Y cuando va a una casa, pide que el dueño esté presente.",
    closing:
      "Laboratorio aislado, permiso escrito, método y un informe que ayude a corregir. Encontrar no es el logro; que quede arreglado, sí.",
    mistakes: [
      ["Usar modo puente con una máquina vulnerable", "Usa red interna o solo anfitrión"],
      ['"Solo miré" en un sistema ajeno', "Entrar sin permiso ya es un delito"],
      ["Publicar un hallazgo antes de avisar", "Informa en privado y da tiempo de corregir"],
    ],
    practices: [
      "Toma una instantánea antes de cada prueba",
      "Anota hora y comando",
      "Escribe la corrección junto al hallazgo",
    ],
    activity: {
      objective: "Practicar en un entorno propio y comunicar un hallazgo con responsabilidad.",
      minutes: 150,
      resources: ["Programa de virtualización", "Aplicación de práctica local"],
      criteria: [
        "La captura demuestra el aislamiento",
        "El alcance dice qué está prohibido",
        "La corrección se verificó",
      ],
      deliverable: "Alcance, informe de una página y reflexión.",
      feedback:
        'En tu reflexión sobre el colegio, revisa los verbos. "Avisar" y "no seguir mirando" van bien; "comprobar hasta dónde llega", no.',
    },
    review: [
      [
        "¿Qué debe existir antes de probar la seguridad de un sistema ajeno?",
        "Autorización escrita con alcance",
        "Un permiso verbal",
        "Buena intención",
        "Una herramienta actualizada",
      ],
      [
        "¿Qué es una máquina virtual?",
        "Un equipo simulado por programa dentro de otro",
        "Un robot",
        "Una página web",
        "Un disco externo",
      ],
      {
        open: "¿Qué incluye un informe responsable?",
        expected: "Qué se encontró, su riesgo, cómo se reproduce sin daño y cómo se corrige.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Respuesta a incidentes": {
    opening:
      "Lunes, 7:40. Una compañera dice que su correo está enviando facturas falsas a los clientes. Todos te miran. ¿Quién llama a quién? Si la respuesta se inventa ahí, ya van tarde.",
    demo: [
      [
        "Hoja de la primera hora",
        "Contener, registrar, avisar. Tres columnas con nombres y teléfonos. Está impresa, porque el correo es justo lo que falló.",
      ],
      [
        "Línea de tiempo en el tablero",
        "Anoto hora, hecho y fuente. A la media hora se ve claro: el síntoma fue el lunes, la causa fue el jueves.",
      ],
    ],
    realCase:
      "Los bomberos no se conocen en el incendio. Entrenan juntos, saben quién lleva la manguera y luego se reúnen a hablar de lo que salió mal.",
    closing:
      "Prepararse, contener, eliminar la causa, recuperar y aprender. Sin buscar culpables, porque quien teme no avisa.",
    summary: [
      "Un incidente se atiende con un plan escrito de antemano.",
      "El orden es contener, eliminar la causa, recuperar y aprender.",
      "La evidencia se conserva y se avisa a quien corresponde.",
    ],
    mistakes: [
      ["Reinstalar antes de guardar evidencia", "Documenta y conserva primero"],
      ["Volver a producción sin cambiar la clave robada", "Elimina la causa, no solo el síntoma"],
      ["Avisar a los afectados con excusas", "Di qué pasó, qué datos y qué deben hacer"],
    ],
    practices: [
      "Ten contactos fuera del correo",
      "Nombra a una sola persona que coordine",
      "Termina con tres mejoras con responsable",
    ],
    activity: {
      objective: "Preparar y ensayar un plan de respuesta, base de tu proyecto final.",
      minutes: 180,
      resources: ["Tres personas", "Tus trabajos anteriores de la carrera"],
      criteria: [
        "La primera hora cabe en una página",
        "La línea de tiempo separa síntoma y causa",
        "El aviso se entiende sin términos técnicos",
      ],
      deliverable: "Plan, línea de tiempo, aviso, mejoras y paquete del proyecto final.",
      feedback:
        'Repasa el simulacro: ¿cuánto pasó antes de que alguien dijera "yo coordino"? Ese silencio se arregla en el papel.',
    },
    review: [
      [
        "¿Cuál es la primera meta durante un incidente?",
        "Contener el daño",
        "Buscar culpables",
        "Publicar en redes",
        "Comprar equipos",
      ],
      [
        "¿Qué se hace en la reunión posterior?",
        "Identificar mejoras con responsable y fecha",
        "Castigar",
        "Borrar registros",
        "Cambiar de proveedor siempre",
      ],
      {
        open: "¿Qué diferencia hay entre síntoma y causa?",
        expected:
          "El síntoma es lo que se ve, como correos falsos; la causa es lo que lo permitió, como una clave robada.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Seguridad web desde la defensa": {
    opening:
      "Escondiste el botón Eliminar. La interfaz se ve perfecta. Pero la puerta que ese botón abría sigue ahí, sin llave, para quien sepa la dirección.",
    demo: [
      [
        "Mi aplicación local pidiendo un registro ajeno",
        "Escribo la prueba: entro como Ana y pido lo de Beto. Antes respondía. Ahora se niega, y la prueba queda para siempre.",
      ],
      [
        "Comentario con etiqueta en negrita",
        "Lo guardo y lo muestro. Se ven los signos, no la negrita. Es texto y como texto se queda.",
      ],
    ],
    realCase:
      "En una obra, el ingeniero de seguridad no tumba el andamio para demostrar que está flojo. Lo revisa, lo marca y pide el tornillo. Defender es eso.",
    closing:
      "Desconfía de lo que llega, comprueba permisos en el servidor, separa datos de instrucciones y muestra texto como texto. Solo en lo tuyo.",
    summary: [
      "Todo lo que llega del navegador se valida en el servidor.",
      "El permiso se comprueba en cada registro, no solo al entrar.",
      "Solo se prueba en sistemas propios o con permiso escrito.",
    ],
    mistakes: [
      ["Confiar en controles que viven en el navegador", "Repítelos en el servidor"],
      ['Probar en un sitio ajeno "para ver"', "Usa tu copia local o una de práctica"],
      ["Mostrar errores técnicos al público", "Mensaje simple afuera, detalle en el registro"],
    ],
    practices: [
      "Convierte cada falla corregida en una prueba automática",
      "Dibuja por dónde entran datos",
      "Usa el Top Ten de OWASP como lista de repaso",
    ],
    activity: {
      objective:
        "Revisar tu aplicación como defensor y dejar pruebas que eviten el regreso de las fallas.",
      minutes: 100,
      resources: ["Un proyecto propio en local", "OWASP Top Ten"],
      criteria: [
        "El dibujo marca lo que se comprueba en el servidor",
        "Hay una prueba de acceso ajeno",
        "Cada hallazgo tiene riesgo, corrección y evidencia",
      ],
      deliverable: "Informe con hallazgos, correcciones y pruebas.",
      feedback:
        "Mira tu dibujo: toda flecha de entrada sin marca es trabajo pendiente. Si no hay ninguna, busca archivos subidos y cabeceras.",
    },
    review: [
      [
        "¿Qué es OWASP?",
        "Una organización que publica guías abiertas de seguridad de aplicaciones",
        "Un antivirus",
        "Un navegador",
        "Una ley colombiana",
      ],
      [
        "¿Qué convierte una corrección en algo duradero?",
        "Una prueba automática que falle si el problema vuelve",
        "Un comentario en el código",
        "Un correo al equipo",
        "Un botón oculto",
      ],
      {
        open: "¿Qué quiere decir que todo lo que llega es desconocido?",
        expected:
          "Que ningún dato de una petición se da por cierto hasta comprobarlo en el servidor.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Usuarios y permisos: cada quien con su llave": {
    opening:
      '"La clave es admin123, está en el papelito." Todos entran, todos pueden borrar todo y, cuando algo desaparece, el culpable se llama "admin". Pobre admin, siempre tiene la culpa.',
    demo: [
      [
        'Matriz llena de "nada"',
        'Arranco con todas las celdas cerradas. Recepción necesita la agenda: subo a "modificar". ¿Fórmulas médicas? No me dieron una razón. Sigue en "nada".',
      ],
      [
        "Cuenta estándar intentando instalar",
        "Me pide la clave de administrador. Ese aviso que tanto molesta es justo el que frena a un programa que nadie invitó.",
      ],
    ],
    realCase:
      "Cuando prestas la casa en vacaciones entregas una llave, no el llavero entero con la del carro y la de la oficina. Y al volver, la pides.",
    closing:
      "Una cuenta por persona, permisos por función, lo mínimo que alcance, fecha para lo temporal y salida el mismo día.",
    summary: [
      "Identificar, autenticar y autorizar son tres preguntas distintas.",
      "Cada persona tiene su cuenta y su permiso sale de su función.",
      "Lo temporal vence y quien se va pierde el acceso el mismo día.",
    ],
    mistakes: [
      ["Compartir una cuenta entre varios", "Crea una para cada persona"],
      ["Trabajar todo el día como administrador", "Usa una cuenta estándar"],
      ["Copiar los permisos de un compañero al nuevo", "Asigna el rol que corresponde"],
    ],
    practices: [
      'Empieza cada permiso en "nada"',
      "Pon vencimiento a las excepciones",
      "Revisa la matriz cada tres meses",
    ],
    activity: {
      objective: "Diseñar y justificar los accesos de una organización pequeña.",
      minutes: 90,
      resources: ["Una organización que lo autorice o inventada", "Tu propio equipo"],
      criteria: [
        "Cada permiso alto tiene una tarea que lo explica",
        "La excepción tiene vencimiento",
        "La lista de salida cabe en un día",
      ],
      deliverable: "Matriz, excepción, prueba de la cuenta estándar y lista de salida.",
      feedback:
        'Busca en tu matriz el rol con más "administrar". Pregúntate qué pasaría si mañana roban esa cuenta y baja lo que no resista la respuesta.',
    },
    review: [
      [
        "¿Qué propone el principio de mínimo privilegio?",
        "Dar solo el acceso necesario y por el tiempo necesario",
        "Dar acceso total a los jefes",
        "Quitar todas las claves",
        "Compartir una cuenta",
      ],
      [
        "Ya comprobaste quién es la persona. ¿Qué falta decidir con la autorización?",
        "Qué puede hacer una persona ya identificada",
        "Cómo se llama",
        "En qué ciudad está",
        "Cuántos años tiene",
      ],
      {
        open: "¿Por qué desactivar una cuenta antes de borrarla?",
        expected:
          "Para cortar el acceso de inmediato y conservar registros y archivos mientras se entregan a otra persona.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
