import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  Vercel: {
    opening:
      "Terminaste tu cambio y quieres que tu mamá, tu cliente y tu compañero lo vean antes de publicarlo. Con una rama y un enlace, los tres lo ven hoy.",
    demo: [
      [
        "Pull request con comentario de vista previa",
        "Subo una rama y aparece una dirección propia. La abro en el celular. La página real no se ha movido.",
      ],
      [
        "Registro de una compilación fallida",
        "Bajo hasta la primera línea en rojo. Dice que no encuentra Boton con mayúscula. En mi equipo daba igual; en Linux no.",
      ],
    ],
    realCase:
      "Las editoriales imprimen una prueba antes de mandar cinco mil ejemplares. La vista previa es esa prueba, y corregirla no cuesta papel.",
    closing:
      "Cada rama tiene su vista previa y main es producción. Lee el registro cuando falle y ten ensayado cómo volver atrás.",
    mistakes: [
      [
        "Guardar archivos en el disco de una función",
        "Usa un almacenamiento externo; ese disco no perdura",
      ],
      ["Arreglar en caliente con producción caída", "Regresa primero a la versión buena"],
      [
        "Usar la misma base en vista previa y producción",
        "Configura variables distintas por entorno",
      ],
    ],
    practices: [
      "Revisa la vista previa en un celular real",
      "Muestra el entorno en una esquina de tu versión de prueba",
      "Lee las condiciones del plan antes de usarlo en un negocio",
    ],
    activity: {
      objective: "Publicar con vistas previas y ensayar el regreso a una versión anterior.",
      minutes: 75,
      resources: ["Proyecto de React en GitHub", "Cuenta de Vercel", "Un celular"],
      criteria: [
        "Se distingue el entorno en pantalla",
        "Encontraste la causa del fallo en el registro",
        "Volviste a la versión anterior y lo cronometraste",
      ],
      deliverable: "Enlaces y guía de media página para publicar y retroceder.",
      feedback:
        'Prueba tu guía con alguien que no estuvo. Si pregunta "¿cuál botón?", agrega el nombre exacto.',
    },
    review: [
      ["¿Qué rama suele ir a producción en Vercel?", "main", "La más nueva", "Todas", "Ninguna"],
      [
        "¿Qué es un despliegue?",
        "Una versión publicada del proyecto con su propia dirección",
        "Una copia en tu disco",
        "Un tipo de rama",
        "Un correo automático",
      ],
      {
        open: "¿Para qué sirve ensayar el regreso a una versión anterior?",
        expected: "Para hacerlo rápido y sin dudas el día que producción falle.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Render: {
    opening:
      "Publicas tu API gratis, la compartes orgulloso y la primera persona espera casi un minuto. ¿Está dañada? No: estaba dormida. Hoy aprendes a convivir con eso.",
    demo: [
      [
        "Servicio con process.env.PORT",
        "Con el puerto fijo, Render no logra hablar con mi programa. Leo el que me asigna y el estado pasa a activo.",
      ],
      [
        "Cronómetro después de veinte minutos",
        'La primera petición se demora, las siguientes no. Diseño un mensaje honesto: "Estamos despertando el servicio".',
      ],
    ],
    realCase:
      "Una tienda de barrio que cierra al mediodía te hace esperar mientras el dueño abre la reja. Si hay un letrero, esperas; si no, te vas.",
    closing:
      "Puerto por variable, ruta de salud, apagado ordenado y expectativas claras sobre el plan gratuito.",
    mistakes: [
      ["Escribir el puerto 3000 fijo", "Usa process.env.PORT"],
      ["Confiar tus datos a una base gratuita temporal", "Revisa su vencimiento y ten respaldo"],
      ["Escuchar solo en localhost", "Usa 0.0.0.0 para que la plataforma llegue"],
    ],
    practices: [
      "Haz que la ruta de salud revise la base",
      "Termina las peticiones en curso al apagar",
      "Mide antes de decidir si pagas",
    ],
    activity: {
      objective: "Publicar una API, medir su arranque y decidir dónde vive cada parte.",
      minutes: 90,
      resources: ["Tu API", "Cuenta de Render", "Tu página publicada"],
      criteria: [
        "La ruta de salud responde 503 con la base detenida",
        "CORS admite solo tu dominio",
        "Hay seis medidas de tiempo",
      ],
      deliverable: "Mediciones y recomendación de separar o juntar.",
      feedback:
        "Tu recomendación debe usar tus números. Si el arranque tardó cuarenta segundos, di qué pierde una persona en ese tiempo.",
    },
    review: [
      [
        "¿Qué es un arranque en frío?",
        "La demora de la primera petición cuando el servicio estaba apagado",
        "Un error de la base",
        "Un tipo de plan pago",
        "Un ataque",
      ],
      [
        "¿Para qué sirve una ruta de salud?",
        "Para que la plataforma sepa si el servicio funciona",
        "Para medir tu ritmo cardiaco",
        "Para borrar datos",
        "Para iniciar sesión",
      ],
      {
        open: "¿Qué ocurre con un archivo guardado en el disco de un servicio sin disco persistente?",
        expected: "Se pierde cuando el servicio se reinicia o se publica una versión nueva.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Configuración de dominios": {
    opening:
      "Un dominio por cinco mil pesos el primer año suena excelente. Al segundo año cuesta cien mil y nadie te avisó. Empecemos por leer la letra pequeña.",
    demo: [
      [
        "Zona DNS con cuatro registros",
        "Uno para la raíz, otro para www, otro para el correo y uno de verificación. Cada renglón responde a una pregunta distinta.",
      ],
      [
        "nslookup de un sitio conocido",
        "Pregunto a dónde apunta y quién recibe su correo. Son dos respuestas y dos servicios distintos.",
      ],
    ],
    realCase:
      "Cuando te mudas, actualizas la dirección en el banco, pero hay empresas que siguen mandando cartas a la casa vieja por unos días. El DNS se muda igual.",
    closing:
      "El dominio es del negocio, no de quien programa. A y CNAME para la página, MX para el correo, y nunca borres un registro que no entiendas.",
    mistakes: [
      ["Borrar los MX al mover la página", "Copia la zona completa antes de cambiar algo"],
      ["Registrar el dominio a tu nombre", "Debe quedar a nombre del cliente y en su cuenta"],
      ["Desesperarse a los diez minutos", "Espera lo que indica el TTL y comprueba con nslookup"],
    ],
    practices: [
      "Activa la renovación automática y el segundo factor",
      "Guarda una captura de la zona antes de editar",
      "Compara el precio de renovación",
    ],
    activity: {
      objective: "Planear un dominio con sus registros y una mudanza sin perder correo.",
      minutes: 70,
      resources: ["Dos registradores para comparar", "nslookup"],
      criteria: [
        "La comparación incluye la renovación",
        "La zona tiene raíz, www, correo y verificación",
        "El plan de mudanza conserva el correo",
      ],
      deliverable: "Documento con nombres probados, comparación, zona y pasos.",
      feedback:
        "El nombre ganador es el que la otra persona escribió bien a la primera por teléfono, no el más ingenioso.",
    },
    review: [
      [
        "¿Qué hace el DNS?",
        "Traduce un nombre de dominio a la dirección del servidor",
        "Guarda las fotos",
        "Cifra el correo",
        "Vende dominios",
      ],
      [
        "¿A qué apunta un registro A?",
        "A una dirección IP",
        "A otro nombre",
        "A un correo",
        "A una contraseña",
      ],
      {
        open: "¿Qué indica el TTL de un registro?",
        expected:
          "Cuánto tiempo pueden guardar esa respuesta otros servidores antes de volver a preguntar.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Variables de entorno en producción": {
    opening:
      'Probaste el botón "borrar todo" en la vista previa. Era seguro. Salvo que la vista previa usaba la base de producción. Hoy evitas ese escalofrío.',
    demo: [
      [
        "Tres columnas: desarrollo, vista previa y producción",
        "Escribo cada variable y dónde vive. Las bases deben ser distintas. Creo un registro en una y compruebo que no esté en la otra.",
      ],
      [
        "Cambio de clave en cinco pasos",
        "Creo la nueva, la pongo, publico, compruebo y solo entonces anulo la vieja. Nadie notó nada.",
      ],
    ],
    realCase:
      "Cuando cambias la cerradura de una oficina, repartes primero las llaves nuevas y después retiras las viejas. Al revés, el lunes nadie entra.",
    closing:
      "Cada entorno con su juego de valores, los VITE se leen al compilar y toda clave se cambia sin cortar el servicio.",
    mistakes: [
      [
        "Cambiar una variable y no volver a publicar",
        "Los valores del navegador se fijan al compilar",
      ],
      ["Anular la clave vieja primero", "Es el último paso"],
      ["Imprimir el valor para comprobar", "Muestra solo si existe o sus últimos caracteres"],
    ],
    practices: [
      "Anota responsable y propósito de cada variable",
      "Borra las que ya no se usan",
      "Comprueba el formato al arrancar",
    ],
    activity: {
      objective: "Cambiar una clave en vivo y demostrar que los entornos están separados.",
      minutes: 70,
      resources: ["Tu proyecto publicado", "Alguien que lo use durante el cambio"],
      criteria: [
        "La lista no contiene valores",
        "El registro de prueba no aparece en producción",
        "La persona no notó interrupciones",
      ],
      deliverable: "Lista de variables, tiempos del cambio y el caso que detectó tu comprobación.",
      feedback:
        "Si hubo un corte, mira tus tiempos: casi siempre la clave vieja se anuló antes de comprobar la nueva.",
    },
    review: [
      [
        "¿Por qué tener una base distinta para la vista previa?",
        "Para que las pruebas no toquen datos reales",
        "Porque es más bonita",
        "Porque Vercel lo prohíbe",
        "Para gastar menos memoria",
      ],
      [
        "¿Quién puede leer una variable que empieza por VITE_?",
        "Cualquiera que abra la página",
        "Solo el servidor",
        "Solo el dueño del dominio",
        "Nadie",
      ],
      {
        open: "¿Cuál es el último paso al rotar una clave?",
        expected: "Anular la clave anterior, después de comprobar que todo funciona con la nueva.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Resend: {
    opening:
      'Tu aplicación dice "te enviamos un correo" y el correo está en spam, o nunca salió. La persona espera. Tú no te enteraste. Hoy cierras ese hueco.',
    demo: [
      [
        "Función send que devuelve error",
        "No lanza una excepción: devuelve un objeto. Si no lo miro, creo que todo salió bien. Agrego la revisión y registro el fallo.",
      ],
      [
        "Cabeceras de un correo recibido",
        'Busco SPF, DKIM y DMARC. Tres veces "pass". Eso le dice al buzón que de verdad soy yo.',
      ],
    ],
    realCase:
      "Una carta con membrete, firma y remitente conocido entra a la oficina. Una sin remitente se queda en portería. Tu dominio verificado es ese membrete.",
    closing:
      "Demuestra quién eres, revisa el error, no envíes dos veces y nunca dejes que un correo caído dañe la inscripción.",
    mistakes: [
      ["Llamar a send desde el navegador", "Expondrías la clave; hazlo en el servidor"],
      [
        "Guardar la inscripción después del correo",
        "Guarda primero; el correo se puede reintentar",
      ],
      ["Mezclar promociones con confirmaciones", "Lo promocional exige permiso y salida"],
    ],
    practices: [
      "Escribe también la versión en texto",
      "Usa una clave de idempotencia por evento",
      "Deja de escribir a direcciones que rebotan",
    ],
    activity: {
      objective: "Enviar una confirmación confiable que no dependa de la suerte.",
      minutes: 80,
      resources: ["Cuenta de Resend", "Tu dirección de correo", "Tu proyecto"],
      criteria: [
        "La inscripción queda guardada con una clave inválida",
        "Dos envíos con la misma clave producen uno",
        "Encontraste SPF, DKIM y DMARC en las cabeceras",
      ],
      deliverable: "Capturas sin claves ni direcciones ajenas y el código del envío.",
      feedback:
        "Lee tu correo como quien lo recibe: ¿dice qué pasó, qué sigue y a quién escribir? Si falta una, corrige eso antes que el diseño.",
    },
    review: [
      [
        "¿Qué es un correo transaccional?",
        "El que responde a una acción de la persona, como confirmar una inscripción",
        "Una promoción",
        "Un boletín semanal",
        "Un correo entre bancos",
      ],
      [
        "¿Qué evita una clave de idempotencia?",
        "Que un reintento envíe el mismo correo dos veces",
        "Que llegue a spam",
        "Que se lea el contenido",
        "Que se venza el dominio",
      ],
      {
        open: "¿Qué comprueba SPF?",
        expected: "Qué servidores están autorizados para enviar correo en nombre del dominio.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Cloudinary: {
    opening:
      "Alguien sube una foto de ocho megas para verla en un círculo de cuarenta píxeles. Multiplica por treinta tarjetas y un plan de datos prepago. Hoy lo arreglas en la dirección de la imagen.",
    demo: [
      [
        "La misma foto con tres anchos",
        "Cambio el número en la dirección y recibo otra versión. En la pestaña Red veo cuánto bajó el peso.",
      ],
      [
        "Subida con firma del servidor",
        "El navegador pide permiso, mi servidor firma y la foto viaja directo. El secreto nunca salió de mi casa.",
      ],
    ],
    realCase:
      "Un estudio de fotografía guarda el original y te entrega la copia del tamaño que pidas: billetera, portarretrato o afiche. Nadie lleva el afiche en la billetera.",
    closing:
      "Guarda el identificador, pide el tamaño justo, firma las cargas y borra también el archivo cuando se borra el dato.",
    mistakes: [
      ["Poner el secreto en el código de la página", "La firma se hace en el servidor"],
      ["Permitir cargas sin límite", "Define tipo y tamaño máximo en la firma"],
      ["Borrar solo el registro en la base", "Elimina también el archivo"],
    ],
    practices: [
      "Usa formato y calidad automáticos",
      "Escribe alt para cada imagen",
      "Quita los metadatos de ubicación",
    ],
    activity: {
      objective: "Agregar fotos ligeras con carga firmada y borrado completo.",
      minutes: 90,
      resources: ["Cuenta gratuita de Cloudinary", "Imágenes propias o libres", "Pestaña Red"],
      criteria: [
        "Sin sesión no se puede subir",
        "La lista usa la versión pequeña",
        "Al borrar desaparecen archivo y dato",
      ],
      deliverable: "Tabla de pesos y explicación de dónde vive el secreto.",
      feedback:
        "Compara el peso total de la lista, no solo el de una foto. Ahí se siente la diferencia en un celular con pocos datos.",
    },
    review: [
      [
        "¿Qué es una CDN?",
        "Una red de servidores que entrega el archivo desde un punto cercano",
        "Un formato de foto",
        "Una base de datos",
        "Un editor de imágenes",
      ],
      [
        "¿Qué ventaja tiene cambiar el tamaño en la dirección?",
        "Obtienes versiones sin editar ni guardar cada una a mano",
        "La foto queda más bonita",
        "El original se borra",
        "No hace falta alt",
      ],
      {
        open: "¿Para qué sirve firmar una carga?",
        expected: "Para que solo se suba lo que tu servidor autorizó, sin mostrar el secreto.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Publicación de proyectos": {
    opening:
      "Tienes ocho minutos, una pantalla y tres personas que nunca vieron tu proyecto. No les va a importar cuántas librerías usaste. Les va a importar qué resuelve.",
    demo: [
      [
        "Lista de cinco preguntas con evidencias",
        "¿Se entiende, funciona, es accesible, es seguro, carga rápido? A cada una le pego una prueba.",
      ],
      [
        "Lighthouse antes y después",
        "Cambio el tamaño de las imágenes y mido otra vez. Muestro los dos números y lo que toqué.",
      ],
    ],
    realCase:
      "En una feria de emprendimiento, quien deja probar el producto conversa con todos. Quien muestra el plano de la máquina se queda solo.",
    closing:
      "Menos funciones y mejor terminadas. Muestra el problema, una decisión y un error que resolviste. Y prepárate para explicar cada línea.",
    summary: [
      "Se publica lo que está terminado, aunque sean menos funciones.",
      "Antes de salir se comprueba que funcione en un celular, se entienda y sea accesible, segura y honesta.",
      "Un proyecto se presenta con el problema, una decisión y un error resuelto.",
    ],
    mistakes: [
      ["Agregar funciones la última semana", "Congela y termina lo que ya existe"],
      ["Presentar una cuenta con datos reales", "Usa una cuenta de prueba con datos ficticios"],
      ["Decir que hiciste todo solo cuando no", "Cuenta qué ayuda usaste y qué decidiste tú"],
    ],
    practices: [
      "Ensaya con cronómetro",
      "Ten un plan si falla internet",
      "Pide a alguien que use el proyecto sin explicarle",
    ],
    activity: {
      objective: "Publicar, medir y presentar una aplicación completa que puedas defender.",
      minutes: 480,
      resources: ["Tu aplicación", "Lighthouse", "Tres personas para probar"],
      criteria: [
        "El flujo principal funciona en un celular",
        "Las cinco preguntas tienen evidencia",
        "Puedes explicar cualquier parte del código",
      ],
      deliverable:
        "Enlace, repositorio con README, cuenta de prueba y caso de estudio de una página.",
      feedback:
        "Si una de tus tres personas se quedó trabada, eso vale más que un número de Lighthouse. Corrígelo primero.",
    },
    review: [
      [
        "¿Qué debe mostrar primero una presentación de proyecto?",
        "El problema y a quién le sirve",
        "La lista de librerías",
        "El código más largo",
        "Los colores",
      ],
      [
        "¿Qué mide Lighthouse?",
        "Aspectos técnicos como rendimiento y accesibilidad de una página",
        "Cuántas ventas tendrás",
        "La calidad de tu idea",
        "Los errores de la base",
      ],
      {
        open: "¿Por qué incluir un error resuelto en el caso de estudio?",
        expected: "Porque muestra cómo piensas y qué aprendiste, no solo el resultado final.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
