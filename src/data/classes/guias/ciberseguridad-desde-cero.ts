import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué buscan los atacantes": {
    opening:
      '"¿A mí quién me va a atacar? Yo no tengo nada." Tienes un correo que abre tu banco, contactos que confían en ti y un número a tu nombre. Para un estafador, eso es bastante.',
    demo: [
      [
        "Mapa con el correo en el centro",
        "Dibujo una línea a cada cuenta que se recupera desde ahí. Banco, redes, trabajo, fotos. Quien tenga el centro tiene todo lo demás.",
      ],
      [
        "Matriz de probabilidad e impacto",
        'Pongo tres riesgos con notas adhesivas. El que queda arriba a la derecha se atiende hoy, no "cuando pueda".',
      ],
    ],
    realCase:
      "Un ladrón de bicicletas no escoge al dueño, escoge la que no tiene candado. En internet pasa igual: miles de intentos automáticos, y caen los que dejaron la puerta abierta.",
    closing:
      "Confidencialidad, integridad y disponibilidad. Sabes qué proteges, qué puede pasar y por dónde empezar. Lo demás del curso cuelga de esta lista.",
    mistakes: [
      ["Pensar solo en virus", "Incluye pérdida, robo, engaños y daños"],
      ["Querer proteger todo por igual", "Ordena por probabilidad e impacto"],
      ["Anotar claves en el inventario", "Escribe el nombre de la cuenta, nunca el secreto"],
    ],
    practices: [
      "Empieza por el correo principal",
      "Revisa el inventario cada tres meses",
      "Incluye a quien depende de tus cuentas",
    ],
    activity: {
      objective: "Reconocer lo que tienes que proteger y priorizarlo.",
      minutes: 40,
      resources: ["Hoja de cálculo o papel"],
      criteria: [
        "Hay al menos diez activos",
        "Cada uno tiene pilar, probabilidad e impacto",
        "Tres prioridades están en orden y justificadas",
      ],
      deliverable: "Tabla de inventario sin claves ni números completos.",
      feedback:
        "Si las fotos familiares no aparecen en tu lista, agrégalas. No valen dinero, pero son lo primero que la gente lamenta perder.",
    },
    review: [
      [
        "¿Qué protege la confidencialidad?",
        "Que solo accedan las personas autorizadas",
        "Que el equipo sea rápido",
        "Que los datos no cambien",
        "Que siempre haya luz",
      ],
      [
        "Alguien cambia el valor de una factura guardada. ¿Qué pilar se afectó?",
        "Integridad",
        "Disponibilidad",
        "Confidencialidad",
        "Velocidad",
      ],
      {
        open: "¿Cómo se decide qué riesgo atender primero?",
        expected: "Se combina qué tan probable es con el daño que causaría.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Phishing: cómo reconocerlo": {
    opening:
      '"Su paquete está retenido. Pague 2.900 pesos." Justo estabas esperando un paquete. Ese es el truco: no tienen que saber quién eres, solo mandar suficientes mensajes.',
    demo: [
      [
        "Dirección larga leída de derecha a izquierda",
        "Busco la primera barra, retrocedo y leo las dos últimas palabras. El nombre del banco estaba, pero de adorno.",
      ],
      [
        "Ventana del mensaje cerrada y la aplicación abierta",
        "No toco el enlace. Entro por mi camino de siempre. Si hay un problema, ahí también lo veré.",
      ],
    ],
    realCase:
      'Si alguien con chaleco te dice en la calle "soy del banco, deme su tarjeta", caminas hasta la sucursal. Verificar por otro camino es exactamente eso, sin caminar.',
    closing:
      "Lee el dominio, desconfía del afán y comprueba por tu propio camino. Y si ya caíste, actúa rápido: cambiar, cerrar sesiones y avisar.",
    mistakes: [
      [
        "Confiar por el candado",
        "Solo dice que la conexión va cifrada, no quién está al otro lado",
      ],
      ["Buscar errores de ortografía como única señal", "Hoy muchos engaños están bien escritos"],
      ["Llamar al número que trae el mensaje", "Usa el que está en tu tarjeta o en la aplicación"],
    ],
    practices: [
      "Escribe tú la dirección",
      "Reporta el mensaje antes de borrarlo",
      "Cuéntalo sin vergüenza para que otros aprendan",
    ],
    activity: {
      objective: "Analizar mensajes sospechosos sin abrir enlaces.",
      minutes: 45,
      resources: ["Tres mensajes recibidos o inventados"],
      criteria: [
        "La tabla identifica el dominio real",
        "Cada caso tiene una forma segura de verificar",
        "Los datos personales están tapados",
      ],
      deliverable: "Tabla de análisis y mensaje para un familiar.",
      feedback:
        'Lee en voz alta tu mensaje al familiar. Si dice "tenga cuidado" y nada más, falta la acción: "no toque el enlace, llámeme".',
    },
    review: [
      [
        "¿Qué busca un mensaje de phishing?",
        "Que entregues datos o dinero creyendo que tratas con alguien conocido",
        "Vender publicidad",
        "Mejorar tu cuenta",
        "Medir tu conexión",
      ],
      [
        '¿Qué emoción explotan con "tiene 24 horas"?',
        "La urgencia",
        "El humor",
        "La nostalgia",
        "El aburrimiento",
      ],
      {
        open: "¿Cuál es la forma más segura de revisar un aviso de tu banco?",
        expected:
          "Abrir la aplicación oficial o escribir la dirección uno mismo, sin usar el enlace del mensaje.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Ingeniería social": {
    opening:
      'Suena el teléfono. "Tía, tuve un accidente, no le digas a nadie." La voz es la de tu sobrino. O se parece muchísimo. ¿Qué haces en los próximos diez segundos?',
    demo: [
      [
        "Guion de una llamada con las palancas marcadas",
        "Subrayo la urgencia, el secreto y la autoridad. Aparecen las tres en menos de un minuto. No es casualidad: es receta.",
      ],
      [
        "La misma llamada con una frase de salida",
        '"Voy a colgar y te llamo a tu número." No discuto ni acuso. Si es verdad, contestará.',
      ],
    ],
    realCase:
      'Un vendedor de feria que grita "últimas tres unidades" no te da tiempo de mirar el precio de al lado. El estafador hace lo mismo con tu ahorro.',
    closing:
      "Quien te apura no quiere que pienses. Cuelga, verifica por otro medio y usa la palabra de seguridad con tu familia.",
    mistakes: [
      [
        "Reconocer a la persona solo por la voz",
        "Una voz se puede imitar; llama al número guardado",
      ],
      ["Reenviar un código por hacer un favor", "Ningún código se comparte"],
      ["Pagar a una cuenta nueva por un correo", "Confirma por teléfono con alguien conocido"],
    ],
    practices: [
      "Ten preparada una frase para colgar",
      "Acuerden que nadie se molesta si se verifica",
      "Conversa estos casos con los mayores de la casa",
    ],
    activity: {
      objective: "Preparar respuestas y un protocolo familiar contra estafas.",
      minutes: 60,
      resources: ["Contactos oficiales de tu banco", "Alguien que acepte ensayar"],
      criteria: [
        "Los diálogos tienen marcadas las palancas",
        "El protocolo cabe en una página",
        "La palabra de seguridad no aparece escrita",
      ],
      deliverable: "Tres diálogos corregidos y el protocolo.",
      feedback:
        "En el ensayo, mide cuánto tardaste en colgar. Si diste explicaciones, recorta tu frase: no le debes ninguna.",
    },
    review: [
      [
        "¿Qué es la ingeniería social?",
        "Manipular a las personas para que entreguen algo o actúen",
        "Construir puentes",
        "Programar redes sociales",
        "Un tipo de antivirus",
      ],
      [
        '¿Qué palanca usa quien dice "soy de la Fiscalía"?',
        "Autoridad",
        "Escasez",
        "Simpatía",
        "Curiosidad",
      ],
      {
        open: "¿Para qué sirve una palabra de seguridad en la familia?",
        expected: "Para confirmar que quien llama es quien dice ser, aunque la voz se parezca.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Contraseñas fuertes y gestor de contraseñas": {
    opening:
      "Tu clave tiene mayúscula, número y signo. La usas en catorce sitios. Basta que uno sea descuidado para que los otros trece queden abiertos.",
    demo: [
      [
        "Una clave filtrada probada en varios servicios",
        "No hace falta adivinar: prueban la misma en todas partes. Con claves distintas, el daño se queda en una sola tienda.",
      ],
      [
        "Gestor que no ofrece llenar la clave",
        "Entro a una página igualita a la del banco y el gestor guarda silencio. Él sí leyó el dominio.",
      ],
    ],
    realCase:
      "Nadie usa la misma llave para la casa, la moto y el candado del gimnasio. Si se pierde una, cambias una chapa, no tres.",
    closing:
      "Una frase maestra larga y al azar, un gestor que recuerda lo demás y llaves de acceso donde se pueda. Cambia cuando haya motivo, no por calendario.",
    mistakes: [
      ["Cambiar una letra entre sitios", "El patrón se adivina; genera claves distintas"],
      ["Inventar la frase maestra con datos tuyos", "Escoge palabras al azar"],
      [
        "No tener forma de recuperar el gestor",
        "Guarda el código de emergencia en papel y en lugar seguro",
      ],
    ],
    practices: [
      "Empieza por el correo",
      "Genera claves de 16 caracteres o más",
      "Revisa si tu correo aparece en filtraciones",
    ],
    activity: {
      objective: "Pasar tus cuentas principales a claves únicas guardadas en un gestor.",
      minutes: 60,
      resources: ["Un gestor de contraseñas", "haveibeenpwned.com"],
      criteria: [
        "Cinco cuentas tienen clave única",
        "Entras desde dos equipos",
        "Explicas cómo recuperar el gestor",
      ],
      deliverable: "Lista de servicios con fecha de cambio, sin claves.",
      feedback:
        "Si tu plan de recuperación depende del mismo teléfono que perdiste, todavía no es un plan.",
    },
    review: [
      [
        "¿Qué hace un gestor de contraseñas?",
        "Genera y guarda claves distintas protegidas por una maestra",
        "Adivina claves",
        "Cambia tu correo",
        "Borra virus",
      ],
      [
        "¿Qué aporta más fuerza a una clave?",
        "Que sea larga y al azar",
        "Que tenga tu fecha",
        "Que cambie cada semana",
        "Que termine en signo",
      ],
      {
        open: "¿Qué es una llave de acceso o passkey?",
        expected:
          "Una forma de entrar con tu dispositivo, sin escribir clave, que solo funciona en el sitio verdadero.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Verificación en dos pasos": {
    opening:
      "Alguien ya tiene tu contraseña. Es un hecho, pasa todos los días. La pregunta es si con eso le alcanza.",
    demo: [
      [
        "Ingreso que pide un segundo paso",
        "Escribo la clave correcta y aún no entro. Ese segundo paso es la diferencia entre un susto y un desastre.",
      ],
      [
        "Códigos de respaldo en papel",
        "Los imprimo y los guardo con mis documentos. No en una foto dentro del mismo teléfono que podría perder.",
      ],
    ],
    realCase:
      "Para abrir una caja de seguridad del banco se necesitan tu llave y la del funcionario. Robar una sola no sirve de nada.",
    closing:
      "Algo que sabes más algo que tienes. Llave o aplicación antes que SMS, SMS antes que nada, y respaldo listo antes de necesitarlo.",
    mistakes: [
      ["Aprobar un aviso que no pediste", "Recházalo y cambia la clave: alguien la tiene"],
      ["Guardar el respaldo solo en el celular", "Tenlo también fuera de él"],
      ["Leer el código a quien llama", "Nadie legítimo te lo pide"],
    ],
    practices: [
      "Actívalo primero en el correo",
      "Registra dos métodos cuando se pueda",
      "Prueba a entrar antes de confiarte",
    ],
    activity: {
      objective: "Activar un segundo factor y comprobar que podrías entrar sin tu teléfono.",
      minutes: 45,
      resources: ["Tus cuentas", "Aplicación de autenticación"],
      criteria: [
        "Tres cuentas protegidas y probadas",
        "Cada una tiene respaldo fuera del teléfono",
        "El plan de pérdida tiene orden",
      ],
      deliverable: "Tabla de cuentas y plan, sin códigos ni imágenes QR.",
      feedback:
        "Cuando ensayaste la pérdida del teléfono, ¿en cuál cuenta te detuviste? Resuelve esa hoy; es la única que importa de verdad.",
    },
    review: [
      [
        "¿Qué es un segundo factor?",
        "Una prueba adicional de otro tipo, además de la clave",
        "Otra contraseña igual",
        "Tu nombre de usuario",
        "Un correo de bienvenida",
      ],
      [
        "¿Dónde se activa la verificación en dos pasos de WhatsApp?",
        "En los ajustes de cuenta de la aplicación",
        "En el operador",
        "En la tienda de aplicaciones",
        "En el banco",
      ],
      {
        open: "¿Por qué el SMS es más débil que una aplicación?",
        expected:
          "Porque el número puede ser transferido a otra tarjeta o el código puede ser pedido con engaños.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Actualizaciones y antivirus": {
    opening:
      '"Recordármelo mañana." Llevas cuatro meses diciéndole eso a tu computador. Mientras tanto, el arreglo de esa falla ya es público, y la falla también.',
    demo: [
      [
        "Pantalla de actualizaciones del sistema",
        "Miro tres cosas: versión, fecha del parche y si todavía tiene soporte. En un minuto sé en qué estado está.",
      ],
      [
        "Permisos de una aplicación de linterna",
        "Pide contactos, ubicación y micrófono. Para prender una luz. La desinstalo y uso la que trae el teléfono.",
      ],
    ],
    realCase:
      'Cuando un fabricante de carros llama a revisión por los frenos, no contestas "la otra semana". Un parche de seguridad es la misma llamada.',
    closing:
      "Automático lo que se pueda, un solo antivirus, tiendas oficiales y menos programas. Lo que no está instalado no falla.",
    mistakes: [
      [
        "Instalar un segundo antivirus",
        "Se estorban; con el del sistema al día basta para la mayoría",
      ],
      [
        'Creerle a una página que "encontró virus"',
        "Cierra la pestaña; una web no revisa tu disco",
      ],
      ["Seguir usando un equipo sin soporte para el banco", "Haz eso en uno que reciba parches"],
    ],
    practices: [
      "Reinicia cuando la actualización lo pida",
      "Quita extensiones que no reconozcas",
      "Pon un recordatorio mensual de quince minutos",
    ],
    activity: {
      objective: "Poner al día dos equipos y reducir lo que no se usa.",
      minutes: 60,
      resources: ["Tu celular", "Un computador propio o con permiso"],
      criteria: [
        "Registras versión, parche y soporte",
        "Quitaste aplicaciones o extensiones",
        "Tres permisos cambiados tienen razón",
      ],
      deliverable: "Ficha de cada equipo y recordatorio agendado.",
      feedback:
        "Cuenta cuántas aplicaciones quitaste y no extrañaste a la semana. Esa cifra convence más que cualquier charla.",
    },
    review: [
      [
        "¿Qué corrige un parche de seguridad?",
        "Una falla conocida del programa",
        "El color de la pantalla",
        "La velocidad de internet",
        "Tu contraseña",
      ],
      [
        "¿De dónde conviene instalar aplicaciones en el celular?",
        "De la tienda oficial",
        "De un enlace en un chat",
        "De un anuncio",
        "De cualquier página",
      ],
      {
        open: "¿Qué significa que un sistema ya no tenga soporte?",
        expected: "Que no recibirá correcciones aunque se descubran fallas nuevas.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Redes wifi públicas": {
    opening:
      'Aeropuerto, dos por ciento de datos y una red abierta que se llama "Aeropuerto Gratis". Hay otra: "Aeropuerto_Free_Wifi". ¿Cuál es? No lo sabes. Y ese es el problema.',
    demo: [
      [
        "Tres redes con nombres parecidos",
        "Cualquiera puede ponerle ese nombre a su celular. Pregunto en información y anoto el nombre exacto.",
      ],
      [
        "Aviso de certificado en el navegador",
        "No busco el botón de continuar. Cierro, paso a mis datos y pruebo de nuevo.",
      ],
    ],
    realCase:
      "Hablar en un bus con HTTPS es como hablar en clave: los demás ven con quién conversas, pero no qué dices. Alcanza para casi todo, no para gritar tu PIN.",
    closing:
      "Confirma el nombre, no ignores avisos y deja el banco para tus datos móviles. Ni pánico ni descuido.",
    mistakes: [
      ["Aceptar un certificado inválido por afán", "Cierra y cambia de red"],
      ["Dar tu clave de correo al portal del wifi", "Un portal no la necesita"],
      ["Creer que una VPN lo resuelve todo", "Protege el camino, no evita que entregues tus datos"],
    ],
    practices: [
      "Apaga la conexión automática",
      "Olvida la red al salir",
      "Comparte internet desde tu teléfono para lo delicado",
    ],
    activity: {
      objective: "Configurar tus equipos y tener reglas claras para usar redes ajenas.",
      minutes: 40,
      resources: ["Tu celular y tu computador"],
      criteria: [
        "Las redes desconocidas quedaron eliminadas",
        "Probaste compartir internet con clave fuerte",
        "La guía cubre café, aeropuerto y hotel",
      ],
      deliverable: "Guía de una página y lista de ajustes cambiados.",
      feedback:
        "Una guía útil dice qué hacer, no solo qué temer. Revisa que cada situación termine en una acción.",
    },
    review: [
      [
        "¿Qué protege HTTPS en una red pública?",
        "El contenido que intercambias con ese sitio",
        "Tu ubicación física",
        "La batería",
        "Que el sitio sea honesto",
      ],
      [
        "¿Qué opción es preferible para una transferencia bancaria fuera de casa?",
        "Tus datos móviles",
        "La red abierta más rápida",
        "Un computador del hotel",
        "La red con más usuarios",
      ],
      {
        open: "¿Por qué es riesgosa la conexión automática?",
        expected: "Porque el equipo puede unirse solo a una red falsa que use un nombre conocido.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Copias de seguridad": {
    opening:
      "Hay dos tipos de personas: las que ya perdieron sus archivos y las que todavía no. Hoy te aseguras de que, cuando te toque, sea solo una mala tarde.",
    demo: [
      [
        "Archivo borrado en el computador y en la nube",
        "Lo borro aquí y desaparece allá. Sincronizar no es copiar. Lo busco en la papelera y miro cuántos días tengo.",
      ],
      [
        "Restauración con cronómetro",
        "Recupero el archivo desde el disco. Tardo seis minutos. Ahora sí puedo decir que tengo copia.",
      ],
    ],
    realCase:
      "Tener las dos llaves de la casa en el mismo llavero es tener una sola. Tres copias en el mismo escritorio, también.",
    closing:
      "Tres copias, dos medios, una lejos. Automática y probada. Si nunca restauraste, solo tienes esperanza.",
    mistakes: [
      ["Dejar el disco siempre conectado", "Conéctalo para copiar y guárdalo aparte"],
      [
        "Copiar solo lo que está en el escritorio",
        "Haz la lista: fotos, documentos, claves del gestor, chats",
      ],
      ['Confiar en el "copia completada"', "Recupera un archivo cada mes"],
    ],
    practices: [
      "Prefiere lo automático",
      "Cifra el disco que sale de casa",
      "Escribe dónde está cada copia",
    ],
    activity: {
      objective: "Montar un plan 3-2-1 y demostrar que puedes recuperar un archivo.",
      minutes: 60,
      resources: ["Servicio de nube", "Disco externo o alternativa sin costo"],
      criteria: [
        "Hay dos copias en medios distintos",
        "Recuperaste un archivo borrado",
        "Sabes cuántos días guarda tu nube lo eliminado",
      ],
      deliverable: "Tabla del plan y tiempo de la restauración.",
      feedback:
        "Si tu tiempo de recuperación fue largo, piensa en qué necesitarías el mismo día de un robo y ponlo primero.",
    },
    review: [
      [
        "¿Qué significan el 3 y el 2 de la regla 3-2-1?",
        "Tres copias en dos tipos de medio",
        "Tres discos y dos claves",
        "Tres días y dos horas",
        "Tres nubes y dos correos",
      ],
      [
        "¿Por qué una carpeta sincronizada no es una copia de seguridad?",
        "Porque los borrados y daños también se sincronizan",
        "Porque ocupa espacio",
        "Porque necesita internet",
        "Porque es gratuita",
      ],
      {
        open: "¿Cómo sabes que tu copia sirve?",
        expected: "Restaurando un archivo y comprobando que abre bien.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Qué hacer si te hackean una cuenta": {
    opening:
      '"Parce, ¿me estás pidiendo plata por WhatsApp?" Así te enteras. Tienes las manos frías y diez cosas por hacer. Hoy decidimos el orden, con calma, antes de que pase.',
    demo: [
      [
        "Tarjeta con cinco pasos numerados",
        "Contener, recuperar, limpiar, avisar y denunciar. La leo en voz alta: cabe en veinte segundos.",
      ],
      [
        "Ajustes del correo con un reenvío desconocido",
        "Ya cambié la clave, pero esta regla sigue mandando copias. Por eso limpiar es un paso aparte.",
      ],
    ],
    realCase:
      "En un incendio, nadie lee el manual del extintor. Las rutas se ensayan cuando no hay humo.",
    closing:
      "Primero el correo, después el resto. Guarda evidencia, avisa pronto y desconfía de quien te ofrece recuperarlo por dinero.",
    summary: [
      "Primero se contiene: cambiar la clave, cerrar sesiones y llamar al banco si hay dinero en riesgo.",
      "Se recupera el correo antes que lo demás y se revisa qué puerta dejó abierta el atacante.",
      "Se guarda evidencia, se avisa a los contactos y se denuncia.",
    ],
    mistakes: [
      ["Borrar los mensajes por rabia", "Guarda capturas con fecha y número antes"],
      ["Cambiar la clave desde el equipo afectado", "Hazlo desde uno limpio"],
      ['Pagarle a un "recuperador"', "Usa solo los canales oficiales"],
    ],
    practices: [
      "Lleva el plan impreso o en otra parte",
      "Avisa a tus contactos por un canal distinto",
      "Haz un simulacro cada tres meses",
    ],
    activity: {
      objective: "Reunir todo el curso en un plan personal y ensayarlo.",
      minutes: 120,
      resources: ["Tus actividades anteriores", "Contactos oficiales verificados"],
      criteria: [
        "El plan cubre los tres casos",
        "No contiene claves ni números completos",
        "El simulacro tiene tiempo y correcciones",
      ],
      deliverable: "Documento de máximo tres páginas y resultado del simulacro.",
      feedback: "En el simulacro, lo que buscaste más de un minuto debe pasar a la primera página.",
    },
    review: [
      [
        "¿Qué haces con las sesiones abiertas al recuperar una cuenta?",
        "Cerrarlas todas",
        "Dejarlas igual",
        "Compartirlas",
        "Cambiarles el nombre",
      ],
      [
        "¿Por qué se recupera primero el correo?",
        "Porque desde él se restablecen las demás cuentas",
        "Porque es gratis",
        "Porque es más nuevo",
        "Porque no tiene clave",
      ],
      {
        open: "¿Qué evidencia conviene guardar antes de denunciar?",
        expected: "Capturas con fechas, números, enlaces y comprobantes de pago, sin alterarlos.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Malware: reconocerlo y contenerlo": {
    opening:
      "Los archivos cambiaron de nombre y en la pantalla hay una nota pidiendo dinero. Respira. Lo que hagas en los próximos cinco minutos vale más que todo lo que hagas mañana.",
    demo: [
      [
        "Tarjeta de la primera hora",
        "Desconectar, no apagar de golpe, avisar, tomar foto, usar otro equipo y buscar la copia. Seis acciones, en orden.",
      ],
      [
        'Página que pide pegar un texto para "verificar que eres humano"',
        "Ninguna verificación real necesita que abras una ventana de comandos. Cierro la pestaña.",
      ],
    ],
    realCase:
      'Un caballo de madera a la entrada de Troya. Un juego "gratis" en un enlace. Los dos entran porque alguien les abrió la puerta contento.',
    closing:
      "Aísla, documenta, avisa y recupera desde una copia. Pagar no garantiza nada, y la vergüenza de no avisar cuesta más que el virus.",
    summary: [
      "Los tipos se distinguen por lo que hacen: espiar, secuestrar, propagarse.",
      "Una señal extraña no es una prueba, pero sí un motivo para revisar.",
      "Lo primero es aislar el equipo; lo último, restaurar desde una copia.",
    ],
    mistakes: [
      ['Seguir trabajando para "terminar esto"', "Desconecta la red de inmediato"],
      ["Conectar el disco de copias al equipo infectado", "Primero limpia o reinstala"],
      [
        'Buscar un "limpiador" en internet desde ese equipo',
        "Usa las herramientas oficiales desde otro",
      ],
    ],
    practices: [
      "Imprime la tarjeta de pasos",
      "Muestra las extensiones de archivo",
      "Agradece a quien avisa rápido",
    ],
    activity: {
      objective: "Ensayar en papel la reacción a un secuestro de archivos.",
      minutes: 50,
      resources: ["Familia, equipo o grupo de estudio", "Tu copia de seguridad"],
      criteria: [
        "El simulacro tiene tiempos y errores",
        "La tarjeta cabe en media hoja",
        "Abriste un archivo desde la copia",
      ],
      deliverable: "Tarjeta de seis pasos y notas del simulacro.",
      feedback:
        "Fíjate en quién no sabía a quién llamar. El dato que faltó va arriba en la tarjeta, no abajo.",
    },
    review: [
      [
        "¿Qué hace un programa espía?",
        "Recoge información sin que lo sepas",
        "Acelera el equipo",
        "Cifra tus copias",
        "Limpia el disco",
      ],
      [
        "¿Qué evitas al desconectar la red?",
        "Que el programa se extienda o envíe datos",
        "Que se dañe la pantalla",
        "Que se borre el sistema",
        "Que suba la factura",
      ],
      {
        open: "¿Por qué no se recomienda pagar un rescate?",
        expected: "Porque no garantiza recuperar los archivos y financia nuevos ataques.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
