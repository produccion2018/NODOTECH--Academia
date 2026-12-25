import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "cerraduras",
    hello:
      "Vas a aprender a cuidar equipos, cuentas y redes de gente real. Aquí se defiende: todo se practica en lo tuyo o en lo que te autoricen por escrito.",
    hook: [
      "La panadería también tiene algo que perder",
      "La lista de clientes, las cuentas del mes, las fotos de la familia. La mayoría de los incidentes no salen en las noticias, y muchos se evitan con cosas que aprenderás en las primeras semanas.",
    ],
    firstWeek: [
      "Lee y firma las reglas de práctica: solo sistemas propios o autorizados",
      "Haz la lista de tus equipos y cuentas más importantes",
      "Mira la primera clase y reconoce las piezas de tu computador",
      "Activa el segundo factor en tu correo principal, si aún no lo tienes",
    ],
    ai: "Un asistente puede ayudarte a entender un registro o un concepto. No le entregues claves, direcciones internas ni datos de otras personas, y no lo uses para preparar acciones contra sistemas ajenos.",
    doubts: [
      [
        "¿Voy a aprender a atacar?",
        "No. Aprenderás cómo ocurren los problemas para prevenirlos, encontrarlos y resolverlos",
      ],
      [
        "¿Puedo revisar la red de mi trabajo?",
        "Solo con autorización escrita que diga qué, cuándo y hasta dónde",
      ],
      [
        "¿Mi computador aguanta un laboratorio?",
        "Con 8 GB de memoria se puede empezar; la clase del laboratorio explica cómo comprobarlo",
      ],
    ],
    closing:
      "La regla más importante de la carrera cabe en una línea: si no tienes permiso por escrito, no lo toques.",
  },
  intro: {
    photo: "servidores",
    lead: "Una etapa para entender cómo funcionan equipos y redes, y otra para protegerlos y responder cuando algo falla.",
    ideas: [
      [
        "Tres cosas que se protegen",
        {
          kind: "tabla",
          headers: ["Principio", "Se rompe cuando"],
          rows: [
            ["Confidencialidad", "Alguien lee lo que no debía"],
            ["Integridad", "Un dato cambia sin permiso"],
            ["Disponibilidad", "No puedes usarlo cuando lo necesitas"],
          ],
        },
      ],
      [
        "Riesgo, en simple",
        {
          kind: "flujo",
          steps: [
            "¿Qué tengo?",
            "¿Qué podría pasar?",
            "¿Qué tan probable?",
            "¿Qué tan grave?",
            "¿Qué hago primero?",
          ],
        },
      ],
    ],
    tools: [
      ["Una máquina virtual", "Practicar sin arriesgar tu equipo"],
      ["Windows y Linux", "Administrar usuarios, permisos y actualizaciones"],
      ["Herramientas de red del sistema", "Diagnosticar conexiones propias"],
      ["Gestor de contraseñas y segundo factor", "Proteger cuentas"],
      ["Plantillas de inventario e informe", "Documentar y explicar"],
    ],
    closing:
      "Vas a escribir mucho: inventarios, hallazgos, informes. Una corrección que nadie documentó se pierde con el próximo cambio de equipo.",
  },
  project: {
    brief:
      "Revisas y mejoras la seguridad de un entorno propio, o de una organización pequeña que te autorice por escrito. Haces inventario, mapa y revisión; ordenas lo encontrado por riesgo; corriges, compruebas y explicas todo a personas que no son técnicas.",
    requirements: [
      "Autorización escrita con alcance, fechas y contacto, si el entorno no es tuyo",
      "Inventario de equipos, cuentas y datos importantes",
      "Mapa de red con direcciones y separación propuesta",
      "Revisión de cuentas, actualizaciones, permisos y copias",
      "Prácticas solo en un laboratorio aislado",
      "Hallazgos ordenados por probabilidad e impacto",
      "Al menos cinco correcciones con comprobación",
      "Plan de respuesta de dos páginas",
    ],
    deliverables: [
      "Autorización y alcance",
      "Inventario y mapa sin claves ni datos personales",
      "Tabla de hallazgos con antes y después",
      "Plan de respuesta e informe de tres páginas para el dueño",
    ],
    criteria: [
      "No se tocó nada fuera del alcance",
      "Cada corrección se comprobó y se puede deshacer",
      "Una copia de seguridad se restauró de verdad",
      "Una persona no técnica entiende qué hacer primero",
    ],
  },
  milestones: [
    {
      after: "m9",
      title: "Autorización, inventario y mapa",
      objective: "Saber qué se va a proteger y con qué permiso.",
      steps: [
        "Define el alcance y obtén la autorización escrita, o declara que el entorno es tuyo.",
        "Registra equipos, sistema, versión, responsable y uso.",
        "Dibuja la red: router, equipos, direcciones y máscara.",
        "Señala los tres activos más importantes y por qué.",
      ],
      deliverable: "Autorización, inventario y mapa",
      criteria: [
        "El alcance dice también lo que no se toca",
        "El inventario incluye celulares e impresoras",
        "No aparecen claves",
      ],
      feedback:
        "Lo que más se olvida: el celular del dueño, la impresora, la cámara y el router. Si alguno falta, vuelve a recorrer el lugar con la lista en la mano.",
      days: 160,
    },
    {
      after: "m17",
      title: "Hallazgos y primeras correcciones",
      objective: "Ordenar los riesgos y resolver los más urgentes.",
      steps: [
        "Revisa cuentas, permisos, actualizaciones y copias de lo inventariado.",
        "Escribe cada hallazgo con evidencia, probabilidad, impacto y recomendación.",
        "Corrige tres, con copia previa y forma de volver atrás.",
        "Restaura un archivo desde la copia y mide el tiempo.",
      ],
      deliverable: "Tabla de hallazgos, evidencia de tres correcciones y prueba de restauración",
      criteria: [
        "Los hallazgos están priorizados",
        "Cada cambio se avisó y se comprobó",
        "La restauración ocurrió",
      ],
      feedback:
        "Si todo tiene prioridad alta, nada la tiene. Pregúntate qué arreglarías si solo tuvieras dos horas y ordena desde ahí.",
      days: 270,
    },
    {
      after: "m20",
      title: "Informe del laboratorio",
      objective:
        "Demostrar que sabes encontrar, corregir y volver a comprobar en un entorno aislado.",
      steps: [
        "Describe tu laboratorio y cómo confirmaste que está aislado.",
        "Presenta tres debilidades encontradas en él, sin pasos de ataque.",
        "Muestra la configuración corregida y la nueva comprobación.",
        "Explica cómo aplicarías cada corrección en el entorno del proyecto.",
      ],
      deliverable: "Informe de cuatro páginas con capturas sin datos sensibles",
      criteria: [
        "El aislamiento está comprobado",
        "Cada debilidad tiene corrección verificada",
        "No se incluyen instrucciones de ataque",
      ],
      feedback:
        "Explica el riesgo por su consecuencia: «cualquiera en la red podría leer estos archivos». Los detalles de cómo hacerlo sobran en la entrega.",
      days: 325,
    },
  ],
  modules: {
    m1: {
      photo: "placa",
      lead: "Conoces las piezas de un equipo y cómo trabajan juntas, para saber qué se protege.",
      why: [
        "No se cuida lo que no se conoce",
        "¿Dónde quedan los archivos si se daña la pantalla? ¿Qué se pierde al apagar? Las respuestas cambian la forma de proteger.",
      ],
      ideas: [
        [
          "Si esta pieza falla…",
          {
            kind: "tabla",
            headers: ["Pieza", "Consecuencia"],
            rows: [
              ["Disco", "Pierdes archivos si no hay copia"],
              ["Memoria", "Se cierran programas; los archivos siguen"],
              ["Fuente", "No enciende; los datos suelen estar bien"],
              ["Tarjeta de red", "Sin conexión"],
            ],
          },
        ],
        [
          "Capas de un equipo",
          {
            kind: "flujo",
            steps: ["Piezas físicas", "Firmware", "Sistema operativo", "Programas", "Tus datos"],
          },
          "Cada capa se actualiza y se protege por separado.",
        ],
      ],
      before: ["Firmaste las reglas de práctica", "Tienes a mano el equipo que usarás"],
      project: "Empiezas el inventario con los equipos y sus características.",
      check: [
        "¿Qué modelo y cuánta memoria tiene tu equipo?",
        "¿Dónde están físicamente tus fotos?",
        "¿Qué pieza de tu entorno no tiene reemplazo?",
      ],
      guide: {
        title: "La hoja de vida de un equipo",
        objective: "documentar un equipo de modo que otro pueda mantenerlo.",
        minutes: 60,
        steps: [
          "Anota marca, modelo, procesador, memoria, disco y sistema.",
          "Revisa el espacio libre y el estado del disco con las herramientas del sistema.",
          "Describe quién lo usa y para qué.",
          "Escribe qué pasaría si desaparece mañana.",
          "Repite con un segundo equipo y compara.",
        ],
        deliverable: "Ficha de dos equipos",
        criteria: [
          "Los datos salen del sistema y no de la memoria",
          "Se describe el impacto de perderlo",
          "No contiene contraseñas",
        ],
        feedback:
          "Si respondiste «no pasaría nada», pregúntale a quien lo usa. Suele aparecer una carpeta que nadie conocía.",
      },
    },
    m2: {
      photo: "pantalla",
      lead: "Entiendes qué hace el sistema operativo: repartir recursos, separar usuarios y poner límites.",
      why: [
        "Es el portero del edificio",
        "Decide qué programa entra, a qué cuarto y con qué llave. Si le das la llave maestra a todos, deja de servir.",
      ],
      ideas: [
        [
          "Cuenta diaria y cuenta de administración",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Cuenta estándar",
                items: ["Navegar, escribir, correo", "Un programa dañino llega a menos lugares"],
              },
              {
                title: "Administrador",
                items: ["Instalar y configurar", "Solo cuando hace falta"],
              },
            ],
          },
        ],
        [
          "Tres preguntas a un proceso desconocido",
          ["¿Quién lo inició?", "¿Dónde está su archivo?", "¿Está firmado por quien dice?"],
        ],
      ],
      before: ["Sabes describir un equipo", "Conoces qué versión de sistema tienes"],
      project:
        "Agregas al inventario el sistema, su versión y hasta cuándo recibe actualizaciones.",
      check: [
        "¿Usas a diario una cuenta de administrador?",
        "¿Qué programa se abre solo al encender?",
        "¿Qué equipo ya no recibe actualizaciones?",
      ],
      guide: {
        title: "Quién vive en tu equipo",
        objective: "identificar programas y cuentas activas en un equipo propio.",
        minutes: 60,
        steps: [
          "Abre el administrador de tareas o monitor del sistema.",
          "Elige diez procesos y averigua a qué programa pertenecen.",
          "Lista las cuentas de usuario y su nivel.",
          "Revisa qué arranca al iniciar y decide qué sobra.",
          "Desactiva un inicio innecesario y comprueba que todo siga funcionando.",
        ],
        deliverable: "Tabla de procesos, cuentas e inicios",
        criteria: [
          "Cada proceso tiene explicación o queda señalado",
          "Se identificó la cuenta de administración",
          "El cambio se puede revertir",
        ],
        feedback:
          "Un nombre raro no significa peligro. Mira la ubicación y la firma antes de preocuparte, y no borres nada del sistema.",
      },
    },
    m3: {
      photo: "escritorio",
      lead: "Dejas un equipo con Windows ordenado, actualizado y con permisos justos.",
      why: [
        "Es el sistema de la mayoría de las oficinas",
        "Con lo que ya trae incluido se puede lograr mucho. La seguridad no siempre se compra; muchas veces se configura.",
      ],
      ideas: [
        [
          "Revisión de quince minutos",
          [
            "Actualizaciones al día",
            "Protección contra virus activa",
            "Firewall encendido",
            "Cuenta estándar para el día a día",
            "Bloqueo automático de pantalla",
            "Disco cifrado, si la edición lo permite",
          ],
        ],
        [
          "¿Quién puede con esta carpeta?",
          {
            kind: "tabla",
            headers: ["Grupo", "Permiso"],
            rows: [
              ["Contabilidad", "Leer y modificar"],
              ["Ventas", "Solo leer"],
              ["Los demás", "Sin acceso"],
            ],
          },
        ],
      ],
      before: [
        "Distingues cuenta estándar de administrador",
        "Tienes copia de los archivos importantes",
      ],
      project:
        "Aplicas la revisión a un equipo con Windows del entorno y registras lo que encuentres.",
      check: [
        "¿Qué actualización estaba pendiente y desde cuándo?",
        "¿Quién tiene permisos que no necesita?",
        "¿Dónde guardaste la clave de recuperación del cifrado?",
      ],
      guide: {
        title: "Puesta a punto",
        objective: "asegurar un equipo sin interrumpir a quien lo usa.",
        minutes: 90,
        needs: ["Un equipo propio o autorizado, con copia de seguridad"],
        steps: [
          "Haz la revisión y anota el estado inicial de los seis puntos.",
          "Acuerda con el usuario cuándo hacer los cambios.",
          "Corrige uno por uno y comprueba después de cada cambio.",
          "Crea una carpeta con permisos para dos cuentas distintas y pruébalos con ambas.",
          "Escribe cómo volver atrás en cada punto.",
        ],
        deliverable: "Tabla de antes y después",
        criteria: [
          "Los permisos se probaron con las dos cuentas",
          "El usuario sigue trabajando bien",
          "La clave de recuperación quedó fuera del equipo",
        ],
        feedback:
          "Si tras quitar permisos algo dejó de funcionar, no devuelvas todo: busca qué carpeta necesita y concede solo esa.",
      },
    },
    m4: {
      photo: "terminal",
      lead: "Pierdes el miedo a la terminal de Linux y administras archivos, permisos y actualizaciones.",
      why: [
        "Buena parte de los servidores usa Linux",
        "Y casi nunca tienen pantalla ni ratón. Quien se mueve bien en la terminal puede ayudar donde otros se detienen.",
      ],
      ideas: [
        [
          "Leer un permiso",
          {
            kind: "tabla",
            headers: ["Parte de `-rw-r-----`", "Significa"],
            rows: [
              ["`rw-`", "El dueño lee y escribe"],
              ["`r--`", "El grupo solo lee"],
              ["`---`", "El resto, nada"],
            ],
          },
        ],
        [
          "Antes de escribir `sudo`",
          {
            kind: "flujo",
            steps: [
              "¿Entiendo la orden?",
              "¿Estoy en la carpeta correcta?",
              "¿Se puede deshacer?",
              "¿Tengo copia?",
              "Ahora sí",
            ],
          },
        ],
      ],
      before: [
        "Sabes qué hace un sistema operativo",
        "Tienes una máquina virtual o un equipo de práctica",
      ],
      project: "Preparas la máquina Linux que usarás en tu laboratorio.",
      check: [
        "¿Qué significa `640`?",
        "¿Por qué `777` casi nunca es la solución?",
        "¿Cómo ves quién ingresó por última vez?",
      ],
      guide: {
        title: "Una carpeta para tres personas",
        objective: "resolver con permisos una necesidad real.",
        minutes: 90,
        steps: [
          "En tu máquina virtual crea tres usuarios inventados y un grupo.",
          "Crea una carpeta que el grupo pueda modificar y el tercero no pueda abrir.",
          "Entra con cada usuario y prueba leer, crear y borrar.",
          "Actualiza el sistema y revisa qué cambió.",
          "Escribe una hoja con las veinte órdenes que más usaste.",
        ],
        deliverable: "Tabla de pruebas por usuario y hoja de órdenes",
        criteria: [
          "Se probó con los tres usuarios",
          "No se usó `777`",
          "Cada orden tiene una explicación propia",
        ],
        feedback:
          "Si el tercero todavía puede entrar, revisa los permisos de la carpeta de arriba, no solo los de los archivos.",
      },
    },
    m5: {
      photo: "router",
      lead: "Sigues el recorrido de los datos por una red y aprendes a encontrar en qué tramo se corta.",
      why: [
        "«Se cayó internet» puede ser siete cosas",
        "Un cable, el wifi, el router, el proveedor, el DNS, la página o tu equipo. Diagnosticar es descartar en orden.",
      ],
      ideas: [
        [
          "De cerca hacia lejos",
          {
            kind: "flujo",
            steps: [
              "¿Mi equipo tiene IP?",
              "¿Llego al router?",
              "¿Llego a una IP de afuera?",
              "¿Se resuelven los nombres?",
              "¿Responde esa página?",
            ],
          },
        ],
        [
          "Quién hace qué",
          {
            kind: "tabla",
            headers: ["Equipo", "Función"],
            rows: [
              ["Switch", "Conecta equipos de la misma red"],
              ["Router", "Une redes distintas"],
              ["Punto de acceso", "Da el wifi"],
              ["Firewall", "Decide qué pasa"],
            ],
          },
        ],
      ],
      before: ["Abres una terminal en Windows y en Linux", "Tienes acceso al router de tu casa"],
      project: "Dibujas la primera versión del mapa de red.",
      check: [
        "¿Qué equipo conecta tu red con internet?",
        "¿Qué prueba separa un fallo de wifi de uno del proveedor?",
        "¿Qué aparato conectado no reconoces?",
      ],
      guide: {
        title: "El mapa de tu red",
        objective: "identificar todo lo conectado en una red propia.",
        minutes: 90,
        steps: [
          "Recorre el lugar y anota cada aparato conectado.",
          "Entra a tu router y compara con su lista de conectados.",
          "Identifica los desconocidos apagándolos uno por uno.",
          "Dibuja el mapa con tipo de conexión.",
          "Haz las cinco pruebas de cerca a lejos y anota cómo se ven cuando todo funciona.",
        ],
        deliverable: "Mapa y registro de pruebas en estado normal",
        criteria: [
          "Cada aparato tiene nombre",
          "Se trabajó en red propia o autorizada",
          "El registro servirá para comparar cuando algo falle",
        ],
        feedback:
          "Algunos celulares cambian su identificador en cada red. Si aparece uno extraño, revisa esa función antes de sospechar.",
      },
    },
    m6: {
      photo: "fibra",
      lead: "Ves cómo se entrega un mensaje en pedazos y qué aportan IP, TCP, UDP y los puertos.",
      why: [
        "Las capas ahorran horas",
        "Si sabes en qué capa está el problema, dejas de cambiar cosas al azar. También entiendes qué permite o bloquea un firewall.",
      ],
      ideas: [
        [
          "Dos formas de enviar",
          {
            kind: "comparacion",
            columns: [
              { title: "TCP", items: ["Confirma cada parte", "Páginas, correo, archivos"] },
              { title: "UDP", items: ["No espera confirmación", "Llamadas, juegos, DNS"] },
            ],
          },
        ],
        [
          "Dirección y puerta",
          {
            kind: "tabla",
            headers: ["Puerto habitual", "Servicio"],
            rows: [
              ["22", "Administración remota segura"],
              ["53", "DNS"],
              ["80", "Web sin cifrar"],
              ["443", "Web cifrada"],
            ],
          },
        ],
      ],
      before: ["Tu mapa de red está dibujado", "Sabes distinguir switch y router"],
      project: "Agregas al inventario qué servicios escuchan en tus equipos.",
      check: [
        "¿Qué servicio de tu equipo acepta conexiones?",
        "¿Lo necesitas?",
        "¿Por qué una videollamada usa UDP?",
      ],
      guide: {
        title: "Puertas abiertas en casa",
        objective: "revisar qué servicios ofrece tu propio equipo.",
        minutes: 75,
        steps: [
          "Con la herramienta del sistema, lista los puertos que escuchan en tu equipo.",
          "Averigua qué programa corresponde a cada uno.",
          "Clasifícalos: necesario, dudoso, innecesario.",
          "Desactiva uno innecesario y vuelve a listar.",
          "Dibuja el recorrido de una página segura, capa por capa.",
        ],
        deliverable: "Tabla de servicios antes y después, y dibujo",
        criteria: [
          "Solo se revisó el equipo propio",
          "Cada puerto tiene dueño identificado",
          "El cambio se comprobó",
        ],
        feedback:
          "Que un puerto escuche no significa que se vea desde internet. Fíjate en la dirección: `127.0.0.1` es solo para tu equipo.",
      },
    },
    m7: {
      photo: "globo",
      lead: "Descubres cómo un nombre se convierte en dirección y qué pasa si alguien lo altera.",
      why: [
        "Si el directorio miente, llegas a otro lugar",
        "Escribes bien la dirección del banco y aun así terminas en una copia. Por eso el DNS también se protege.",
      ],
      ideas: [
        [
          "Registros que verás",
          {
            kind: "tabla",
            headers: ["Registro", "Dice"],
            rows: [
              ["A / AAAA", "En qué dirección está"],
              ["CNAME", "Es otro nombre de…"],
              ["MX", "Dónde recibe el correo"],
              ["TXT", "Notas, como quién puede enviar correo"],
            ],
          },
        ],
        [
          "Preguntar un nombre",
          {
            kind: "flujo",
            steps: [
              "¿Lo recuerda mi equipo?",
              "¿Lo sabe mi router?",
              "Pregunta al servidor DNS",
              "Respuesta",
              "Se guarda un tiempo",
            ],
          },
        ],
      ],
      before: ["Sabes qué es una IP y un puerto", "Puedes entrar a la configuración de tu router"],
      project: "Documentas qué DNS usa el entorno y si tiene dominio propio.",
      check: [
        "¿Qué servidor DNS usa tu red y quién lo puso?",
        "¿Por qué un cambio tarda en verse?",
        "¿Quién tiene la clave del dominio?",
      ],
      guide: {
        title: "Investigar un dominio propio",
        objective: "leer registros públicos y detectar descuidos.",
        minutes: 60,
        steps: [
          "Elige un dominio tuyo, del entorno autorizado o de ejemplo, como example.com.",
          "Consulta sus registros A, MX y TXT con las herramientas del sistema.",
          "Explica cada resultado con tus palabras.",
          "Repite la consulta con otro servidor DNS y compara.",
          "Anota quién administra el dominio y cuándo vence, si te corresponde.",
        ],
        deliverable: "Tabla de registros explicada",
        criteria: [
          "Cada registro está interpretado",
          "Se compararon dos servidores",
          "Solo se usaron consultas públicas normales",
        ],
        feedback:
          "Si obtuviste respuestas distintas, mira el tiempo de vida del registro: probablemente uno guarda una copia vieja.",
      },
    },
    m8: {
      photo: "cables",
      lead: "Aprendes cómo un equipo recibe su dirección al conectarse y qué revisar cuando no la recibe.",
      why: [
        "Nadie escribe direcciones a mano en una cafetería",
        "DHCP las reparte. Cuando falla, media oficina queda sin red, y cuando alguien conecta un aparato que también reparte, es peor.",
      ],
      ideas: [
        [
          "Cuatro mensajes para conseguir dirección",
          {
            kind: "flujo",
            steps: [
              "«¿Hay alguien?»",
              "«Te ofrezco la .24»",
              "«La quiero»",
              "«Es tuya por 24 horas»",
            ],
          },
        ],
        [
          "Pistas de un problema",
          {
            kind: "tabla",
            headers: ["Ves", "Piensa en"],
            rows: [
              ["169.254.x.x", "No recibió respuesta"],
              ["Puerta de enlace desconocida", "Otro aparato repartiendo"],
              ["Dirección repetida", "Una fija dentro del rango automático"],
            ],
          },
        ],
      ],
      before: ["Comprendes el papel del router", "Consultas la configuración de red de tu equipo"],
      project: "Registras el rango automático y reservas direcciones para impresoras y servidores.",
      check: [
        "¿Cuántas direcciones puede repartir tu router?",
        "¿Qué equipo debe tener siempre la misma?",
        "¿Dónde está escrita esa reserva?",
      ],
      guide: {
        title: "Orden en las direcciones",
        objective: "planear qué se asigna solo y qué queda reservado.",
        minutes: 60,
        steps: [
          "Anota rango, puerta de enlace y duración en tu router.",
          "Renueva la dirección de tu equipo y mira qué cambia.",
          "Escribe un plan: rango automático, reservas y espacio libre.",
          "Reserva una dirección para un aparato propio.",
          "Desconéctalo, vuelve a conectarlo y comprueba.",
        ],
        deliverable: "Plan de direcciones y evidencia de la reserva",
        criteria: [
          "Las reservas no chocan con el rango automático",
          "El plan deja espacio para crecer",
          "Se comprobó al reconectar",
        ],
        feedback:
          "Antes de cambiar algo en el router, haz una captura de la configuración. Es tu forma más rápida de volver atrás.",
      },
    },
    m9: {
      photo: "mapa",
      lead: "Calculas direcciones, máscaras y subredes, y las usas para separar lo que no debe mezclarse.",
      why: [
        "La cámara barata no tiene por qué ver la contabilidad",
        "Separar una red en partes hace que un problema en una no llegue tan fácil a las demás.",
      ],
      ideas: [
        [
          "Un `/24` en cuatro partes",
          {
            kind: "tabla",
            headers: ["Subred", "Equipos útiles", "Para"],
            rows: [
              ["192.168.10.0/26", "62", "Administración"],
              ["192.168.10.64/26", "62", "Atención"],
              ["192.168.10.128/26", "62", "Cámaras e impresoras"],
              ["192.168.10.192/26", "62", "Visitantes"],
            ],
          },
        ],
        [
          "La cuenta",
          {
            kind: "flujo",
            steps: [
              "32 − 26 = 6 bits",
              "2⁶ = 64 direcciones",
              "Menos red y difusión",
              "62 equipos",
            ],
          },
        ],
      ],
      before: [
        "Entiendes cómo se asignan direcciones",
        "Sumas y restas potencias de dos con ayuda de una tabla",
      ],
      project: "Propones la separación de la red y presentas inventario y mapa.",
      check: [
        "¿Cuántos equipos caben en un `/27`?",
        "¿192.168.10.70 y 192.168.10.130 están en la misma subred `/26`?",
        "¿Qué aparato moverías primero?",
      ],
      guide: {
        title: "Dividir con motivo",
        objective: "diseñar subredes para un lugar pequeño.",
        minutes: 90,
        steps: [
          "Agrupa los equipos del inventario según a qué necesitan llegar.",
          "Estima cuántos habrá en dos años.",
          "Calcula la máscara adecuada para cada grupo, a mano.",
          "Comprueba tus cuentas con una calculadora de subredes.",
          "Escribe qué grupo puede hablar con cuál y por qué.",
        ],
        deliverable: "Plan de subredes y tabla de comunicación permitida",
        criteria: [
          "Los cálculos están a la vista",
          "Las subredes no se superponen",
          "La red de visitantes no llega a las internas",
        ],
        feedback:
          "Si dos subredes se superponen, escribe la primera y la última dirección de cada una: el error se ve enseguida.",
      },
    },
    m10: {
      photo: "postes",
      lead: "Proteges el borde y el interior de una red: firewall, wifi y acceso desde afuera.",
      why: [
        "El router que instaló el técnico hace cuatro años",
        "Con su clave de fábrica y sin actualizar. Es la puerta de todo y casi nadie la ha mirado desde entonces.",
      ],
      ideas: [
        [
          "Regla por defecto",
          {
            kind: "comparacion",
            columns: [
              { title: "Permitir todo menos…", items: ["Siempre falta algo por bloquear"] },
              {
                title: "Bloquear todo menos…",
                items: ["Solo entra lo que se pidió", "Obliga a documentar"],
              },
            ],
          },
        ],
        [
          "Revisión del router",
          [
            "Clave de administración propia",
            "Firmware actualizado",
            "WPA2 o WPA3 con clave larga",
            "Red separada para visitas",
            "Administración desde internet apagada",
            "WPS apagado",
          ],
        ],
      ],
      before: ["Tienes el plan de subredes", "Conoces los servicios que necesita el entorno"],
      project: "Revisas router y wifi, y escribes las reglas de firewall necesarias.",
      check: [
        "¿Qué regla no sabes por qué existe?",
        "¿Quién conoce la clave del wifi y cuándo se cambió?",
        "¿Hace falta acceso desde afuera?",
      ],
      guide: {
        title: "El router, por fin",
        objective: "asegurar el punto de entrada de una red propia.",
        minutes: 90,
        needs: ["Router propio o autorización escrita", "Captura de la configuración actual"],
        steps: [
          "Revisa los seis puntos y anota el estado.",
          "Avisa a quienes usan la red y corrige lo pendiente.",
          "Crea la red de visitas y comprueba que no llega a tus equipos.",
          "Escribe tres reglas de firewall con su motivo.",
          "Vuelve a hacer las pruebas de conexión del módulo 5.",
        ],
        deliverable: "Revisión de antes y después, y reglas documentadas",
        criteria: [
          "Cada regla tiene motivo y responsable",
          "La red de visitas está aislada",
          "Todos siguen conectados",
        ],
        feedback:
          "Si perdiste el acceso al router tras un cambio, usa la captura o la restauración de fábrica con el manual a mano. Por eso se hace fuera de horario.",
      },
    },
    m11: {
      photo: "candado",
      lead: "Ordenas quién entra a qué, con qué permisos y qué señales indican que alguien más entró.",
      why: [
        "La cuenta de quien renunció hace un año",
        "Sigue abierta en muchos lugares. Las cuentas olvidadas no hacen ruido, y por eso son peligrosas.",
      ],
      ideas: [
        [
          "Vida de una cuenta",
          {
            kind: "flujo",
            steps: [
              "Se crea con lo mínimo",
              "Cambia de puesto: se ajusta",
              "Se revisa cada tres meses",
              "Se va: se cierra ese día",
            ],
          },
        ],
        [
          "Señales para mirar",
          {
            kind: "tabla",
            headers: ["Señal", "Podría ser"],
            rows: [
              ["Ingreso a las 3 a. m.", "Viaje, programa automático o intruso"],
              ["Muchos intentos fallidos", "Olvido o alguien probando"],
              ["Regla nueva que reenvía correos", "Cuenta comprometida"],
            ],
          },
        ],
      ],
      before: ["La red está revisada", "El inventario incluye cuentas compartidas"],
      project: "Haces la revisión de cuentas y permisos, y el parcial de la etapa.",
      check: [
        "¿Qué cuenta no tiene dueño?",
        "¿Quién tiene permisos de administrador sin necesitarlos?",
        "¿Dónde se ven los ingresos recientes?",
      ],
      guide: {
        title: "Censo de cuentas",
        objective: "encontrar accesos que sobran y retirarlos con cuidado.",
        minutes: 90,
        steps: [
          "Lista las cuentas de un servicio propio o autorizado: usuario, permisos y último uso.",
          "Marca las que no tienen dueño, son compartidas o llevan 90 días sin usarse.",
          "Confirma con el responsable antes de tocar cada una.",
          "Suspende primero; elimina solo después de un plazo acordado.",
          "Revisa los ingresos recientes y explica dos.",
        ],
        deliverable: "Censo con decisiones y calendario de revisión",
        criteria: [
          "Nada se eliminó sin confirmar",
          "Cada cuenta tiene responsable",
          "Hay fecha para la próxima revisión",
        ],
        feedback:
          "Si descubres una cuenta compartida que «todos usan», no la cierres de golpe. Crea las individuales, pruébalas y luego retírala.",
      },
    },
    m12: {
      photo: "teclas",
      lead: "Consigues que la gente use contraseñas únicas y un segundo paso sin odiarte por ello.",
      why: [
        "La misma contraseña en doce sitios",
        "Basta que uno la pierda. Un gestor y un segundo factor resuelven casi todo, si alguien ayuda a instalarlos.",
      ],
      ideas: [
        [
          "No todos los segundos pasos son iguales",
          {
            kind: "tabla",
            headers: ["Método", "Resistencia"],
            rows: [
              ["Mensaje de texto", "Mejor que nada; el número se puede robar"],
              ["Aplicación de códigos", "Buena; te pueden engañar para dictarlo"],
              ["Llave o clave de acceso", "La mejor: no funciona en un sitio falso"],
            ],
          },
        ],
        [
          "Lo que ya no se recomienda",
          [
            "Cambiarla cada mes sin motivo",
            "Exigir símbolos raros en vez de largo",
            "Preguntas como «nombre de tu mascota»",
            "Anotarla en un correo",
          ],
        ],
      ],
      before: ["Hiciste el censo de cuentas", "Tu propio correo ya usa segundo factor"],
      project:
        "Activas segundo factor en las cuentas importantes y defines una política de una página.",
      check: [
        "¿Dónde guardaste los códigos de recuperación?",
        "¿Qué pasa si pierdes el celular hoy?",
        "¿Quién más depende de esa cuenta?",
      ],
      guide: {
        title: "Acompañar a alguien",
        objective: "ayudar a otra persona a proteger sus cuentas.",
        minutes: 90,
        steps: [
          "Elige a alguien que acepte y explícale en dos minutos por qué.",
          "Instalen juntos un gestor; que esa persona cree y conozca su clave maestra, no tú.",
          "Cambien las tres cuentas más importantes.",
          "Activen segundo factor y guarden los códigos de recuperación en un lugar seguro.",
          "Una semana después pregunta qué le costó y ajusta tu explicación.",
        ],
        deliverable: "Guía de una página mejorada con su experiencia",
        criteria: [
          "Nunca viste sus contraseñas",
          "Los códigos de recuperación existen",
          "La guía responde sus dudas",
        ],
        feedback:
          "Si la persona dejó de usarlo, pregunta en qué momento. Casi siempre es en el celular, al ingresar a una aplicación.",
      },
    },
    m13: {
      photo: "periodico",
      lead: "Reconoces mensajes que quieren hacerte actuar sin pensar y sabes qué hacer si alguien cayó.",
      why: [
        "Cae gente lista, un martes, con prisa",
        "Burlarse de quien cayó solo logra que el siguiente no avise. Lo que protege es que reportar sea fácil y sin castigo.",
      ],
      ideas: [
        [
          "Cinco segundos de duda",
          {
            kind: "flujo",
            steps: [
              "¿Me mete prisa?",
              "¿Me pide datos o dinero?",
              "¿El remitente completo cuadra?",
              "¿Adónde lleva el enlace?",
              "Compruebo por otro camino",
            ],
          },
        ],
        [
          "Si ya hizo clic",
          {
            kind: "tabla",
            headers: ["Qué pasó", "Primero"],
            rows: [
              ["Solo abrió la página", "Cerrarla y avisar"],
              ["Escribió su clave", "Cambiarla desde otro equipo y cerrar sesiones"],
              ["Dio datos de tarjeta", "Llamar al banco por el número oficial"],
              ["Descargó un archivo", "Desconectar de la red y avisar"],
            ],
          },
        ],
      ],
      before: [
        "Las cuentas importantes tienen segundo factor",
        "Sabes leer el dominio de un enlace",
      ],
      project: "Creas la vía para reportar mensajes sospechosos en tu entorno.",
      check: [
        "¿A quién avisaría hoy la persona menos técnica?",
        "¿Cuánto tardaría?",
        "¿Qué mensaje legítimo parece falso?",
      ],
      guide: {
        title: "Museo de engaños",
        objective: "enseñar a reconocer señales con ejemplos seguros.",
        minutes: 75,
        steps: [
          "Reúne capturas de ocho mensajes, cuatro falsos y cuatro legítimos, sin enlaces activos ni datos personales.",
          "Señala en cada uno las pistas.",
          "Muéstralos a tres personas y pide que decidan en voz alta.",
          "Anota qué pista no vieron.",
          "Diseña un cartel de media página con qué hacer y a quién avisar.",
        ],
        deliverable: "Muestra comentada, resultados y cartel",
        criteria: [
          "Los enlaces no se pueden pulsar",
          "Se incluyen legítimos que confunden",
          "El cartel da un solo canal para avisar",
        ],
        feedback:
          "Si marcaron como falsos los legítimos, también es un hallazgo: tu entorno necesita mensajes oficiales más reconocibles.",
      },
    },
    m14: {
      photo: "microfono",
      lead: "Estudias cómo se manipula a las personas por teléfono, en persona o por chat, para poner frenos.",
      why: [
        "«Soy de sistemas, dame el código»",
        "La amabilidad y el miedo al jefe abren más puertas que cualquier programa. Un buen procedimiento permite decir que no sin quedar mal.",
      ],
      ideas: [
        [
          "Palancas que usan",
          {
            kind: "tabla",
            headers: ["Palanca", "Suena a", "Freno"],
            rows: [
              ["Autoridad", "«Lo pide el gerente»", "Llamar al gerente"],
              ["Urgencia", "«En diez minutos se bloquea»", "Pausa obligatoria"],
              ["Ayuda", "«Soy nuevo, ¿me abres?»", "Acompañar a recepción"],
              ["Miedo", "«Tienes una multa»", "Canal oficial"],
            ],
          },
        ],
        [
          "Un «no» con respaldo",
          {
            kind: "comparacion",
            columns: [
              { title: "Depende del valor de cada quien", items: ["«Me dio pena decirle que no»"] },
              {
                title: "Depende de la regla",
                items: ["«Con gusto; el procedimiento pide que le devuelva la llamada»"],
              },
            ],
          },
        ],
      ],
      before: ["Existe un canal para reportar", "Conoces las tareas delicadas del entorno"],
      project: "Escribes el procedimiento para pagos, cambios de cuenta y entrega de información.",
      check: [
        "¿Quién podría autorizar un pago solo con un mensaje?",
        "¿Qué dato tuyo público ayudaría a engañar a tu familia?",
        "¿Cómo verificarías una voz conocida?",
      ],
      guide: {
        title: "La llamada de práctica",
        objective: "ensayar una respuesta segura ante la presión.",
        minutes: 75,
        steps: [
          "Elige una petición delicada, como cambiar la cuenta donde se paga a un proveedor.",
          "Escribe el procedimiento: quién pide, quién comprueba, por qué canal.",
          "Ensáyalo con alguien que sepa que es un ejercicio y acepte participar.",
          "Anota qué frase ayudó a decir que no.",
          "Deja el procedimiento en media página.",
        ],
        deliverable: "Procedimiento y notas del ensayo",
        criteria: [
          "La comprobación usa un canal distinto",
          "Todos sabían que era un ejercicio",
          "Incluye qué decir, no solo qué hacer",
        ],
        feedback:
          "Si el procedimiento tiene excepciones para el jefe, no sirve: esa es justo la identidad que van a imitar.",
      },
    },
    m15: {
      photo: "robot",
      lead: "Entiendes qué hacen los programas dañinos, cómo se previenen y cómo se contiene uno.",
      why: [
        "La primera reacción decide el tamaño del daño",
        "Apagar, borrar, reiniciar, pagar: todo eso se hace por pánico. Tener escrito qué hacer evita empeorarlo.",
      ],
      ideas: [
        [
          "Capas que se suman",
          {
            kind: "tabla",
            headers: ["Capa", "Evita"],
            rows: [
              ["Actualizar", "Fallas ya conocidas"],
              ["Cuenta estándar", "Que se instale con todo el permiso"],
              ["Antivirus activo", "Lo ya identificado"],
              ["Copias aparte", "Perderlo todo"],
            ],
          },
        ],
        [
          "Contener",
          {
            kind: "flujo",
            steps: [
              "Desconectar de la red",
              "No apagar sin consultar",
              "Avisar",
              "Anotar hora y síntomas",
              "Limpiar o reinstalar",
              "Cambiar claves desde otro equipo",
            ],
          },
        ],
      ],
      before: ["La gente sabe reportar", "Los equipos usan cuentas estándar"],
      project: "Agregas al proyecto la ficha de contención y revisas las capas de cada equipo.",
      check: [
        "¿Qué capa falta en tu equipo?",
        "¿De dónde se instalan programas en tu entorno?",
        "¿Por qué pagar un rescate no garantiza nada?",
      ],
      guide: {
        title: "Contención sobre la mesa",
        objective: "practicar la respuesta sin usar ningún programa dañino.",
        minutes: 75,
        steps: [
          "Revisa las cuatro capas en dos equipos propios o autorizados.",
          "Lee este caso: una computadora muestra archivos con nombres extraños y una nota.",
          "Escribe qué harías en el minuto 1, 10 y 60.",
          "Compara con la guía de una entidad oficial y corrige.",
          "Resume la ficha para pegar junto al equipo.",
        ],
        deliverable: "Revisión de capas y ficha de contención",
        criteria: [
          "No se descargó ninguna muestra",
          "Los pasos tienen orden y responsable",
          "Se cita la guía consultada",
        ],
        feedback:
          "Si tu primer paso fue pasar el antivirus, revisa: antes de limpiar hay que evitar que siga avanzando por la red.",
      },
    },
    m16: {
      photo: "archivo",
      lead: "Cuidas los datos de las personas: cuáles se piden, dónde viven, quién los ve y cuándo se borran.",
      why: [
        "El dato más seguro es el que no guardaste",
        "Fotocopias de cédulas en un cajón, una hoja con teléfonos en el celular personal. Detrás de cada fila hay alguien.",
      ],
      ideas: [
        [
          "Preguntas antes de pedir un dato",
          [
            "¿Para qué lo necesito?",
            "¿La persona lo sabe y aceptó?",
            "¿Quién lo verá?",
            "¿Hasta cuándo lo guardo?",
            "¿Cómo puede pedirme que lo borre?",
          ],
        ],
        [
          "No todos pesan igual",
          {
            kind: "tabla",
            headers: ["Dato", "Cuidado"],
            rows: [
              ["Nombre del negocio", "Normal"],
              ["Teléfono y dirección", "Acceso limitado"],
              ["Documento", "Cifrado y con motivo"],
              ["Salud, religión, huella", "El máximo; quizá no pedirlo"],
            ],
          },
        ],
      ],
      before: [
        "Conoces los accesos del entorno",
        "Leíste la introducción a la ley colombiana de datos personales, Ley 1581 de 2012",
      ],
      project: "Haces el mapa de datos personales del entorno y propones qué dejar de guardar.",
      check: [
        "¿Qué dato se pide por costumbre?",
        "¿Dónde hay copias que nadie controla?",
        "¿Quién respondería a una solicitud de borrado?",
      ],
      guide: {
        title: "Dieta de datos",
        objective: "reducir la información personal que se guarda.",
        minutes: 90,
        steps: [
          "Elige un formulario o registro real autorizado y lista cada campo.",
          "Escribe para qué se usa y quién lo ve.",
          "Marca los que se pueden quitar o reemplazar por un rango.",
          "Rastrea dónde quedan copias: correo, chat, papel, nube.",
          "Propón el formulario nuevo con su autorización y plazo de borrado.",
        ],
        deliverable: "Mapa sin datos reales y formulario propuesto",
        criteria: [
          "Al menos un campo desaparece",
          "Se encontraron las copias",
          "El texto de autorización se entiende",
        ],
        feedback:
          "No incluyas ejemplos reales en la entrega, ni tachados. Muestra solo los nombres de los campos.",
      },
    },
    m17: {
      photo: "respaldo",
      lead: "Creas copias que de verdad se pueden recuperar y lo demuestras con reloj.",
      why: [
        "Una copia sin probar es una esperanza",
        "Muchas organizaciones descubren que la suya estaba vacía el día en que la necesitan. Restaurar una vez al mes lo evita.",
      ],
      ideas: [
        [
          "3-2-1",
          {
            kind: "tabla",
            headers: ["Regla", "Ejemplo"],
            rows: [
              ["3 copias", "Equipo, disco externo y nube"],
              ["2 medios distintos", "Disco y nube"],
              ["1 fuera del lugar", "La de la nube"],
              ["Y una desconectada", "El disco se guarda sin conectar"],
            ],
          },
        ],
        [
          "Dos preguntas para el dueño",
          {
            kind: "comparacion",
            columns: [
              { title: "¿Cuánto puedes perder?", items: ["Un día de trabajo → copia diaria"] },
              {
                title: "¿Cuánto puedes esperar?",
                items: ["Medio día → restaurar en menos de 4 horas"],
              },
            ],
          },
        ],
      ],
      before: ["Sabes qué datos importan", "Existe un disco o un servicio para copiar"],
      project: "Pones en marcha las copias, restauras un archivo y presentas los hallazgos.",
      check: [
        "¿Cuándo fue la última restauración de prueba?",
        "¿La copia tiene la misma contraseña que el equipo?",
        "¿Sincronizar es lo mismo que tener copia?",
      ],
      guide: {
        title: "Restaurar con reloj",
        objective: "comprobar una copia de principio a fin.",
        minutes: 90,
        steps: [
          "Acuerda qué se copia, cada cuánto y dónde.",
          "Haz la copia de una carpeta de prueba con veinte archivos.",
          "Borra la carpeta original de prueba.",
          "Restáurala en otro lugar y mide el tiempo.",
          "Compara cantidad y tamaño, abre tres archivos y escribe el procedimiento.",
        ],
        deliverable: "Plan de copias y registro de la restauración",
        criteria: [
          "Se usó una carpeta de prueba",
          "Los archivos se abrieron",
          "El procedimiento lo puede seguir otra persona",
        ],
        feedback:
          "Si la nube también borró los archivos, tenías sincronización y no copia. Busca un servicio con versiones o agrega un disco aparte.",
      },
    },
    m18: {
      photo: "lente",
      lead: "Encuentras debilidades, decides cuál va primero y compruebas que quedó resuelta.",
      why: [
        "Doscientas alertas y un solo martes",
        "El trabajo no es hacer la lista, es ordenarla. Una falla media en el equipo del pago puede urgir más que una crítica en uno apagado.",
      ],
      ideas: [
        [
          "Prioridad en dos ejes",
          {
            kind: "tabla",
            headers: ["", "Poco impacto", "Mucho impacto"],
            rows: [
              ["Probable", "Esta semana", "Hoy"],
              ["Poco probable", "Anotar y revisar", "Planear este mes"],
            ],
          },
        ],
        [
          "El ciclo no termina en corregir",
          {
            kind: "flujo",
            steps: ["Encontrar", "Confirmar", "Priorizar", "Corregir", "Comprobar", "Registrar"],
          },
        ],
      ],
      before: ["Hay copias comprobadas", "El inventario está al día"],
      project: "Conviertes lo encontrado en una lista ordenada con responsables y fechas.",
      check: [
        "¿Qué pasa si no haces nada con la primera de la lista?",
        "¿Qué hallazgo resultó ser falso?",
        "¿Quién acepta un riesgo que no se va a corregir?",
      ],
      guide: {
        title: "Dos horas, ¿qué arreglas?",
        objective: "priorizar con criterio y defender la decisión.",
        minutes: 90,
        steps: [
          "Revisa versiones de programas en dos equipos propios o autorizados y busca avisos del fabricante.",
          "Escribe ocho hallazgos con probabilidad, impacto y esfuerzo.",
          "Ordénalos y elige qué harías en dos horas.",
          "Corrige uno, con copia previa, y comprueba.",
          "Explica a alguien no técnico por qué dejaste los demás para después.",
        ],
        deliverable: "Lista priorizada y evidencia de la corrección",
        criteria: [
          "Los avisos citan fuente oficial",
          "El orden considera el uso del equipo",
          "La comprobación se repite después del cambio",
        ],
        feedback:
          "Si tu orden sigue exactamente el puntaje de la herramienta, falta tu parte: ¿para qué se usa ese equipo y quién llega a él?",
      },
    },
    m19: {
      photo: "celular-web",
      lead: "Revisas un sitio propio con preguntas de seguridad y entiendes las fallas más comunes.",
      why: [
        "El sitio que hizo un conocido en 2019",
        "Con complementos sin actualizar y una clave compartida. Muchos problemas web son de mantenimiento, no de genios del teclado.",
      ],
      ideas: [
        [
          "Fallas comunes y su defensa",
          {
            kind: "tabla",
            headers: ["Falla", "Defensa"],
            rows: [
              ["Ver datos de otro cambiando un número", "Comprobar permisos en el servidor"],
              ["Consulta armada con texto recibido", "Parámetros"],
              ["Texto que se ejecuta en la página", "Mostrarlo siempre como texto"],
              ["Complemento viejo", "Actualizar o quitar"],
            ],
          },
        ],
        [
          "Qué garantiza el candado",
          {
            kind: "comparacion",
            columns: [
              { title: "Sí", items: ["La conexión va cifrada"] },
              { title: "No", items: ["Que el sitio sea honesto", "Que guarde bien tus datos"] },
            ],
          },
        ],
      ],
      before: ["Sabes priorizar hallazgos", "Recuerdas qué son HTTP y DNS"],
      project: "Incluyes en la revisión el sitio o las redes de la organización, si las tiene.",
      check: [
        "¿Quién puede publicar en el sitio?",
        "¿Qué complemento lleva años sin cambios?",
        "¿Hay copia del sitio?",
      ],
      guide: {
        title: "Chequeo de un sitio propio",
        objective: "revisar mantenimiento y configuración sin atacar.",
        minutes: 90,
        needs: ["Un sitio tuyo, de tu laboratorio o autorizado por escrito"],
        steps: [
          "Anota sistema, complementos, versiones y fecha de actualización.",
          "Revisa certificado, vencimiento y que todo cargue cifrado.",
          "Lista cuentas con permiso de publicar y quita las que sobran, con aprobación.",
          "Comprueba que exista una copia y dónde está.",
          "Lee el resumen de OWASP Top 10 y relaciona dos puntos con lo que viste.",
        ],
        deliverable: "Informe de una página con acciones",
        criteria: [
          "No se hicieron pruebas intrusivas",
          "Las acciones están ordenadas",
          "Las cuentas se revisaron",
        ],
        feedback:
          "Actualiza primero en una copia si el sitio es importante: un complemento nuevo puede chocar con el tema viejo.",
      },
    },
    m20: {
      photo: "prototipo",
      lead: "Montas un laboratorio aislado donde puedes equivocarte sin consecuencias para nadie.",
      why: [
        "Practicar en lo ajeno es delito",
        "La Ley 1273 de 2009 castiga en Colombia el acceso no autorizado a sistemas. Un laboratorio propio te da libertad sin ese riesgo.",
      ],
      ideas: [
        [
          "Aislado quiere decir comprobado",
          {
            kind: "flujo",
            steps: [
              "Red interna de máquinas virtuales",
              "¿Llega a tu casa? No debe",
              "¿Llega a internet? Solo si hace falta",
              "Instantánea",
              "Practicar",
              "Volver atrás",
            ],
          },
        ],
        [
          "Una práctica bien hecha",
          {
            kind: "tabla",
            headers: ["Parte", "Pregunta"],
            rows: [
              ["Objetivo", "¿Qué quiero comprobar?"],
              ["Estado inicial", "¿Cómo estaba?"],
              ["Cambio", "¿Qué hice?"],
              ["Resultado", "¿Qué observé?"],
              ["Defensa", "¿Cómo se evita?"],
            ],
          },
        ],
      ],
      before: ["Manejas Linux y Windows básicos", "Tu equipo tiene espacio y memoria suficientes"],
      project:
        "Pruebas en el laboratorio las correcciones antes de aplicarlas, y presentas el informe.",
      check: [
        "¿Cómo demostraste que está aislado?",
        "¿Qué instantánea usarías para volver?",
        "¿Qué harías si algo sale del laboratorio?",
      ],
      guide: {
        title: "Tu laboratorio, documentado",
        objective: "construir y verificar un entorno de práctica seguro.",
        minutes: 150,
        steps: [
          "Crea dos máquinas virtuales en una red interna.",
          "Comprueba que se ven entre ellas y que no llegan a tu red de casa.",
          "Haz una instantánea de cada una.",
          "Deja una carpeta compartida con permisos demasiado amplios, obsérvalo desde la otra máquina y corrígelo.",
          "Vuelve a comprobar y restaura la instantánea.",
        ],
        deliverable: "Dibujo del laboratorio y registro de la práctica",
        criteria: [
          "El aislamiento tiene prueba",
          "La corrección se verificó desde la otra máquina",
          "La instantánea funcionó",
        ],
        feedback:
          "Si desde el laboratorio alcanzas tu impresora de casa, no sigas: el adaptador está en modo puente. Cámbialo a red interna.",
      },
    },
    m21: {
      photo: "linea-tiempo",
      lead: "Respondes a un incidente con orden: detectar, contener, recuperar, comunicar y aprender.",
      why: [
        "El día del incidente nadie lee un manual de ochenta páginas",
        "Se usan los contactos y los primeros cinco pasos. Tienen que caber en una hoja y estar impresos.",
      ],
      ideas: [
        [
          "Las fases",
          {
            kind: "flujo",
            steps: ["Prepararse", "Detectar", "Contener", "Erradicar", "Recuperar", "Aprender"],
          },
        ],
        [
          "El mismo hecho para dos lectores",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Equipo técnico",
                items: ["«Ingreso desde IP desconocida, 02:14; regla de reenvío creada»"],
              },
              {
                title: "Dueño",
                items: [
                  "«Alguien entró a un correo. Ya lo cerramos. Hay que avisar a 12 clientes hoy»",
                ],
              },
            ],
          },
        ],
      ],
      before: ["Tu laboratorio y tus copias funcionan", "La ficha de contención está escrita"],
      project: "Cierras el proyecto con plan de respuesta, simulacro, informe y último parcial.",
      check: [
        "¿Quién decide desconectar todo?",
        "¿El plan se puede leer si no hay red?",
        "¿A quién hay que avisar por ley o por contrato?",
      ],
      guide: {
        title: "Simulacro sobre la mesa",
        objective: "probar tu plan con un caso inventado.",
        minutes: 120,
        steps: [
          "Escribe el plan en dos páginas: roles, contactos, primeros pasos y criterios para escalar.",
          "Prepara un caso en cinco sobres que se abren cada diez minutos.",
          "Reúne a dos o tres personas y jueguen el caso con el plan en la mano.",
          "Registra cada decisión con su hora.",
          "Hagan una revisión sin culpables: qué funcionó, qué faltó y qué cambia.",
        ],
        deliverable: "Plan corregido, cronología y resumen para el dueño",
        criteria: [
          "El plan cambió gracias al simulacro",
          "El resumen se entiende sin términos técnicos",
          "Las mejoras tienen responsable y fecha",
        ],
        feedback:
          "Si alguien preguntó «¿y a quién llamo?», ese dato debe ir en la primera línea de la primera página.",
      },
    },
  },
  exams: {
    m11: {
      title: "Parcial de la etapa 1: equipos, redes y cuentas",
      questions: [
        opcion(
          "Un compañero te pide revisar la red de su empresa «rapidito, sin contarle a nadie». Debes",
          "negarte hasta tener autorización escrita",
          ["hacerlo de noche", "hacerlo si es tu amigo", "revisar solo un poco"],
          "Sin permiso es acceso no autorizado, aunque la intención sea buena.",
        ),
        opcion(
          "¿Por qué conviene usar una cuenta estándar a diario?",
          "Limita lo que puede hacer un programa dañino",
          ["Es más rápida", "No necesita contraseña", "Evita actualizaciones"],
          "Los permisos de la cuenta son también los del programa que abras.",
        ),
        opcion(
          "En Linux, un archivo con permisos `640` permite al grupo",
          "solo leer",
          ["leer y escribir", "ejecutar", "nada"],
          "6 es leer y escribir para el dueño, 4 leer para el grupo, 0 nada para el resto.",
        ),
        opcion(
          "Tu equipo tiene la dirección 169.254.20.5. Lo más probable es que",
          "no recibió respuesta de DHCP",
          [
            "tenga un virus",
            "esté en una red pública",
            "la contraseña del wifi sea correcta y todo ande bien",
          ],
          "Es una dirección que el equipo se asigna solo.",
        ),
        opcion(
          "Llegas a 8.8.8.8 pero no a ningún sitio por su nombre. Falla",
          "el DNS",
          ["el cable", "el teclado", "el router por completo"],
          "Hay conexión, pero no se traducen los nombres.",
        ),
        opcion(
          "¿Cuántos equipos admite una subred `/26`?",
          "62",
          ["26", "64", "254"],
          "2⁶ = 64, menos la dirección de red y la de difusión.",
        ),
        opcion(
          "¿Están en la misma subred `/26` 192.168.10.70 y 192.168.10.130?",
          "No",
          ["Sí", "Solo si usan cable", "Solo de noche"],
          "La primera está entre .64 y .127; la segunda, entre .128 y .191.",
        ),
        opcion(
          "La mejor regla por defecto en un firewall es",
          "bloquear todo y permitir lo necesario",
          ["permitir todo", "bloquear los lunes", "no tener reglas"],
          "Cada excepción queda justificada.",
        ),
        vf(
          "Un puerto que escucha solo en 127.0.0.1 es accesible para toda la red.",
          false,
          "Esa dirección es el propio equipo.",
        ),
        opcion(
          "Una persona dejó la organización ayer. Su cuenta debe",
          "suspenderse de inmediato",
          [
            "quedar abierta por si vuelve",
            "pasar a otra persona con la misma clave",
            "revisarse el próximo año",
          ],
          "Se suspende primero y se elimina después del plazo acordado.",
        ),
      ],
    },
    m21: {
      title: "Parcial de la etapa 2: prevenir, corregir y responder",
      questions: [
        opcion(
          "¿Qué segundo factor resiste mejor una página falsa?",
          "Una llave o clave de acceso",
          ["Un mensaje de texto", "Una pregunta secreta", "Un código por correo"],
          "Está ligada al sitio verdadero y no responde en otro.",
        ),
        opcion(
          "Alguien escribió su clave en una página falsa. Lo primero es",
          "cambiarla desde otro equipo y cerrar sesiones",
          ["regañarlo", "esperar a ver qué pasa", "apagar el router"],
          "Se corta el acceso antes de que se use.",
        ),
        opcion(
          "El «gerente» pide por chat un pago urgente a una cuenta nueva. Debes",
          "comprobar llamándolo a su número conocido",
          ["pagar rápido", "contestar en el mismo chat pidiendo que confirme", "pagar la mitad"],
          "La comprobación va por un canal distinto.",
        ),
        opcion(
          "Un equipo muestra una nota de rescate. El primer paso es",
          "desconectarlo de la red y avisar",
          ["pagar", "reiniciarlo varias veces", "copiar sus archivos al servidor"],
          "Evita que avance a otros equipos.",
        ),
        opcion(
          "Borras una foto en el celular y también desaparece de la nube. Tenías",
          "sincronización, no copia de seguridad",
          ["una copia desconectada", "cifrado", "un virus"],
          "La sincronización repite también los borrados.",
        ),
        opcion(
          "¿Cuál dato conviene dejar de pedir en un formulario de contacto?",
          "El número de documento",
          ["El nombre", "El motivo del mensaje", "Un medio para responder"],
          "No hace falta para contestar y aumenta el riesgo.",
        ),
        opcion(
          "Tienes dos horas. ¿Qué atiendes primero?",
          "Una falla media en el equipo que recibe pagos y está en internet",
          [
            "Una crítica en un equipo apagado y guardado",
            "El fondo de pantalla",
            "Un aviso informativo",
          ],
          "Cuenta la exposición y el impacto, no solo el puntaje.",
        ),
        opcion(
          "Desde tu laboratorio alcanzas la impresora de tu casa. Significa que",
          "no está aislado y debes detenerte",
          ["funciona muy bien", "falta memoria", "la impresora es segura"],
          "Se corrige la red virtual antes de practicar.",
        ),
        vf(
          "El candado del navegador garantiza que el sitio es honesto.",
          false,
          "Solo indica que la conexión va cifrada.",
        ),
        opcion(
          "La revisión posterior a un incidente sirve para",
          "mejorar el proceso, sin buscar culpables",
          ["despedir a alguien", "borrar los registros", "publicar los detalles"],
          "La gente avisa a tiempo cuando no teme el castigo.",
        ),
      ],
    },
  },
});
