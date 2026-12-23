import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Variables de entorno en desarrollo": {
    opening:
      '"En mi máquina sí funciona." Muchas veces la diferencia es una sola: un puerto, una dirección o una clave escrita dentro del código. Hoy sacas todo eso a un lugar propio.',
    demo: [
      [
        "Código con localhost escrito tres veces",
        "Lo busco, lo cambio por una configuración y arranco con otro puerto sin tocar el programa.",
      ],
      [
        "Variable obligatoria borrada",
        "El programa no arranca y me dice exactamente cuál falta. Prefiero este mensaje hoy que un error raro un viernes en la noche.",
      ],
    ],
    realCase:
      'Una receta que dice "horno a 180" funciona en cualquier cocina. Una que dice "el botón de la izquierda" solo sirve en la casa de tu tía.',
    closing:
      "El código igual en todas partes, la configuración aparte. Todo llega como texto, se revisa al arrancar y la plantilla sí se comparte.",
    mistakes: [
      ['Tratar "false" como falso', 'Es un texto con contenido; compara con === "true"'],
      ["Subir .env al repositorio", "Va en .gitignore desde el primer día"],
      ["Leer process.env por todo el código", "Léelo una vez en config.js"],
    ],
    practices: [
      "Mantén al día .env.example con valores ficticios",
      "Convierte números y booleanos en un solo lugar",
      "Explica cada variable en el README",
    ],
    activity: {
      objective: "Separar la configuración del código y documentarla para otra persona.",
      minutes: 60,
      resources: ["Tu API", "Otra persona que clone el proyecto"],
      criteria: [
        "config.js revisa todas las variables obligatorias",
        "El mensaje dice cuál falta",
        "Alguien arrancó el proyecto solo con el README",
      ],
      deliverable: "config.js, .env.example y la lista de lo que le faltó a tu compañero.",
      feedback:
        "Lo que tu compañero preguntó es lo que tu README no decía. Agrégalo con sus palabras.",
    },
    review: [
      [
        "¿De qué tipo son los valores de process.env?",
        "Texto",
        "Número",
        "Booleano",
        "Depende del nombre",
      ],
      [
        "¿Qué contiene .env.example?",
        "Los nombres de las variables con valores de muestra",
        "Las claves reales",
        "El código del servidor",
        "Los errores",
      ],
      {
        open: "¿Por qué conviene revisar la configuración al arrancar?",
        expected:
          "Porque un dato faltante se descubre enseguida y con un mensaje claro, no en medio de una petición.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Protección de credenciales": {
    opening:
      "Subes una clave por accidente y la borras al minuto. Tranquilo, ¿no? No. Hay programas que revisan los repositorios públicos sin parar. Ese minuto alcanza.",
    demo: [
      [
        "Historial con la clave borrada",
        "Busco en los commits anteriores y ahí está, completa. Borrar el archivo no borra la historia.",
      ],
      [
        "Panel del servicio con el botón revocar",
        "Primero revoco, después creo otra, después reviso qué se usó. La limpieza del historial puede esperar; la clave no.",
      ],
    ],
    realCase:
      "Si se te pierde la tarjeta débito, no empiezas buscándola debajo del sofá. Primero la bloqueas. Con una clave filtrada se hace lo mismo.",
    closing:
      "Mínimo permiso, un lugar seguro, y ante una filtración: revocar, reemplazar, revisar y contar lo ocurrido.",
    mistakes: [
      ["Mandar la clave por chat", "Usa un gestor con acceso compartido"],
      ["Usar una clave de administrador para todo", "Crea una por uso con lo mínimo"],
      ["Ocultar que se filtró", "Avisa ya; los primeros minutos valen más que la vergüenza"],
    ],
    practices: [
      "Activa la detección de secretos",
      "Anota quién usa cada clave",
      "Cambia las claves cuando alguien sale del equipo",
    ],
    activity: {
      objective: "Ensayar la respuesta a una filtración y ordenar tus credenciales.",
      minutes: 70,
      resources: ["Repositorio privado de práctica", "Una clave inventada", "GitHub"],
      criteria: [
        "Demuestras que la clave sigue en el historial",
        "El plan tiene orden, responsables y tiempos",
        "El inventario no contiene ningún valor",
      ],
      deliverable: "Plan de una página e inventario sin datos reales.",
      feedback:
        "Lee tu plan imaginando que son las dos de la mañana. Si exige pensar, le faltan pasos.",
    },
    review: [
      [
        "¿Qué es el principio de mínimo privilegio?",
        "Dar solo los permisos necesarios para la tarea",
        "Usar claves cortas",
        "Tener un solo administrador",
        "No usar contraseñas",
      ],
      [
        "¿Qué significa revocar una clave?",
        "Anularla para que deje de funcionar",
        "Escribirla de nuevo",
        "Cambiarle el nombre",
        "Guardarla cifrada",
      ],
      {
        open: "¿Por qué rotar claves de vez en cuando?",
        expected: "Porque limita el tiempo que serviría una clave copiada sin que nadie lo notara.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Validación de entradas": {
    opening:
      "Alguien escribe su comentario y en lugar de palabras pone una etiqueta con código. La siguiente persona que abre la página lo ejecuta sin saberlo. ¿De quién fue el error? De quien mostró texto como si fuera página.",
    demo: [
      [
        "Mi copia local con innerHTML",
        "Pego el comentario de práctica y la consola imprime un mensaje: se ejecutó. Cambio a textContent y ahora se ve la etiqueta escrita, quieta.",
      ],
      [
        "Ordenar por columna con lista permitida",
        "Los nombres de columna no pueden ir como parámetro. Comparo contra tres opciones que yo escribí; cualquier otra se rechaza.",
      ],
    ],
    realCase:
      'Si dictas una carta y dices "coma, firma y envía", quien escribe debe saber qué es contenido y qué es orden. Las inyecciones nacen cuando esa frontera se borra.',
    closing:
      "Cada lugar tiene su defensa: parámetros en SQL, texto en la página, lista permitida para lo que no se puede separar. Y solo pruebas en lo tuyo.",
    mistakes: [
      [
        'Quitar comillas "por seguridad"',
        "Dañas apellidos como D'Angelo y no resuelves el problema",
      ],
      [
        "Confiar en la extensión del archivo",
        "Revisa tipo real, tamaño y ponle un nombre generado",
      ],
      [
        "Usar dangerouslySetInnerHTML con texto ajeno",
        "Muéstralo como texto o usa un sanitizador conocido",
      ],
    ],
    practices: [
      "Valida al entrar y codifica al mostrar",
      "Prefiere listas de lo permitido",
      "Guarda los archivos fuera de la carpeta del código",
    ],
    activity: {
      objective: "Reproducir y corregir dos fallas de inyección en una copia propia y local.",
      minutes: 90,
      resources: ["Copia local de tu aplicación", "Datos ficticios"],
      criteria: [
        "Hay antes y después de cada falla",
        "El orden solo acepta columnas permitidas",
        "La foto se guarda con nombre generado y límite de 2 MB",
      ],
      deliverable: "Informe con código antes y después y la explicación de cada corrección.",
      feedback:
        "La versión vulnerable se queda en tu equipo y luego se borra. Si la publicas para mostrarla, el laboratorio se vuelve un riesgo real.",
    },
    review: [
      [
        "¿Qué hace textContent?",
        "Muestra el valor como texto, sin interpretarlo como HTML",
        "Ejecuta el código",
        "Borra las etiquetas del servidor",
        "Traduce el texto",
      ],
      [
        "¿Qué es una lista permitida?",
        "El conjunto de valores que se aceptan; lo demás se rechaza",
        "Una lista de usuarios bloqueados",
        "Un tipo de contraseña",
        "Un registro de errores",
      ],
      {
        open: "¿Qué es XSS en pocas palabras?",
        expected:
          "Que un sitio muestre contenido ajeno como código y el navegador de otra persona lo ejecute.",
      },
    ],
    reviewMode: "sin-ia",
  },
  CORS: {
    opening:
      "Tu API responde perfecto en la terminal. La llamas desde tu página y el navegador dice que no. ¿La API está dañada? No. El navegador está pidiendo un permiso por escrito.",
    demo: [
      [
        "Mensaje de CORS en la consola",
        "Lo leo completo, sin saltarme nada: dice qué origen pidió y qué cabecera falta. La solución está en el propio mensaje.",
      ],
      [
        "Petición OPTIONS en la pestaña Red",
        "Antes de borrar, el navegador pregunta si puede. Agrego el origen a la lista del servidor y la segunda petición sale.",
      ],
    ],
    realCase:
      "Un vigilante no te deja recoger un paquete ajeno sin autorización firmada por el dueño. El vigilante es el navegador, el dueño es la API y la firma es una cabecera.",
    closing:
      "Origen es protocolo, dominio y puerto. El permiso lo da el servidor, solo a quien corresponde, y no reemplaza la autorización.",
    mistakes: [
      ["Buscar el arreglo en el código de la página", "Se configura en el servidor que responde"],
      ["Permitir cualquier origen con credenciales", "Escribe la lista exacta de orígenes"],
      ['Usar mode "no-cors" para callar el error', "Recibes una respuesta que no puedes leer"],
    ],
    practices: [
      "Lee el mensaje completo antes de buscar",
      "Guarda los orígenes en la configuración",
      "Considera servir página y API en el mismo origen",
    ],
    activity: {
      objective: "Provocar, interpretar y resolver un bloqueo de CORS de dos formas.",
      minutes: 60,
      resources: ["Tu página en el puerto 5173", "Tu API en el 3000", "curl"],
      criteria: [
        "Copiaste el mensaje completo",
        "Otro puerto sigue bloqueado después de corregir",
        "La versión con proxy funciona sin cabeceras de CORS",
      ],
      deliverable: "Tabla de intentos con resultado y razón.",
      feedback:
        "Si para arreglarlo pusiste un asterisco, volviste a abrirle a todos. La prueba del otro puerto existe para descubrir eso.",
    },
    review: [
      [
        "¿Qué tres partes forman un origen?",
        "Protocolo, dominio y puerto",
        "Usuario, clave y ruta",
        "País, ciudad e IP",
        "Método, código y cuerpo",
      ],
      [
        "¿Quién aplica el bloqueo de CORS?",
        "El navegador",
        "La base de datos",
        "Git",
        "El proveedor de internet",
      ],
      {
        open: "¿Por qué CORS no protege a la API de un programa externo?",
        expected:
          "Porque la regla la aplica el navegador; otros programas pueden llamar igual, así que se necesita autorización.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Manejo de errores": {
    opening:
      '"Algo salió mal." El usuario no sabe qué hacer, tú no sabes qué pasó y el registro está vacío. Hoy arreglas las tres cosas.',
    demo: [
      [
        "catch vacío en una función de pago",
        'El pago falla y la pantalla dice "listo". Es el peor error posible: el que nadie ve. Le agrego registro y respuesta.',
      ],
      [
        "Código de ayuda en pantalla",
        "La persona me lo dicta, lo busco en el registro y encuentro la petición exacta. Pasé de adivinar a leer.",
      ],
    ],
    realCase:
      'Cuando un ascensor se detiene, una luz de "llamada recibida" cambia todo. Sigues adentro, pero sabes que alguien sabe.',
    closing:
      "Distingue lo esperado de lo inesperado, registra con contexto y sin datos sensibles, y dale a la persona una salida.",
    mistakes: [
      ["Capturar para callar", "Registra, responde o vuelve a lanzar el error"],
      ["Mostrar la consulta SQL en pantalla", "Mensaje sencillo afuera, detalle en el registro"],
      ["Reintentar un cobro sin protección", "Usa una clave de idempotencia o no reintentes"],
    ],
    practices: [
      "Un solo manejador para toda la API",
      "Pon tiempo límite a cada servicio externo",
      "Configura un aviso cuando los errores suban",
    ],
    activity: {
      objective: "Provocar cinco fallas y mejorar lo que ve la persona y lo que queda registrado.",
      minutes: 90,
      resources: ["Tu API local", "Un servicio externo o uno simulado"],
      criteria: [
        "Cada falla tiene código, mensaje y registro",
        "Los reintentos aparecen solo donde son seguros",
        "Encontraste una petición por su código de ayuda",
      ],
      deliverable: "Tabla de antes y después con las cinco fallas.",
      feedback:
        "Busca en tus registros un correo, una clave o un documento. Si aparece, esa es la sexta falla.",
    },
    review: [
      [
        "¿Qué es un error esperado?",
        "Una situación prevista, como un cupo lleno, que se responde con claridad",
        "Un error de programación",
        "Un corte de luz",
        "Un error que se ignora",
      ],
      [
        "¿Para qué sirve un tiempo límite al llamar a otro servicio?",
        "Para no quedar esperando indefinidamente",
        "Para pagar menos",
        "Para cifrar la llamada",
        "Para repetirla",
      ],
      {
        open: "¿Qué datos ayudan en un registro de error?",
        expected:
          "Fecha, operación, código de la petición y el mensaje técnico, sin claves ni datos personales.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Seguridad de APIs": {
    opening:
      "La página muestra solo el nombre del estudiante. Abro la pestaña Red y en la respuesta viene también el documento, el teléfono y la dirección. Nadie lo pidió, pero ahí está.",
    demo: [
      [
        "Respuesta antes y después de elegir campos",
        "Paso de veinte propiedades a cuatro. Lo que no sale del servidor no se puede copiar.",
      ],
      [
        "Lista de revisión con evidencias",
        'No marco "cumple" porque creo que cumple. Pego la prueba al lado. Donde no la tengo, escribo "sin comprobar".',
      ],
    ],
    realCase:
      "Una casa segura no depende de una cerradura. Hay puerta, reja, vecino atento y nada valioso junto a la ventana. Si algo falla, lo demás sigue ahí.",
    closing:
      "Entrega lo mínimo, limita todo, actualiza lo que instalas y revisa con evidencia. La seguridad es una costumbre, no un sello.",
    summary: [
      "La respuesta lleva solo los campos que hacen falta.",
      "Cantidad, tamaño y frecuencia de los pedidos tienen límite.",
      "Las dependencias también se actualizan y se revisan.",
    ],
    mistakes: [
      ["Devolver el registro completo de la base", "Elige los campos de cada respuesta"],
      ["Correr npm audit fix sin leer", "Mira si te afecta, actualiza y prueba"],
      ["Revisar una sola vez antes de publicar", "Repite con cada cambio importante"],
    ],
    practices: [
      "Limita con más fuerza ingreso y recuperación",
      "Guarda solo los datos que usas",
      "Escribe lo que no pudiste comprobar",
    ],
    activity: {
      objective: "Auditar tu propia API con evidencias y corregir lo más importante.",
      minutes: 120,
      resources: ["La lista de la clase", "Tu API", "npm audit"],
      criteria: [
        "Cada punto tiene evidencia",
        "Los hallazgos están ordenados por impacto y facilidad",
        "Tres correcciones se volvieron a probar",
      ],
      deliverable: "Informe de dos páginas con lo comprobado y lo pendiente.",
      feedback:
        'Un informe honesto con seis "sin comprobar" vale más que uno con todo en verde. Esa sección le dice a tu equipo por dónde seguir.',
    },
    review: [
      [
        "¿Qué riesgo tiene devolver más campos de los que se muestran?",
        "Cualquiera puede leerlos en la respuesta",
        "Ninguno, la página los oculta",
        "Que la página se vea mal",
        "Que falle Git",
      ],
      [
        "¿Qué revisa npm audit?",
        "Fallas conocidas en los paquetes instalados",
        "La ortografía del código",
        "Tus contraseñas",
        "El diseño de la API",
      ],
      {
        open: "¿Cuándo puedes hacer pruebas de seguridad sobre un sistema?",
        expected: "Cuando es tuyo o tienes autorización escrita con un alcance definido.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
