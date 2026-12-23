import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué es una red: LAN, WAN e Internet": {
    opening:
      "Se cae internet y, sin embargo, la impresora del pasillo sigue imprimiendo. ¿Cómo? Porque tu red y el internet no son la misma cosa. Empecemos por ahí.",
    demo: [
      [
        "Esquema de casa, proveedor e internet",
        "Señalo dónde termina lo mío y empieza lo del proveedor. Esa línea va a servirte en cada reclamo.",
      ],
      [
        "Dos pruebas de velocidad",
        "Junto al router y en el patio. Cambia la descarga y también la latencia. Son dos medidas distintas y las dos cuentan.",
      ],
    ],
    realCase:
      "Un camión lleno de discos duros mueve muchísimos datos, pero tarda un día. Una llamada mueve poquitos y llega al instante. El primero tiene ancho de banda; la segunda, baja latencia.",
    closing:
      "LAN es lo tuyo, WAN une lugares e internet une redes. Megabits entre ocho para megabytes, y tener señal no es tener internet.",
    mistakes: [
      ["Confundir megabits con megabytes", "Divide entre ocho"],
      ["Creer que wifi es internet", "El wifi solo te une al router"],
      ["Medir una sola vez", "Repite a otra hora y desde otro punto"],
    ],
    practices: [
      "Dibuja la red antes de tocarla",
      "Pide permiso si no es tuya",
      "Anota fecha y hora de cada medida",
    ],
    activity: {
      objective: "Conocer los equipos de tu red y medir su conexión.",
      minutes: 50,
      resources: ["Una prueba de velocidad en línea", "Papel"],
      criteria: [
        "El inventario tiene tipo, ubicación y conexión",
        "El dibujo marca dónde termina la LAN",
        "El cálculo de los 2 GB muestra la división entre ocho",
      ],
      deliverable: "Inventario, esquema y tabla de medidas.",
      feedback:
        "Guarda este dibujo. En la última clase lo vas a comparar con el definitivo y te va a dar risa lo que faltaba.",
    },
    review: [
      [
        "¿Qué es una LAN?",
        "Una red local, como la de una casa u oficina",
        "La red mundial",
        "Un tipo de cable",
        "Un programa",
      ],
      [
        "¿Qué mide la latencia?",
        "El tiempo que tarda un mensaje en ir y volver",
        "La cantidad de datos por segundo",
        "La fuerza del wifi",
        "El número de equipos",
      ],
      {
        open: "¿Qué diferencia hay entre internet y la red de tu casa?",
        expected: "Tu red conecta tus equipos; internet conecta muchas redes entre sí.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Router, switch y punto de acceso": {
    opening:
      'Le dices "el módem" a una caja que hace cuatro trabajos distintos. Mientras todo funciona, da igual. Cuando falla, saber cuál de los cuatro falló te ahorra la visita del técnico.',
    demo: [
      [
        "Parte trasera de un router doméstico",
        "Un puerto separado, de otro color: va hacia el proveedor. Los otros cuatro son un switch. Las antenas son un punto de acceso.",
      ],
      [
        "Oficina con dos routers en cadena",
        "El portátil está en una red y la impresora en otra. Por eso no se ven. Pongo el segundo en modo punto de acceso y se encuentran.",
      ],
    ],
    realCase:
      "En un conjunto, la portería conecta con la calle, los pasillos conectan los apartamentos y la puerta sin llave es para visitas. Router, switch y wifi.",
    closing:
      "El router une redes, el switch une equipos y el punto de acceso convierte cable en aire. Compra el que falta, no otro de todo.",
    mistakes: [
      ["Conectar un segundo router sin configurarlo", "Úsalo en modo punto de acceso"],
      ["Conectar un switch consigo mismo", "Revisa que ningún cable vuelva al mismo equipo"],
      ["Comprar repetidores para una casa grande", "Lleva un cable hasta un punto de acceso"],
    ],
    practices: [
      "Etiqueta los cables en los dos extremos",
      "Guarda el manual del modelo",
      "Deja puertos libres para crecer",
    ],
    activity: {
      objective: "Identificar funciones de red y proponer los equipos correctos.",
      minutes: 50,
      resources: ["Tu router, sin abrirlo", "Su manual en línea"],
      criteria: [
        "Señalas las funciones dentro de la caja",
        "La oficina queda con puertos suficientes para nueve equipos con cable",
        "Explicas por qué no usar un segundo router",
      ],
      deliverable: "Dibujo de tu equipo y solución de la oficina con lista de compras.",
      feedback:
        "Ocho computadores y una impresora son nueve puertos, más el que va al router. Un switch de ocho se queda corto: cuenta otra vez.",
    },
    review: [
      [
        "¿Qué hace un switch?",
        "Conecta equipos dentro de la misma red",
        "Une tu casa con internet",
        "Emite wifi",
        "Guarda contraseñas",
      ],
      [
        "¿Qué equipo transforma la red de cable en wifi?",
        "El punto de acceso",
        "El switch",
        "El servidor DNS",
        "La fuente",
      ],
      {
        open: "¿Qué es la ONT que instala el proveedor de fibra?",
        expected:
          "El equipo que convierte la señal de luz de la fibra en una conexión que tus equipos entienden.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Cables y wifi": {
    opening:
      "Pagas trescientos megas y en el cuarto llegan doce. Antes de llamar a cambiar el plan, mira dónde está el router. ¿Detrás del televisor? ¿Dentro de un mueble?",
    demo: [
      [
        "Plano con seis medidas",
        "El punto rojo está justo detrás de la nevera. El metal frena la señal. Muevo el router un metro y el mapa cambia.",
      ],
      [
        "Señal en menos cuarenta y menos ochenta",
        "Son negativos, así que gana el más cercano a cero. Menos cuarenta es excelente; menos ochenta apenas respira.",
      ],
    ],
    realCase:
      "En una fiesta, si hablas desde el rincón, detrás de una columna y con música, nadie te oye. Gritar más no arregla nada: muévete al centro.",
    closing:
      "Cable para lo fijo, 5 gigahercios cerca, 2.4 lejos, y el router alto, al centro y despejado. Mide antes de gastar.",
    mistakes: [
      ["Esconder el router en un mueble", "Déjalo alto y a la vista"],
      ["Conectar el televisor fijo por wifi", "Si se puede, usa cable y libera el aire"],
      ["Culpar al proveedor sin medir por cable", "Prueba con cable junto al router"],
    ],
    practices: [
      "Cambia una sola cosa entre dos medidas",
      "Usa cable categoría 5e o superior",
      "Mide a la hora en que se siente lento",
    ],
    activity: {
      objective: "Medir la señal de un lugar y mejorarla con evidencia.",
      minutes: 70,
      resources: ["Plano dibujado a mano", "Aplicación de análisis wifi o prueba de velocidad"],
      criteria: [
        "Hay seis puntos con dos medidas cada uno",
        "Comparas antes y después de un cambio",
        "Propones una mejora gratis y una con costo",
      ],
      deliverable: "Plano, tabla y las dos recomendaciones.",
      feedback:
        "Si la mejora gratis logró la mitad de lo que buscabas, la pagada debería justificar la otra mitad con números.",
    },
    review: [
      [
        "¿Qué banda llega más lejos aunque sea más lenta?",
        "2.4 GHz",
        "5 GHz",
        "6 GHz",
        "Todas igual",
      ],
      ["¿Qué material frena mucho el wifi?", "El metal", "El papel", "El aire", "La tela"],
      {
        open: "¿Por qué baja la velocidad cuando muchos usan el wifi al mismo tiempo?",
        expected: "Porque todos comparten el mismo aire y se turnan para transmitir.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Direcciones IP y máscara de red": {
    opening:
      "Dos computadores en el mismo escritorio, conectados al mismo switch, y no se ven. Los cables están bien. El problema está en cuatro números.",
    demo: [
      [
        "192.168.1.25 con máscara /24",
        "Los tres primeros números son el barrio; el último, la casa. El equipo .80 es vecino. El de 192.168.2 vive en otro barrio.",
      ],
      [
        "ipconfig con una 169.254",
        "Esta dirección se la inventó el equipo porque nadie le contestó. No busques la falla en internet: está más cerca.",
      ],
    ],
    realCase:
      "En casi todas las ciudades hay una Calle 10 número 5. No se confunden porque están en ciudades distintas. Así millones de casas repiten 192.168.1.1.",
    closing:
      "La máscara separa red y equipo, la primera y la última no se asignan, y las privadas se repiten sin problema.",
    mistakes: [
      ["Usar la .255 de una red /24", "Es la de difusión; reserva de .1 a .254"],
      ["Pensar que IP parecida es misma red", "Compara según la máscara"],
      ["Publicar tu IP pública en un foro", "Tápala en las capturas"],
    ],
    practices: [
      "Escribe la dirección siempre con su máscara",
      "Deja rangos con espacio para crecer",
      "Anota la puerta de enlace",
    ],
    activity: {
      objective: "Interpretar direcciones y decidir qué equipos comparten red.",
      minutes: 50,
      resources: ["Dos equipos propios", "ipconfig o detalles del wifi"],
      criteria: [
        "Red, rango y difusión son correctos",
        "Los dos casos están justificados con la máscara",
        "El plan deja espacios por tipo de equipo",
      ],
      deliverable: "Ficha de direcciones y plan de la oficina, sin tu IP pública.",
      feedback:
        "En el caso /16 los dos sí son vecinos, aunque el tercer número cambie. Si te equivocaste ahí, repasa qué parte tapa la máscara.",
    },
    review: [
      ["¿Cuál de estas es una dirección privada?", "10.0.0.8", "8.8.8.8", "1.1.1.1", "200.21.5.9"],
      [
        "¿Qué indica una máscara 255.255.255.0?",
        "Que los tres primeros números identifican la red",
        "Que hay 255 redes",
        "Que la dirección es pública",
        "Que no hay internet",
      ],
      {
        open: "¿Qué es la puerta de enlace?",
        expected: "La dirección del router, a donde se envía todo lo que va fuera de la red.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "DHCP: direcciones automáticas": {
    opening:
      "Llegas a un café, escribes la clave del wifi y ya. ¿Quién te dio dirección, puerta de enlace y DNS en dos segundos? Un servicio discreto que hoy vas a conocer.",
    demo: [
      [
        "Cuatro mensajes entre celular y router",
        "¿Hay alguien? Yo, te ofrezco esta. La quiero. Es tuya por un día. Cuatro frases y estás conectado.",
      ],
      [
        "Reserva para la impresora",
        "Uno su dirección física con la .200. La impresora cree que es automática; yo sé que siempre será la misma.",
      ],
    ],
    realCase:
      "En un hotel te asignan habitación por unas noches, no para siempre. Al huésped frecuente que pide la 204 se la guardan. Eso es una reserva.",
    closing:
      "DHCP presta direcciones por un tiempo. Lo que otros buscan, como impresoras, se reserva. Dos servidores en una red son un problema.",
    mistakes: [
      ["Poner una IP fija dentro del rango automático", "Usa una reserva o una fuera del rango"],
      ["Conectar un router viejo con DHCP activo", "Desactívalo antes"],
      ["Hacer el rango demasiado pequeño", "Cuenta también celulares y visitas"],
    ],
    practices: [
      "Documenta cada reserva con su motivo",
      "Baja la duración donde hay muchos visitantes",
      "Renueva con ipconfig antes de reiniciar todo",
    ],
    activity: {
      objective: "Planear qué direcciones son automáticas y cuáles se reservan.",
      minutes: 45,
      resources: ["ipconfig /all", "Acceso autorizado al router o los datos del ejemplo"],
      criteria: [
        "El plan tiene rango, reservas y crecimiento",
        "Justificas dos reservas",
        "Explicas el choque con la .134",
      ],
      deliverable: "Plan de direcciones y respuestas, con las MAC tapadas en parte.",
      feedback:
        'Una buena reserva se justifica con "otros equipos la buscan". Tu celular no la necesita, aunque lo uses mucho.',
    },
    review: [
      [
        "¿Qué hace un servidor DHCP?",
        "Entrega configuración de red a los equipos que se conectan",
        "Traduce nombres",
        "Bloquea virus",
        "Emite señal wifi",
      ],
      [
        "¿Qué es una MAC?",
        "El identificador físico de una tarjeta de red",
        "Una clave del wifi",
        "Un tipo de router",
        "La dirección de una página",
      ],
      {
        open: "¿Qué significa que una dirección tenga duración o concesión?",
        expected: "Que se presta por un tiempo y el equipo debe renovarla para conservarla.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "DNS: de nombres a direcciones": {
    opening:
      '"No hay internet", dicen. Pero el chat funciona y los videos que ya estaban abiertos también. No se cayó internet: se perdió el directorio.',
    demo: [
      [
        "nslookup a un dominio conocido",
        "Pregunto y me responde con números. Pregunto a otro servidor y llegan otros. En sitios grandes es normal.",
      ],
      [
        "Consulta de registros de correo",
        "Le agrego type mx y ya no me dice dónde está la página, sino quién recibe las cartas.",
      ],
    ],
    realCase:
      'Guardas a tu mamá como "Mamá", no como diez dígitos. Si cambia de número y no actualizas, llamas al viejo. La caché del DNS hace lo mismo durante un rato.',
    closing:
      "El DNS traduce nombres. Si la IP responde y el nombre no, ya sabes dónde mirar. A para direcciones, MX para correo.",
    mistakes: [
      ["Cambiar el DNS de todos sin permiso", "Prueba en un equipo y consulta a quien administra"],
      ["Esperar que un cambio se vea al instante", "Respeta el TTL"],
      ["Diagnosticar DNS porque una sola página falla", "Prueba con varios nombres"],
    ],
    practices: [
      "Prueba primero con una IP y luego con un nombre",
      "Anota la configuración antes de cambiarla",
      "Vacía la caché antes de concluir",
    ],
    activity: {
      objective: "Consultar nombres con herramientas y diagnosticar una falla de DNS.",
      minutes: 45,
      resources: ["Terminal con nslookup"],
      criteria: [
        "Tres dominios con el servidor que respondió",
        "Hay una consulta de correo",
        "El diagnóstico indica cómo volver atrás",
      ],
      deliverable: "Salidas comentadas, dibujo del camino y diagnóstico.",
      feedback:
        "Tu diagnóstico es bueno si otra persona puede deshacerlo. Escribir el valor anterior es parte de la solución.",
    },
    review: [
      [
        "¿Qué significa que un registro esté en caché?",
        "Que una respuesta anterior se guardó y se reutiliza por un tiempo",
        "Que está dañado",
        "Que es privado",
        "Que cuesta dinero",
      ],
      [
        "¿Qué guarda un registro AAAA?",
        "Una dirección IPv6",
        "Un correo",
        "Un nombre alterno",
        "Una clave",
      ],
      {
        open: "¿Qué ves si solo falla el DNS?",
        expected:
          "Las direcciones IP responden y lo ya conectado sigue, pero no abren sitios nuevos por nombre.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Comandos ping, ipconfig y tracert": {
    opening:
      "Tres palabras en una ventana negra impresionan a cualquiera. Lo difícil no es escribirlas, es saber qué te están contestando.",
    demo: [
      [
        "ping -t mientras me alejo",
        "Dos milisegundos, tres, cuarenta, tiempo agotado. Acabo de ver, en números, dónde termina mi wifi.",
      ],
      [
        "tracert con asteriscos en el salto tres",
        "Parece roto, pero el cuatro contesta. Ese equipo simplemente prefiere no responder. El camino está sano.",
      ],
    ],
    realCase:
      "Un médico no te opera porque tosiste. Toma temperatura, escucha y pregunta. ping, ipconfig y tracert son tu termómetro, no tu bisturí.",
    closing:
      "ipconfig dice quién eres, ping si te escuchan y tracert por dónde va. Un comando da pistas; la conclusión la pones tú.",
    mistakes: [
      [
        "Concluir que un sitio está caído porque no responde ping",
        "Muchos lo bloquean; ábrelo en el navegador",
      ],
      ["Alarmarse por asteriscos en medio del camino", "Mira si los saltos siguientes responden"],
      ["Hacer una sola prueba", "Repite y compara pérdida y tiempo"],
    ],
    practices: [
      "Guarda la salida con fecha y hora",
      "Empieza por el router y sigue hacia afuera",
      "Tapa los datos privados antes de compartir",
    ],
    activity: {
      objective: "Ejecutar tres comandos y explicar cada resultado.",
      minutes: 45,
      resources: ["Terminal", "Tu red"],
      criteria: [
        "Cada salida tiene explicación propia",
        "Comparas cerca y lejos del router",
        "MAC e IP pública están tapadas",
      ],
      deliverable: "Bitácora con las salidas comentadas.",
      feedback:
        'Si escribiste "todo normal", completa: ¿qué número te hizo pensarlo? La próxima vez necesitarás comparar.',
    },
    review: [
      [
        "¿Qué comando muestra el recorrido hasta un destino en Windows?",
        "tracert",
        "ping -t",
        "ipconfig",
        "hostname",
      ],
      [
        '¿Qué quiere decir "tiempo de espera agotado" en ping?',
        "No llegó respuesta a tiempo",
        "El equipo está apagado con seguridad",
        "Tu wifi es rápido",
        "La clave es incorrecta",
      ],
      {
        open: "¿Por qué se hace ping primero al router?",
        expected: "Porque si falla el primer tramo, no tiene sentido buscar el problema más lejos.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Resolver fallas de conexión paso a paso": {
    opening:
      '"Reinícialo." Funcionó. Mañana vuelve a pasar y otra vez "reinícialo". Llevas un mes sin saber qué ocurre. Hoy cambias de método.',
    demo: [
      [
        "Lista de seis pasos, de cerca a lejos",
        "Luces, wifi, dirección, router, internet, nombre. Me detengo en el primer paso que falla. Ahí está el problema.",
      ],
      [
        "Bitácora de un caso",
        "Escribo síntoma, prueba, resultado y cambio. Hago uno solo. Si no sirve, lo devuelvo y sigo.",
      ],
    ],
    realCase:
      "Si no prende la luz del cuarto, no llamas a la empresa de energía. Pruebas el bombillo, miras el resto de la casa y luego la calle. De cerca a lejos.",
    closing:
      "Pregunta, prueba en orden, un cambio a la vez y deja escrito qué era. Una falla con causa conocida ya no asusta.",
    mistakes: [
      ["Cambiar tres cosas a la vez", "Haz una, comprueba y anota"],
      ["Oprimir reset por desespero", "Borra toda la configuración; reiniciar es otra cosa"],
      ["No preguntar qué cambió", "Es la primera pregunta, siempre"],
    ],
    practices: [
      "Averigua si le pasa a todos o a uno",
      "Devuelve lo que no ayudó",
      "Cierra el caso con causa y prevención",
    ],
    activity: {
      objective: "Aplicar un método de diagnóstico a cinco casos y a una falla real.",
      minutes: 70,
      resources: ["Hoja de diagnóstico", "Una persona que siga tu lista"],
      criteria: [
        "Cada caso nombra el primer paso que falla",
        "Hay una prueba que confirma la causa",
        "Alguien resolvió la falla con tu lista",
      ],
      deliverable: "Hoja de diagnóstico y bitácora.",
      feedback:
        "Donde tu ayudante te preguntó algo, la lista falló. Escribe ahí el paso que diste por obvio.",
    },
    review: [
      [
        "Solo un equipo no navega y los demás sí. ¿Dónde empiezas?",
        "En ese equipo",
        "En el proveedor",
        "En el cable de la calle",
        "En el DNS mundial",
      ],
      [
        "¿Qué se anota al cerrar un caso?",
        "Causa, solución y cómo evitarlo",
        "Solo la hora",
        "El nombre del proveedor",
        "Nada si ya funciona",
      ],
      {
        open: "¿Qué diferencia hay entre reiniciar y restablecer un router?",
        expected:
          "Reiniciar lo apaga y prende; restablecer borra la configuración y vuelve a la de fábrica.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Seguridad básica del router": {
    opening:
      "La clave de tu wifi es larga y rara. Muy bien. Y la clave para entrar a configurar el router sigue siendo admin, admin. Cerraste la puerta y dejaste la ventana abierta.",
    demo: [
      [
        "Panel del router, sección de administración",
        "Cambio la clave de administrador. No es la del wifi. Con esta se puede cambiar todo lo demás.",
      ],
      [
        "Red de invitados activada",
        "El celular de la visita navega y no ve mi computador. El televisor también vive ahí.",
      ],
    ],
    realCase:
      "Le prestas a la visita la llave del baño, no la de la caja fuerte. La red de invitados es justo eso.",
    closing:
      "Dos claves distintas, WPA3 o WPA2, equipo actualizado, WPS apagado e invitados aparte. Y todo documentado, menos las claves.",
    mistakes: [
      ["Escribir las claves en el documento de la red", "Indica en qué gestor están"],
      ["Ocultar el nombre y creer que basta", "Usa buen cifrado y clave larga"],
      ["Dejar activa la administración desde internet", "Apágala si no la necesitas"],
    ],
    practices: [
      "Guarda copia de la configuración antes de cambiar",
      "Haz un cambio y prueba",
      "Revisa el documento cada seis meses",
    ],
    activity: {
      objective: "Entregar la documentación completa de una red y mejorar su seguridad.",
      minutes: 180,
      resources: ["Autorización de quien administra", "Todo lo que hiciste en el curso"],
      criteria: [
        "Otra persona ubicó tres equipos con tu documento",
        "La lista muestra antes, ahora y pendiente",
        "No hay claves, MAC completas ni IP pública",
      ],
      deliverable: "Documento con diagrama, plan, mapa, pruebas, seguridad y guía de diagnóstico.",
      feedback:
        "Compara este diagrama con el de la primera clase. Lo que agregaste es, exactamente, lo que aprendiste.",
    },
    review: [
      [
        "¿Qué función conviene desactivar porque facilita conexiones no deseadas?",
        "WPS",
        "DHCP",
        "DNS",
        "IPv4",
      ],
      [
        "¿Por qué actualizar el router?",
        "Porque las versiones nuevas corrigen fallas de seguridad",
        "Para que se vea mejor",
        "Para cambiar de proveedor",
        "Para borrar el historial",
      ],
      {
        open: "¿Qué pones en la red de invitados además de las visitas?",
        expected:
          "Aparatos que solo necesitan internet, como televisores, bombillos o cámaras sencillas.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Modelo OSI: siete capas para encontrar una falla": {
    opening:
      '"No funciona la red." Es como decir "me duele". Hoy te doy siete pisos para preguntar: ¿en cuál?',
    demo: [
      [
        "Edificio de siete pisos",
        "Señales abajo, aplicaciones arriba. Pongo un cable suelto en el uno y una página caída en el siete. Dos quejas iguales, dos pisos distintos.",
      ],
      [
        "Sobre dentro de otro sobre",
        "Mi mensaje va dentro del segmento, el segmento en el paquete y el paquete en la trama. Al llegar se abren al revés.",
      ],
    ],
    realCase:
      "Mandas un regalo: tarjeta, caja, guía de envío y camión. Si no llega, revisas la guía antes de pintar otra tarjeta. Cada capa tiene su propio reclamo.",
    closing:
      "Siete capas para ubicar y conversar. No es un programa instalado, es un mapa. Empieza abajo o parte por la tercera y decide hacia dónde seguir.",
    summary: [
      "Siete capas: física, enlace, red, transporte, sesión, presentación y aplicación.",
      "Es un mapa para ubicar fallas, no un programa instalado.",
      "Si nada funciona, se revisa desde el cable hacia arriba; si falla una sola aplicación, desde arriba.",
    ],
    mistakes: [
      [
        "Memorizar el orden sin poder dar un ejemplo",
        "Asocia cada capa con una falla que hayas visto",
      ],
      ["Creer que cada programa vive en una capa", "Es un modelo; muchos cubren varias"],
      ["Saltar a la aplicación sin mirar el cable", "Descarta lo físico primero"],
    ],
    practices: [
      "Escribe la capa en la bitácora de cada caso",
      "Prueba la capa 3 con ping para partir el problema",
      "Pregunta qué defensa cubre cada piso",
    ],
    activity: {
      objective: "Usar las capas para clasificar fallas y comprobarlas en una red propia.",
      minutes: 60,
      resources: ["Tu red", "Terminal", "Papel"],
      criteria: [
        "Cinco casos con síntoma, capa y prueba",
        "Registras pruebas de las capas 1, 3 y 7",
        "El dibujo muestra envolver y desenvolver",
      ],
      deliverable: "Tabla de casos, resultados sin datos privados y dibujo.",
      feedback:
        "La IP repetida suele confundir: parece cable y es capa 3. Si la pusiste ahí, ya estás leyendo síntomas y no apariencias.",
    },
    review: [
      [
        "¿Qué capa trata los cables y las señales?",
        "La 1, física",
        "La 3, red",
        "La 5, sesión",
        "La 7, aplicación",
      ],
      [
        "¿En qué capa están las direcciones MAC?",
        "En la 2, enlace de datos",
        "En la 4, transporte",
        "En la 6, presentación",
        "En la 1, física",
      ],
      {
        open: "¿Para qué sirve hoy el modelo OSI si internet usa TCP/IP?",
        expected: "Como lenguaje común para ubicar fallas, explicar equipos y organizar defensas.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Subredes: dividir una red con sentido": {
    opening:
      "Las cámaras, la nómina y el celular de las visitas comparten la misma red. Funciona. También funcionaría una casa sin puertas. Hoy ponemos paredes.",
    demo: [
      [
        "Barra del /26 dibujada en cuatro bloques",
        "256 menos 192 da 64. Salto de 64 en 64: cero, 64, 128 y 192. Ya tengo mis cuatro subredes.",
      ],
      [
        "La dirección .130 buscando su bloque",
        "Está entre 128 y 191, así que pertenece a la que empieza en 128. No hizo falta binario.",
      ],
    ],
    realCase:
      "Un parqueadero pinta zonas para motos, carros y carga. Si las zonas se hacen sin contar los vehículos, sobran motos y faltan carros. Primero se cuenta.",
    closing:
      "Cuenta equipos más crecimiento, escoge el bloque, salta y reserva las dos direcciones de los extremos. Y luego pon reglas entre ellas.",
    summary: [
      "La barra dice cuántos bits identifican la red.",
      "Cada subred reserva dos direcciones: la de red y la de difusión.",
      "Cuenta los equipos y el crecimiento antes de escoger el bloque.",
      "Dividir sin reglas entre grupos no protege.",
    ],
    mistakes: [
      ["Olvidar restar red y difusión", "Un /26 tiene 64 direcciones y 62 equipos"],
      ["Empezar un bloque donde quieras", "Debe caer en un múltiplo de su tamaño"],
      ["Creer que dividir ya protege", "Agrega reglas que limiten el paso"],
    ],
    practices: [
      "Ubica primero los bloques grandes",
      "Deja espacio libre documentado",
      "Comprueba con una calculadora después de hacerlo a mano",
    ],
    activity: {
      objective:
        "Diseñar subredes ajustadas a las necesidades de una escuela y justificar sus reglas.",
      minutes: 75,
      resources: ["Papel", "Una calculadora de subredes para comprobar"],
      criteria: [
        "Cada grupo cabe con crecimiento",
        "Los rangos no se cruzan",
        "Las cinco reglas tienen una razón",
      ],
      deliverable: "Tabla de subredes, ubicación de las tres direcciones y reglas.",
      feedback:
        "Con 55 estudiantes un /26 deja solo siete puestos libres, y uno es del router. Si la escuela crecerá, dilo en tu diseño y ofrece una salida.",
    },
    review: [
      ["¿Cuántas direcciones tiene en total un bloque /26?", "64", "26", "128", "32"],
      [
        "¿Qué máscara corresponde a /26?",
        "255.255.255.192",
        "255.255.255.0",
        "255.255.0.0",
        "255.255.255.224",
      ],
      {
        open: "¿Qué dos direcciones no se asignan a equipos en una subred?",
        expected: "La primera, que nombra la red, y la última, que se usa para difusión.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
