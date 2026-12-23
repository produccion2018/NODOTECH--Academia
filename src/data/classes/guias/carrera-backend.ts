import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Node.js": {
    opening:
      "Hasta ahora tu JavaScript vivía encerrado en una pestaña del navegador. Hoy lo sacamos: va a leer archivos, hablar con la red y atender visitas.",
    demo: [
      [
        "Archivo resumen.js ejecutado en la terminal",
        "Leo gastos.json, sumo por categoría y escribo el resultado. No hay página ni botones. Si el archivo no existe, aviso en vez de caerme.",
      ],
      [
        "Servidor en el puerto 3000",
        "Abro el navegador y escribo la dirección local. Quien responde esta vez es mi propio programa.",
      ],
    ],
    realCase:
      "Un mesero que toma un pedido y se queda parado frente a la cocina hasta que esté listo atiende una mesa por hora. Node es el que anota, sigue con otra mesa y vuelve cuando suena la campana.",
    closing:
      "Mismo lenguaje, otro lugar: sin document, con archivos y red. No bloquees el hilo y no subas node_modules.",
    mistakes: [
      [
        "Usar document en Node",
        "Eso es del navegador; en Node trabajas con archivos, red y procesos",
      ],
      ["Leer archivos grandes con la versión Sync en un servidor", "Usa fs/promises con await"],
      [
        'Borrar package-lock.json para "arreglar"',
        "Es el que garantiza las mismas versiones en todos los equipos",
      ],
    ],
    practices: [
      "Usa la versión LTS",
      "Escribe los comandos del proyecto en scripts",
      "Separa el cálculo del servidor para poder probarlo",
    ],
    activity: {
      objective: "Crear un programa de consola y un servidor que compartan la misma lógica.",
      minutes: 90,
      resources: ["Node.js LTS", "Editor de código", "Un archivo gastos.json inventado"],
      criteria: [
        "El programa avisa si falta el archivo",
        "Las tres direcciones responden lo esperado",
        "El cálculo vive en un módulo usado por ambos",
      ],
      deliverable: "Repositorio con los dos programas y sus comandos en package.json.",
      feedback:
        "Si copiaste el cálculo en los dos archivos, haz la prueba: cambia una regla en uno solo y mira cómo se contradicen.",
    },
    review: [
      [
        "¿Qué guarda package.json?",
        "Los datos del proyecto, sus dependencias y sus comandos",
        "El código de las librerías",
        "Las claves secretas",
        "El historial de cambios",
      ],
      ["¿Qué módulo de Node sirve para leer archivos?", "fs", "http", "dom", "file.js"],
      {
        open: "¿Qué significa que Node no deba bloquearse?",
        expected:
          "Que un trabajo largo en el hilo principal deja esperando a todas las demás peticiones.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Express: {
    opening:
      "Tu servidor tiene doce if seguidos preguntando por la dirección. Agregar otro da miedo. Express cambia esa escalera por una lista de rutas que se lee como un índice.",
    demo: [
      [
        "Ruta con parámetro y ruta fija en mal orden",
        'Pido /recientes y me responde "no existe el libro recientes". La ruta con :id la atrapó primero. Las cambio de lugar y funciona.',
      ],
      [
        "Petición POST sin express.json",
        "El cuerpo llega indefinido. Agrego una línea arriba de las rutas y aparece el libro.",
      ],
    ],
    realCase:
      'En la recepción de un edificio, el portero mira a dónde vas y te manda al piso correcto. Si pone primero la regla "todos al cuarto", nadie llega al segundo.',
    closing:
      "Params para identificar, query para filtrar, body para enviar. Una respuesta por petición y las rutas en buen orden.",
    mistakes: [
      ["Responder dos veces en la misma ruta", "Usa return al responder dentro de un if"],
      ["Poner el 404 general al comienzo", "Va después de todas las rutas"],
      [
        "Comparar id con === sin convertir",
        "params siempre llega como texto; usa Number(req.params.id)",
      ],
    ],
    practices: [
      "Agrupa rutas del mismo tema en un Router",
      "Devuelve el código de estado correcto",
      "Prueba cada ruta con curl antes de hacer la página",
    ],
    activity: {
      objective: "Crear una API pequeña con rutas de lectura y creación.",
      minutes: 80,
      resources: ["Proyecto de Node con Express", "curl o un cliente de API"],
      criteria: [
        "Un id inexistente responde 404",
        "Crear un libro responde 201 con el libro",
        "Demuestras el efecto del orden de las rutas",
      ],
      deliverable: "Código y capturas con el código de estado visible.",
      feedback:
        "Una API que responde 200 con un mensaje de error confunde a quien la usa. Revisa que cada falla tenga su código.",
    },
    review: [
      [
        "¿Dónde llega el autor en /api/libros?autor=Gabo?",
        "En req.query.autor",
        "En req.params.autor",
        "En req.body.autor",
        "En req.autor",
      ],
      [
        "¿Qué hace app.listen(3000)?",
        "Pone el servidor a escuchar en ese puerto",
        "Descarga 3000 archivos",
        "Crea una ruta",
        "Espera tres segundos",
      ],
      {
        open: "¿Para qué sirve un Router en Express?",
        expected: "Para agrupar rutas relacionadas en un archivo y mantener ordenado el proyecto.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "APIs REST": {
    opening:
      "Te entregan una API con direcciones como /traerCurso, /borrar_curso_ya y /cursoNuevo2. Para usarla hay que adivinar. Hoy diseñas una que se entienda sola.",
    demo: [
      [
        "Tabla de método y dirección",
        "Un solo sustantivo, cursos, y cuatro verbos que ya existen: GET, POST, PATCH y DELETE. Nada que memorizar.",
      ],
      [
        "Respuesta de error con código, mensaje y campo",
        'Mando un correo repetido. No recibo un simple "error": me dice qué campo y qué pasó. La página puede mostrarlo tal cual.',
      ],
    ],
    realCase:
      "Las direcciones de una ciudad con calles y carreras numeradas se deducen. En una donde cada casa tiene apodo, siempre toca preguntar. Las APIs también tienen barrios así.",
    closing:
      "Sustantivos en la dirección, el verbo en el método, códigos honestos y una sola forma de error. Lo publicado es una promesa.",
    mistakes: [
      ["Poner verbos en la dirección", "Usa DELETE /cursos/7, no /borrarCurso?id=7"],
      ["Devolver 200 con un error adentro", "Usa 400, 404, 409 o el que corresponda"],
      ["Entregar diez mil registros de una vez", "Pagina y dilo en la respuesta"],
    ],
    practices: [
      "Escribe el contrato antes del código",
      "Usa plurales en todas las rutas",
      "Agrega campos nuevos sin quitar los viejos",
    ],
    activity: {
      objective: "Diseñar un contrato de API y comprobar que otra persona lo entienda.",
      minutes: 90,
      resources: [
        "Papel o documento",
        "Un compañero que lo pruebe",
        "Express para las tres operaciones",
      ],
      criteria: [
        "Entre diez y doce operaciones con método y códigos",
        "Una sola forma de error",
        "Anotas qué cambió al implementarlo",
      ],
      deliverable: "Contrato, dudas de quien lo probó y código de tres operaciones.",
      feedback:
        'Si cancelar una cita borra el registro, el consultorio pierde la historia. Muchas veces "borrar" en la vida real es cambiar un estado.',
    },
    review: [
      ["¿Qué método se usa para crear un recurso?", "POST", "GET", "DELETE", "HEAD"],
      [
        "¿Qué comunica un código 201?",
        "Que se creó algo nuevo",
        "Que no se encontró",
        "Que falta permiso",
        "Que el servidor falló",
      ],
      {
        open: "¿Qué quiere decir que una operación sea idempotente?",
        expected: "Que repetirla deja el mismo resultado que hacerla una sola vez.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Middleware: {
    opening:
      "Quieres anotar cuánto tarda cada una de tus veinte rutas. ¿Vas a pegar el mismo código veinte veces? Hoy lo escribes en un solo lugar por donde pasan todas.",
    demo: [
      [
        "Registro con método, ruta y duración",
        "Guardo la hora al entrar y anoto cuando la respuesta termina. Cada petición deja su renglón.",
      ],
      [
        "Middleware sin next",
        "El navegador se queda girando. No hay error ni respuesta: la petición quedó atrapada en ese puesto.",
      ],
    ],
    realCase:
      "En un aeropuerto pasas por documento, rayos X y puerta de embarque, en ese orden. Cada puesto te deja seguir o te detiene. Si uno se queda dormido, la fila entera espera.",
    closing:
      "Una fila de puestos: cada uno hace algo, responde o llama a next. El orden importa y el de errores va al final con cuatro parámetros.",
    mistakes: [
      ["Olvidar next()", "Todo middleware responde o deja seguir"],
      ["Poner el registro después de las rutas", "Va primero, para que vea todas las peticiones"],
      ["Quitar un parámetro del manejador de errores", "Express lo reconoce por tener cuatro"],
    ],
    practices: [
      "Un middleware, una tarea",
      "Aplica solo donde haga falta",
      "Usa paquetes conocidos para cabeceras y límites",
    ],
    activity: {
      objective: "Construir una cadena de middleware y entender el efecto del orden.",
      minutes: 80,
      resources: ["Tu API de biblioteca", "Terminal"],
      criteria: [
        "Cada petición queda registrada con duración",
        "La número once recibe 429",
        "Describes qué cambió al alterar el orden",
      ],
      deliverable: "Código, un fragmento del registro y tu explicación sobre los dos servidores.",
      feedback:
        "Con dos servidores, cada uno lleva su propia cuenta en memoria: el límite de diez se vuelve veinte. Por eso se usa un lugar compartido.",
    },
    review: [
      [
        "¿Qué recibe una función middleware normal?",
        "req, res y next",
        "Solo res",
        "error y data",
        "app y puerto",
      ],
      ['¿Qué código corresponde a "demasiadas peticiones"?', "429", "201", "301", "404"],
      {
        open: "¿Para qué sirve un identificador único por petición?",
        expected: "Para seguir una misma petición en los registros y encontrar qué pasó con ella.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Validaciones en el servidor": {
    opening:
      "Tu formulario no deja escribir una edad negativa. Muy bien. Ahora abro la terminal, escribo una línea y te mando un menos cuarenta. Tu formulario ni se enteró.",
    demo: [
      [
        "curl enviando edad menos cuarenta",
        "La petición llega directo a la API. Si nadie revisa, se guarda. Agrego el esquema y ahora responde 400 con el campo exacto.",
      ],
      [
        "Campo extra rol igual a admin",
        "Lo mando junto con el nombre. El esquema se queda solo con lo que conoce, y el rol inventado desaparece.",
      ],
    ],
    realCase:
      "En un concierto revisan la boleta en la calle y otra vez en la puerta. La primera ayuda a que la fila fluya; la segunda es la que de verdad decide quién entra.",
    closing:
      "En el navegador para ayudar, en el servidor para proteger y en la base para garantizar. Nunca confíes en que el cliente se portó bien.",
    mistakes: [
      ["Guardar req.body completo", "Guarda solo el resultado validado"],
      [
        "Buscar si existe y luego insertar",
        "Agrega UNIQUE en la base; dos personas pueden llegar a la vez",
      ],
      ['Responder "datos inválidos" y nada más', "Di qué campo y qué se espera"],
    ],
    practices: [
      "Escribe el esquema una vez y úsalo en ambos lados",
      "Pon máximos, no solo mínimos",
      "Separa forma del dato y regla de negocio",
    ],
    activity: {
      objective: "Proteger dos operaciones con esquemas y comprobarlo con peticiones hostiles.",
      minutes: 80,
      resources: ["Tu API", "Zod u otra librería de esquemas", "curl"],
      criteria: [
        "Las doce peticiones tienen código esperado y obtenido",
        "Hay una regla de negocio con su mensaje",
        "Los errores se ven junto a cada campo",
      ],
      deliverable: "Tabla de peticiones y código de los esquemas.",
      feedback:
        "Las filas donde lo obtenido no coincide con lo esperado son las valiosas: cada una es un hueco que cerraste.",
    },
    review: [
      [
        "¿Qué es una regla de negocio?",
        "Una condición propia del caso, como que no se supere el cupo",
        "El tipo de un dato",
        "El color de un botón",
        "Un error de red",
      ],
      [
        "¿Qué restricción de la base evita correos repetidos?",
        "UNIQUE",
        "DEFAULT",
        "ORDER BY",
        "LIMIT",
      ],
      {
        open: "¿Por qué se valida también el tamaño máximo de un texto?",
        expected:
          "Para evitar que alguien envíe contenidos enormes que gasten recursos o dañen la interfaz.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Autenticación: {
    opening:
      "Si mañana alguien se roba tu base de datos, ¿podría leer las contraseñas de tus usuarios? La respuesta correcta es que ni tú puedes leerlas.",
    demo: [
      [
        "Dos usuarios con la misma contraseña",
        "Miro la base y los dos valores son distintos. Cada uno lleva su sal. Ver uno no dice nada del otro.",
      ],
      [
        "Cookie en las herramientas del navegador",
        "Tiene HttpOnly, Secure y SameSite. Escribo document.cookie en la consola y la sesión no aparece.",
      ],
    ],
    realCase:
      "En un guardarropa te dan una ficha, no te preguntan tu nombre cada vez. La ficha no dice qué dejaste, solo permite encontrarlo. Al salir la devuelves y deja de servir.",
    closing:
      "Hash lento con sal, sesión en cookie protegida, límite de intentos y cierre real en el servidor. Y si puedes, usa un servicio que ya lo resolvió.",
    mistakes: [
      [
        "Guardar la contraseña cifrada para poder verla",
        "Se guarda un hash, que no se devuelve a texto",
      ],
      ['Decir "ese correo no existe"', "Usa un solo mensaje para correo y contraseña"],
      ["Cerrar sesión borrando solo la cookie", "Elimina también la sesión en el servidor"],
    ],
    practices: [
      "Usa scrypt, Argon2id o bcrypt",
      "Permite contraseñas largas y pegar desde un gestor",
      "Ofrece segundo factor a quien administra",
    ],
    activity: {
      objective: "Entender por dentro un ingreso seguro construyendo uno de práctica.",
      minutes: 120,
      resources: [
        "Tu API local",
        "Datos ficticios",
        "Documentación de un proveedor de autenticación",
      ],
      criteria: [
        "Dos contraseñas iguales producen valores distintos",
        "El sexto intento queda bloqueado",
        "La cookie vieja no sirve después de salir",
      ],
      deliverable: "Código, evidencias y la comparación de cinco puntos con el proveedor.",
      feedback:
        "Tu lista de cinco cosas debería asustarte un poco: recuperación, dispositivos nuevos, filtraciones, segundo factor. Por eso rara vez se hace desde cero.",
    },
    review: [
      [
        "¿Qué responde la autenticación?",
        "Quién eres",
        "Qué puedes hacer",
        "Cuánto pagas",
        "Desde dónde navegas",
      ],
      [
        "¿Para qué sirve la sal en un hash?",
        "Para que contraseñas iguales den resultados distintos",
        "Para que sea más rápido",
        "Para recuperar la contraseña",
        "Para acortar el texto",
      ],
      {
        open: "¿Qué hace la opción Secure de una cookie?",
        expected: "Que el navegador solo la envíe por conexiones HTTPS.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Autorización: {
    opening:
      "Entras a ver tu factura número 1520. Cambias el 1520 por 1521 y aparece la de otra persona. No fue un ataque sofisticado: fue sumar uno.",
    demo: [
      [
        "Mi aplicación local con el id cambiado",
        "Inicio sesión como estudiante y pido la entrega de otro. Responde. Agrego la comprobación de propiedad y ahora da 404.",
      ],
      [
        "Matriz de operaciones y roles",
        'Lleno cada casilla con sí, no o solo lo propio. Las casillas "solo lo propio" son donde aparecen los errores.',
      ],
    ],
    realCase:
      "La tarjeta del hotel abre la puerta principal y tu habitación. Que hayas entrado al hotel no significa que puedas abrir la 305 de tu vecino.",
    closing:
      "Rol y propiedad, siempre en el servidor, y negar por defecto. Lo que no pruebes, supón que está abierto.",
    mistakes: [
      [
        "Esconder el botón y darse por satisfecho",
        "La ruta se puede llamar sin la página; revisa ahí",
      ],
      ["Creer en el usuarioId que manda el cuerpo", "Toma la identidad de la sesión"],
      [
        "Copiar la comprobación en cada ruta a mano",
        "Ponla en un middleware y prueba las que falten",
      ],
    ],
    practices: [
      "Escribe la matriz antes del código",
      "Filtra por dueño en la misma consulta",
      "Automatiza los intentos indebidos",
    ],
    activity: {
      objective:
        "Definir permisos, implementarlos y demostrar que no se pueden saltar en tu aplicación.",
      minutes: 110,
      resources: ["Tu aplicación local", "Tres cuentas ficticias, una por rol"],
      criteria: [
        "La matriz cubre diez operaciones",
        "Los seis intentos quedan rechazados",
        "Tres intentos son pruebas automáticas",
      ],
      deliverable: "Matriz, resultados y la falla que encontraste.",
      feedback:
        "Si no encontraste ninguna falla, busca en las rutas de listado y en las de edición: son las que suelen quedar sin comprobar.",
    },
    review: [
      [
        "¿Qué responde la autorización?",
        "Qué puede hacer una persona ya identificada",
        "Quién es la persona",
        "Cuál es su contraseña",
        "Qué navegador usa",
      ],
      [
        "¿Cuándo corresponde un 401?",
        "Cuando no hay una sesión válida",
        "Cuando el dato no existe",
        "Cuando el servidor falla",
        "Cuando se creó un registro",
      ],
      {
        open: "¿Por qué a veces se responde 404 en vez de 403?",
        expected: "Para no confirmar que existe un recurso que esa persona no puede ver.",
      },
    ],
    reviewMode: "sin-ia",
  },
  MySQL: {
    opening:
      "Reinicias tu servidor y todos los libros desaparecen. Claro: vivían en la memoria. Hoy les damos una casa que no se borra al apagar la luz.",
    demo: [
      [
        "Tabla con DECIMAL y FOREIGN KEY",
        "El dinero va en DECIMAL, nunca en FLOAT. Intento guardar un préstamo de un lector que no existe y la base se niega.",
      ],
      [
        "Buscador con comillas y OR",
        "Escribo el texto sospechoso en mi copia local. Con parámetros, la base busca un libro que se llame así. No encuentra nada, y eso es justo lo que queremos.",
      ],
    ],
    realCase:
      "El índice de un directorio te lleva a la letra M sin pasar por la A. Sin él, para encontrar a Martínez lees todos los nombres. EXPLAIN te cuenta cuál de las dos cosas hizo la base.",
    closing:
      "Tipos correctos, consultas con parámetros, un usuario con lo mínimo y un respaldo que hayas probado. Un respaldo sin probar es un deseo.",
    mistakes: [
      ["Unir texto para armar la consulta", "Usa ? y pasa los valores aparte"],
      ["Abrir una conexión por petición", "Crea un pool al iniciar"],
      ["Usar utf8 a secas en MySQL", "Elige utf8mb4 para admitir todos los caracteres"],
    ],
    practices: [
      "Guarda el script que crea las tablas",
      "Crea índices según tus consultas reales",
      "Practica la recuperación, no solo la copia",
    ],
    activity: {
      objective: "Conectar una API a MySQL con consultas seguras y un respaldo comprobado.",
      minutes: 120,
      resources: ["MySQL 8", "Paquete mysql2", "Tu API de biblioteca"],
      criteria: [
        "El usuario de la aplicación no es root",
        "El texto hostil se trata como texto",
        "Recuperaste la tabla borrada desde el respaldo",
      ],
      deliverable: "Script SQL, código y los dos resultados de EXPLAIN.",
      feedback:
        "En EXPLAIN mira cuántas filas estimó leer. Con tan pocos datos el tiempo casi no cambia, pero ese número sí.",
    },
    review: [
      [
        "¿Qué hace una clave foránea en MySQL?",
        "Obliga a que el valor exista en la otra tabla",
        "Acelera el servidor",
        "Cifra la columna",
        "Numera las filas",
      ],
      [
        "¿Qué muestra EXPLAIN?",
        "Cómo planea la base ejecutar la consulta",
        "El significado de cada columna",
        "Los permisos",
        "El historial",
      ],
      {
        open: "¿Qué es un pool de conexiones?",
        expected: "Un grupo de conexiones abiertas que se reutilizan entre peticiones.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Neon como alternativa PostgreSQL": {
    opening:
      "Quieres probar un cambio en la base sin arriesgar los datos. Con código harías una rama. ¿Y con los datos? Hoy vas a crear una rama de una base entera.",
    demo: [
      [
        "Panel de Neon con una rama de prueba",
        "La creo en segundos, agrego una columna y miro la principal: sigue intacta. Puedo equivocarme aquí las veces que quiera.",
      ],
      [
        "Primera consulta después de un descanso",
        "Tarda más, porque la base estaba dormida. La segunda vuelve a su ritmo. Lo mido para no imaginarlo.",
      ],
    ],
    realCase:
      "Una tienda que solo vende los fines de semana no necesita pagar un servidor prendido el martes a las tres de la mañana. A cambio, el primer cliente del sábado espera un momento.",
    closing:
      "PostgreSQL administrado, parámetros con signo pesos, migraciones escritas y ramas para probar. La cadena de conexión es una contraseña.",
    mistakes: [
      ["Dejar los ? de MySQL", "En pg se escriben $1, $2, en orden"],
      [
        "Agregar una columna NOT NULL sin valor a una tabla con filas",
        "Da un valor por defecto o hazlo en pasos",
      ],
      ["Pegar la cadena de conexión en el código", "Va en .env y en el panel de la plataforma"],
    ],
    practices: [
      "Escribe cada cambio como migración",
      "Usa RETURNING para recibir lo creado",
      "Prueba en una rama con datos inventados",
    ],
    activity: {
      objective: "Pasar una API de MySQL a PostgreSQL y ensayar una migración en una rama.",
      minutes: 110,
      resources: ["Cuenta gratuita de Neon", "Paquete pg", "Tu script de MySQL"],
      criteria: [
        "La lista de diferencias tiene ejemplos",
        "La migración se probó primero en la rama",
        "Hay medidas de la primera y la segunda consulta",
      ],
      deliverable: "Script convertido, migración y conclusión con dos razones por base.",
      feedback:
        'Buenas razones hablan de tu proyecto: visitas, equipo, costo, dónde se publica. "Es mejor" no es una razón.',
    },
    review: [
      [
        "¿Qué tipo de base ofrece Neon?",
        "PostgreSQL administrado",
        "MySQL en tu equipo",
        "Un archivo de Excel",
        "Una base de documentos",
      ],
      [
        "¿Para qué sirve una migración?",
        "Para describir y repetir un cambio en la estructura de la base",
        "Para mudarse de país",
        "Para borrar datos viejos",
        "Para hacer respaldos",
      ],
      {
        open: "¿Qué cuidado requiere una rama creada con datos reales?",
        expected:
          "El mismo que la principal: contiene los mismos datos personales, así que se limita el acceso y se borra al terminar.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
