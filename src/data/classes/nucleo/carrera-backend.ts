import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Node.js": {
    what: [
      "¿Qué es Node.js?",
      "Es un programa que ejecuta JavaScript fuera del navegador, por ejemplo en un servidor.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Instálalo y mira la versión",
      "Crea `package.json` con `npm init`",
      "Escribe un archivo y ejecútalo",
      "Crea tu primer servidor",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque con el lenguaje que ya sabes puedes leer archivos, hablar con la base y responder pedidos.",
    ],
  },
  Express: {
    what: [
      "¿Qué es Express?",
      "Es una biblioteca de Node que facilita recibir pedidos y responder según la ruta.",
    ],
    how: [
      "¿Cómo se crea una ruta?",
      "Instala `express`",
      "Escribe `app.get` con la ruta",
      "Lee parámetros y cuerpo",
      "Responde con código y JSON",
    ],
    why: [
      "¿Por qué no hacerlo solo con Node?",
      "Se puede, pero escribirías a mano lo que toda API necesita: rutas, cuerpo del pedido y errores.",
    ],
  },
  "APIs REST": {
    what: [
      "¿Qué es una API REST?",
      "Es una API organizada por recursos, donde la dirección dice qué y el método dice qué hacer.",
    ],
    how: [
      "¿Cómo se diseña?",
      "Nombra recursos en plural",
      "Usa GET, POST, PATCH y DELETE",
      "Responde con el código correcto",
      "Usa el mismo formato de error",
    ],
    why: [
      "¿Por qué seguir la convención?",
      "Porque otra persona adivina cómo pedir los turnos sin preguntarte.",
    ],
  },
  Middleware: {
    what: [
      "¿Qué es un middleware?",
      "Es una función que recibe el pedido antes que tu ruta y puede revisarlo, cambiarlo o detenerlo.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Recibe `req`, `res` y `next`",
      "Haz una sola revisión",
      "Llama a `next()` para seguir",
      "Pon el de errores al final",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque comprobar la sesión se escribe una vez y protege veinte rutas.",
    ],
  },
  "Validaciones en el servidor": {
    what: [
      "¿Por qué validar otra vez en el servidor?",
      "Porque es el único lugar que controlas. El navegador es de la persona y puede enviarte cualquier cosa.",
    ],
    how: [
      "¿Cómo se valida?",
      "Describe el esquema con Zod",
      "Rechaza lo que no cumple",
      "Aplica la regla del negocio",
      "Responde el error de cada campo",
    ],
    why: [
      "¿Qué ganas con un esquema?",
      "Que las reglas quedan escritas en un lugar, y lo que entra a tu código ya tiene la forma correcta.",
    ],
  },
  Autenticación: {
    what: ["¿Qué es la autenticación?", "Es comprobar que la persona es quien dice ser."],
    how: [
      "¿Cómo se implementa?",
      "Guarda el hash, nunca la clave",
      "Compara al ingresar",
      "Crea una sesión",
      "Envíala en una cookie protegida",
    ],
    why: [
      "¿Por qué no guardar la contraseña?",
      "Porque si alguien copia la base, tendría la llave de esa persona aquí y en otros sitios donde la repite.",
    ],
  },
  Autorización: {
    what: ["¿Qué es la autorización?", "Es decidir qué puede hacer alguien que ya ingresó."],
    how: [
      "¿Cómo se comprueba?",
      "Identifica a la persona",
      "Mira su rol",
      "Comprueba que el registro sea suyo",
      "Prueba con otra cuenta",
    ],
    why: [
      "¿Por qué no basta ocultar el botón?",
      "Porque el pedido se puede enviar sin botón. Si cambias el número en la dirección, el servidor debe decir no.",
    ],
  },
  MySQL: {
    what: ["¿Qué es MySQL?", "Es un programa que guarda datos en tablas y responde consultas SQL."],
    how: [
      "¿Cómo se usa desde Node?",
      "Crea la base y las tablas",
      "Abre un conjunto de conexiones",
      "Consulta con parámetros `?`",
      "Programa los respaldos",
    ],
    why: [
      "¿Por qué usar parámetros?",
      "Porque el dato viaja aparte de la consulta y no puede convertirse en una orden.",
    ],
  },
  "Neon como alternativa PostgreSQL": {
    what: [
      "¿Qué es Neon?",
      "Es un servicio que te da una base PostgreSQL en Internet sin que administres el servidor.",
    ],
    how: [
      "¿Cómo se conecta?",
      "Crea el proyecto",
      "Copia la cadena de conexión a `.env`",
      "Consulta con parámetros",
      "Cambia tablas con migraciones",
    ],
    why: [
      "¿Por qué usar ramas de la base?",
      "Porque pruebas un cambio en una copia y los datos reales no corren riesgo.",
    ],
  },
};

export default cores;
