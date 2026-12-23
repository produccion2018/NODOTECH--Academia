import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  Vercel: clase({
    description:
      "Conectas un repositorio y obtienes una vista previa por cada rama y una versión de producción.",
    durationMinutes: 35,
    objectives: [
      "Importar un proyecto desde GitHub",
      "Diferenciar vista previa y producción",
      "Leer registros y volver a una versión anterior",
    ],
    topics: ["Importar", "Vistas previas", "Funciones", "Volver atrás"],
    concepts: [
      ["Despliegue", "Copia publicada de tu proyecto en un momento dado, con su propia dirección."],
      ["Vista previa", "Despliegue de una rama para revisar antes de unir."],
      [
        "Función de servidor",
        "Código que se ejecuta cuando llega una petición, sin que administres una máquina.",
      ],
      ["Registro de compilación", "Texto con lo ocurrido al construir el proyecto."],
    ],
    theory: `Publicar solía ser copiar archivos por FTP un viernes y cruzar los dedos. Con Vercel, cada \`git push\` genera una versión nueva con su propia dirección.

## Conectar

Entra con GitHub, elige **Add New Project** e importa el repositorio. Reconoce la herramienta, como Vite o Next.js, y propone el comando de compilación. Agrega las variables de entorno **antes** de publicar: el primer despliegue de un proyecto nuevo va directo a producción.

## Dos destinos

- **Producción**: lo que ven los usuarios. Sale de \`main\`.
- **Vista previa**: una dirección por rama y pull request. Perfecta para revisar en un celular real antes de unir.

Usa claves y base de prueba en las vistas previas. Si apuntan a datos reales, un ensayo puede borrar inscripciones.

## También backend

Una aplicación de Express funciona como función: la detecta si la exportas o si llama a \`listen\` en archivos como \`src/index.js\`. El disco no es permanente y no hay un proceso encendido todo el día: guarda archivos y sesiones en otro servicio.

## Cuando falla

Abre el despliegue y busca el **primer** error del registro. Lo típico: una variable que falta, mayúsculas distintas en un import o una dependencia no guardada. Reprodúcelo con \`npm run build\`.

Si llegó a producción, regresa al despliegue anterior desde el panel en segundos y corrige con calma.

## El plan gratuito

Hobby es para proyectos personales y no comerciales, con límites mensuales. Un negocio necesita un plan de pago. Revisa las condiciones vigentes.`,
    example: `# Antes de publicar: que compile en tu equipo
npm run build

# Opción 1: por Git (recomendada)
git switch -c mejora/portada
git push -u origin mejora/portada
# Vercel comenta la vista previa en el pull request
# Al unir a main se publica en producción

# Opción 2: por terminal
npm install -g vercel
vercel              # vista previa (el primer despliegue del proyecto va a producción)
vercel env pull     # descarga las variables de desarrollo a .env.local
vercel --prod       # producción`,
    exampleLanguage: "bash",
    slidesTitle: "Vercel: publicar con cada cambio",
    slides: [
      {
        title: "De Git a internet",
        diagram: {
          kind: "flujo",
          steps: ["git push", "Compila", "Vista previa", "Revisión", "Unión a main", "Producción"],
        },
      },
      {
        title: "Dos destinos",
        diagram: {
          kind: "tabla",
          headers: ["", "Vista previa", "Producción"],
          rows: [
            ["Sale de", "Cualquier rama", "main"],
            ["La ve", "El equipo", "Todo el mundo"],
            ["Datos", "De prueba", "Reales"],
          ],
        },
      },
      {
        title: "Express también cabe",
        code: {
          language: "javascript",
          source: `// src/index.js
import express from "express";
const app = express();
app.get("/api/hola", (req, res) => res.json({ ok: true }));
export default app;`,
        },
      },
      {
        title: "Lo que no se conserva",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No uses", items: ["Disco local", "Variables en memoria"] },
            { title: "Usa", items: ["Base de datos", "Almacén de archivos"] },
          ],
        },
      },
      {
        title: "Busca el primer error",
        diagram: {
          kind: "flujo",
          steps: [
            "Abre el despliegue",
            "Primer mensaje en rojo",
            "Reproduce con npm run build",
            "Corrige",
          ],
        },
      },
      {
        title: "Un paso atrás en segundos",
        points: [
          "Elige el despliegue anterior.",
          "Vuelve a él desde el panel.",
          "Corrige sin presión.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Cada rama tiene su dirección.",
          "Variables antes del primer despliegue.",
          "Hobby es para uso no comercial.",
        ],
      },
    ],
    activity: {
      title: "Publica y retrocede",
      instructions: `Publica tu proyecto de React en Vercel.

- Configura variables distintas para vista previa y producción, y muestra en pantalla qué entorno es.
- Abre un pull request y revisa la vista previa en un celular.
- Provoca un fallo de compilación con una ruta en mayúsculas equivocadas y encuéntralo en el registro.
- Publica un cambio malo en un proyecto de práctica y regresa al anterior.

Entrega los enlaces y una guía de media página para publicar y retroceder.`,
    },
    questions: [
      opcion(
        "¿Qué obtienes al subir una rama distinta de main?",
        "Una vista previa con su propia dirección",
        ["Un cambio inmediato en producción", "Nada", "Un correo a los usuarios"],
        "Permite revisar antes de unir.",
      ),
      opcion(
        "Una función guarda una foto en el disco local. ¿Qué ocurrirá?",
        "Puede desaparecer, porque el disco no es permanente",
        ["Queda para siempre", "Se sube a GitHub", "Se envía por correo"],
        "Usa un almacén de archivos externo.",
      ),
      opcion(
        "Producción quedó dañada tras un despliegue. ¿Cuál es la respuesta más rápida?",
        "Volver al despliegue anterior",
        ["Editar en el servidor por FTP", "Borrar el proyecto", "Esperar"],
        "Se recupera el servicio y luego se corrige.",
      ),
      opcion(
        'Compila en tu equipo y falla en Vercel con "Cannot resolve ./Boton". ¿Qué revisas?',
        "Mayúsculas en el nombre del archivo",
        ["El color del botón", "El plan de internet", "El README"],
        "Linux distingue mayúsculas; Windows y macOS suelen no hacerlo.",
      ),
      vf(
        "El plan gratuito Hobby está pensado para negocios.",
        false,
        "Es para uso personal y no comercial.",
      ),
    ],
    resources: [
      ["Vercel: plan Hobby (en inglés)", "https://vercel.com/docs/plans/hobby"],
      [
        "Vercel: publicar una aplicación de Express (en inglés)",
        "https://vercel.com/docs/frameworks/backend/express",
      ],
    ],
  }),

  Render: clase({
    description:
      "Publicas un backend tradicional en Render, conoces sus límites gratuitos y decides cuándo conviene.",
    durationMinutes: 35,
    objectives: [
      "Publicar un servicio web de Node",
      "Configurar comandos y revisión de salud",
      "Comparar Render y Vercel",
    ],
    topics: ["Servicio web", "Comandos", "Límites gratuitos", "Comparación"],
    concepts: [
      ["Servicio web", "Programa que permanece en ejecución y atiende peticiones."],
      ["Arranque en frío", "Demora de la primera petición cuando el servicio estaba dormido."],
      ["Revisión de salud", "Ruta que la plataforma consulta para saber si tu servicio responde."],
      ["Trabajador en segundo plano", "Proceso que hace tareas sin recibir peticiones web."],
    ],
    theory: `No todo encaja en funciones que nacen y mueren. Un chat con conexión permanente, una tarea de veinte minutos o una aplicación tradicional se sienten mejor en un **proceso encendido**. Eso ofrece Render.

## Publicar

Crea un **Web Service** y conecta el repositorio. Indica:

- **Build**: \`npm ci\`, y \`npm run build\` si compilas.
- **Start**: \`npm start\`.
- **Variables** de entorno.
- Una ruta de salud, como \`/salud\`.

Tu servidor debe escuchar en \`process.env.PORT\` y en \`0.0.0.0\`. Es el error más frecuente: con un puerto fijo, la plataforma no lo encuentra.

## El plan gratuito, sin sorpresas

Según su documentación, en diciembre de 2026:

- Se **duerme** tras 15 minutos sin visitas, y despertar toma cerca de un minuto.
- 750 horas al mes por espacio de trabajo.
- El disco se pierde al reiniciar.
- La base PostgreSQL gratuita **vence a los 30 días**. No la uses para algo que quieras conservar.

Sirve para aprender y mostrar, no para clientes. Avisa en tu portafolio: "la primera carga puede tardar un minuto".

## ¿Vercel o Render?

No compiten en todo. Es común publicar la página en Vercel y la API en Render, con CORS bien configurado. Si tu API es pequeña, ponerlo todo junto es más simple.

## Apagar con educación

Al publicar, la plataforma envía \`SIGTERM\`. Deja de aceptar peticiones, termina las pendientes y cierra la base. Así nadie pierde su inscripción a mitad del camino.`,
    example: `import express from "express";
import { pool } from "./db.js";

const app = express();

app.get("/salud", async (req, res) => {
  try {
    await pool.query("SELECT 1"); // también comprueba la base
    res.json({ estado: "bien" });
  } catch {
    res.status(503).json({ estado: "sin base de datos" });
  }
});

const puerto = process.env.PORT ?? 3000;
const servidor = app.listen(puerto, "0.0.0.0", () => {
  console.log(\`Escuchando en \${puerto}\`);
});

// Render avisa antes de reemplazar la versión
process.on("SIGTERM", () => {
  servidor.close(async () => {
    await pool.end();
    process.exit(0);
  });
});`,
    exampleLanguage: "javascript",
    slidesTitle: "Render: un servidor encendido",
    slides: [
      {
        title: "Funciones o proceso encendido",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Función", items: ["Responde y termina", "Crece sola"] },
            { title: "Proceso", items: ["Siempre activo", "Conexiones largas"] },
          ],
        },
      },
      {
        title: "Cuatro datos para publicar",
        diagram: {
          kind: "tabla",
          headers: ["Campo", "Valor"],
          rows: [
            ["Build", "`npm ci && npm run build`"],
            ["Start", "`npm start`"],
            ["Variables", "`DATABASE_URL`..."],
            ["Salud", "`/salud`"],
          ],
        },
      },
      {
        title: "El error más común",
        code: {
          language: "javascript",
          source: `app.listen(3000);                 // la plataforma no lo encuentra
app.listen(process.env.PORT);     // bien`,
        },
      },
      {
        title: "Límites del plan gratuito",
        diagram: {
          kind: "tabla",
          headers: ["Qué", "Límite"],
          rows: [
            ["Se duerme", "15 min sin visitas"],
            ["Despertar", "Cerca de 1 min"],
            ["Horas", "750 al mes"],
            ["PostgreSQL", "Vence a los 30 días"],
          ],
        },
        note: "Documentación de Render, diciembre de 2026. Pueden cambiar.",
      },
      {
        title: "¿Dónde lo pongo?",
        diagram: {
          kind: "tabla",
          headers: ["Proyecto", "Buena opción"],
          rows: [
            ["Página de React", "Vercel"],
            ["API pequeña", "Vercel o Render"],
            ["Chat en vivo", "Render"],
            ["Tarea de 20 min", "Trabajador en Render"],
          ],
        },
      },
      {
        title: "Apagar con educación",
        diagram: {
          kind: "flujo",
          steps: ["SIGTERM", "No acepta nuevas", "Termina pendientes", "Cierra la base", "Sale"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Escucha en `PORT`.",
          "Gratis se duerme y la base vence.",
          "Una ruta de salud dice la verdad.",
        ],
      },
    ],
    activity: {
      title: "API en Render, página en Vercel",
      instructions: `Publica tu API en Render y conéctala con tu página.

- Usa la ruta de salud y detén la base para ver el 503.
- Configura CORS solo para tu dominio.
- Mide la primera petición después de veinte minutos sin uso y las cinco siguientes.
- Diseña el mensaje que verá la persona durante el arranque en frío.
- Guarda un archivo en disco, publica de nuevo y busca si sigue ahí.

Entrega mediciones y una recomendación: ¿juntos o separados?`,
    },
    questions: [
      opcion(
        "Tu servicio inicia, pero la plataforma dice que no responde. ¿Qué revisas primero?",
        "Que escuche en process.env.PORT",
        ["El título de la página", "La versión de Git", "El tamaño del logo"],
        "La plataforma asigna el puerto por esa variable.",
      ),
      opcion(
        "¿Qué ocurre con un servicio gratuito sin visitas durante 15 minutos?",
        "Se duerme y la siguiente petición tarda más",
        ["Se borra", "Empieza a cobrar", "Se duplica"],
        "Es el arranque en frío.",
      ),
      opcion(
        "¿Qué riesgo tiene su base PostgreSQL gratuita?",
        "Vence a los 30 días",
        ["No acepta tablas", "Solo funciona de noche", "Es pública"],
        "Usa otra opción para datos que quieras conservar.",
      ),
      opcion(
        "¿Cuál proyecto se beneficia más de un proceso encendido?",
        "Un chat con conexiones permanentes",
        ["Una página estática", "Un logotipo", "Un documento PDF"],
        "Mantiene conexiones abiertas durante mucho tiempo.",
      ),
      vf(
        "Una ruta de salud puede comprobar también la conexión a la base.",
        true,
        "Así detecta una aplicación encendida pero inútil.",
      ),
    ],
    resources: [["Render: publicar gratis, límites (en inglés)", "https://render.com/docs/free"]],
  }),

  "Configuración de dominios": clase({
    description:
      "Compras un dominio, entiendes sus registros DNS y lo conectas a tu proyecto con HTTPS.",
    durationMinutes: 35,
    objectives: [
      "Elegir y registrar un dominio",
      "Configurar registros A, CNAME y TXT",
      "Diagnosticar problemas de propagación",
    ],
    topics: ["Registro", "DNS", "HTTPS", "Renovación"],
    concepts: [
      ["Dominio", "Nombre registrado por un periodo, como `nodotech.example`."],
      ["Registrador", "Empresa autorizada para vender y administrar dominios."],
      [
        "Registro DNS",
        "Instrucción asociada a un dominio: a qué servidor apunta o qué servicio usa.",
      ],
      ["TTL", "Tiempo que otros pueden recordar un registro antes de volver a preguntar."],
    ],
    theory: `\`mi-proyecto-git-main.vercel.app\` funciona, pero nadie lo recuerda. Un dominio propio da confianza y te permite cambiar de plataforma sin que tus visitantes lo noten.

## Comprar

No se compra: se **alquila** por años. Compara el precio de **renovación**, no solo el del primer año. Elige algo corto, fácil de dictar por teléfono y sin guiones. En Colombia es común \`.co\` o \`.com.co\`.

Regístralo a nombre de la persona u organización dueña, con un correo que no se vaya a perder. Muchos negocios han perdido su dominio porque lo compró un practicante. Activa renovación automática, bloqueo de transferencia y verificación en dos pasos.

## Los registros

- **A**: nombre hacia una dirección IPv4. Se usa para el dominio raíz.
- **CNAME**: nombre hacia otro nombre. Típico de \`www\`.
- **TXT**: texto para demostrar propiedad y proteger el correo.
- **MX**: servidores que reciben el correo.

Agrega el dominio en tu plataforma y copia **exactamente** los valores que indique. Decide si la versión principal lleva \`www\` y redirige la otra.

## Paciencia

Un cambio puede tardar de minutos a horas, según el TTL anterior. Consulta con \`nslookup\` o \`dig\` en vez de recargar cien veces. Si vas a mudarte, baja el TTL el día antes.

## HTTPS

La plataforma pide el certificado cuando el DNS apunta bien, y lo renueva sola.

## No borres lo que no conoces

Al cambiar servidores de nombres, copia todos los registros. Olvidar los MX deja a la empresa sin correo.`,
    example: `Zona DNS de  nodotech.example   (valores de ejemplo)

Tipo    Nombre   Valor                          Para qué
A       @        192.0.2.10                     dominio raíz
CNAME   www      cname.plataforma.example       www
MX      @        10 correo.proveedor.example    recibir correo
TXT     @        v=spf1 include:... ~all        quién envía por mí
TXT     _verif   codigo-que-da-la-plataforma    demostrar propiedad

Comprobar desde la terminal

  nslookup nodotech.example
  nslookup -type=MX nodotech.example
  dig +short www.nodotech.example`,
    exampleLanguage: "text",
    slidesTitle: "Tu propio dominio",
    slides: [
      {
        title: "¿Cuál recuerdas?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Prestado", items: ["mi-proyecto-git-main.vercel.app"] },
            { title: "Propio", items: ["nodotech.example"] },
          ],
        },
      },
      {
        title: "Un dominio se alquila",
        points: [
          "Mira el precio de renovación.",
          "A nombre del dueño real.",
          "Renovación automática y dos pasos.",
        ],
      },
      {
        title: "Cuatro registros",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Apunta a"],
          rows: [
            ["A", "Una dirección IP"],
            ["CNAME", "Otro nombre"],
            ["MX", "Servidor de correo"],
            ["TXT", "Un texto de verificación"],
          ],
        },
      },
      {
        title: "Conectar paso a paso",
        diagram: {
          kind: "flujo",
          steps: [
            "Agrega el dominio en la plataforma",
            "Copia los valores",
            "Pégalos en el DNS",
            "Espera",
            "HTTPS listo",
          ],
        },
      },
      {
        title: "¿Ya cambió?",
        code: {
          language: "bash",
          source: `nslookup nodotech.example
nslookup -type=MX nodotech.example`,
        },
      },
      {
        title: "El correo que dejó de llegar",
        diagram: {
          kind: "flujo",
          steps: ["Cambian los servidores de nombres", "Olvidan el MX", "Nadie recibe correos"],
        },
        note: "Copia todos los registros antes de mudarte.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "El dominio es del negocio, no del programador.",
          "Valores exactos y paciencia.",
          "Una sola versión principal.",
        ],
      },
    ],
    activity: {
      title: "Plan de dominio",
      instructions: `Para un negocio real o ficticio:

- Propón tres nombres y dicta cada uno por teléfono a alguien: ¿lo escribió bien?
- Compara dos registradores: primer año, renovación y servicios incluidos.
- Escribe la zona DNS completa con raíz, \`www\`, correo y verificación.
- Consulta con \`nslookup\` los registros A y MX de tres sitios conocidos e interprétalos.
- Redacta los pasos para mudar el sitio sin perder correo.

No necesitas comprar. Si tienes dominio, conéctalo y documenta los tiempos.`,
    },
    questions: [
      opcion(
        "¿Qué registro dirige el correo de un dominio?",
        "MX",
        ["CNAME", "A", "TXT solamente"],
        "Indica los servidores que reciben mensajes.",
      ),
      opcion(
        "¿Qué comparas antes de elegir registrador?",
        "El precio de renovación, además del primer año",
        ["El color del panel", "Si regala un logo", "La cantidad de anuncios"],
        "La oferta inicial suele subir después.",
      ),
      opcion(
        "`www` debe apuntar a otro nombre que da la plataforma. ¿Qué registro creas?",
        "CNAME",
        ["MX", "A con el nombre", "TTL"],
        "CNAME relaciona un nombre con otro.",
      ),
      opcion(
        "Cambiaste el DNS hace diez minutos y algunas personas ven el sitio viejo. ¿Por qué?",
        "Otros servidores aún recuerdan el valor anterior",
        ["El dominio venció", "HTTPS no existe", "Hay que comprarlo otra vez"],
        "Lo conservan durante el TTL.",
      ),
      vf(
        "Conviene registrar el dominio del cliente a nombre de quien programa.",
        false,
        "El cliente podría perderlo. Debe quedar a su nombre.",
      ),
    ],
    resources: [
      [
        "MDN: ¿qué es un nombre de dominio?",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name",
      ],
      [
        "Vercel: agregar un dominio (en inglés)",
        "https://vercel.com/docs/domains/working-with-domains/add-a-domain",
      ],
    ],
  }),

  "Variables de entorno en producción": clase({
    description:
      "Administras valores distintos por entorno, cambias una clave sin interrumpir el servicio y evitas mezclar datos.",
    durationMinutes: 30,
    objectives: [
      "Definir variables por entorno",
      "Cambiar una clave sin caída",
      "Comprobar la configuración publicada",
    ],
    topics: ["Entornos", "Momento de lectura", "Rotación sin caída", "Comprobación"],
    concepts: [
      ["Entorno", "Conjunto de configuración y datos: desarrollo, vista previa o producción."],
      ["Variable de compilación", "Valor que se copia dentro del resultado al construir."],
      ["Variable de ejecución", "Valor que el servidor lee cuando corre."],
      ["Registro de cambios de configuración", "Anotación de quién cambió qué variable y cuándo."],
    ],
    theory: `En desarrollo aprendiste a sacar la configuración del código. En producción aparecen problemas nuevos: varios entornos, varias personas y usuarios que no pueden esperar.

## Tres entornos, tres juegos

La misma variable, \`DATABASE_URL\`, tiene un valor por entorno. La regla: **ningún valor de producción fuera de producción**. En los servicios con modo de prueba, como los de pagos, usa esas claves en la vista previa.

Marca los secretos como sensibles si tu plataforma lo permite: después de guardarlos no se pueden volver a leer.

## ¿Cuándo se leen?

- **Al compilar**: las \`VITE_\` quedan escritas dentro del resultado. Cambiarlas exige publicar de nuevo.
- **Al ejecutar**: las del servidor. En la mayoría de plataformas, también necesitas un despliegue nuevo para que se apliquen.

"Cambié la variable y sigue igual" casi siempre es esto.

## Cambiar una clave sin caída

- Crea la nueva **sin borrar** la anterior.
- Actualiza la variable y publica.
- Comprueba que funciona.
- Revoca la vieja.

Si lo haces al revés, el servicio falla durante todo el intermedio.

## Comprobar sin mostrar

Una ruta interna puede responder **qué** variables existen, nunca sus valores. Al arrancar, valida formato: que la dirección comience por \`https://\`, que el puerto sea número.

## Orden

Mantén una lista con nombre, propósito, entornos, responsable y fecha del último cambio. Sin ella, nadie se atreve a borrar \`API_KEY_2\`. Revísala cada pocos meses y elimina lo que sobra.`,
    example: `# Con la herramienta de Vercel (los valores se piden aparte, no se escriben aquí)
vercel env add DATABASE_URL preview
vercel env add DATABASE_URL production

vercel env ls                 # nombres y entornos, sin valores
vercel env pull .env.local    # solo las de desarrollo

# Cambiar una clave sin interrumpir
# 1. Crear la clave nueva en el servicio de correo; la vieja sigue activa
vercel env rm  CLAVE_CORREO production
vercel env add CLAVE_CORREO production
# 2. Publicar para que se lea el valor nuevo
vercel --prod
# 3. Enviar un correo de prueba
# 4. Revocar la clave vieja en el servicio`,
    exampleLanguage: "bash",
    slidesTitle: "Variables en producción",
    slides: [
      {
        title: "La misma variable, tres valores",
        diagram: {
          kind: "tabla",
          headers: ["Entorno", "DATABASE_URL apunta a"],
          rows: [
            ["Desarrollo", "Base local"],
            ["Vista previa", "Copia de prueba"],
            ["Producción", "Base real"],
          ],
        },
      },
      {
        title: "La regla que evita desastres",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Nunca", items: ["Vista previa con la base real"] },
            { title: "Siempre", items: ["Cada entorno con lo suyo"] },
          ],
        },
      },
      {
        title: '"La cambié y sigue igual"',
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Se aplica"],
          rows: [
            ["De compilación, `VITE_`", "Al volver a construir"],
            ["De ejecución", "En el siguiente despliegue"],
          ],
        },
      },
      {
        title: "Cambiar sin caída",
        diagram: {
          kind: "flujo",
          steps: [
            "Crear la nueva",
            "Actualizar variable",
            "Publicar",
            "Probar",
            "Revocar la vieja",
          ],
        },
      },
      {
        title: "Comprobar sin mostrar",
        code: {
          language: "json",
          source: `{
  "DATABASE_URL": "definida",
  "CLAVE_CORREO": "definida",
  "URL_PUBLICA": "falta"
}`,
        },
      },
      {
        title: "¿Qué es API_KEY_2?",
        diagram: {
          kind: "tabla",
          headers: ["Nombre", "Propósito", "Cambio"],
          rows: [
            ["CLAVE_CORREO", "Enviar avisos", "2026-11-02"],
            ["DATABASE_URL", "Base principal", "2026-09-15"],
          ],
        },
        note: "Sin esta lista, nadie se atreve a borrar.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Nada de producción fuera de producción.",
          "Cambiar implica publicar.",
          "La clave vieja se revoca al final.",
        ],
      },
    ],
    activity: {
      title: "Cambio de clave en vivo",
      instructions: `En tu proyecto publicado:

- Completa la lista de variables con propósito, entorno y responsable, sin valores.
- Verifica que vista previa y producción usen bases distintas: crea un registro en una y búscalo en la otra.
- Cambia una clave siguiendo los cinco pasos mientras alguien usa el sitio, y anota si notó algo.
- Agrega una comprobación de formato al arrancar.

Entrega la lista, los tiempos y un caso que tu comprobación detectó.`,
    },
    questions: [
      opcion(
        "Cambiaste VITE_URL_API en el panel y la página usa el valor viejo. ¿Por qué?",
        "Quedó escrita al compilar; debes publicar de nuevo",
        ["El navegador la guarda para siempre", "Vite no usa variables", "Falta un dominio"],
        "Las variables de compilación se copian en el resultado.",
      ),
      opcion(
        "¿Cuál es el orden correcto para cambiar una clave?",
        "Crear la nueva, publicar, probar y revocar la vieja",
        [
          "Revocar la vieja y luego crear la nueva",
          "Publicar y después actualizar la variable",
          "Borrar todas y empezar",
        ],
        "Así siempre hay una clave que funciona.",
      ),
      opcion(
        "¿Qué base usa una vista previa?",
        "Una de prueba",
        [
          "La de producción, para que sea real",
          "Ninguna, siempre",
          "La del computador de quien programa",
        ],
        "Un ensayo no debe tocar datos de personas reales.",
      ),
      opcion(
        "¿Qué puede mostrar una ruta interna de diagnóstico?",
        "Si cada variable está definida",
        ["El valor completo", "Las contraseñas cifradas", "El archivo .env"],
        "Nunca los valores, ni siquiera parciales si son secretos.",
      ),
      vf(
        "Una lista de variables con responsable facilita borrar las que ya no se usan.",
        true,
        "Sin contexto, todos temen eliminarlas.",
      ),
    ],
    resources: [
      ["Vercel: variables de entorno (en inglés)", "https://vercel.com/docs/environment-variables"],
    ],
  }),

  Resend: clase({
    description:
      "Envías correos desde tu servidor, verificas tu dominio y cuidas la reputación para no terminar en spam.",
    durationMinutes: 35,
    objectives: [
      "Enviar un correo con la API",
      "Explicar SPF, DKIM y DMARC",
      "Manejar rebotes y duplicados",
    ],
    topics: [
      "API de correo",
      "Verificar el dominio",
      "Entregabilidad",
      "Transaccional y promocional",
    ],
    concepts: [
      [
        "Correo transaccional",
        "Mensaje que responde a una acción de la persona, como confirmar una inscripción.",
      ],
      ["SPF", "Registro DNS que indica qué servidores pueden enviar en nombre de un dominio."],
      ["DKIM", "Firma que demuestra que el correo salió del dominio y no fue alterado."],
      ["Rebote", "Correo devuelto porque la dirección no existe o rechazó el mensaje."],
    ],
    theory: `"Te enviamos un correo", dice tu página. Si termina en spam, para la persona nunca existió. Enviar es fácil; **llegar** es el trabajo.

## Enviar

Resend ofrece una API sencilla. Creas una clave con permiso solo de envío, la guardas en el servidor y llamas a \`resend.emails.send\`. La función devuelve \`{ data, error }\`: no lanza una excepción cuando el servicio rechaza el envío, así que revisa \`error\`.

El plan gratuito permite 3.000 correos al mes y 100 al día, con un dominio, según su información de 2026.

## Demuestra quién eres

Para enviar a cualquiera necesitas **verificar tu dominio** agregando registros DNS:

- **SPF**: quién puede enviar por ti.
- **DKIM**: firma de cada mensaje.
- **DMARC**: qué hacer si fallan, y a dónde enviar informes.

Usa un subdominio, como \`avisos.tudominio.com\`, para proteger la reputación del principal.

## Que no parezca spam

Remitente reconocible, asunto claro, versión en texto, pocos enlaces y una dirección a la que se pueda responder. No escribas a direcciones que rebotan: insistir daña tu reputación. Los **webhooks** te avisan de rebotes y quejas.

## No enviar dos veces

Si reintentas tras una falla de red, pasa una clave de idempotencia: el servicio reconoce la repetición.

## Transaccional no es publicidad

Confirmar una inscripción es esperado. Una promoción necesita autorización y un enlace para darse de baja que funcione. Mezclarlos hace que marquen como spam también lo importante.`,
    example: `// npm install resend   (solo en el servidor)
import { Resend } from "resend";
const resend = new Resend(process.env.CLAVE_CORREO);

export async function confirmarInscripcion({ id, nombre, correo, curso }) {
  const { data, error } = await resend.emails.send(
    {
      from: "NODOTECH <hola@avisos.nodotech.example>",
      to: correo,
      replyTo: "ayuda@nodotech.example",
      subject: \`Tu inscripción a \${curso} está confirmada\`,
      text: \`Hola, \${nombre}:\\n\\nQuedaste en \${curso}. Entra al campus para empezar.\`,
    },
    { idempotencyKey: \`inscripcion-\${id}\` }, // evita duplicados al reintentar
  );

  if (error) {
    console.error("Correo no enviado", { inscripcion: id, motivo: error.message });
    return false;
  }
  return data.id;
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Resend: correos que sí llegan",
    slides: [
      {
        title: "Enviar es fácil, llegar no",
        diagram: {
          kind: "flujo",
          steps: [
            "Tu servidor",
            "Resend",
            "¿Dominio verificado?",
            "¿Buena reputación?",
            "Bandeja de entrada",
          ],
        },
      },
      {
        title: "Tres credenciales del correo",
        diagram: {
          kind: "tabla",
          headers: ["Registro", "Responde"],
          rows: [
            ["SPF", "¿Quién puede enviar por mí?"],
            ["DKIM", "¿Es auténtico y sin cambios?"],
            ["DMARC", "¿Qué hago si falla?"],
          ],
        },
      },
      {
        title: "No lanza, devuelve",
        code: {
          language: "javascript",
          source: `const { data, error } = await resend.emails.send(correo);
if (error) {
  // aquí decides: registrar, reintentar, avisar
}`,
        },
      },
      {
        title: "¿Este correo se esperaba?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Transaccional", items: ["Confirmación", "Recuperar clave"] },
            { title: "Promocional", items: ["Oferta", "Boletín", "Requiere permiso y baja"] },
          ],
        },
      },
      {
        title: "Señales de spam",
        points: [
          "Asunto en mayúsculas.",
          "Solo una imagen.",
          "Remitente `no-reply` sin nombre.",
          "Lista comprada.",
        ],
      },
      {
        title: "Escucha la respuesta",
        diagram: {
          kind: "tabla",
          headers: ["Aviso", "Qué haces"],
          rows: [
            ["Entregado", "Nada"],
            ["Rebote", "No volver a escribir"],
            ["Queja", "Retirar de la lista"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Dominio verificado y subdominio propio.",
          "Revisa `error` siempre.",
          "Clave de idempotencia al reintentar.",
        ],
      },
    ],
    activity: {
      title: "Correo de confirmación",
      instructions: `Agrega a tu proyecto el correo de inscripción.

- Sin dominio propio, prueba con el remitente de pruebas del servicio hacia tu dirección.
- Escribe versión en texto y HTML con nombre, qué sigue y contacto.
- La inscripción debe guardarse aunque el correo falle. Demuéstralo con una clave inválida.
- Reintenta con la misma clave de idempotencia y comprueba que llega uno.
- Abre las cabeceras de un correo recibido y busca SPF, DKIM y DMARC.

Entrega capturas sin claves ni direcciones de otras personas.`,
    },
    questions: [
      opcion(
        "¿Qué demuestra DKIM?",
        "Que el mensaje fue firmado por el dominio y no cambió",
        ["Que la persona lo abrió", "Que no tiene imágenes", "Que es gratuito"],
        "El receptor verifica la firma con un registro DNS.",
      ),
      opcion(
        "La función send devuelve `error`. ¿Qué pasa si no lo revisas?",
        "Creerás que se envió cuando no fue así",
        ["El programa se detiene solo", "Resend llama por teléfono", "Se envía a otra persona"],
        "La biblioteca devuelve el error en lugar de lanzarlo.",
      ),
      opcion(
        "Falla el correo de confirmación. ¿Qué ocurre con la inscripción?",
        "Se conserva y el envío se reintenta aparte",
        ["Se borra", "Se duplica", "Se le cobra a la persona"],
        "Un servicio secundario no debe tumbar la operación principal.",
      ),
      opcion(
        "¿Qué requiere un correo promocional?",
        "Autorización y una forma de darse de baja",
        ["Solo un buen asunto", "Que sea lunes", "Nada especial"],
        "Además de ser correcto, protege tu reputación.",
      ),
      vf(
        "Seguir escribiendo a direcciones que rebotan perjudica tus demás envíos.",
        true,
        "Los proveedores bajan la confianza en tu dominio.",
      ),
    ],
    resources: [
      [
        "Resend: plan gratuito y precios (en inglés)",
        "https://resend.com/docs/knowledge-base/what-is-resend-pricing",
      ],
      ["Resend: enviar con Node.js (en inglés)", "https://resend.com/docs/send-with-nodejs"],
    ],
  }),

  Cloudinary: clase({
    description:
      "Guardas imágenes fuera de tu servidor, las entregas en el tamaño justo y recibes archivos con firma segura.",
    durationMinutes: 35,
    objectives: [
      "Construir direcciones con transformaciones",
      "Recibir archivos con carga firmada",
      "Medir la mejora de peso",
    ],
    topics: ["Almacén de medios", "Transformaciones", "Carga firmada", "Organización y límites"],
    concepts: [
      [
        "CDN de imágenes",
        "Servicio que guarda, transforma y entrega imágenes desde servidores cercanos.",
      ],
      ["Transformación", "Cambio pedido en la dirección: ancho, recorte, formato o calidad."],
      ["Carga firmada", "Envío directo desde el navegador con una firma creada por tu servidor."],
      ["Identificador público", "Nombre del archivo en Cloudinary. No es secreto."],
    ],
    theory: `Una persona sube una foto de 6 MB desde el celular y tu página la muestra en un círculo de 48 píxeles. Multiplica por cien inscritos. Las imágenes suelen ser lo más pesado de un sitio.

## La idea

Subes el original una vez. Al pedirlo, dices en la dirección cómo lo quieres: \`w_400,h_400,c_fill,g_face/f_auto/q_auto\`. Se lee: 400 por 400, recorta llenando, centra en la cara, elige el mejor formato y la mejor calidad. El resultado se guarda y la siguiente vez es inmediato.

\`f_auto\` entrega formatos modernos, como AVIF o WebP, a quien los admite.

## Recibir archivos

No pases la foto por tu servidor: gasta memoria y tiempo. Con **carga firmada**:

- La página pide permiso a tu servidor.
- El servidor comprueba la sesión y firma los parámetros con el secreto.
- La página envía el archivo directo a Cloudinary con esa firma.
- Guardas el identificador en tu base.

También existe la carga sin firma. Cualquiera que mire tu página puede usarla para llenar tu cuenta: déjala para prototipos y con restricciones.

## Qué guardar

El **identificador**, no la dirección completa. Así cambias tamaños después sin tocar la base.

## Cuidados

El plan gratuito mide el uso con créditos que suman almacenamiento, entrega y transformaciones. No crees mil tamaños distintos: usa cuatro o cinco. Las fotos llevan datos ocultos, como la ubicación. Pide autorización para publicar rostros, en especial de menores, y ofrece cómo borrar.`,
    example: `// Servidor: npm install cloudinary
import { v2 as cloudinary } from "cloudinary";
// lee CLOUDINARY_URL del entorno

app.post("/api/fotos/firma", exigeSesion, (req, res) => {
  const parametros = {
    timestamp: Math.round(Date.now() / 1000),
    folder: \`perfiles/\${req.usuario.id}\`, // la carpeta la decide el servidor
  };
  const firma = cloudinary.utils.api_sign_request(
    parametros,
    cloudinary.config().api_secret, // nunca sale del servidor
  );
  res.json({ ...parametros, firma, apiKey: cloudinary.config().api_key });
});

// Página: construir la dirección en el tamaño que se necesita
function fotoPerfil(nube, id, lado) {
  const cambios = \`w_\${lado},h_\${lado},c_fill,g_face/f_auto/q_auto\`;
  return \`https://res.cloudinary.com/\${nube}/image/upload/\${cambios}/\${id}\`;
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Cloudinary: imágenes a la medida",
    slides: [
      {
        title: "Un círculo de 48 px, una foto de 6 MB",
        diagram: {
          kind: "barras",
          items: [
            { label: "Original del celular", value: 6000 },
            { label: "400 px en JPG", value: 60 },
            { label: "400 px con f_auto", value: 30 },
          ],
          unit: "KB (ejemplo)",
        },
      },
      {
        title: "La dirección es el editor",
        code: {
          language: "text",
          source: ".../upload/w_400,h_400,c_fill,g_face/f_auto/q_auto/perfiles/ana",
        },
      },
      {
        title: "Leer la receta",
        diagram: {
          kind: "tabla",
          headers: ["Código", "Significa"],
          rows: [
            ["`w_400`", "Ancho"],
            ["`c_fill`", "Recorta para llenar"],
            ["`g_face`", "Centra en la cara"],
            ["`f_auto`", "Mejor formato"],
            ["`q_auto`", "Mejor calidad"],
          ],
        },
      },
      {
        title: "Carga firmada",
        diagram: {
          kind: "flujo",
          steps: [
            "Página pide permiso",
            "Servidor comprueba y firma",
            "Página envía a Cloudinary",
            "Se guarda el identificador",
          ],
        },
      },
      {
        title: "¿Con firma o sin firma?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin firma", items: ["Cualquiera la puede usar", "Prototipos"] },
            { title: "Con firma", items: ["Tu servidor autoriza", "Producción"] },
          ],
        },
      },
      {
        title: "Una foto dice más de lo que ves",
        points: [
          "Puede incluir la ubicación.",
          "Requiere permiso para publicarla.",
          "La persona debe poder borrarla.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Guarda el identificador, no la dirección.",
          "Pocos tamaños, bien elegidos.",
          "El secreto solo firma en el servidor.",
        ],
      },
    ],
    activity: {
      title: "Fotos de perfil ligeras",
      instructions: `Agrega fotos a tu aplicación con imágenes propias o libres.

- Implementa la carga firmada con límite de 5 MB y solo imágenes.
- Muestra tres tamaños: lista, perfil y ampliación, con texto alternativo.
- Mide el peso original y el entregado en la pestaña Red.
- Intenta subir sin sesión y con una firma vieja.
- Agrega el botón de borrar, que elimine el archivo y el dato.

Entrega la tabla de pesos y explica por qué el secreto no aparece en la página.`,
    },
    questions: [
      opcion(
        "¿Qué conviene guardar en tu base de datos?",
        "El identificador público de la imagen",
        ["La foto completa en texto", "Cada dirección con cada tamaño", "El secreto de Cloudinary"],
        "Con él construyes cualquier tamaño cuando lo necesites.",
      ),
      opcion(
        "¿Qué hace `f_auto`?",
        "Entrega el formato más conveniente para ese navegador",
        ["Agrega una foto automática", "Borra el fondo", "Duplica el ancho"],
        "Por ejemplo AVIF o WebP si los admite.",
      ),
      opcion(
        "¿Quién genera la firma de carga?",
        "Tu servidor, después de comprobar la sesión",
        ["La página con el secreto incluido", "El navegador de la persona", "El CSS"],
        "El secreto nunca debe salir del servidor.",
      ),
      opcion(
        "¿Por qué no pasar archivos grandes por tu servidor?",
        "Consume memoria y tiempo que necesitan otras peticiones",
        ["Porque está prohibido", "Porque HTML no lo permite", "Porque cambia los colores"],
        "La carga directa evita ese paso.",
      ),
      vf(
        "Una foto tomada con el celular puede contener la ubicación donde se tomó.",
        true,
        "Está en sus metadatos; conviene eliminarla al publicar.",
      ),
    ],
    resources: [
      [
        "Cloudinary: transformaciones de imágenes (en inglés)",
        "https://cloudinary.com/documentation/image_transformations",
      ],
      [
        "Cloudinary: preguntas sobre el plan gratuito (en inglés)",
        "https://cloudinary.com/documentation/developer_onboarding_faq_free_plan",
      ],
    ],
  }),

  "Publicación de proyectos": clase({
    description:
      "Cierras la carrera con una publicación revisada, medida y presentada para que otras personas la entiendan.",
    durationMinutes: 45,
    objectives: [
      "Aplicar una revisión final",
      "Medir rendimiento y accesibilidad",
      "Presentar el proyecto en un portafolio",
    ],
    topics: ["Revisión final", "Medición", "Seguimiento", "Presentación"],
    concepts: [
      ["Producto mínimo", "Versión más pequeña que ya resuelve el problema principal."],
      [
        "Lighthouse",
        "Herramienta de Chrome que revisa rendimiento, accesibilidad y buenas prácticas.",
      ],
      [
        "Seguimiento",
        "Observación del sitio después de publicarlo: errores, disponibilidad y uso.",
      ],
      [
        "Caso de estudio",
        "Relato corto de un proyecto: problema, decisiones, resultado y aprendizajes.",
      ],
    ],
    theory: `Un proyecto terminado al 90 % y publicado enseña más que uno perfecto en tu disco. Esta clase es tu lista de salida.

## Decide qué entra

Escribe en una frase qué problema resuelves y para quién. Lo que no ayude a esa frase puede esperar. Una función completa vale más que cinco a medias.

## Revisión final

- **Funciona**: recorre el camino principal en un celular real, con datos vacíos y con errores.
- **Se entiende**: pide a alguien que lo use sin explicarle nada.
- **Es accesible**: teclado, contraste, textos alternativos.
- **Es segura**: usa la lista del módulo anterior.
- **Es honesta**: sin datos inventados presentados como reales, con créditos de imágenes y política de datos si recoges información.

## Medir

Abre Lighthouse en una ventana privada. Toma la nota como guía, no como trofeo: una página puede sacar 100 y ser inútil. Empieza por imágenes y scripts, que suelen ser lo más pesado.

## Después de publicar

Un monitor avisa si el sitio cae. Revisa los errores la primera semana. Anota quién paga el dominio y qué ocurre si vence una clave.

## Presentar

Un **caso de estudio** cuenta: problema, tu papel, dos decisiones con sus razones, resultado y qué harías distinto. Incluye enlace, código y una cuenta de prueba con datos ficticios. Di con franqueza qué partes hiciste con ayuda de IA o de compañeros; en la entrevista te pedirán explicarlas.

Muestra dos o tres proyectos cuidados. Diez tutoriales copiados restan.`,
    example: `# Turnos Barrio: citas para una peluquería

**Problema.** Las citas se anotaban en un cuaderno y se cruzaban.
**Para quién.** Un negocio con dos profesionales (caso ficticio de práctica).
**Mi papel.** Diseño, desarrollo y publicación.

**Dos decisiones**
1. La base rechaza dos citas a la misma hora con una restricción única.
   Revisarlo solo en la pantalla fallaba si dos personas reservaban a la vez.
2. Sin registro para clientes: piden nombre y teléfono. En las pruebas,
   tres de cinco personas abandonaban al ver "Crea tu cuenta".

**Resultado.** Reservar toma menos de un minuto en las cinco pruebas.
**Haría distinto.** Recordatorios desde el inicio.

[Ver en línea](https://...) · [Código](https://...) · Prueba: demo@example.com
Hecho con React, Express y PostgreSQL. Usé IA para generar datos de prueba.`,
    exampleLanguage: "markdown",
    slidesTitle: "Publicar y presentar tu proyecto",
    slides: [
      {
        title: "Publicado enseña más que perfecto",
        diagram: {
          kind: "flujo",
          steps: ["Una frase", "Una función completa", "Revisión", "Publicar", "Escuchar"],
        },
      },
      {
        title: "Cinco preguntas antes de salir",
        points: [
          "¿Funciona en un celular real?",
          "¿Alguien lo usa sin ayuda?",
          "¿Se puede con teclado?",
          "¿Pasó la lista de seguridad?",
          "¿Todo lo que afirma es cierto?",
        ],
      },
      {
        title: "Qué suele pesar más",
        diagram: {
          kind: "barras",
          items: [
            { label: "Imágenes", value: 60 },
            { label: "Scripts", value: 28 },
            { label: "Letras", value: 8 },
            { label: "HTML y CSS", value: 4 },
          ],
          unit: "% del peso (ejemplo)",
        },
      },
      {
        title: "Una nota no es un usuario",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Lighthouse dice", items: ["Carga rápido", "Contraste correcto"] },
            { title: "Una persona dice", items: ['"No encontré dónde reservar"'] },
          ],
        },
      },
      {
        title: "El día después",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Herramienta"],
          rows: [
            ["¿Está en línea?", "Monitor de disponibilidad"],
            ["¿Falla algo?", "Registro de errores"],
            ["¿Cuándo vence?", "Calendario de dominio y claves"],
          ],
        },
      },
      {
        title: "Cuenta el proyecto",
        diagram: {
          kind: "flujo",
          steps: ["Problema", "Mi papel", "Dos decisiones", "Resultado", "Qué cambiaría"],
        },
      },
      {
        title: "Cierre de la carrera",
        points: [
          "Ya puedes construir, proteger y publicar.",
          "Muestra pocos proyectos, bien contados.",
          "Explica cada línea que presentas.",
        ],
      },
    ],
    activity: {
      title: "Proyecto final de la carrera",
      instructions: `Publica una aplicación completa con página, API, base de datos e ingreso.

- Entrega el enlace, el repositorio con README y una cuenta de prueba con datos ficticios.
- Aplica la lista de cinco preguntas y adjunta evidencias.
- Haz pruebas con tres personas y corrige lo más grave.
- Mide con Lighthouse antes y después de una mejora.
- Escribe el caso de estudio en una página.

Presenta en ocho minutos: problema, demostración, una decisión técnica y un error que resolviste. Prepárate para explicar cualquier parte del código.`,
    },
    questions: [
      opcion(
        "Te queda una semana. ¿Qué priorizas?",
        "Terminar y probar el camino principal",
        ["Agregar cinco funciones a medias", "Cambiar de framework", "Hacer un logo animado"],
        "Una función completa resuelve el problema.",
      ),
      opcion(
        "Lighthouse da 100 en rendimiento, pero nadie logra reservar. ¿Qué concluyes?",
        "La medición no reemplaza probar con personas",
        ["El sitio está listo", "Las personas usan mal la página", "Hay que bajar la nota"],
        "Mide aspectos técnicos, no si el producto cumple su propósito.",
      ),
      opcion(
        "¿Qué debe incluir un caso de estudio?",
        "Problema, decisiones con razones y resultado",
        ["Solo una lista de tecnologías", "Únicamente capturas", "La contraseña de administrador"],
        "Muestra cómo piensas, no solo qué herramientas usaste.",
      ),
      opcion(
        "Usaste IA en parte del código. ¿Qué haces al presentarlo?",
        "Lo dices y puedes explicar cómo funciona",
        ["Lo ocultas", "Dices que lo hizo un compañero", "Borras esa parte"],
        "La honestidad genera confianza y tendrás que defenderlo.",
      ),
      vf(
        "Diez proyectos copiados de tutoriales valen más que dos propios bien explicados.",
        false,
        "Interesa ver decisiones propias y calidad.",
      ),
    ],
    resources: [
      ["Chrome: Lighthouse (en inglés)", "https://developer.chrome.com/docs/lighthouse/overview"],
      ["web.dev: rendimiento", "https://web.dev/learn/performance?hl=es"],
    ],
  }),
};

export default content;
