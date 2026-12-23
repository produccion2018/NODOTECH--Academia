import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Variables de entorno en desarrollo": clase({
    description:
      "Separas la configuración del programa para que el mismo código funcione en tu equipo, en pruebas y en producción.",
    durationMinutes: 30,
    objectives: [
      "Leer variables de entorno en Node",
      "Crear un archivo de ejemplo sin secretos",
      "Fallar temprano si falta una variable",
    ],
    topics: [
      "Código y configuración",
      "Archivo .env",
      "Comprobación al arrancar",
      "Variables públicas",
    ],
    concepts: [
      ["Variable de entorno", "Valor que el sistema entrega al programa cuando arranca."],
      ["Archivo .env", "Lista local de variables para desarrollo. No se guarda en Git."],
      [".env.example", "Plantilla con los nombres de las variables, sin valores reales."],
      [
        "Configuración",
        "Todo lo que cambia entre entornos: direcciones, claves, modo de registro.",
      ],
    ],
    theory: `Tu aplicación se conecta a una base local en tu computador y a otra en producción. Si la dirección está escrita en el código, cada publicación exige editarlo, y un día alguien borrará datos reales creyendo que eran de prueba.

## La idea

El **código** es igual en todas partes. La **configuración** cambia. Si pudieras publicar tu repositorio hoy sin comprometer nada, la separación está bien hecha.

## En Node

Todas las variables están en \`process.env\`. Escribe un \`.env\` con líneas \`NOMBRE=valor\` y arranca con \`node --env-file=.env servidor.js\`. No necesitas instalar nada. Las plataformas de publicación tienen un formulario para definirlas y no usan tu archivo.

Todo llega como **texto**. \`process.env.DEBUG = "false"\` es verdadero en un \`if\`, porque es un texto no vacío. Convierte números y compara booleanos con \`=== "true"\`.

## Falla temprano

Comprueba las obligatorias al arrancar. Es mucho mejor un mensaje "Falta DATABASE_URL" en el primer segundo que un error extraño cuando alguien intente inscribirse.

## La plantilla

Sube \`.env.example\` con nombres y explicación, pero sin valores. Quien llegue al equipo sabrá qué pedir. Actualízalo en el mismo commit en que agregas una variable.

## Cuidado con los prefijos

En Vite, lo que empieza por \`VITE_\` se **copia dentro** del JavaScript de la página. En Next.js, \`NEXT_PUBLIC_\`. Sirven para datos públicos, como la dirección de tu API. Un secreto con ese prefijo queda a la vista de todos.`,
    example: `// config.js: el único archivo que lee process.env
function obligatoria(nombre) {
  const valor = process.env[nombre];
  if (!valor) {
    throw new Error(\`Falta la variable \${nombre}. Mira .env.example\`);
  }
  return valor;
}

export const config = {
  puerto: Number(process.env.PORT ?? 3000),
  detallado: process.env.REGISTRO_DETALLADO === "true",
  baseDeDatos: obligatoria("DATABASE_URL"),
  urlPublica: obligatoria("URL_PUBLICA"),
};

// .env.example, este sí va a Git:
// DATABASE_URL=            # pídela a quien administra la base
// URL_PUBLICA=http://localhost:3000
// REGISTRO_DETALLADO=false`,
    exampleLanguage: "javascript",
    slidesTitle: "Variables de entorno: configurar sin tocar el código",
    slides: [
      {
        title: "Mismo código, tres lugares",
        diagram: {
          kind: "tabla",
          headers: ["Entorno", "Base", "Registro"],
          rows: [
            ["Tu equipo", "Local", "Detallado"],
            ["Vista previa", "De prueba", "Detallado"],
            ["Producción", "Real", "Resumido"],
          ],
        },
      },
      {
        title: "Arrancar con un archivo",
        code: {
          language: "bash",
          source: `# .env
PORT=4000
DATABASE_URL=postgres://...

node --env-file=.env servidor.js`,
        },
      },
      {
        title: "Todo es texto",
        code: {
          language: "javascript",
          source: `process.env.DEBUG = "false";
if (process.env.DEBUG) { /* ¡entra! */ }
if (process.env.DEBUG === "true") { /* correcto */ }`,
        },
      },
      {
        title: "Un error a tiempo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Tarde", items: ["Falla cuando alguien se inscribe"] },
            { title: "Temprano", items: ['"Falta DATABASE_URL" al arrancar'] },
          ],
        },
      },
      {
        title: "Qué se comparte",
        diagram: {
          kind: "tabla",
          headers: ["Archivo", "¿Va a Git?"],
          rows: [
            ["`.env`", "No"],
            ["`.env.example`", "Sí"],
          ],
        },
      },
      {
        title: "El prefijo lo vuelve público",
        diagram: {
          kind: "tabla",
          headers: ["Variable", "¿Llega al navegador?"],
          rows: [
            ["`DATABASE_URL`", "No"],
            ["`VITE_URL_API`", "Sí"],
            ["`NEXT_PUBLIC_MAPA`", "Sí"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "El código no cambia; la configuración sí.",
          "Convierte y comprueba al arrancar.",
          "Prefijo público, dato público.",
        ],
      },
    ],
    activity: {
      title: "Saca la configuración del código",
      instructions: `Toma tu API y busca todo lo que cambiaría entre tu equipo y producción: puerto, base, direcciones, claves, límites.

- Muévelo a un solo \`config.js\` con comprobación.
- Crea \`.env\` y \`.env.example\`.
- Borra una variable obligatoria y muestra el mensaje.
- Pide a otra persona que clone el proyecto y lo arranque leyendo solo el README y la plantilla.

Anota qué le faltó y corrige la documentación.`,
    },
    questions: [
      opcion(
        "`REGISTRO=false` en .env. ¿Qué pasa con `if (process.env.REGISTRO)`?",
        'Entra, porque "false" es un texto no vacío',
        ["No entra", "Lanza un error", "Vale null"],
        'Compara con === "true".',
      ),
      opcion(
        "¿Qué archivo se comparte con el equipo?",
        ".env.example, sin valores secretos",
        [".env", "node_modules", "El historial de la terminal"],
        "Explica qué variables hacen falta.",
      ),
      opcion(
        "¿Qué ocurre con una variable VITE_CLAVE?",
        "Queda dentro del JavaScript que recibe el navegador",
        ["Se cifra sola", "Solo la ve el servidor", "No se puede leer"],
        "Ese prefijo es para datos públicos.",
      ),
      opcion(
        "¿Cuándo conviene descubrir que falta una variable?",
        "Al arrancar la aplicación",
        ["Cuando un usuario compra", "Al final del mes", "Nunca"],
        "Un fallo temprano y claro evita daños y búsquedas largas.",
      ),
      vf(
        "Node puede leer un archivo .env sin instalar paquetes.",
        true,
        "Con la opción --env-file.",
      ),
    ],
    resources: [
      [
        "Node.js: cómo leer variables de entorno (en inglés)",
        "https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs",
      ],
      ["Vite: variables de entorno y modos", "https://es.vite.dev/guide/env-and-mode"],
    ],
  }),

  "Protección de credenciales": clase({
    description:
      "Guardas, compartes, cambias y revocas claves, y sabes qué hacer en los primeros minutos de una filtración.",
    durationMinutes: 35,
    objectives: [
      "Reconocer qué es un secreto",
      "Compartir credenciales sin exponerlas",
      "Responder a una clave filtrada",
    ],
    topics: ["Qué es un secreto", "Almacenamiento", "Rotación", "Filtraciones"],
    concepts: [
      ["Credencial", "Dato que da acceso: contraseña, clave de API, certificado o token."],
      ["Rotar", "Reemplazar una credencial por otra nueva y desactivar la anterior."],
      ["Gestor de secretos", "Servicio que guarda claves cifradas y registra quién las consulta."],
      ["Alcance", "Conjunto de permisos que tiene una clave."],
    ],
    theory: `Una clave publicada en GitHub puede ser usada en minutos: hay programas que revisan los repositorios sin descanso. Una cuenta de nube filtrada un viernes puede amanecer el lunes con una factura enorme.

## ¿Qué es secreto?

Si alguien con ese texto puede **leer, gastar o actuar** en tu nombre, es secreto: cadenas de conexión, claves de correo, tokens. No lo son la dirección de tu sitio ni una clave diseñada como pública, como las publicables de algunos servicios, que se protegen con reglas del otro lado.

## Dónde vive

- En desarrollo, \`.env\` fuera de Git, con claves de **prueba**.
- En producción, el panel de la plataforma o un gestor de secretos.
- En equipo, un gestor de contraseñas compartido. No por WhatsApp ni correo: quedan ahí para siempre.

Tampoco los imprimas en registros, ni los pegues en una IA o en una captura de pantalla para pedir ayuda.

## Menos poder, menos daño

Crea una clave por aplicación y entorno, con el menor alcance y con vencimiento. Si solo envía correos, que no pueda borrar dominios. Cuando alguien sale del equipo, cambia lo que conocía.

## Se filtró. ¿Ahora qué?

- **Revoca** la clave de inmediato. Es lo primero, antes de limpiar.
- Crea otra y actualiza la aplicación.
- Revisa el uso: accesos, gastos, cambios.
- Limpia la historia si hace falta, sabiendo que alguien pudo copiarla.
- Escribe qué pasó y cómo evitarlo.

GitHub puede **bloquear** envíos con secretos conocidos. Actívalo.`,
    example: `# ¿Hay un .env en la historia?
git log --all --oneline -- .env

# ¿Qué archivos contienen algo que parece una clave?
git grep -nE "(api[_-]?key|secret|password|token)\\s*[:=]" -- ":!*.md"

# Dejar de seguir un archivo que nunca debió entrar
git rm --cached .env
echo ".env" >> .gitignore
git commit -m "Deja de guardar el archivo de configuración local"

# IMPORTANTE: lo anterior NO lo borra del historial.
# La clave se considera filtrada: revócala en el servicio y crea otra.`,
    exampleLanguage: "bash",
    slidesTitle: "Proteger claves y secretos",
    slides: [
      {
        title: "Minutos, no días",
        diagram: {
          kind: "flujo",
          steps: ["Publicas la clave", "Un programa la encuentra", "La usa", "Llega la factura"],
        },
      },
      {
        title: "¿Es un secreto?",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "¿Secreto?"],
          rows: [
            ["Cadena de conexión", "Sí"],
            ["Clave de correo", "Sí"],
            ["Dirección de tu sitio", "No"],
          ],
        },
        note: "Pregunta: ¿quien lo tenga puede leer, gastar o actuar por mí?",
      },
      {
        title: "Compartir en equipo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No", items: ["WhatsApp", "Correo", "Captura de pantalla"] },
            { title: "Sí", items: ["Gestor de contraseñas", "Panel de la plataforma"] },
          ],
        },
      },
      {
        title: "Una clave, un trabajo",
        points: [
          "Una por aplicación y entorno.",
          "Solo los permisos necesarios.",
          "Con fecha de vencimiento.",
        ],
      },
      {
        title: "Primeros minutos de una filtración",
        diagram: {
          kind: "flujo",
          steps: ["Revocar", "Crear otra", "Revisar uso", "Limpiar", "Documentar"],
        },
      },
      {
        title: "Borrar la línea no basta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Lo que haces", items: ["Nuevo commit sin la clave"] },
            { title: "Lo que queda", items: ["El commit anterior con la clave"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Todo secreto se puede cambiar: practica.",
          "Poco alcance, poco daño.",
          "Revoca primero, investiga después.",
        ],
      },
    ],
    activity: {
      title: "Simulacro de filtración",
      instructions: `En un repositorio **privado** de práctica, con una clave inventada, haz un simulacro.

- Guarda la clave en un commit, bórrala en otro y demuestra que aún se puede ver.
- Escribe un plan de una página con responsables, orden y tiempos para una clave de correo filtrada.
- Haz un inventario de las credenciales de tus proyectos: para qué sirven, dónde viven, quién las conoce y cuándo se cambiaron. No escribas los valores.
- Activa la protección de secretos en GitHub.

Entrega el plan y el inventario sin ningún dato real.`,
    },
    questions: [
      opcion(
        "Subiste una clave real a un repositorio público. ¿Cuál es el primer paso?",
        "Revocarla en el servicio",
        [
          "Borrar la línea y hacer otro commit",
          "Hacer privado el repositorio",
          "Esperar a ver si pasa algo",
        ],
        "Debe dejar de funcionar; pudo copiarse en segundos.",
      ),
      opcion(
        "¿Cómo compartes una clave con tu equipo?",
        "Con un gestor de contraseñas compartido",
        ["Por un grupo de WhatsApp", "En el README", "En un comentario del código"],
        "Controlas quién la ve y puedes retirar el acceso.",
      ),
      opcion(
        "Una aplicación solo envía correos. ¿Qué clave creas?",
        "Una con permiso únicamente de envío",
        [
          "La de administrador",
          "La misma de todos los proyectos",
          "Una sin vencimiento y con todo",
        ],
        "Si se filtra, el daño se limita.",
      ),
      opcion(
        "¿Cuál de estos datos no es secreto?",
        "La dirección pública del sitio",
        [
          "Un token de despliegue",
          "La contraseña de la base",
          "La clave privada de un certificado",
        ],
        "Conocerla no permite actuar en tu nombre.",
      ),
      vf(
        "Si borras el archivo en un commit nuevo, la clave desaparece del historial.",
        false,
        "Los commits anteriores la conservan.",
      ),
    ],
    resources: [
      [
        "OWASP: gestión de secretos (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
      ],
      [
        "GitHub: quitar datos confidenciales de un repositorio",
        "https://docs.github.com/es/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository",
      ],
    ],
  }),

  "Validación de entradas": clase({
    description:
      "Entiendes cómo un texto se convierte en ataque y aplicas la defensa correcta en cada lugar.",
    durationMinutes: 35,
    objectives: [
      "Explicar inyección SQL y XSS",
      "Usar parámetros y escape según el contexto",
      "Recibir archivos con seguridad",
    ],
    topics: ["Datos y código", "Inyección SQL", "XSS", "Archivos"],
    concepts: [
      ["Inyección", "Ataque en el que un dato se interpreta como instrucción."],
      ["Escapar", "Convertir caracteres especiales para que se muestren como texto."],
      ["Lista permitida", "Conjunto cerrado de valores aceptados; todo lo demás se rechaza."],
      ["CSP", "Cabecera que indica de dónde puede cargar scripts una página."],
    ],
    theory: `Casi todos los ataques de esta clase tienen la misma raíz: **un dato termina tratado como código**. La validación del módulo de backend comprueba que el dato tenga sentido; aquí verás cómo usarlo sin peligro.

## Inyección SQL

Si construyes la consulta uniendo textos, un buscador que recibe \`' OR '1'='1\` cambia la condición y devuelve todo. La defensa son los **parámetros**: la consulta y los valores viajan separados.

Los parámetros no sirven para nombres de columnas. Si permites ordenar, usa una lista permitida: \`{ precio: "precio", titulo: "titulo" }[orden] ?? "titulo"\`.

## XSS

Alguien guarda como nombre una etiqueta con código. Si tu página la inserta como HTML, se ejecuta en el navegador de **las demás personas**. La defensa es escapar al **mostrar**. React lo hace con \`{nombre}\`; lo pierdes con \`dangerouslySetInnerHTML\`. Si necesitas aceptar HTML, límpialo con una biblioteca como DOMPurify.

Cuidado con enlaces: \`javascript:...\` en un \`href\` también ejecuta código. Acepta solo \`https:\`. Una **CSP** agrega una segunda barrera.

## Archivos

- Limita tamaño y cantidad.
- Comprueba el contenido, no solo la extensión: \`foto.jpg\` puede ser otra cosa.
- Genera tú el nombre. \`../../config\` como nombre intenta salir de la carpeta.
- Guárdalos fuera del servidor de la aplicación.

## No limpies "por si acaso"

Borrar apóstrofos para evitar inyecciones daña a la señora D'Angelo y no protege. Guarda el dato como es y trátalo bien al usarlo.`,
    example: `import { randomUUID } from "node:crypto";

// Ordenar: los nombres de columna no pueden ser parámetros
const COLUMNAS = new Map([
  ["precio", "precio"],
  ["titulo", "titulo"],
]);
function columnaSegura(pedida) {
  return COLUMNAS.get(pedida) ?? "titulo";
}
console.log(columnaSegura("precio")); // precio
console.log(columnaSegura("id; DROP TABLE cursos")); // titulo

// Enlaces: solo http y https
function enlaceSeguro(texto) {
  try {
    const url = new URL(texto);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
console.log(enlaceSeguro("javascript:alert(1)")); // null
console.log(enlaceSeguro("https://example.com/cv")); // https://example.com/cv

// Archivos: el nombre lo decide el servidor
const nombre = \`\${randomUUID()}.jpg\`;
console.log(nombre.length); // 40`,
    exampleLanguage: "javascript",
    slidesTitle: "Entradas peligrosas: inyección y XSS",
    slides: [
      {
        title: "Una sola raíz",
        diagram: {
          kind: "flujo",
          steps: ["Llega un dato", "Se mezcla con código", "Se ejecuta", "Ataque"],
        },
      },
      {
        title: "Inyección SQL",
        code: {
          language: "javascript",
          source: `// mal
db.query("SELECT * FROM cursos WHERE titulo = '" + q + "'");
// bien
db.query("SELECT * FROM cursos WHERE titulo = $1", [q]);`,
        },
      },
      {
        title: "XSS: ataca a tus visitantes",
        diagram: {
          kind: "flujo",
          steps: [
            "Alguien guarda código como nombre",
            "Otra persona abre la página",
            "Se ejecuta en su sesión",
          ],
        },
      },
      {
        title: "Cada lugar, su defensa",
        diagram: {
          kind: "tabla",
          headers: ["El dato va a", "Defensa"],
          rows: [
            ["SQL", "Parámetros"],
            ["HTML", "Escape, como `{nombre}` en React"],
            ["Un enlace", "Solo `https:`"],
            ["Nombre de columna", "Lista permitida"],
          ],
        },
      },
      {
        title: "Archivos que mienten",
        points: [
          "Límite de tamaño.",
          "Comprueba el contenido.",
          "Nombre generado por ti.",
          "Guardado aparte.",
        ],
      },
      {
        title: "Borrar símbolos no protege",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Daña", items: ['"D\'Angelo" pasa a "DAngelo"'] },
            { title: "Protege", items: ["Guardar igual y usar parámetros"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Nunca mezcles datos con código.",
          "Escapa al mostrar.",
          "Lista permitida antes que lista prohibida.",
        ],
      },
    ],
    activity: {
      title: "Laboratorio en tu propia aplicación",
      instructions: `En una copia local con datos ficticios:

- Escribe una búsqueda vulnerable, muestra el resultado con \`' OR '1'='1\` y corrígela.
- Crea un comentario con \`<img src=x onerror="console.log('xss')">\`, muéstralo con \`innerHTML\` y luego con \`textContent\`.
- Agrega orden por columna con lista permitida.
- Acepta una foto de máximo 2 MB con nombre generado.

Entrega cada antes y después con la explicación. No publiques la versión vulnerable ni pruebes en sitios que no sean tuyos.`,
    },
    questions: [
      opcion(
        "¿Qué tienen en común la inyección SQL y el XSS?",
        "Un dato se interpreta como código",
        [
          "Ambos dependen del wifi",
          "Ambos se evitan con un antivirus",
          "Ambos son errores de diseño gráfico",
        ],
        "La defensa es mantener separados datos y código.",
      ),
      opcion(
        "En React, ¿qué opción te hace perder la protección automática?",
        "dangerouslySetInnerHTML",
        ["{nombre}", "className", "useState"],
        "Inserta HTML sin escapar.",
      ),
      opcion(
        "Quieres permitir ordenar por precio o título. ¿Qué haces?",
        "Elegir el nombre desde una lista permitida",
        ["Unir lo que envíe el cliente", "Usar $1 para la columna", "Prohibir los espacios"],
        "Los parámetros reemplazan valores, no nombres de columnas.",
      ),
      opcion(
        "¿Con qué nombre guardas un archivo subido?",
        "Uno generado por tu servidor",
        ["El que envía la persona", "El mismo para todos", "El de la carpeta del sistema"],
        "Evita rutas maliciosas y que un archivo reemplace a otro.",
      ),
      vf(
        "Eliminar los apóstrofos de los nombres es la mejor defensa contra la inyección.",
        false,
        "Daña datos legítimos y deja otros caminos. Usa parámetros.",
      ),
    ],
    resources: [
      [
        "OWASP: prevención de XSS (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      ],
      [
        "OWASP: prevención de inyección SQL (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      ],
    ],
  }),

  CORS: clase({
    description:
      "Comprendes por qué el navegador bloquea una respuesta y configuras el permiso exacto que necesitas.",
    durationMinutes: 30,
    objectives: [
      "Explicar qué es un origen",
      "Leer un error de CORS",
      "Configurar orígenes permitidos",
    ],
    topics: ["Mismo origen", "Cabeceras", "Petición previa", "Qué no protege"],
    concepts: [
      ["Origen", "Combinación de protocolo, dominio y puerto."],
      [
        "Política del mismo origen",
        "Regla del navegador que impide a una página leer respuestas de otro origen.",
      ],
      [
        "CORS",
        "Cabeceras con las que un servidor autoriza a otros orígenes a leer sus respuestas.",
      ],
      ["Petición previa", "Consulta `OPTIONS` que el navegador envía antes de ciertas peticiones."],
    ],
    theory: `Tu API funciona en Postman, pero en la página aparece en rojo: "blocked by CORS policy". No es un fallo de la red. Es el navegador protegiendo a la persona.

## ¿De qué protege?

Imagina que tienes abierta tu banca y visitas otro sitio. Sin esta regla, ese sitio podría pedir tu saldo con tu sesión y leerlo. El navegador impide leer respuestas de otro **origen**, salvo que ese servidor lo autorice.

Origen es protocolo, dominio y puerto. \`http://localhost:5173\` y \`http://localhost:3000\` son distintos. Por eso lo ves apenas separas frontend y backend.

## Quién lo arregla

El **servidor** que responde, con \`Access-Control-Allow-Origin\`. En el frontend no hay nada que configurar. Ni extensiones ni \`mode: "no-cors"\` lo resuelven: este último te entrega una respuesta que no puedes leer.

Enumera los orígenes que confías. El asterisco \`*\` sirve para datos totalmente públicos y no funciona con cookies.

## La petición previa

Si envías JSON, cabeceras propias o métodos como DELETE, el navegador pregunta antes con \`OPTIONS\`. Si tu servidor responde 404 o exige sesión ahí, verás un error de CORS aunque la ruta esté bien.

## Lo que CORS no hace

No impide que alguien llame a tu API con \`curl\`: solo los navegadores aplican la regla. No reemplaza la autenticación ni la autorización.

## Evitarlo

Si página y API comparten origen, el problema desaparece. En desarrollo, Vite ofrece un **proxy**: pides \`/api\` y él lo reenvía a tu servidor.`,
    example: `// npm install cors
import cors from "cors";
import express from "express";

const permitidos = ["https://nodotech.example", "http://localhost:5173"];

const app = express();
app.use(
  cors({
    origin: permitidos,      // responde solo a estos orígenes
    credentials: true,       // permite enviar cookies
    methods: ["GET", "POST", "PATCH", "DELETE"],
    maxAge: 600,             // recuerda la respuesta previa 10 minutos
  }),
);

// En la página, si la API usa cookies:
// fetch("https://api.nodotech.example/perfil", { credentials: "include" });

// Alternativa en desarrollo, vite.config.js:
// server: { proxy: { "/api": "http://localhost:3000" } }`,
    exampleLanguage: "javascript",
    slidesTitle: "CORS sin dolores de cabeza",
    slides: [
      {
        title: "Funciona en Postman, falla en la página",
        diagram: {
          kind: "flujo",
          steps: [
            "Página pide",
            "Servidor responde",
            "Navegador revisa permiso",
            "Bloquea la lectura",
          ],
        },
        note: "La respuesta llegó. El navegador no deja leerla.",
      },
      {
        title: "¿Mismo origen?",
        diagram: {
          kind: "tabla",
          headers: ["Desde https://sitio.co hacia", "¿Igual?"],
          rows: [
            ["`https://sitio.co/api`", "Sí"],
            ["`http://sitio.co`", "No, protocolo"],
            ["`https://api.sitio.co`", "No, dominio"],
            ["`https://sitio.co:8080`", "No, puerto"],
          ],
        },
      },
      {
        title: "El permiso lo da el servidor",
        code: {
          language: "http",
          source: `HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://nodotech.example
Access-Control-Allow-Credentials: true`,
        },
      },
      {
        title: "La pregunta previa",
        diagram: {
          kind: "flujo",
          steps: ["OPTIONS: ¿puedo enviar DELETE?", "Servidor: sí", "DELETE"],
        },
      },
      {
        title: "Atajos que no sirven",
        points: [
          '`mode: "no-cors"`: respuesta ilegible.',
          "Extensiones: solo cambian tu navegador.",
          "`*` con cookies: rechazado.",
        ],
      },
      {
        title: "CORS no es un candado",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Limita qué páginas leen en un navegador"] },
            { title: "No", items: ["Detener a `curl`", "Reemplazar permisos"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Se configura en el servidor.",
          "Lista exacta de orígenes.",
          "Mismo origen, cero problema.",
        ],
      },
    ],
    activity: {
      title: "Provoca, lee y corrige",
      instructions: `Levanta una página en el puerto 5173 y tu API en el 3000.

- Provoca el error y copia el mensaje completo de la consola.
- En la pestaña Red, encuentra la petición previa y sus cabeceras.
- Corrige con una lista de orígenes y comprueba que otro puerto siga bloqueado.
- Llama a la misma API con \`curl\` y explica por qué responde.
- Resuélvelo de nuevo, sin CORS, con el proxy de Vite.

Entrega una tabla con cada intento, resultado y razón.`,
    },
    questions: [
      opcion(
        "Aparece un error de CORS. ¿Dónde se corrige?",
        "En el servidor que entrega la respuesta",
        ["En el CSS", "En el fetch con no-cors", "En el router de la casa"],
        "Ese servidor autoriza a tu origen con cabeceras.",
      ),
      opcion(
        "¿Cuál tiene el mismo origen que `https://sitio.co/inicio`?",
        "`https://sitio.co/api/cursos`",
        ["`http://sitio.co/inicio`", "`https://api.sitio.co`", "`https://sitio.co:3000`"],
        "Coinciden protocolo, dominio y puerto; la ruta no cuenta.",
      ),
      opcion(
        "¿Por qué curl sí recibe la respuesta?",
        "Porque la regla la aplican los navegadores",
        ["Porque curl usa cookies", "Porque curl es más seguro", "Porque curl ignora el servidor"],
        "CORS no es una protección contra otros programas.",
      ),
      opcion(
        "¿Qué es la petición OPTIONS que ves antes de un DELETE?",
        "Una consulta previa del navegador",
        ["Un ataque", "Un error de Express", "Una copia de seguridad"],
        "Pregunta si el servidor permite ese método y cabeceras.",
      ),
      vf(
        "Con CORS bien configurado ya no necesitas autorización en la API.",
        false,
        "Cualquier programa puede llamarla; los permisos se comprueban siempre.",
      ),
    ],
    resources: [
      [
        "MDN: control de acceso HTTP (CORS)",
        "https://developer.mozilla.org/es/docs/Web/HTTP/Guides/CORS",
      ],
    ],
  }),

  "Manejo de errores": clase({
    description:
      "Distingues tipos de error, los registras con contexto y ofreces a la persona una salida.",
    durationMinutes: 35,
    objectives: [
      "Clasificar errores esperados e inesperados",
      "Registrar con contexto y sin datos sensibles",
      "Aplicar tiempos límite y reintentos con medida",
    ],
    topics: ["Tipos de error", "Registro", "Reintentos", "Mensajes"],
    concepts: [
      ["Error esperado", "Situación prevista, como un curso sin cupo."],
      ["Error inesperado", "Fallo no previsto: un defecto del código o un servicio caído."],
      ["Registro estructurado", "Mensajes guardados como datos con campos, fáciles de buscar."],
      ["Reintento con espera creciente", "Repetir una operación esperando cada vez más."],
    ],
    theory: `Todo falla: la red, la base, tu código. La diferencia entre una aplicación confiable y una frustrante es qué ocurre después.

## Dos familias

- **Esperados**: cupo lleno, correo repetido, sesión vencida. Son parte del programa. Responde con 4xx y un mensaje útil.
- **Inesperados**: algo indefinido, la base no responde. Registra todo el detalle y responde 500 con un texto general.

Crear una clase propia, como \`ErrorDeNegocio\`, permite distinguirlos en un solo manejador.

## El peor error es el silencioso

\`catch (e) {}\` esconde el problema y el programa sigue con datos incompletos. Captura solo si puedes **hacer algo**: corregir, dar una alternativa o agregar contexto. Si no, déjalo subir. Al envolver un error, conserva el original con \`{ cause: error }\`.

## Registrar

"Error" no sirve a las tres de la mañana. Guarda fecha, ruta, identificador de petición, usuario por su id y el error completo. **Nunca** contraseñas, tokens, documentos ni cuerpos enteros. Muestra a la persona ese identificador: "Código de ayuda: 7F3A" te permitirá encontrar su caso.

## Reintentar con medida

Pon un tiempo límite a toda llamada externa. Reintenta solo fallas pasajeras y operaciones que se puedan repetir. Espera más cada vez y agrega algo de azar; si mil clientes reintentan a la vez, tumban de nuevo el servicio.

## Enterarte tú primero

Herramientas de seguimiento agrupan errores y avisan. Una alerta por cada detalle se ignora; elige las que exigen actuar.`,
    example: `class ErrorDeNegocio extends Error {
  constructor(codigo, mensaje, estado = 409) {
    super(mensaje);
    this.codigo = codigo;
    this.estado = estado;
  }
}

async function conReintentos(tarea, { intentos = 3, espera = 50 } = {}) {
  for (let n = 1; ; n++) {
    try {
      return await tarea(n);
    } catch (error) {
      if (error instanceof ErrorDeNegocio || n === intentos) throw error;
      await new Promise((listo) => setTimeout(listo, espera * 2 ** (n - 1)));
    }
  }
}

// Falla dos veces y a la tercera funciona
const resultado = await conReintentos(async (n) => {
  if (n < 3) throw new Error("La red no respondió");
  return \`listo en el intento \${n}\`;
});
console.log(resultado); // listo en el intento 3

// Un error esperado no se reintenta
try {
  await conReintentos(async () => {
    throw new ErrorDeNegocio("SIN_CUPO", "El curso está lleno");
  });
} catch (error) {
  console.log(error.estado, error.codigo); // 409 SIN_CUPO
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Errores: que fallen bien",
    slides: [
      {
        title: "Todo falla alguna vez",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Frustrante", items: ["Pantalla blanca", "Datos perdidos"] },
            { title: "Confiable", items: ["Mensaje claro", "Se puede reintentar"] },
          ],
        },
      },
      {
        title: "Dos familias",
        diagram: {
          kind: "tabla",
          headers: ["", "Esperado", "Inesperado"],
          rows: [
            ["Ejemplo", "Sin cupo", "La base no responde"],
            ["Código", "4xx", "500"],
            ["Mensaje", "Concreto", "General"],
            ["Registro", "Breve", "Con todo el detalle"],
          ],
        },
      },
      {
        title: "El error invisible",
        code: {
          language: "javascript",
          source: `try {
  await guardar(datos);
} catch (e) {} // nadie sabrá que no se guardó`,
        },
      },
      {
        title: "Un registro que ayuda",
        code: {
          language: "json",
          source: `{
  "hora": "2026-12-23T15:04:05Z",
  "peticion": "7F3A",
  "ruta": "POST /api/inscripciones",
  "usuarioId": 152,
  "error": "ECONNREFUSED"
}`,
        },
        note: "Sin contraseñas, tokens ni documentos.",
      },
      {
        title: "Esperar cada vez más",
        diagram: {
          kind: "barras",
          items: [
            { label: "Intento 2", value: 1 },
            { label: "Intento 3", value: 2 },
            { label: "Intento 4", value: 4 },
            { label: "Intento 5", value: 8 },
          ],
          unit: "segundos de espera",
        },
      },
      {
        title: "Un mensaje con salida",
        diagram: {
          kind: "flujo",
          steps: ["Qué pasó", "Qué se conservó", "Qué hacer", "Código de ayuda"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Captura solo si puedes hacer algo.",
          "Detalle para ti, claridad para la persona.",
          "Todo con tiempo límite.",
        ],
      },
    ],
    activity: {
      title: "Haz fallar tu aplicación",
      instructions: `Prepara cinco fallas en tu API: base apagada, servicio externo lento, JSON dañado, cupo lleno y un error de programación.

- Para cada una anota código, mensaje al usuario y registro, antes y después de mejorarla.
- Crea una clase de error propia y un manejador único.
- Agrega tiempo límite y reintentos solo donde tenga sentido, y explica dónde no.
- Muestra un código de ayuda y encuéntralo en el registro.

Revisa que ningún registro contenga datos sensibles.`,
    },
    questions: [
      opcion(
        '"El curso está lleno" es un error…',
        "Esperado, con un mensaje concreto y un 4xx",
        ["Inesperado, con 500", "Que se debe ocultar", "De la red"],
        "Es una situación prevista del negocio.",
      ),
      opcion(
        "¿Qué problema tiene `catch (e) {}`?",
        "Oculta el fallo y el programa sigue como si nada",
        ["Es muy lento", "No existe en JavaScript", "Registra demasiado"],
        "Nadie se entera y los datos pueden quedar incompletos.",
      ),
      opcion(
        "¿Cuál operación NO conviene reintentar automáticamente sin protección?",
        "Un cobro con POST",
        ["Una consulta GET", "Leer una configuración", "Pedir una lista"],
        "Podría cobrarse dos veces. Necesita una clave de idempotencia.",
      ),
      opcion(
        "¿Qué dato no debe ir en el registro?",
        "La contraseña enviada",
        ["La hora", "La ruta", "El identificador de petición"],
        "Los registros los leen muchas personas y herramientas.",
      ),
      vf(
        "Un código de ayuda visible permite relacionar el reporte de una persona con el registro.",
        true,
        "Es el mismo identificador guardado en el servidor.",
      ),
    ],
    resources: [
      [
        "OWASP: manejo de errores (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html",
      ],
      [
        "MDN: control de flujo y manejo de errores",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
      ],
    ],
  }),

  "Seguridad de APIs": clase({
    description:
      "Reúnes todo lo anterior en una lista de revisión y la aplicas a tu propia API antes de publicarla.",
    durationMinutes: 40,
    objectives: [
      "Aplicar una lista de revisión",
      "Limitar abuso y exposición de datos",
      "Mantener dependencias al día",
    ],
    topics: ["Exposición de datos", "Límites de uso", "Dependencias", "Lista de revisión"],
    concepts: [
      [
        "Superficie de ataque",
        "Todo lo que alguien de afuera puede tocar: rutas, formularios, archivos.",
      ],
      ["Exposición excesiva", "Enviar más campos de los que la pantalla necesita."],
      [
        "Vulnerabilidad conocida",
        "Falla publicada de un paquete, con identificador y versión corregida.",
      ],
      ["Defensa en profundidad", "Varias barreras, de modo que una falla no lo entregue todo."],
    ],
    theory: `Tienes validación, sesiones, permisos y errores controlados. Antes de publicar falta mirar el conjunto con ojos de atacante.

## Entrega solo lo necesario

\`SELECT *\` y \`res.json(usuario)\` envían el hash de la contraseña, el documento y la fecha de nacimiento, aunque la pantalla muestre solo el nombre. Cualquiera lo ve en la pestaña Red. Elige campos de forma explícita.

## Pon límites a todo

- Peticiones por minuto, más estrictas en ingreso y recuperación.
- Tamaño del cuerpo: \`express.json({ limit: "100kb" })\`.
- Elementos por página.
- Tiempo de cada consulta.

Guarda los contadores en un almacén compartido si tienes varias copias del servidor.

## Lo que instalaste también es tuyo

Un proyecto trae cientos de paquetes. \`npm audit\` revisa fallas conocidas y Dependabot propone actualizaciones. No ejecutes \`npm audit fix --force\` sin leer: puede instalar versiones incompatibles. Desinstala lo que no uses.

## HTTPS y cabeceras

Todo por HTTPS. \`helmet\` agrega cabeceras prudentes. Quita rutas de prueba y paneles olvidados.

## Datos personales

En Colombia, la Ley 1581 de 2012 exige autorización, finalidad y seguridad. Pide solo lo que usarás; lo que no guardas no se puede filtrar.

## Revisar es un hábito

Usa una lista en cada publicación. Las guías de OWASP son gratuitas. Y pide una revisión externa si manejas pagos, salud o menores: esta clase no reemplaza a una persona especialista.`,
    example: `LISTA ANTES DE PUBLICAR UNA API

Acceso
[ ] Cada ruta exige sesión, o está en la lista de públicas
[ ] Rol y propiedad comprobados en el servidor
[ ] Pruebas de los casos que deben fallar

Datos
[ ] Esquema y largo máximo en cada entrada
[ ] Consultas con parámetros
[ ] La respuesta solo trae campos necesarios

Abuso
[ ] Límite por minuto, estricto en ingreso
[ ] Límite de cuerpo, archivos y elementos por página

Operación
[ ] Claves en variables de entorno y con poco alcance
[ ] npm audit revisado, sin paquetes sin uso
[ ] Errores sin detalles internos; registros sin datos sensibles
[ ] HTTPS, cabeceras y CORS con lista exacta
[ ] Respaldo restaurado al menos una vez`,
    exampleLanguage: "text",
    slidesTitle: "Revisión de seguridad de una API",
    slides: [
      {
        title: "Mira con otros ojos",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Qué puedo tocar?",
            "¿Qué puedo ver?",
            "¿Qué puedo repetir?",
            "¿Qué pasa si falla?",
          ],
        },
      },
      {
        title: "La pantalla muestra uno, la API envía diez",
        code: {
          language: "javascript",
          source: `// mal: incluye hash y documento
res.json(usuario);
// bien
res.json({ id: usuario.id, nombre: usuario.nombre });`,
        },
      },
      {
        title: "Límites en todas partes",
        diagram: {
          kind: "tabla",
          headers: ["Qué", "Ejemplo"],
          rows: [
            ["Ingreso", "5 intentos en 15 min"],
            ["API general", "100 por minuto"],
            ["Cuerpo", "100 KB"],
            ["Página", "50 elementos"],
          ],
        },
        note: "Valores de partida. Ajústalos con el uso real.",
      },
      {
        title: "Lo que instalas también cuenta",
        diagram: {
          kind: "flujo",
          steps: ["npm audit", "Leer el aviso", "Actualizar", "Ejecutar pruebas"],
        },
      },
      {
        title: "Capas, no un muro",
        diagram: {
          kind: "flujo",
          steps: [
            "Límite",
            "Sesión",
            "Permiso",
            "Validación",
            "Parámetros",
            "Base con usuario limitado",
          ],
        },
      },
      {
        title: "Pide menos datos",
        points: ["¿Lo usarás de verdad?", "¿Tienes autorización?", "¿Cuándo lo borrarás?"],
        note: "Ley 1581 de 2012, protección de datos personales.",
      },
      {
        title: "Cierre del módulo",
        points: [
          "Revisa con lista en cada publicación.",
          "Solo los campos necesarios.",
          "Para datos sensibles, busca a un especialista.",
        ],
      },
    ],
    activity: {
      title: "Auditoría de tu propia API",
      instructions: `Aplica la lista completa a tu API.

- Marca cada punto como cumple, no cumple o no aplica, con evidencia: una prueba, una captura o una línea de código.
- Ordena lo encontrado por impacto y facilidad.
- Corrige los tres más importantes y vuelve a probar.
- Compara la respuesta de una ruta antes y después de elegir campos.

Entrega un informe de dos páginas que incluya lo que **no** pudiste comprobar. Revisa únicamente sistemas propios o con permiso escrito.`,
    },
    questions: [
      opcion(
        "La pantalla muestra solo el nombre, pero la respuesta trae el documento. ¿Qué es?",
        "Exposición excesiva de datos",
        ["Un problema de diseño visual", "Algo normal, no se ve", "Un error de CORS"],
        "Cualquiera lo lee en la pestaña Red.",
      ),
      opcion(
        "¿Qué ruta necesita el límite de peticiones más estricto?",
        "La de inicio de sesión",
        ["La portada", "El logotipo", "La página de contacto estática"],
        "Es donde se prueban contraseñas en masa.",
      ),
      opcion(
        "npm audit reporta una falla. ¿Qué haces primero?",
        "Leer si te afecta y qué versión la corrige",
        ["Ejecutar fix --force sin mirar", "Ignorarla siempre", "Borrar package.json"],
        "Forzar puede instalar versiones incompatibles.",
      ),
      opcion(
        "¿Qué idea describe la defensa en profundidad?",
        "Varias barreras, para que una falla no abra todo",
        ["Una contraseña muy larga", "Ocultar el código", "Un solo muro muy fuerte"],
        "Si falla la validación, aún quedan permisos, parámetros y límites.",
      ),
      vf(
        "Un dato que no pides ni guardas no se puede filtrar.",
        true,
        "Recoger lo mínimo es una medida de seguridad.",
      ),
    ],
    resources: [
      [
        "OWASP: riesgos en API (en inglés)",
        "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
      ],
      [
        "Express: buenas prácticas de seguridad",
        "https://expressjs.com/es/advanced/best-practice-security.html",
      ],
    ],
  }),
};

export default content;
