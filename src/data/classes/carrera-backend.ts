import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Node.js": clase({
    description:
      "Ejecutas JavaScript en tu computador, usas módulos y paquetes, y creas tu primer servidor.",
    durationMinutes: 40,
    objectives: [
      "Ejecutar programas con Node",
      "Usar módulos y package.json",
      "Leer archivos sin bloquear",
      "Levantar un servidor HTTP mínimo",
    ],
    topics: ["Qué es Node", "Módulos", "npm y package.json", "Primer servidor"],
    concepts: [
      ["Node.js", "Entorno que ejecuta JavaScript fuera del navegador."],
      ["npm", "Administrador que instala paquetes y ejecuta los comandos de un proyecto."],
      ["Dependencia", "Paquete de otras personas que tu proyecto necesita."],
      ["LTS", "Versión con soporte de largo plazo, la indicada para proyectos reales."],
    ],
    theory: `Hasta ahora tu JavaScript vivía encerrado en una pestaña. Con Node puede leer archivos, conectarse a una base de datos y atender a miles de navegadores.

## Lo que cambia

El lenguaje es el mismo. No existen \`document\` ni \`window\`, porque no hay página. A cambio tienes módulos para archivos, red y sistema.

## Instalar

Descarga la versión **LTS** desde nodejs.org. En diciembre de 2026 la más reciente es la 26. Comprueba con \`node -v\`. Para tener varias, usa un gestor como nvm o fnm.

## package.json

\`npm init -y\` lo crea. Describe el proyecto, sus dependencias y sus comandos. Agrega \`"type": "module"\` para usar \`import\` y \`export\`. \`npm install paquete\` lo agrega; \`npm install -D\`, solo para desarrollo. \`package-lock.json\` fija las versiones exactas: guárdalo en Git. \`node_modules\`, no.

Antes de instalar algo, mira cuánto se usa, cuándo se actualizó y si el nombre está bien escrito. Existen paquetes maliciosos con nombres casi iguales.

## No bloquear

Node atiende a todos con un hilo principal. Mientras espera un archivo o una consulta, sigue con otras peticiones; por eso casi todo es asíncrono. En cambio, un cálculo de diez segundos deja a todos esperando. Evita funciones terminadas en \`Sync\` dentro de un servidor.

## Un servidor

El módulo \`node:http\` alcanza para responder. Con \`node --watch servidor.js\` se reinicia al guardar. Escribir todo así se vuelve repetitivo: en la próxima clase Express hará el trabajo pesado.`,
    example: `// servidor.js  (package.json con "type": "module")
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const puerto = process.env.PORT ?? 3000;

const servidor = createServer(async (req, res) => {
  if (req.url === "/api/cursos") {
    try {
      const texto = await readFile("cursos.json", "utf8");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(texto);
    } catch {
      res.writeHead(500).end("No se pudo leer el archivo");
    }
    return;
  }
  res.writeHead(404).end("No encontrado");
});

servidor.listen(puerto, () => {
  console.log(\`Escuchando en http://localhost:\${puerto}\`);
});`,
    exampleLanguage: "javascript",
    slidesTitle: "Node.js: JavaScript fuera del navegador",
    slides: [
      {
        title: "El mismo lenguaje, otro lugar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Navegador", items: ["`document`", "`window`", "Clics"] },
            { title: "Node", items: ["Archivos", "Red", "Base de datos"] },
          ],
        },
      },
      {
        title: "Dos módulos se hablan",
        code: {
          language: "javascript",
          source: `// precio.js
export function conIva(valor) {
  return Math.round(valor * 1.19);
}

// index.js
import { conIva } from "./precio.js";
console.log(conIva(10000)); // 11900`,
        },
      },
      {
        title: "package.json",
        code: {
          language: "json",
          source: `{
  "type": "module",
  "scripts": {
    "dev": "node --watch servidor.js",
    "start": "node servidor.js"
  }
}`,
        },
      },
      {
        title: "Qué va a Git",
        diagram: {
          kind: "tabla",
          headers: ["Archivo", "¿Se guarda?"],
          rows: [
            ["`package.json`", "Sí"],
            ["`package-lock.json`", "Sí"],
            ["`node_modules/`", "No"],
          ],
        },
      },
      {
        title: "Un hilo que no se queda esperando",
        diagram: {
          kind: "flujo",
          steps: [
            "Llega A, pide archivo",
            "Atiende a B",
            "Atiende a C",
            "Archivo listo, responde a A",
          ],
        },
      },
      {
        title: "Antes de instalar un paquete",
        points: ["¿Está bien escrito el nombre?", "¿Se mantiene?", "¿Lo necesito de verdad?"],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Usa la versión LTS.",
          '`import` con `"type": "module"`.',
          "Nunca bloquees el hilo principal.",
        ],
      },
    ],
    activity: {
      title: "Herramienta de consola y servidor",
      instructions: `Crea un proyecto con dos programas.

- El primero lee un archivo \`gastos.json\`, calcula el total por categoría y escribe un \`resumen.txt\`. Maneja el caso en que el archivo no exista.
- El segundo es un servidor que muestra el resumen en \`/\`, los datos en \`/api/gastos\` y un 404 en lo demás.
- Separa el cálculo en un módulo que usen ambos.
- Agrega comandos en \`package.json\`.

Prueba cada dirección en el navegador y explica qué guardaste en Git.`,
    },
    questions: [
      opcion(
        "¿Qué objeto NO existe en Node?",
        "document",
        ["console", "process", "Array"],
        "No hay página que manipular.",
      ),
      opcion(
        "¿Qué archivo fija las versiones exactas instaladas?",
        "package-lock.json",
        ["README.md", "node_modules", ".gitignore"],
        "Permite que todo el equipo instale lo mismo.",
      ),
      opcion(
        "Un servidor hace un cálculo de diez segundos en el hilo principal. ¿Qué pasa?",
        "Las demás peticiones esperan",
        ["Se crean más servidores solos", "Nada", "Se apaga el computador"],
        "Node atiende con un hilo principal; no se debe bloquear.",
      ),
      opcion(
        "¿Qué versión eliges para un proyecto real?",
        "La LTS vigente",
        ["La más vieja", "Una alfa", "Cualquiera sin soporte"],
        "Recibe correcciones de seguridad durante más tiempo.",
      ),
      vf(
        '`import` en Node se activa con "type": "module" en package.json.',
        true,
        "También sirve usar archivos .mjs.",
      ),
    ],
    resources: [
      [
        "Node.js: introducción (en inglés)",
        "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
      ],
    ],
  }),

  Express: clase({
    description:
      "Organizas un servidor con rutas, parámetros y respuestas usando el framework más conocido de Node.",
    durationMinutes: 40,
    objectives: [
      "Crear rutas con Express",
      "Leer parámetros, consulta y cuerpo",
      "Responder con el código correcto",
      "Dividir rutas en archivos",
    ],
    topics: ["Instalación", "Rutas y parámetros", "Cuerpo JSON", "Router"],
    concepts: [
      ["Express", "Framework mínimo para crear servidores web con Node."],
      ["Ruta", "Combinación de método y dirección que ejecuta una función."],
      ["Parámetro de ruta", "Parte variable de la dirección, como `:id`."],
      ["Router", "Grupo de rutas que se conecta bajo un prefijo."],
    ],
    theory: `Comparar \`req.url\` a mano sirve para dos rutas. Para veinte, necesitas algo que entienda métodos, parámetros y cuerpos. Express lo resuelve sin imponerte una estructura.

## Arrancar

\`npm install express\` instala la versión 5. Creas la aplicación con \`express()\`, defines rutas y llamas a \`listen\`. Con \`app.get("/cursos", (req, res) => ...)\` dices: cuando llegue un GET a esa dirección, ejecuta esto.

## Tres lugares para leer

- \`req.params.id\` en \`/cursos/:id\`: **cuál** recurso.
- \`req.query.ciudad\` en \`/cursos?ciudad=Cartagena\`: filtros opcionales.
- \`req.body\`: los datos enviados. Necesita \`app.use(express.json())\`; sin eso vale \`undefined\`.

Params y query llegan como texto. Convierte y comprueba antes de usar.

## Responder

\`res.json(datos)\` envía JSON con 200. \`res.status(201).json(nuevo)\` al crear. \`res.status(404).json({ error: "..." })\` si no existe. Responde **una sola vez**: si olvidas el \`return\` después de un 404, el código continúa y verás "Cannot set headers after they are sent".

## Errores

En Express 5, si una función \`async\` falla, el error llega solo al manejador de errores. En la 4 había que capturarlo a mano, y muchos tutoriales aún lo muestran.

## Crecer

Un \`Router\` agrupa rutas en su archivo, y lo conectas con \`app.use("/api/cursos", cursos)\`. El orden importa: Express prueba de arriba abajo. Por eso el 404 general va al final, y \`/cursos/nuevos\` antes de \`/cursos/:id\`.`,
    example: `// cursos.js
import { Router } from "express";
export const cursos = Router();

const datos = [
  { id: 1, titulo: "HTML desde cero", ciudad: "Cartagena" },
  { id: 2, titulo: "Excel básico", ciudad: "Medellín" },
];

cursos.get("/", (req, res) => {
  const { ciudad } = req.query;
  res.json(ciudad ? datos.filter((c) => c.ciudad === ciudad) : datos);
});

cursos.get("/:id", (req, res) => {
  const curso = datos.find((c) => c.id === Number(req.params.id));
  if (!curso) return res.status(404).json({ error: "Curso no encontrado" });
  res.json(curso);
});

// app.js
import express from "express";
import { cursos } from "./cursos.js";

const app = express();
app.use(express.json());
app.use("/api/cursos", cursos);
app.use((req, res) => res.status(404).json({ error: "Ruta no encontrada" }));
app.listen(process.env.PORT ?? 3000);`,
    exampleLanguage: "javascript",
    slidesTitle: "Express: rutas en pocas líneas",
    slides: [
      {
        title: "Una ruta es método más dirección",
        code: {
          language: "javascript",
          source: `app.get("/cursos", (req, res) => {
  res.json(cursos);
});`,
        },
      },
      {
        title: "Tres lugares para leer",
        diagram: {
          kind: "tabla",
          headers: ["Petición", "Se lee en"],
          rows: [
            ["`/cursos/7`", "`req.params.id`"],
            ["`/cursos?ciudad=Cali`", "`req.query.ciudad`"],
            ["Cuerpo JSON", "`req.body`"],
          ],
        },
        note: "Los dos primeros siempre son texto.",
      },
      {
        title: "¿req.body es undefined?",
        code: { language: "javascript", source: "app.use(express.json()); // antes de las rutas" },
      },
      {
        title: "Responde una sola vez",
        code: {
          language: "javascript",
          source: `if (!curso) {
  return res.status(404).json({ error: "No existe" });
}
res.json(curso);`,
        },
        note: "Sin `return`, se intentaría responder dos veces.",
      },
      {
        title: "El orden importa",
        diagram: {
          kind: "flujo",
          steps: ["express.json()", "/cursos/nuevos", "/cursos/:id", "404 general"],
        },
      },
      {
        title: "Un archivo por tema",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "`cursos.js`", items: ["Router de cursos"] },
            { title: "`docentes.js`", items: ["Router de docentes"] },
            { title: "`app.js`", items: ["Une todo"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Params dice cuál, query filtra.",
          "`return` al responder errores.",
          "El 404 general va al final.",
        ],
      },
    ],
    activity: {
      title: "Servidor de una biblioteca",
      instructions: `Crea con Express una biblioteca con datos en memoria.

- \`GET /api/libros\`, con filtro opcional por autor.
- \`GET /api/libros/:id\`, con 404 si no existe.
- \`POST /api/libros\`, que responda 201 con el libro creado.
- \`GET /api/libros/recientes\`, y demuestra qué pasa si la colocas después de \`/:id\`.

Usa un Router y prueba las cuatro con \`curl\` o un cliente de API. Entrega capturas con el código de estado visible.`,
    },
    questions: [
      opcion(
        "En `/cursos/:id`, ¿cómo obtienes el id?",
        "req.params.id",
        ["req.query.id", "req.body.id", "res.id"],
        "Los dos puntos definen un parámetro de ruta.",
      ),
      opcion(
        "req.body llega undefined en un POST. ¿Qué falta?",
        "app.use(express.json())",
        ["app.get", "Un segundo listen", "res.end()"],
        "Ese middleware interpreta el cuerpo JSON.",
      ),
      opcion(
        '"Cannot set headers after they are sent" suele significar que…',
        "Respondiste dos veces",
        ["El puerto está ocupado", "Falta package.json", "El navegador es viejo"],
        "Normalmente falta un return después de responder.",
      ),
      opcion(
        "¿Dónde se coloca el manejador general de 404?",
        "Después de todas las rutas",
        ["Antes de express.json", "En package.json", "En el navegador"],
        "Express revisa en orden; al inicio atraparía todo.",
      ),
      vf(
        "En Express 5, el error de una función async llega al manejador de errores.",
        true,
        "En la versión 4 había que pasarlo con next.",
      ),
    ],
    resources: [["Express: enrutamiento", "https://expressjs.com/es/guide/routing.html"]],
  }),

  "APIs REST": clase({
    description:
      "Diseñas direcciones, métodos y respuestas predecibles que otras personas entiendan sin preguntarte.",
    durationMinutes: 40,
    objectives: [
      "Nombrar recursos",
      "Elegir método y código de estado",
      "Diseñar errores, filtros y paginación",
    ],
    topics: ["Recursos", "Métodos y estados", "Errores consistentes", "Paginación y versiones"],
    concepts: [
      ["REST", "Estilo de diseño en el que se trabaja con recursos mediante los métodos de HTTP."],
      ["Recurso", "Cosa con dirección propia: un curso, una inscripción."],
      ["Idempotente", "Operación que se puede repetir y deja el mismo resultado."],
      ["Contrato", "Acuerdo sobre qué se envía y qué se recibe."],
    ],
    theory: `Una buena API se adivina. Si conoces \`/cursos\`, deberías acertar cómo pedir docentes sin abrir la documentación.

## Sustantivos, no verbos

La acción ya la dice el método. \`POST /crearCurso\` repite; \`POST /cursos\` basta. Usa plural y minúsculas. Las relaciones se anidan un nivel: \`/cursos/7/inscripciones\`. Más profundo se vuelve incómodo.

## Método y respuesta

- \`GET /cursos\`: 200 con la lista. Vacía también es 200 con \`[]\`.
- \`POST /cursos\`: 201 con el creado.
- \`PATCH /cursos/7\`: cambia algunos campos. \`PUT\` reemplaza todo.
- \`DELETE /cursos/7\`: 204 sin cuerpo.

GET, PUT y DELETE son **idempotentes**: si la red falla y el cliente repite, no pasa nada extra. POST no: repetirlo puede crear dos inscripciones. En pagos se usa una clave de idempotencia para evitarlo.

## Errores que ayudan

Usa siempre la misma forma: un código estable para programas, un mensaje para personas y los campos con problemas. Responde 400 si la petición está mal formada, 409 si choca con algo existente y 422 si los datos no cumplen las reglas. Nunca un 200 con \`"error": true\` por dentro: engaña a quien solo mira el estado.

## Listas grandes

Pon límite desde el primer día: \`?pagina=2&limite=20\`, con un máximo. Filtros y orden también van en la consulta.

## Cambiar sin romper

Agregar un campo es seguro; quitarlo o renombrarlo rompe a otros. Para cambios incompatibles publica \`/v2\`. Documenta con OpenAPI y ejemplos reales.`,
    example: `POST /api/cursos/7/inscripciones HTTP/1.1
Content-Type: application/json

{ "correo": "ana@example.com" }

HTTP/1.1 201 Created
Location: /api/inscripciones/152
Content-Type: application/json

{ "id": 152, "cursoId": 7, "estado": "pendiente" }

--- La misma petición por segunda vez ---

HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "codigo": "INSCRIPCION_REPETIDA",
  "mensaje": "Ese correo ya está inscrito en el curso."
}`,
    exampleLanguage: "http",
    slidesTitle: "Diseñar una API REST",
    slides: [
      {
        title: "Una buena API se adivina",
        diagram: {
          kind: "tabla",
          headers: ["Evita", "Prefiere"],
          rows: [
            ["`POST /crearCurso`", "`POST /cursos`"],
            ["`GET /getCurso?id=7`", "`GET /cursos/7`"],
            ["`POST /cursos/7/borrar`", "`DELETE /cursos/7`"],
          ],
        },
      },
      {
        title: "Cada acción, su respuesta",
        diagram: {
          kind: "tabla",
          headers: ["Petición", "Respuesta"],
          rows: [
            ["`GET /cursos`", "200, aunque esté vacía"],
            ["`POST /cursos`", "201 y el creado"],
            ["`PATCH /cursos/7`", "200 y el cambiado"],
            ["`DELETE /cursos/7`", "204"],
          ],
        },
      },
      {
        title: "¿Puedo repetir sin daño?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["GET", "PUT", "DELETE"] },
            { title: "No", items: ["POST", "Puede crear dos veces"] },
          ],
        },
      },
      {
        title: "Un error útil",
        code: {
          language: "json",
          source: `{
  "codigo": "DATOS_INVALIDOS",
  "mensaje": "Revisa los campos marcados.",
  "campos": { "correo": "Formato inválido" }
}`,
        },
      },
      {
        title: "No mientas con el 200",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mal", items: ['200 con `"error": true`'] },
            { title: "Bien", items: ["409 con código y mensaje"] },
          ],
        },
      },
      {
        title: "Listas con freno",
        code: { language: "http", source: "GET /cursos?ciudad=Cali&pagina=2&limite=20" },
        note: "Define un límite máximo desde el primer día.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Sustantivos en plural.",
          "El estado dice la verdad.",
          "Agregar es seguro; quitar rompe.",
        ],
      },
    ],
    activity: {
      title: "Contrato antes que código",
      instructions: `Diseña en papel la API de un consultorio: pacientes, citas y profesionales.

- Lista entre diez y doce operaciones con método, dirección, códigos y ejemplo de respuesta.
- Define una sola forma de error y tres ejemplos.
- Decide cómo se cancela una cita: ¿DELETE o un cambio de estado? Justifica.
- Intercambia el contrato con alguien e intenta usarlo sin explicaciones.

Implementa después tres operaciones con Express y anota qué del contrato tuviste que cambiar.`,
    },
    questions: [
      opcion(
        "¿Cuál dirección sigue mejor el estilo REST para borrar el curso 7?",
        "DELETE /cursos/7",
        ["GET /borrarCurso/7", "POST /cursos/delete?id=7", "DELETE /curso-borrar"],
        "El método indica la acción y la dirección, el recurso.",
      ),
      opcion(
        "Una búsqueda no encuentra cursos. ¿Qué respondes?",
        "200 con una lista vacía",
        ["404", "500", "204 con error"],
        "La lista existe y está vacía. El 404 es para un recurso concreto que no existe.",
      ),
      opcion(
        "¿Qué código corresponde a una inscripción repetida?",
        "409",
        ["200", "301", "503"],
        "Hay un conflicto con el estado actual.",
      ),
      opcion(
        "La red falló y el cliente no sabe si su petición llegó. ¿Cuál puede repetir con menos riesgo?",
        "PUT",
        ["POST", "Ninguna", "Solo las que crean"],
        "PUT es idempotente: repetirlo deja el mismo estado.",
      ),
      vf(
        "Renombrar un campo de la respuesta no afecta a quienes ya usan la API.",
        false,
        "Rompe a quien lo leía. Requiere una versión nueva o una transición.",
      ),
    ],
    resources: [
      [
        "MDN: métodos de petición HTTP",
        "https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Methods",
      ],
      ["OpenAPI: guía de inicio (en inglés)", "https://learn.openapis.org/"],
    ],
  }),

  Middleware: clase({
    description:
      "Agregas tareas comunes a todas las rutas, como registrar, limitar o manejar errores, sin repetir código.",
    durationMinutes: 35,
    objectives: [
      "Explicar el recorrido de una petición",
      "Escribir middleware propio",
      "Centralizar los errores",
    ],
    topics: ["Qué es", "next", "Orden", "Manejador de errores"],
    concepts: [
      ["Middleware", "Función que se ejecuta entre la llegada de una petición y su respuesta."],
      ["next()", "Llamada que entrega el control a la siguiente función."],
      ["Manejador de errores", "Middleware con cuatro parámetros que recibe los fallos."],
      ["Limitador de peticiones", "Middleware que rechaza a quien pide demasiado en poco tiempo."],
    ],
    theory: `Piensa en la entrada de un edificio: alguien anota tu nombre, otro revisa el documento, otro te da la escarapela. Solo entonces llegas a la oficina. Cada paso puede dejarte seguir o devolverte. Eso es el middleware.

## La forma

Una función con tres parámetros: \`(req, res, next)\`. Puede hacer tres cosas: leer o agregar datos a \`req\`, responder y terminar, o llamar a \`next()\`. Si no hace ninguna de las dos últimas, la petición se queda colgada hasta que el navegador se canse.

## ¿Dónde se aplica?

- \`app.use(registro)\`: a todo.
- \`app.use("/api/admin", exigeAdmin)\`: a un prefijo.
- \`app.post("/cursos", validar, crear)\`: a una ruta.

El **orden** en que los escribes es el orden en que corren. El registro va primero; la identificación, antes de lo que protege; los errores, de últimos.

## El de errores

Tiene **cuatro** parámetros: \`(err, req, res, next)\`. Express lo reconoce por esa cantidad, así que no borres \`next\` aunque no lo uses. Allí registras el detalle para ti y respondes algo prudente para el usuario. Un mensaje de la base de datos en pantalla es un regalo para un atacante.

## No reinventes todo

\`helmet\` agrega cabeceras de seguridad, \`cors\` controla qué sitios pueden llamar y \`express-rate-limit\` frena abusos. Lee qué hacen antes de instalarlos.

Mantén cada middleware pequeño. Si uno registra, valida y consulta la base, son tres.`,
    example: `import express from "express";
const app = express();

// 1. Registro: mide cuánto tardó cada petición
app.use((req, res, next) => {
  const inicio = Date.now();
  res.on("finish", () => {
    console.log(req.method, req.path, res.statusCode, Date.now() - inicio, "ms");
  });
  next();
});

app.use(express.json());

// 2. Solo para esta ruta
function exigeTitulo(req, res, next) {
  if (!req.body?.titulo) {
    return res.status(422).json({ mensaje: "Falta el título" });
  }
  next();
}

app.post("/api/cursos", exigeTitulo, async (req, res) => {
  const curso = await guardarCurso(req.body); // consulta a la base
  res.status(201).json(curso);
});

// 3. Errores: siempre al final y con cuatro parámetros
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ mensaje: "Algo falló. Intenta más tarde." });
});`,
    exampleLanguage: "javascript",
    slidesTitle: "Middleware: pasos en el camino",
    slides: [
      {
        title: "Pasos antes de la oficina",
        diagram: {
          kind: "flujo",
          steps: ["Llega", "Registro", "JSON", "¿Quién eres?", "Ruta", "Respuesta"],
        },
      },
      {
        title: "Tres salidas posibles",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Seguir", items: ["`next()`"] },
            { title: "Terminar", items: ["`res.status(401)...`"] },
            { title: "Fallar", items: ["`throw` o `next(err)`"] },
          ],
        },
        note: "Si no elige ninguna, la petición queda colgada.",
      },
      {
        title: "¿A qué se aplica?",
        diagram: {
          kind: "tabla",
          headers: ["Escribes", "Alcance"],
          rows: [
            ["`app.use(fn)`", "Todo"],
            ['`app.use("/admin", fn)`', "Un prefijo"],
            ['`app.post("/x", fn, ruta)`', "Una ruta"],
          ],
        },
      },
      {
        title: "El orden es el programa",
        diagram: {
          kind: "flujo",
          steps: ["Registro", "express.json", "Identificar", "Rutas", "404", "Errores"],
        },
      },
      {
        title: "Cuatro parámetros",
        code: {
          language: "javascript",
          source: `app.use((err, req, res, next) => {
  console.error(err);              // detalle para ti
  res.status(500).json({
    mensaje: "Algo falló.",        // prudente para el usuario
  });
});`,
        },
      },
      {
        title: "Ayudas conocidas",
        diagram: {
          kind: "tabla",
          headers: ["Paquete", "Hace"],
          rows: [
            ["helmet", "Cabeceras de seguridad"],
            ["cors", "Controla otros sitios"],
            ["express-rate-limit", "Frena abusos"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Responde o llama a `next`.",
          "El orden cambia el resultado.",
          "Un solo lugar para los errores.",
        ],
      },
    ],
    activity: {
      title: "Cadena de middleware",
      instructions: `Agrega a tu biblioteca con Express:

- Un registro con método, ruta, estado y duración.
- Un identificador único por petición, que aparezca en el registro y en la cabecera de respuesta.
- Un limitador propio en memoria: máximo diez peticiones por minuto por dirección, con 429.
- Un manejador de errores y una ruta que falle a propósito.

Cambia el orden de dos pasos y describe qué ocurre. Explica por qué el limitador en memoria no serviría si tuvieras dos servidores.`,
    },
    questions: [
      opcion(
        "Un middleware no responde ni llama a next. ¿Qué ocurre?",
        "La petición queda esperando",
        ["Express continúa solo", "Se envía un 200", "Se reinicia Node"],
        "Nadie termina la petición ni la entrega al siguiente.",
      ),
      opcion(
        "¿Cómo reconoce Express un manejador de errores?",
        "Porque tiene cuatro parámetros",
        ["Por su nombre", "Porque va de primero", "Por el color"],
        "(err, req, res, next). Quitar uno lo vuelve normal.",
      ),
      opcion(
        "Quieres registrar todas las peticiones, incluso las que fallan. ¿Dónde pones el registro?",
        "Al principio",
        ["Después del 404", "Dentro de una ruta", "En el navegador"],
        "Se ejecuta antes de que otra función responda.",
      ),
      opcion(
        "¿Qué muestras al usuario ante un error interno?",
        "Un mensaje general, y guardas el detalle en el registro",
        ["La consulta SQL que falló", "La traza completa", "La clave de la base"],
        "El detalle interno ayuda a un atacante.",
      ),
      vf(
        "Un middleware puede aplicarse a una sola ruta.",
        true,
        "Se escribe entre la dirección y la función final.",
      ),
    ],
    resources: [
      ["Express: usar middleware", "https://expressjs.com/es/guide/using-middleware.html"],
      ["Express: manejo de errores", "https://expressjs.com/es/guide/error-handling.html"],
    ],
  }),

  "Validaciones en el servidor": clase({
    description: "Compruebas cada dato que llega a tu API, porque el formulario se puede saltar.",
    durationMinutes: 35,
    objectives: [
      "Explicar por qué no basta validar en el navegador",
      "Definir esquemas de datos",
      "Devolver errores por campo",
    ],
    topics: ["Confianza", "Esquemas con Zod", "Reglas de negocio", "Mensajes por campo"],
    concepts: [
      ["Validar", "Comprobar que un dato cumple las reglas antes de usarlo."],
      ["Esquema de validación", "Descripción en código de los campos, tipos y límites aceptados."],
      [
        "Normalizar",
        "Dejar un dato en una forma única, como un correo en minúsculas y sin espacios.",
      ],
      ["Regla de negocio", "Condición propia de la organización, como un cupo máximo."],
    ],
    theory: `Tu formulario valida perfecto. Alguien abre la terminal, escribe un \`curl\` y envía una edad de -5 directo a tu API. El navegador nunca participó.

## Dos validaciones, dos propósitos

En el navegador validas para **ayudar**: respuesta inmediata y amable. En el servidor validas para **proteger**: es la única que cuenta. No son alternativas, necesitas ambas.

## Escribir reglas una vez

Con \`if\` sueltos olvidarás alguno. Una biblioteca como **Zod** describe la forma: \`z.object({ edad: z.number().int().min(14) })\`. \`safeParse\` devuelve éxito con los datos limpios o la lista de problemas. El mismo esquema puede usarse en el formulario.

Usa siempre el **resultado** del esquema, no \`req.body\`. Los campos que no declaraste se descartan. Sin eso, alguien podría enviar \`"rol": "admin"\` y, si guardas el cuerpo completo, volverse administrador.

## Capas

- **Forma**: ¿es texto, número, correo?
- **Límites**: largo máximo en todo. Un nombre de cinco millones de letras también es un ataque.
- **Negocio**: ¿hay cupo?, ¿la fecha ya pasó? Requiere consultar la base.
- **Base de datos**: \`UNIQUE\` y \`NOT NULL\`. Dos personas pueden pasar la revisión al mismo tiempo; solo la base garantiza que no haya duplicados.

## Mensajes

Devuelve todos los errores juntos y por campo: es desesperante corregir uno para descubrir otro. Di cómo arreglarlo: "Usa al menos 15 caracteres" ayuda más que "inválida".

Normaliza antes de comparar, pero no "corrijas" datos en silencio.`,
    example: `import { z } from "zod";

const Inscripcion = z.object({
  nombre: z.string().trim().min(2, "Escribe tu nombre").max(80),
  correo: z.string().trim().toLowerCase().max(200).pipe(z.email("Revisa el correo")),
  edad: z.number().int().min(14, "Debes tener al menos 14 años").max(110),
  cursoId: z.number().int().positive(),
});

export function validar(esquema) {
  return (req, res, next) => {
    const resultado = esquema.safeParse(req.body);
    if (!resultado.success) {
      return res.status(422).json({
        codigo: "DATOS_INVALIDOS",
        campos: z.flattenError(resultado.error).fieldErrors,
      });
    }
    req.datos = resultado.data; // limpios y sin campos extra
    next();
  };
}

app.post("/api/inscripciones", validar(Inscripcion), async (req, res) => {
  res.status(201).json(await inscribir(req.datos));
});`,
    exampleLanguage: "javascript",
    slidesTitle: "Validar en el servidor",
    slides: [
      {
        title: "El formulario se puede saltar",
        code: {
          language: "bash",
          source: `curl -X POST https://sitio.example/api/inscripciones \\
  -H "Content-Type: application/json" \\
  -d '{"edad": -5, "rol": "admin"}'`,
        },
      },
      {
        title: "Dos validaciones, dos propósitos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Navegador", items: ["Ayuda", "Inmediata", "Se puede saltar"] },
            { title: "Servidor", items: ["Protege", "Obligatoria", "La que cuenta"] },
          ],
        },
      },
      {
        title: "Un esquema en vez de veinte if",
        code: {
          language: "javascript",
          source: `const Curso = z.object({
  titulo: z.string().trim().min(3).max(120),
  cupo: z.number().int().min(1).max(500),
});`,
        },
      },
      {
        title: "Cuatro filtros",
        diagram: { kind: "flujo", steps: ["Forma", "Límites", "Negocio", "Base de datos"] },
        note: "Solo la base garantiza que no haya dos iguales a la vez.",
      },
      {
        title: "El campo que nadie pidió",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Peligro", items: ["`guardar(req.body)`", 'Entra `"rol": "admin"`'] },
            { title: "Seguro", items: ["`guardar(resultado.data)`", "Solo lo declarado"] },
          ],
        },
      },
      {
        title: "Errores que ayudan",
        code: {
          language: "json",
          source: `{
  "codigo": "DATOS_INVALIDOS",
  "campos": {
    "edad": ["Debes tener al menos 14 años"],
    "correo": ["Revisa el correo"]
  }
}`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "El servidor nunca confía.",
          "Usa el resultado del esquema.",
          "Todos los errores, por campo.",
        ],
      },
    ],
    activity: {
      title: "Intenta romper tu API",
      instructions: `Agrega validación con esquemas a dos operaciones de tu API.

- Escribe doce peticiones hostiles: campos vacíos, tipos cambiados, números enormes, texto de 100.000 letras, campos extra y JSON mal formado.
- Predice el código de cada una antes de enviarla.
- Agrega una regla de negocio, como cupo o fecha, con su propio mensaje.
- Muestra los errores del servidor junto a cada campo del formulario.

Entrega la tabla de peticiones con lo esperado y lo obtenido.`,
    },
    questions: [
      opcion(
        "¿Por qué validar en el servidor si el formulario ya valida?",
        "Porque se puede llamar a la API sin usar el formulario",
        ["Porque el servidor es más bonito", "Porque HTML no valida nada", "Porque es más rápido"],
        "Un curl o las herramientas del navegador saltan el formulario.",
      ),
      opcion(
        "¿Qué debes guardar después de validar?",
        "Los datos que devuelve el esquema",
        ["req.body completo", "La petición entera", "Los mensajes de error"],
        "Los campos no declarados quedan por fuera.",
      ),
      opcion(
        "Dos personas se inscriben con el mismo correo en el mismo instante. ¿Qué impide el duplicado?",
        "Una restricción UNIQUE en la base",
        ["Un placeholder", "El color del botón", "Un console.log"],
        "Ambas pudieron pasar la consulta previa al mismo tiempo.",
      ),
      opcion(
        "¿Cuál mensaje ayuda más?",
        '"La fecha debe ser posterior a hoy"',
        ['"Error 5"', '"Inválido"', '"No"'],
        "Dice qué corregir.",
      ),
      vf(
        "Conviene devolver un solo error por envío para no abrumar.",
        false,
        "Muestra todos por campo, así se corrigen en un intento.",
      ),
    ],
    resources: [
      ["Zod: documentación (en inglés)", "https://zod.dev/"],
      [
        "OWASP: validación de entradas (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
      ],
    ],
  }),

  Autenticación: clase({
    description:
      "Guardas contraseñas de forma segura y mantienes sesiones con cookies, conociendo cuándo usar un servicio hecho.",
    durationMinutes: 45,
    objectives: [
      "Diferenciar autenticación y autorización",
      "Guardar contraseñas con un hash adecuado",
      "Mantener una sesión con cookies seguras",
      "Evaluar un proveedor externo",
    ],
    topics: ["Contraseñas", "Sesiones", "Cookies", "Proveedores"],
    concepts: [
      ["Autenticación", "Comprobar que alguien es quien dice ser."],
      [
        "Hash de contraseña",
        "Resultado de una función lenta y sin regreso que se guarda en lugar de la contraseña.",
      ],
      [
        "Sal",
        "Dato aleatorio agregado a cada contraseña para que dos iguales den hashes distintos.",
      ],
      ["Sesión", "Registro que recuerda a una persona después de entrar."],
    ],
    theory: `**Autenticación** responde "¿quién eres?". **Autorización**, "¿qué puedes hacer?". Hoy, la primera.

## La regla de oro

Nunca guardes una contraseña, ni siquiera cifrada. Guarda un **hash** con una función lenta hecha para esto: Argon2id, scrypt o bcrypt. MD5 y SHA-256 son rápidas, justo lo que quiere quien intenta miles de millones de combinaciones. Para entrar, calculas de nuevo y comparas.

La **sal** la agregan estas funciones por su cuenta: dos personas con la misma clave tendrán hashes distintos.

## Recordar

HTTP no tiene memoria. Al entrar, el servidor crea una sesión con un identificador aleatorio largo y lo envía en una cookie:

- \`HttpOnly\`: el JavaScript de la página no puede leerla.
- \`Secure\`: solo viaja por HTTPS.
- \`SameSite=Lax\`: limita envíos desde otros sitios.

Al salir, borra la sesión también en el servidor. Los JWT son otra opción: contienen los datos firmados, pero cancelar uno antes de que venza cuesta más. No los guardes en \`localStorage\`, donde un script malicioso puede leerlos.

## Detalles que importan

- Mensaje único: "Correo o contraseña incorrectos". Decir cuál falló revela quién tiene cuenta.
- Limita los intentos.
- Recuperación con un enlace de un solo uso que vence pronto.
- Ofrece segundo factor.

## ¿Hacerlo tú?

Constrúyelo una vez para entender. En producción usa una solución probada: Better Auth, Auth.js, Clerk o la autenticación de tu plataforma. Un error aquí expone a todas las personas que confiaron en ti.`,
    example: `import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const derivar = promisify(scrypt);

export async function crearHash(clave) {
  const sal = randomBytes(16);
  const hash = await derivar(clave, sal, 64);
  return \`\${sal.toString("hex")}:\${hash.toString("hex")}\`;
}

export async function coincide(clave, guardado) {
  const [sal, hash] = guardado.split(":").map((x) => Buffer.from(x, "hex"));
  return timingSafeEqual(hash, await derivar(clave, sal, 64));
}

const guardado = await crearHash("tres ríos y una montaña");
console.log(await coincide("tres ríos y una montaña", guardado)); // true
console.log(await coincide("123456", guardado)); // false

// En la ruta de ingreso, con Express:
// res.cookie("sesion", idAleatorio, {
//   httpOnly: true, secure: true, sameSite: "lax", maxAge: 7 * 24 * 60 * 60 * 1000,
// });`,
    exampleLanguage: "javascript",
    slidesTitle: "Autenticación: saber quién es",
    slides: [
      {
        title: "Dos preguntas distintas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Autenticación", items: ["¿Quién eres?"] },
            { title: "Autorización", items: ["¿Qué puedes hacer?"] },
          ],
        },
      },
      {
        title: "Nunca guardes la contraseña",
        diagram: {
          kind: "flujo",
          steps: ["Contraseña", "+ sal", "Función lenta", "Hash guardado"],
        },
        note: "No se puede volver atrás. Solo recalcular y comparar.",
      },
      {
        title: "Lento a propósito",
        diagram: {
          kind: "tabla",
          headers: ["Función", "¿Para contraseñas?"],
          rows: [
            ["Argon2id, scrypt, bcrypt", "Sí"],
            ["SHA-256", "No, demasiado rápida"],
            ["MD5", "No"],
          ],
        },
      },
      {
        title: "Una sesión paso a paso",
        diagram: {
          kind: "flujo",
          steps: [
            "Correo y clave",
            "Comprueba hash",
            "Crea sesión",
            "Cookie",
            "Siguiente petición la trae",
          ],
        },
      },
      {
        title: "Tres candados para la cookie",
        diagram: {
          kind: "tabla",
          headers: ["Opción", "Evita"],
          rows: [
            ["`HttpOnly`", "Que un script la lea"],
            ["`Secure`", "Que viaje sin cifrar"],
            ["`SameSite=Lax`", "Envíos desde otros sitios"],
          ],
        },
      },
      {
        title: "No reveles quién tiene cuenta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mal", items: ['"Ese correo no existe"'] },
            { title: "Bien", items: ['"Correo o contraseña incorrectos"'] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Hash lento con sal, nunca el original.",
          "Cookie con tres opciones.",
          "En producción, una solución probada.",
        ],
      },
    ],
    activity: {
      title: "Construye un ingreso para entenderlo",
      instructions: `Con datos ficticios, implementa registro, ingreso, perfil y salida.

- Guarda contraseñas con scrypt o Argon2id y muestra que dos iguales producen hashes distintos.
- Usa una cookie con las tres opciones y sesiones en memoria.
- Limita a cinco intentos cada quince minutos.
- Comprueba que después de salir, la cookie vieja ya no sirva.

Compara tu versión con un proveedor conocido: enumera cinco cosas que él resuelve y tú no. No la uses con personas reales.`,
    },
    questions: [
      opcion(
        "¿Qué se guarda en la base para poder verificar una contraseña?",
        "Un hash con sal hecho con una función lenta",
        ["La contraseña en texto", "La contraseña cifrada con una clave conocida", "Un hash MD5"],
        "Si roban la base, no obtienen directamente las contraseñas.",
      ),
      opcion(
        "¿Qué evita `HttpOnly`?",
        "Que JavaScript lea la cookie",
        ["Que la cookie venza", "Que se use HTTPS", "Que el usuario salga"],
        "Reduce el daño de un script malicioso.",
      ),
      opcion(
        "¿Qué mensaje muestras cuando falla el ingreso?",
        '"Correo o contraseña incorrectos"',
        [
          '"Ese correo no está registrado"',
          '"La contraseña correcta era otra"',
          '"Usuario válido, clave errada"',
        ],
        "Así no confirmas qué correos tienen cuenta.",
      ),
      opcion(
        "¿Por qué SHA-256 no es adecuada para contraseñas?",
        "Porque es muy rápida y permite probar muchísimas combinaciones",
        ["Porque es secreta", "Porque genera textos cortos", "Porque ya no existe"],
        "Una función lenta encarece cada intento.",
      ),
      vf(
        "Al cerrar sesión, también se debe invalidar en el servidor.",
        true,
        "Borrar solo la cookie deja viva una sesión que alguien pudo copiar.",
      ),
    ],
    resources: [
      [
        "OWASP: almacenamiento de contraseñas (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
      ],
      ["MDN: uso de cookies", "https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Cookies"],
    ],
  }),

  Autorización: clase({
    description:
      "Proteges cada operación según el rol y la propiedad de los datos, y compruebas que no se pueda saltar.",
    durationMinutes: 40,
    objectives: [
      "Definir roles y permisos",
      "Comprobar la propiedad de un recurso",
      "Probar accesos indebidos",
    ],
    topics: ["Roles", "Propiedad", "Mínimo privilegio", "Pruebas"],
    concepts: [
      ["Rol", "Grupo de permisos, como estudiante, docente o administrador."],
      ["Mínimo privilegio", "Dar solo el acceso necesario para la tarea."],
      ["IDOR", "Falla que permite ver datos ajenos con solo cambiar un identificador."],
      ["Denegar por defecto", "Rechazar todo lo que no se haya permitido de forma explícita."],
    ],
    theory: `Laura entra a ver su nota en \`/api/notas/152\`. Cambia el número a 153 y ve la de otra persona. Estaba autenticada; lo que faltó fue **autorización**. El control de acceso roto encabeza la lista OWASP Top 10 de 2025.

## Dos preguntas

- **Rol**: ¿alguien como tú puede hacer esto? Un estudiante no publica cursos.
- **Propiedad**: ¿puedes hacerlo con **este** dato? Una docente califica, pero solo a su grupo.

La segunda es la que más se olvida.

## Dónde se comprueba

En el **servidor**, en cada operación. Ocultar el botón es cortesía, no seguridad: la dirección sigue ahí. Tampoco sirve usar identificadores difíciles de adivinar como única defensa.

Lo más sólido es incluir la propiedad en la consulta: \`WHERE id = $1 AND estudiante_id = $2\`. Si no es suya, no hay resultado. Algunas bases, como PostgreSQL, permiten además reglas por fila.

Toma el usuario de la sesión, jamás del cuerpo de la petición. Si aceptas \`"estudianteId": 9\`, cualquiera escribe el que quiera.

## Denegar por defecto

Empieza cerrado y abre. Si olvidas una regla, alguien no podrá entrar y te avisará. Al revés, nadie te avisa.

## ¿401, 403 o 404?

401 si no hay sesión. 403 si no tiene permiso. Con datos ajenos, muchas aplicaciones responden 404 para no confirmar que existen.

## Probar

Haz una tabla de roles contra operaciones y escribe pruebas para los "no". Registra los cambios de permisos: quién, a quién y cuándo.`,
    example: `// Middleware de rol. req.usuario lo puso la sesión, no el cliente.
function exigeRol(...roles) {
  return (req, res, next) => {
    if (!req.usuario) return res.status(401).json({ mensaje: "Inicia sesión" });
    if (!roles.includes(req.usuario.rol)) {
      return res.status(403).json({ mensaje: "No tienes permiso" });
    }
    next();
  };
}

app.post("/api/cursos", exigeRol("admin"), crearCurso);

// Propiedad: la consulta solo encuentra lo que es suyo
app.get("/api/notas/:id", exigeRol("estudiante"), async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, curso, nota FROM notas WHERE id = $1 AND estudiante_id = $2",
    [req.params.id, req.usuario.id],
  );
  if (rows.length === 0) return res.status(404).json({ mensaje: "No encontrada" });
  res.json(rows[0]);
});`,
    exampleLanguage: "javascript",
    slidesTitle: "Autorización: qué puede hacer cada quien",
    slides: [
      {
        title: "Cambió un número y vio otra nota",
        diagram: {
          kind: "flujo",
          steps: ["/notas/152, la suya", "Cambia la dirección", "/notas/153, ajena"],
        },
        note: "Estaba autenticada. Nadie comprobó si la nota era suya.",
      },
      {
        title: "Dos preguntas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Rol", items: ["¿Alguien como tú puede?"] },
            { title: "Propiedad", items: ["¿Con este dato en particular?"] },
          ],
        },
      },
      {
        title: "Matriz de permisos",
        diagram: {
          kind: "tabla",
          headers: ["Acción", "Estudiante", "Docente", "Admin"],
          rows: [
            ["Ver su nota", "Sí", "Sí", "Sí"],
            ["Calificar", "No", "Su grupo", "Sí"],
            ["Crear cursos", "No", "No", "Sí"],
          ],
        },
      },
      {
        title: "La propiedad va en la consulta",
        code: {
          language: "sql",
          source: `SELECT nota FROM notas
WHERE id = $1
  AND estudiante_id = $2; -- de la sesión`,
        },
      },
      {
        title: "Ocultar no es proteger",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Cortesía", items: ["Esconder el botón"] },
            { title: "Seguridad", items: ["Comprobar en el servidor"] },
          ],
        },
      },
      {
        title: "¿Qué respondo?",
        diagram: {
          kind: "tabla",
          headers: ["Caso", "Código"],
          rows: [
            ["Sin sesión", "401"],
            ["Sin permiso", "403"],
            ["Dato ajeno", "404 o 403"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Rol y propiedad, siempre ambas.",
          "El usuario sale de la sesión.",
          'Cerrado por defecto y con pruebas del "no".',
        ],
      },
    ],
    activity: {
      title: "Matriz de permisos y ataques",
      instructions: `Para una plataforma con estudiantes, docentes y administradores:

- Escribe una matriz con diez operaciones y tres roles.
- Implementa cuatro, dos de ellas con comprobación de propiedad.
- Intenta seis accesos indebidos en **tu** aplicación local: cambiar un id, enviar otro rol en el cuerpo, llamar sin sesión, usar una sesión de estudiante en rutas de administrador.
- Convierte tres en pruebas automáticas.

Entrega la matriz, los resultados y una falla que encontraste. No pruebes esto en sitios ajenos.`,
    },
    questions: [
      opcion(
        "Un estudiante cambia el id en la dirección y ve datos de otro. ¿Qué falló?",
        "La comprobación de propiedad",
        ["La contraseña", "El diseño de la página", "El DNS"],
        "Tenía sesión, pero no se verificó que el dato fuera suyo.",
      ),
      opcion(
        "¿De dónde se toma la identidad para autorizar?",
        "De la sesión en el servidor",
        [
          "Del campo usuarioId del cuerpo",
          "De un parámetro en la URL",
          "Del nombre escrito en el formulario",
        ],
        "Lo que envía el cliente se puede cambiar.",
      ),
      opcion(
        'Escondiste el botón "Borrar" a los estudiantes. ¿Es suficiente?',
        "No, la operación debe rechazarlos en el servidor",
        ["Sí, si el botón no se ve", "Sí, si usas CSS", "Solo en celulares"],
        "La petición se puede enviar sin el botón.",
      ),
      opcion(
        "¿Qué significa denegar por defecto?",
        "Todo está prohibido salvo lo permitido expresamente",
        ["Todos pueden entrar", "Se bloquea a los administradores", "Se borra al usuario"],
        "Un olvido produce un bloqueo visible y no una fuga silenciosa.",
      ),
      vf(
        "Una docente puede tener rol para calificar y aun así no poder calificar a otro grupo.",
        true,
        "El rol permite la acción; la propiedad limita sobre qué datos.",
      ),
    ],
    resources: [
      [
        "OWASP Top 10:2025, A01: pérdida de control de acceso",
        "https://top10.owasp.org/2025/es/A01_2025-Broken_Access_Control/",
      ],
      [
        "OWASP: guía de autorización (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      ],
    ],
  }),

  MySQL: clase({
    description:
      "Instalas MySQL, creas tablas con tipos adecuados y lo conectas de forma segura con Node.",
    durationMinutes: 40,
    objectives: [
      "Crear una base, un usuario y tablas",
      "Elegir tipos de datos",
      "Consultar desde Node con parámetros",
    ],
    topics: ["Servidor y cliente", "Tipos de datos", "Conexión desde Node", "Respaldos"],
    concepts: [
      [
        "Servidor de base de datos",
        "Programa que guarda los datos y responde consultas por la red.",
      ],
      [
        "Conjunto de conexiones",
        "Grupo de conexiones abiertas que se reutilizan entre peticiones.",
      ],
      ["Consulta parametrizada", "Consulta en la que los valores viajan separados del texto SQL."],
      [
        "Índice",
        "Estructura que acelera las búsquedas por una columna, a cambio de espacio y escrituras más lentas.",
      ],
    ],
    theory: `MySQL está detrás de WordPress y de miles de sistemas en empresas. Aprendiste SQL; ahora lo conectarás a una aplicación.

## Servidor y cliente

MySQL es un **servidor** que escucha en el puerto 3306. Te conectas con un cliente: la terminal, MySQL Workbench o tu programa. Puedes instalarlo o levantarlo con Docker, que se borra sin dejar rastro.

No uses \`root\` en la aplicación. Crea un usuario con permisos solo sobre su base.

## Tipos

- Dinero: \`DECIMAL(12,2)\`. Nunca \`FLOAT\`, que redondea.
- Texto: \`VARCHAR(n)\`; \`TEXT\` si es largo.
- Fechas: \`DATE\`, o \`DATETIME\` guardando siempre en UTC.
- Identificador: \`INT\` o \`BIGINT\` con \`AUTO_INCREMENT\`.
- Un teléfono es texto: puede empezar en cero o llevar un signo más.

Usa el juego de caracteres \`utf8mb4\`: guarda tildes, eñes y todos los símbolos. El antiguo \`utf8\` de MySQL se queda corto.

## Desde Node

El paquete \`mysql2\` ofrece una versión con promesas. Crea un **conjunto de conexiones** una vez al arrancar; abrir una por petición agota el servidor.

Pasa los valores con \`?\`. Si los pegas dentro del texto, alguien puede escribir SQL en tu buscador: eso es una **inyección**.

## Rendimiento y respaldo

\`EXPLAIN\` muestra si una consulta recorre la tabla completa. Un índice en la columna del \`WHERE\` suele resolverlo. Haz copias con \`mysqldump\` y, sobre todo, **prueba restaurarlas**.`,
    example: `// npm install mysql2
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,       // un usuario limitado, no root
  password: process.env.DB_PASSWORD,
  database: "academia",
  connectionLimit: 10,
});

export async function buscarCursos(ciudad) {
  const [filas] = await pool.execute(
    "SELECT id, titulo, precio FROM cursos WHERE ciudad = ? ORDER BY titulo",
    [ciudad],
  );
  return filas;
}

export async function crearCurso({ titulo, ciudad, precio }) {
  const [resultado] = await pool.execute(
    "INSERT INTO cursos (titulo, ciudad, precio) VALUES (?, ?, ?)",
    [titulo, ciudad, precio],
  );
  return resultado.insertId;
}`,
    exampleLanguage: "javascript",
    slidesTitle: "MySQL en un proyecto real",
    slides: [
      {
        title: "Quién habla con quién",
        diagram: {
          kind: "flujo",
          steps: ["Navegador", "Express", "mysql2", "Servidor MySQL :3306"],
        },
        note: "El navegador nunca se conecta directo a la base.",
      },
      {
        title: "El tipo correcto",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "Tipo"],
          rows: [
            ["Precio", "`DECIMAL(12,2)`"],
            ["Teléfono", "`VARCHAR(20)`"],
            ["Fecha de inicio", "`DATE`"],
            ["Título", "`VARCHAR(120)`"],
          ],
        },
      },
      {
        title: "Crear la tabla",
        code: {
          language: "sql",
          source: `CREATE TABLE cursos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  titulo VARCHAR(120) NOT NULL,
  ciudad VARCHAR(60) NOT NULL,
  precio DECIMAL(12,2) NOT NULL DEFAULT 0,
  INDEX (ciudad)
) CHARACTER SET utf8mb4;`,
        },
      },
      {
        title: "El dato viaja aparte",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Inyección", items: ['`"... WHERE ciudad = \'" + ciudad + "\'"`'] },
            { title: "Seguro", items: ['`"... WHERE ciudad = ?"`', "`[ciudad]`"] },
          ],
        },
      },
      {
        title: "Con y sin índice",
        diagram: {
          kind: "barras",
          items: [
            { label: "Sin índice, filas leídas", value: 500 },
            { label: "Con índice, filas leídas", value: 12 },
          ],
          unit: "miles de filas (ejemplo)",
        },
      },
      {
        title: "Un respaldo que sirve",
        diagram: {
          kind: "flujo",
          steps: ["mysqldump", "Guardar en otro lugar", "Restaurar en una prueba", "Comprobar"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Usuario limitado y utf8mb4.",
          "Valores con `?`, siempre.",
          "Un respaldo sin probar no es respaldo.",
        ],
      },
    ],
    activity: {
      title: "Conecta tu API a MySQL",
      instructions: `Cambia los datos en memoria de tu biblioteca por MySQL.

- Crea la base, un usuario limitado y dos tablas relacionadas.
- Justifica el tipo de cada columna.
- Reescribe leer, crear, cambiar y borrar con consultas parametrizadas.
- En tu base local, escribe \`' OR '1'='1\` en el buscador y muestra que se trata como texto.
- Haz un respaldo, borra una tabla y recupérala.

Entrega el script SQL, el código y el resultado de \`EXPLAIN\` antes y después de crear un índice.`,
    },
    questions: [
      opcion(
        "¿Qué tipo usas para guardar dinero?",
        "DECIMAL",
        ["FLOAT", "VARCHAR", "BOOLEAN"],
        "DECIMAL guarda el valor exacto; FLOAT aproxima.",
      ),
      opcion(
        "¿Por qué usar `?` y pasar los valores aparte?",
        "Para que un texto del usuario no se ejecute como SQL",
        ["Para escribir menos", "Porque MySQL no acepta comillas", "Para ordenar los datos"],
        "Es la defensa principal contra la inyección SQL.",
      ),
      opcion(
        "¿Cuándo se crea el conjunto de conexiones?",
        "Una vez, al iniciar la aplicación",
        ["En cada petición", "En cada fila", "En el navegador"],
        "Las conexiones se reutilizan; abrir una por petición es costoso.",
      ),
      opcion(
        "Una consulta por ciudad lee toda la tabla. ¿Qué pruebas primero?",
        "Un índice en ciudad",
        ["Borrar la tabla", "Cambiar el nombre de la base", "Usar SELECT *"],
        "Compruébalo con EXPLAIN antes y después.",
      ),
      vf(
        "La aplicación debe conectarse con el usuario root para evitar problemas de permisos.",
        false,
        "Si la atacan, el daño sería total. Usa un usuario con lo mínimo.",
      ),
    ],
    resources: [
      [
        "MySQL: tutorial oficial (en inglés)",
        "https://dev.mysql.com/doc/refman/8.4/en/tutorial.html",
      ],
    ],
  }),

  "Neon como alternativa PostgreSQL": clase({
    description:
      "Creas una base PostgreSQL administrada, la conectas a tu aplicación y pruebas cambios en ramas.",
    durationMinutes: 40,
    objectives: [
      "Reconocer diferencias entre MySQL y PostgreSQL",
      "Conectar una aplicación a Neon",
      "Usar ramas y migraciones",
    ],
    topics: ["PostgreSQL", "Base administrada", "Conexión", "Ramas y migraciones"],
    concepts: [
      [
        "PostgreSQL",
        "Base de datos relacional de código abierto, conocida por su solidez y extensiones.",
      ],
      [
        "Base administrada",
        "Servicio que se ocupa del servidor, las actualizaciones y las copias.",
      ],
      ["Cadena de conexión", "Texto con servidor, usuario, contraseña y base. Es un secreto."],
      ["Migración", "Archivo versionado que describe un cambio en la estructura de la base."],
    ],
    theory: `PostgreSQL es la otra gran base relacional de código abierto. Casi todo tu SQL funciona igual. Neon la ofrece como servicio: sin instalar nada y con un plan gratuito.

## Diferencias que notarás

- Parámetros: \`$1\`, \`$2\` en vez de \`?\`.
- Identificadores: \`GENERATED ALWAYS AS IDENTITY\` en vez de \`AUTO_INCREMENT\`.
- \`RETURNING\` devuelve la fila recién creada.
- Nombres en minúscula, y comillas simples para textos.

## Conectar

Neon entrega una **cadena de conexión**. Contiene la contraseña, así que va en una variable de entorno, nunca en el código ni en el navegador. Ofrece también una dirección con conjunto de conexiones, apropiada para funciones que se crean y destruyen muchas veces.

Con \`@neondatabase/serverless\` consultas por HTTP desde plataformas como Vercel. El paquete \`pg\` sirve en un servidor tradicional.

## Dormir y despertar

Sin actividad, la base se suspende y la primera consulta tarda un poco más. En el plan gratuito ocurre a los cinco minutos. En diciembre de 2026 incluye 1 GB por proyecto y 100 horas de cómputo mensuales; consulta la página de precios antes de decidir.

## Ramas

Una rama copia estructura y datos en segundos. Pruebas ahí un cambio riesgoso sin tocar lo real. Cuidado: también copia los datos personales.

## Migraciones

Guarda cada cambio de estructura en un archivo dentro de Git. Herramientas como Drizzle o Prisma los generan y aplican en orden. Primero en una rama, luego en producción, y evita borrar columnas el mismo día en que dejas de usarlas.`,
    example: `// npm install @neondatabase/serverless
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL); // secreto, solo en el servidor

// La plantilla convierte cada \${valor} en un parámetro: no hay inyección
export async function buscarCursos(ciudad) {
  return sql\`
    SELECT id, titulo
    FROM cursos
    WHERE ciudad = \${ciudad}
    ORDER BY titulo
  \`;
}

export async function crearCurso({ titulo, ciudad }) {
  const [curso] = await sql\`
    INSERT INTO cursos (titulo, ciudad)
    VALUES (\${titulo}, \${ciudad})
    RETURNING id, titulo
  \`;
  return curso;
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Neon: PostgreSQL en la nube",
    slides: [
      {
        title: "Mismo SQL, otros acentos",
        diagram: {
          kind: "tabla",
          headers: ["Tema", "MySQL", "PostgreSQL"],
          rows: [
            ["Parámetro", "`?`", "`$1`"],
            ["Identificador", "`AUTO_INCREMENT`", "`IDENTITY`"],
            ["Fila creada", "`insertId`", "`RETURNING`"],
          ],
        },
      },
      {
        title: "¿Qué hace un servicio administrado?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Tú", items: ["Tablas", "Consultas", "Permisos"] },
            { title: "Neon", items: ["Servidor", "Actualizaciones", "Restauración"] },
          ],
        },
      },
      {
        title: "Crear la misma tabla",
        code: {
          language: "sql",
          source: `CREATE TABLE cursos (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo text NOT NULL,
  ciudad text NOT NULL,
  creado timestamptz NOT NULL DEFAULT now()
);`,
        },
      },
      {
        title: "La cadena es un secreto",
        diagram: {
          kind: "flujo",
          steps: ["Neon entrega la cadena", "Variable DATABASE_URL", "Solo el servidor la lee"],
        },
      },
      {
        title: "Duerme si nadie la usa",
        diagram: {
          kind: "flujo",
          steps: ["5 min sin consultas", "Se suspende", "Llega una consulta", "Despierta"],
        },
        note: "La primera respuesta tarda más. Dato del plan gratuito, diciembre de 2026.",
      },
      {
        title: "Probar en una rama",
        diagram: {
          kind: "flujo",
          steps: ["Producción", "Rama copia", "Migración de prueba", "Aplicar en producción"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "PostgreSQL y MySQL se parecen mucho.",
          "Cadena en variable de entorno.",
          "Cambios de estructura en archivos versionados.",
        ],
      },
    ],
    activity: {
      title: "Migra tu biblioteca a PostgreSQL",
      instructions: `Crea un proyecto gratuito en Neon con datos inventados.

- Convierte tu script de MySQL y lista cada diferencia que encontraste.
- Conecta tu API usando una variable de entorno y confirma que \`.env\` no está en Git.
- Escribe una migración que agregue una columna obligatoria a una tabla con filas. ¿Qué pasa y cómo lo resuelves?
- Pruébala primero en una rama.
- Mide la primera consulta tras diez minutos de inactividad y la siguiente.

Concluye con dos razones para elegir cada base.`,
    },
    questions: [
      opcion(
        "¿Cómo se escribe el primer parámetro en PostgreSQL con el paquete pg?",
        "$1",
        ["?", ":uno", "@1"],
        "Se numeran: $1, $2, $3.",
      ),
      opcion(
        "¿Dónde guardas la cadena de conexión?",
        "En una variable de entorno del servidor",
        ["En el código del navegador", "En el README", "En una clase de CSS"],
        "Contiene la contraseña de la base.",
      ),
      opcion(
        "¿Qué hace RETURNING?",
        "Devuelve datos de la fila afectada",
        ["Deshace la consulta", "Cierra la conexión", "Repite el INSERT"],
        "Evita una segunda consulta para conocer el id.",
      ),
      opcion(
        "La primera consulta de la mañana tarda más. ¿Cuál es la causa probable en Neon?",
        "La base estaba suspendida por inactividad",
        ["Se borraron los datos", "La contraseña venció", "Falta un índice en la noche"],
        "Se reanuda al recibir la consulta.",
      ),
      vf(
        "Una rama de Neon con datos reales también contiene datos personales.",
        true,
        "Hay que limitar quién accede y borrarla cuando no se use.",
      ),
    ],
    resources: [
      ["Neon: planes y límites (en inglés)", "https://neon.com/docs/introduction/plans"],
      [
        "PostgreSQL: tutorial oficial (en inglés)",
        "https://www.postgresql.org/docs/current/tutorial.html",
      ],
    ],
  }),
};

export default content;
