import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué pasa cuando abres una página": clase({
    description:
      "Vas a seguir el viaje completo de una página, desde que escribes la dirección hasta que aparece en la pantalla. Entenderlo te ayuda a saber dónde buscar cuando algo falla.",
    objectives: [
      "Describir los pasos entre escribir una dirección y ver la página",
      "Distinguir qué hace el navegador y qué hace el servidor",
      "Reconocer las partes de una URL",
      "Explicar para qué sirven HTML, CSS y JavaScript",
    ],
    topics: [
      "Cliente y servidor",
      "Partes de una URL",
      "Petición y respuesta HTTP",
      "HTML, CSS y JavaScript",
    ],
    concepts: [
      [
        "Navegador (cliente)",
        "Programa que pide páginas y las dibuja en tu pantalla: Chrome, Firefox, Edge o Safari.",
      ],
      [
        "Servidor",
        "Computador conectado a Internet que guarda los archivos del sitio y los envía cuando alguien los pide.",
      ],
      [
        "URL",
        "Dirección única de un recurso en la web. Indica el protocolo, el dominio y la ruta.",
      ],
      [
        "HTTP",
        "Reglas que siguen el navegador y el servidor para pedir y entregar archivos. HTTPS es la versión cifrada.",
      ],
    ],
    theory: `Cuando escribes una dirección y presionas Enter, tu navegador empieza una conversación con otro computador. Ese otro computador se llama servidor, y su trabajo es esperar pedidos y responderlos.

## El recorrido paso a paso

Primero el navegador necesita saber a qué computador llamar. El nombre \`ejemplo.com\` es cómodo para las personas, pero los equipos se ubican con direcciones numéricas. Un servicio llamado DNS traduce el nombre a esa dirección, como una agenda de contactos.

Después el navegador envía una petición HTTP: "dame la página que está en esta ruta". El servidor busca el archivo y responde con un código de estado y el contenido. El código 200 significa que todo salió bien; el 404, que esa ruta no existe; el 500, que el servidor tuvo un problema.

## Tres lenguajes, tres responsabilidades

El primer archivo que llega casi siempre es HTML. El navegador lo lee de arriba hacia abajo y, cuando encuentra referencias a otros archivos, los pide también. Por eso abrir una sola página puede generar decenas de peticiones.

- HTML describe qué es cada parte del contenido: un título, un párrafo, un enlace.
- CSS define cómo se ve: colores, tamaños, distribución.
- JavaScript define cómo reacciona: qué pasa al hacer clic o enviar un formulario.

Una página puede funcionar solo con HTML. No sería la más bonita, pero se leería bien. Por eso este curso empieza aquí: si la estructura es sólida, todo lo demás se apoya en ella.`,
    example: `URL: https://www.ejemplo.com/cursos/html

https             protocolo (conexión cifrada)
www.ejemplo.com   dominio (a qué servidor pedir)
/cursos/html      ruta (qué página dentro del sitio)

Petición del navegador:   GET /cursos/html
Respuesta del servidor:   200 OK  +  archivo HTML`,
    exampleLanguage: "text",
    slidesTitle: "Qué pasa cuando abres una página",
    slides: [
      {
        title: "Una página es una conversación",
        points: [
          "Tu navegador pide.",
          "Un servidor responde.",
          "Todo ocurre en menos de un segundo, aunque el servidor esté en otro país.",
        ],
      },
      {
        title: "El viaje de una página",
        diagram: {
          kind: "flujo",
          steps: [
            "Escribes la dirección",
            "DNS encuentra el servidor",
            "El navegador pide la página",
            "El servidor responde",
            "El navegador la dibuja",
          ],
        },
      },
      {
        title: "Cliente y servidor",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Navegador (cliente)",
              items: ["Pide archivos", "Interpreta el código", "Dibuja la página"],
            },
            {
              title: "Servidor",
              items: ["Espera pedidos", "Busca los archivos", "Los envía con un código de estado"],
            },
          ],
        },
      },
      {
        title: "Partes de una URL",
        code: {
          language: "text",
          source: `https://www.ejemplo.com/cursos/html
└─┬─┘   └──────┬──────┘└────┬─────┘
protocolo   dominio        ruta`,
        },
        note: "Si la dirección empieza por https, lo que viaja entre tú y el sitio va cifrado.",
      },
      {
        title: "El servidor siempre contesta con un código",
        diagram: {
          kind: "tabla",
          headers: ["Código", "Significado", "Qué ves"],
          rows: [
            ["200", "Todo bien", "La página"],
            ["301", "La página se mudó", "Otra dirección"],
            ["404", "Esa ruta no existe", '"Página no encontrada"'],
            ["500", "Falló el servidor", "Mensaje de error"],
          ],
        },
      },
      {
        title: "Tres lenguajes trabajan juntos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "HTML", items: ["Estructura", '"Esto es un título"'] },
            { title: "CSS", items: ["Apariencia", '"El título va en azul"'] },
            { title: "JavaScript", items: ["Comportamiento", '"Al hacer clic, muestra el menú"'] },
          ],
        },
      },
      {
        title: "Una página, muchas peticiones",
        points: [
          "El navegador recibe primero el HTML.",
          "Al leerlo descubre imágenes, estilos y programas.",
          "Pide cada uno por separado.",
        ],
        note: "Por eso una página con imágenes muy pesadas tarda más: hay más datos que traer.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Navegador pide, servidor responde.",
          "La URL dice cómo, a quién y qué pedir.",
          "HTML es la base: sin estructura no hay página.",
        ],
      },
    ],
    activity: {
      title: "Mira las peticiones de un sitio real",
      instructions: `Abre un sitio que uses a diario. Presiona F12 (o clic derecho, Inspeccionar) y entra a la pestaña Red o Network. Recarga la página.

- Anota cuántas peticiones se hicieron en total.
- Busca la primera petición: ¿qué código de estado tiene?
- Encuentra un archivo HTML, uno CSS y una imagen.
- Escribe una dirección inventada dentro del mismo sitio y observa qué código responde.

Termina con un párrafo que explique, con tus palabras, qué pasó desde que recargaste la página.`,
    },
    questions: [
      opcion(
        "¿Quién convierte el nombre ejemplo.com en una dirección numérica?",
        "El DNS",
        ["El HTML", "El CSS", "La pantalla del equipo"],
        "El DNS funciona como una agenda: recibe un nombre y devuelve la dirección del servidor.",
      ),
      opcion(
        "Escribes una dirección y aparece el código 404. ¿Qué significa?",
        "El servidor respondió, pero esa ruta no existe",
        [
          "Tu computador no tiene conexión a Internet",
          "El navegador está desactualizado",
          "La página cargó correctamente",
        ],
        "Si hubo un 404, hubo respuesta: el servidor está funcionando, pero no encontró esa ruta.",
      ),
      opcion(
        "En https://tienda.com/zapatos, ¿cuál es la ruta?",
        "/zapatos",
        ["https", "tienda.com", "tienda.com/zapatos"],
        "La ruta es lo que sigue al dominio e indica qué página del sitio se pide.",
      ),
      opcion(
        "Quieres cambiar el color de todos los títulos. ¿Qué lenguaje se encarga de eso?",
        "CSS",
        ["HTML", "HTTP", "DNS"],
        "CSS controla la apariencia. HTML solo dice que ese texto es un título.",
      ),
      vf(
        "Abrir una página genera siempre una única petición al servidor.",
        false,
        "El HTML suele hacer referencia a imágenes, estilos y programas que se piden por separado.",
      ),
    ],
    resources: [
      [
        "MDN: cómo funciona la web",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
      ],
      [
        "MDN: códigos de estado HTTP",
        "https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status",
      ],
    ],
  }),

  "Herramientas: editor de código y navegador": clase({
    description:
      "Preparas tu lugar de trabajo: un editor para escribir, una carpeta ordenada y el navegador para ver resultados y encontrar errores.",
    objectives: [
      "Instalar un editor de código y abrir una carpeta de proyecto",
      "Crear un archivo HTML y verlo en el navegador",
      "Usar el inspector para revisar una página",
      "Nombrar archivos sin causar enlaces rotos",
    ],
    topics: [
      "Instalación de Visual Studio Code",
      "Carpeta de proyecto e index.html",
      "Ciclo guardar y recargar",
      "Inspector del navegador",
    ],
    concepts: [
      [
        "Editor de código",
        "Programa para escribir código como texto simple, con colores y ayudas que señalan errores.",
      ],
      [
        "Carpeta de proyecto",
        "Carpeta que reúne todos los archivos de un sitio. Los enlaces entre archivos dependen de ella.",
      ],
      [
        "index.html",
        "Nombre que los servidores buscan por defecto: es la página de entrada del sitio.",
      ],
      [
        "Inspector",
        "Herramienta del navegador que muestra el código de la página abierta y permite probar cambios temporales.",
      ],
    ],
    theory: `Para escribir HTML no necesitas un programa caro. Necesitas dos: un editor de código y un navegador. En el curso usamos Visual Studio Code porque es gratuito y funciona en Windows, macOS y Linux, pero cualquier editor de texto simple sirve.

## Por qué no usar Word

Word guarda mucho más que tu texto: tipos de letra, márgenes, versiones. El navegador espera texto puro. Además, Word cambia las comillas rectas \`"\` por comillas curvas, y con eso basta para que una etiqueta deje de funcionar.

## Una carpeta por proyecto

Crea una carpeta para cada sitio y ábrela completa desde el editor con Archivo, Abrir carpeta. Así ves todos los archivos juntos y las rutas entre ellos funcionan. La página principal se llama \`index.html\`, porque ese es el nombre que un servidor busca cuando alguien entra sin indicar un archivo.

Nombra los archivos en minúsculas, sin espacios ni tildes, y separa palabras con guion: \`mis-trabajos.html\`. En tu computador con Windows \`Foto.JPG\` y \`foto.jpg\` son lo mismo; en la mayoría de los servidores no. Un sitio que funcionaba en tu equipo puede perder sus imágenes al publicarse por esa diferencia.

## El ciclo de trabajo

Vas a repetir tres pasos cientos de veces: escribir, guardar y recargar. Si no ves un cambio, revisa primero si guardaste. En Visual Studio Code, un punto junto al nombre del archivo indica cambios sin guardar.

## El inspector

Con F12 ves el código que el navegador está usando. Puedes editar un texto ahí mismo para probar, pero el cambio desaparece al recargar: el archivo original no se toca. Sirve para experimentar y para entender cómo están hechas otras páginas.`,
    example: `mi-pagina/
├── index.html
├── contacto.html
└── imagenes/
    └── foto-perfil.jpg

1. Abre la carpeta mi-pagina en el editor.
2. Crea index.html y escribe:  <h1>Hola, soy Ana</h1>
3. Guarda con Ctrl + S (en Mac, Cmd + S).
4. Abre index.html con doble clic: se ve en el navegador.`,
    exampleLanguage: "text",
    slidesTitle: "Editor de código y navegador",
    slides: [
      {
        title: "Solo necesitas dos programas",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Editor de código",
              items: ["Escribes ahí", "Colorea el código", "Avisa errores"],
            },
            {
              title: "Navegador",
              items: ["Muestra el resultado", "Permite inspeccionar", "Ya lo tienes instalado"],
            },
          ],
        },
      },
      {
        title: "¿Por qué no Word?",
        points: [
          "Guarda formato que el navegador no entiende.",
          "Cambia las comillas rectas por comillas curvas.",
        ],
        code: {
          language: "html",
          source: `<a href="contacto.html">  ← funciona
<a href=“contacto.html”>  ← no funciona`,
        },
      },
      {
        title: "Una carpeta para cada sitio",
        code: {
          language: "text",
          source: `mi-pagina/
├── index.html
├── contacto.html
└── imagenes/
    └── foto-perfil.jpg`,
        },
        note: "index.html es la puerta de entrada: el servidor lo busca por defecto.",
      },
      {
        title: "Nombres que no dan problemas",
        diagram: {
          kind: "tabla",
          headers: ["Evita", "Usa", "Motivo"],
          rows: [
            ["Mis Trabajos.html", "mis-trabajos.html", "Los espacios complican las direcciones"],
            ["Información.html", "informacion.html", "Las tildes pueden fallar"],
            ["Foto.JPG", "foto.jpg", "El servidor distingue mayúsculas"],
          ],
        },
      },
      {
        title: "Tu ciclo de trabajo",
        diagram: {
          kind: "flujo",
          steps: ["Escribir", "Guardar (Ctrl + S)", "Recargar (F5)", "Revisar"],
        },
        note: "¿No ves el cambio? Primero comprueba que guardaste.",
      },
      {
        title: "Extensiones útiles, no obligatorias",
        points: [
          "Live Server: recarga el navegador cada vez que guardas.",
          "Prettier: ordena los espacios y saltos de línea.",
        ],
        note: "Aprende primero el ciclo manual. Las extensiones ahorran pasos, no los explican.",
      },
      {
        title: "El inspector: F12",
        points: [
          "Muestra el HTML de cualquier página.",
          "Señala en pantalla el elemento que eliges.",
          "Permite cambiar textos para probar.",
        ],
        note: "Los cambios del inspector son temporales. Al recargar vuelve el original.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Texto puro en un editor de código.",
          "Un proyecto, una carpeta, un index.html.",
          "Minúsculas, sin espacios ni tildes.",
        ],
      },
    ],
    activity: {
      title: "Prepara tu proyecto",
      instructions: `Instala Visual Studio Code desde su sitio oficial. Crea la carpeta \`mi-pagina\` con un archivo \`index.html\` y una subcarpeta \`imagenes\`.

- Escribe en el archivo un título con tu nombre y un párrafo sobre qué quieres lograr en el curso.
- Ábrelo en el navegador, cambia el párrafo, guarda y recarga.
- Con el inspector, cambia tu nombre por otro. Recarga y explica por qué volvió el original.

Entrega una captura del editor con la carpeta abierta y otra del navegador.`,
    },
    questions: [
      opcion(
        "Cambiaste un párrafo, recargaste y no ves diferencia. ¿Qué revisas primero?",
        "Si guardaste el archivo",
        [
          "Si tienes la última versión de Windows",
          "Si el servidor está encendido",
          "Si la página tiene CSS",
        ],
        "Es la causa más común. El navegador lee el archivo guardado, no lo que está sin guardar en el editor.",
      ),
      opcion(
        "¿Por qué la página principal se llama index.html?",
        "Porque es el archivo que el servidor busca por defecto",
        [
          "Porque HTML no acepta otros nombres",
          "Porque así pesa menos",
          "Porque el editor lo exige",
        ],
        "Puedes usar otros nombres en el resto de páginas, pero la entrada del sitio debe ser index.html.",
      ),
      opcion(
        "¿Cuál es el mejor nombre para un archivo?",
        "sobre-mi.html",
        ["Sobre Mí.html", "sobre mi.HTML", "SóbreMí.html"],
        "Minúsculas, sin espacios ni tildes y con guiones: funciona igual en tu equipo y en el servidor.",
      ),
      vf(
        "Si editas un texto con el inspector, el archivo original queda modificado.",
        false,
        "El inspector cambia solo la copia que el navegador tiene en memoria. Al recargar se pierde.",
      ),
      opcion(
        "¿Qué problema causa escribir HTML en Word?",
        "Agrega formato y cambia las comillas rectas por curvas",
        ["No permite escribir en español", "Impide usar imágenes", "Convierte el HTML en CSS"],
        "El navegador necesita texto puro. Las comillas curvas rompen los atributos de las etiquetas.",
      ),
    ],
    resources: [
      ["Visual Studio Code: descarga oficial", "https://code.visualstudio.com/"],
      [
        "MDN: archivos y estructura de un sitio",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Your_first_website/Dealing_with_files",
      ],
    ],
  }),

  "Estructura mínima de un documento HTML": clase({
    description:
      "Aprendes las piezas que toda página necesita y qué función cumple cada una, para no copiar una plantilla sin entenderla.",
    objectives: [
      "Escribir de memoria la estructura base de un documento",
      "Diferenciar lo que va en head de lo que va en body",
      "Anidar etiquetas correctamente",
      "Explicar para qué sirven lang, charset y viewport",
    ],
    topics: [
      "Etiquetas, atributos y elementos",
      "DOCTYPE, html, head y body",
      "Metadatos esenciales",
      "Anidamiento e indentación",
    ],
    concepts: [
      [
        "Etiqueta",
        "Marca entre signos < y > que indica dónde empieza o termina un elemento, como `<p>` y `</p>`.",
      ],
      [
        "Atributo",
        'Información adicional dentro de la etiqueta de apertura, con la forma `nombre="valor"`.',
      ],
      [
        "head",
        "Zona con datos sobre la página que no se dibujan en ella: título de la pestaña, idioma de caracteres, descripción.",
      ],
      ["body", "Zona con todo lo que la persona ve y usa."],
    ],
    theory: `HTML marca texto con etiquetas. Un elemento suele tener una etiqueta de apertura, un contenido y una de cierre: \`<p>Hola</p>\`. Algunos elementos, como \`<img>\` o \`<br>\`, no llevan contenido y por eso no se cierran.

## Las piezas obligatorias

La primera línea, \`<!DOCTYPE html>\`, le dice al navegador que use las reglas modernas. Si falta, algunos navegadores activan un modo antiguo que cambia tamaños y márgenes sin avisar.

Luego viene \`<html lang="es">\`, que envuelve todo. El atributo \`lang\` parece un detalle, pero un lector de pantalla lo usa para pronunciar bien. Con el idioma equivocado, una persona ciega escucharía español leído con acento inglés.

## head: información sobre la página

- \`<meta charset="utf-8">\` permite que tildes y eñes se vean bien. Sin él puedes encontrar "aÃ±o" en lugar de "año".
- \`<meta name="viewport" ...>\` hace que la página se adapte al ancho del celular. Sin él, el teléfono muestra una versión reducida e ilegible.
- \`<title>\` es el texto de la pestaña y también el que suele mostrar Google como enlace.

## body: lo que se ve

Todo el contenido visible va aquí. Si algo no aparece en pantalla, comprueba que esté dentro de \`body\`.

## Cerrar en orden

Los elementos se guardan unos dentro de otros como cajas. La última que abres es la primera que cierras. \`<p>Texto <strong>importante</strong></p>\` es correcto; cerrar \`p\` antes que \`strong\` no lo es. El navegador intenta corregir el error por su cuenta y a veces adivina mal. Usar sangría, dos espacios por nivel, te permite ver los errores de un vistazo.`,
    example: `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ana Pérez | Diseñadora</title>
  </head>
  <body>
    <h1>Ana Pérez</h1>
    <p>Diseño piezas gráficas en <strong>Cartagena</strong>.</p>
  </body>
</html>`,
    exampleLanguage: "html",
    slidesTitle: "Estructura mínima de un documento HTML",
    slides: [
      {
        title: "Anatomía de un elemento",
        points: [
          "`<a>` abre y `</a>` cierra.",
          "`href` es el atributo; `contacto.html`, su valor.",
          "`Escríbeme` es el contenido.",
        ],
        code: { language: "html", source: '<a href="contacto.html">Escríbeme</a>' },
      },
      {
        title: "La plantilla completa",
        code: {
          language: "html",
          source: `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1">
    <title>Mi página</title>
  </head>
  <body>
    <h1>Hola</h1>
  </body>
</html>`,
        },
      },
      {
        title: "head y body",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "head",
              items: [
                "No se dibuja en la página",
                "Título de la pestaña",
                "Codificación",
                "Descripción para buscadores",
              ],
            },
            {
              title: "body",
              items: ["Todo lo visible", "Títulos y párrafos", "Imágenes", "Formularios"],
            },
          ],
        },
      },
      {
        title: "Qué pasa si olvidas una línea",
        diagram: {
          kind: "tabla",
          headers: ["Falta", "Consecuencia"],
          rows: [
            ["`<!DOCTYPE html>`", "Modo antiguo: medidas raras"],
            ["`charset`", '"aÃ±o" en vez de "año"'],
            ["`viewport`", "Texto diminuto en el celular"],
            ["`lang`", "El lector de pantalla pronuncia mal"],
          ],
        },
      },
      {
        title: "Cajas dentro de cajas",
        code: {
          language: "html",
          source: `<!-- Bien: la última que abre es la primera que cierra -->
<p>Texto <strong>importante</strong></p>

<!-- Mal: cruzadas -->
<p>Texto <strong>importante</p></strong>`,
        },
      },
      {
        title: "Elementos sin cierre",
        points: [
          "`<img>` muestra una imagen.",
          "`<br>` hace un salto de línea.",
          "`<meta>` agrega un dato.",
          "`<input>` crea un campo de formulario.",
        ],
        note: "No envuelven contenido, así que no tienen etiqueta de cierre.",
      },
      {
        title: "La sangría es para personas",
        points: [
          "Dos espacios por nivel.",
          "Al navegador le da igual; a ti te muestra qué contiene a qué.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "DOCTYPE, html, head y body: siempre.",
          "charset, viewport, title y lang: nunca los olvides.",
          "Cierra en orden inverso.",
        ],
      },
    ],
    activity: {
      title: "De memoria y sin errores",
      instructions: `En un archivo nuevo, escribe la estructura completa sin mirar la plantilla. Agrega un título, dos párrafos y un comentario con \`<!-- -->\`.

- Compara con la plantilla y anota lo que olvidaste.
- Pega tu código en el validador del W3C (enlace en Recursos) y corrige lo que señale.
- Borra la línea de \`charset\`, guarda y observa si las tildes cambian. Vuelve a ponerla.

Repite al día siguiente: la meta es escribirla sin ayuda.`,
    },
    questions: [
      opcion(
        "Las tildes se ven como símbolos extraños. ¿Qué línea falta probablemente?",
        '`<meta charset="utf-8">`',
        ["`<title>`", "`<!DOCTYPE html>`", "`<body>`"],
        "charset indica cómo se guardaron los caracteres. Sin él, el navegador puede interpretar mal tildes y eñes.",
      ),
      opcion(
        "¿Cuál está bien anidado?",
        "`<p>Hola <em>Ana</em></p>`",
        ["`<p>Hola <em>Ana</p></em>`", "`<em><p>Hola Ana</em></p>`", "`<p>Hola <em>Ana<em></p>`"],
        "em se abrió de último, así que se cierra primero.",
      ),
      opcion(
        "¿Dónde se ve el contenido de title?",
        "En la pestaña del navegador",
        ["Como el título más grande de la página", "Al final de la página", "En ninguna parte"],
        "El título grande de la página es el h1. title va en head y nombra la pestaña y el resultado en buscadores.",
      ),
      vf(
        "El atributo lang ayuda a que un lector de pantalla pronuncie correctamente.",
        true,
        "El lector elige la voz según el idioma declarado.",
      ),
      opcion(
        "En el celular tu página aparece completa pero diminuta. ¿Qué revisas?",
        "La etiqueta meta viewport",
        ["El atributo href", "El nombre del archivo", "La etiqueta strong"],
        "viewport le indica al teléfono que use su ancho real en lugar de simular una pantalla de escritorio.",
      ),
    ],
    resources: [
      ["Validador HTML del W3C", "https://validator.w3.org/"],
      ["MDN: elementos HTML", "https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements"],
    ],
  }),

  "Títulos, párrafos y énfasis": clase({
    description:
      "Conviertes un texto plano en contenido con jerarquía, para que se entienda de un vistazo y también lo entiendan buscadores y lectores de pantalla.",
    objectives: [
      "Ordenar los títulos de h1 a h6 sin saltar niveles",
      "Separar ideas con párrafos en vez de saltos de línea",
      "Elegir entre strong y em según el significado",
      "Reconocer cuándo una etiqueta se usa solo por apariencia",
    ],
    topics: ["Jerarquía h1 a h6", "Párrafos y saltos de línea", "strong, em, y citas"],
    concepts: [
      [
        "Jerarquía de títulos",
        "Orden de importancia de los apartados: h1 para el tema de la página, h2 para sus secciones, h3 para subsecciones.",
      ],
      [
        "strong",
        "Marca texto importante o urgente. Se ve en negrita, pero lo que cuenta es el significado.",
      ],
      ["em", "Marca énfasis: la palabra que recalcarías al leer en voz alta."],
      ["blockquote", "Cita extensa tomada de otra fuente."],
    ],
    theory: `La mayoría de las personas no lee una página: la recorre con la vista buscando lo que necesita. Los títulos son las señales de ese recorrido.

## Títulos en orden

HTML tiene seis niveles. \`h1\` es el tema de la página, y lo habitual es usar uno solo. Los \`h2\` son las secciones principales, los \`h3\` son partes de un \`h2\`, y así sucesivamente. Piensa en el índice de un libro: no hay un subcapítulo sin capítulo.

Una persona que usa lector de pantalla puede saltar de título en título para encontrar lo que busca. Si pasas de \`h1\` a \`h4\` porque "se veía del tamaño justo", esa persona cree que se perdió dos niveles. El tamaño se cambia con CSS; el nivel lo decide el contenido.

## Párrafos, no saltos de línea

Cada idea va en su propio \`<p>\`. HTML ignora los saltos de línea y los espacios repetidos que escribes en el editor: diez espacios se ven como uno. Es tentador separar párrafos con varios \`<br>\`, pero eso no crea párrafos, solo huecos. Reserva \`<br>\` para textos donde el salto forma parte del contenido, como una dirección postal o un poema.

## Importancia y énfasis

\`strong\` señala importancia: una advertencia, un plazo. \`em\` señala énfasis, el que cambia el sentido de una frase: "yo NO dije eso" no es igual a "YO no dije eso". Por eso no se usan para decorar. Si quieres negrita solo por estética, eso le corresponde a CSS.

Y un límite práctico: si todo está en negrita, nada resalta. Una o dos marcas por párrafo son suficientes.`,
    example: `<h1>Taller de fotografía con celular</h1>
<p>Aprende a tomar mejores fotos sin comprar equipo.</p>

<h2>Fechas</h2>
<p>Todos los sábados de marzo, de 9:00 a 11:00.</p>
<p><strong>La inscripción cierra el 28 de febrero.</strong></p>

<h2>Qué debes traer</h2>
<p>Un celular cargado. <em>No</em> necesitas trípode.</p>

<h3>Si quieres imprimir tus fotos</h3>
<p>Trae una memoria USB.</p>`,
    exampleLanguage: "html",
    slidesTitle: "Títulos, párrafos y énfasis",
    slides: [
      {
        title: "Las personas recorren, no leen",
        points: ["Buscan títulos que respondan su pregunta.", "Si no los encuentran, se van."],
        note: 'Un buen título resume la sección: "Fechas" ayuda más que "Información general".',
      },
      {
        title: "Seis niveles, un solo índice",
        code: {
          language: "text",
          source: `h1  Taller de fotografía con celular
├── h2  Fechas
└── h2  Qué debes traer
    └── h3  Si quieres imprimir tus fotos`,
        },
      },
      {
        title: "No elijas el nivel por el tamaño",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Incorrecto", items: ["h1 y luego h4", '"Se veía mejor más pequeño"'] },
            { title: "Correcto", items: ["h1 y luego h2", "El tamaño se ajusta con CSS"] },
          ],
        },
      },
      {
        title: "El navegador ignora tus espacios",
        code: {
          language: "html",
          source: `<p>Hola      Ana,
¿cómo


estás?</p>

<!-- Se ve: Hola Ana, ¿cómo estás? -->`,
        },
      },
      {
        title: "Un párrafo por idea",
        code: {
          language: "html",
          source: `<!-- Mal -->
Primera idea<br><br><br>Segunda idea

<!-- Bien -->
<p>Primera idea</p>
<p>Segunda idea</p>`,
        },
        note: "Usa br solo cuando el salto es parte del texto: una dirección, un poema.",
      },
      {
        title: "strong y em no son lo mismo",
        diagram: {
          kind: "tabla",
          headers: ["Etiqueta", "Significa", "Ejemplo"],
          rows: [
            ["`strong`", "Es importante", "**Cierra** el 28 de febrero"],
            ["`em`", "Recalco esta palabra", "**No** necesitas trípode"],
          ],
        },
      },
      {
        title: "Si todo resalta, nada resalta",
        points: [
          "Marca lo que alguien no puede pasar por alto.",
          "Una o dos veces por párrafo.",
          "Negrita decorativa: eso es trabajo de CSS.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un h1 por página y niveles sin saltos.",
          "Párrafos con p, no con br.",
          "strong para importancia, em para énfasis.",
        ],
      },
    ],
    activity: {
      title: "Dale estructura a un texto",
      instructions: `Busca un texto corrido de al menos 200 palabras: una receta, una noticia o las instrucciones de un aparato. Pásalo a HTML.

- Un \`h1\` y al menos tres \`h2\`. Usa \`h3\` solo si una sección se divide.
- Cada idea en su párrafo.
- Máximo tres usos de \`strong\` y dos de \`em\`. Junto a cada uno, escribe un comentario HTML que explique por qué lo marcaste.

Prueba final: lee solo los títulos. ¿Se entiende de qué trata el texto?`,
    },
    questions: [
      opcion(
        "Una sección h2 tiene dos partes internas. ¿Qué etiqueta usas para sus títulos?",
        "h3",
        ["h1", "h6, porque es más pequeña", "strong"],
        "Las partes de un h2 son h3. El nivel depende de la jerarquía, no del tamaño.",
      ),
      opcion(
        "Escribes cinco espacios seguidos entre dos palabras. ¿Qué muestra el navegador?",
        "Un solo espacio",
        ["Los cinco espacios", "Un salto de línea", "Un error"],
        "HTML junta los espacios repetidos en uno solo. La separación visual se maneja con CSS.",
      ),
      opcion(
        "¿En cuál caso es correcto usar br?",
        "Para separar las líneas de una dirección postal",
        [
          "Para dejar espacio entre dos párrafos",
          "Para empujar un botón hacia abajo",
          "Para separar secciones",
        ],
        "En una dirección el salto es parte del contenido. Los demás casos son de estructura o de estilo.",
      ),
      opcion(
        '"La entrega vence hoy a las 6 p. m." es una advertencia importante. ¿Qué etiqueta la marca mejor?',
        "strong",
        ["em", "h1", "br"],
        "strong indica importancia o urgencia.",
      ),
      vf(
        "Conviene elegir h4 en lugar de h2 cuando quieres un título más pequeño.",
        false,
        "El nivel expresa jerarquía. El tamaño se cambia con CSS sin alterar el orden.",
      ),
    ],
    resources: [
      [
        "MDN: títulos y párrafos",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs",
      ],
      [
        "MDN: énfasis e importancia",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content/Emphasis_and_importance",
      ],
    ],
  }),

  "Enlaces e imágenes con texto alternativo": clase({
    description:
      "Conectas páginas entre sí y agregas imágenes que también entiende quien no puede verlas.",
    objectives: [
      "Crear enlaces externos, internos, a secciones y a correo",
      "Escribir rutas relativas entre carpetas",
      "Redactar un texto alternativo útil",
      "Decidir cuándo una imagen debe llevar alt vacío",
    ],
    topics: [
      "Enlaces con href",
      "Rutas absolutas y relativas",
      "Imágenes, width y height",
      "Texto alternativo",
    ],
    concepts: [
      [
        "Ruta relativa",
        "Dirección que parte del archivo actual. `imagenes/foto.jpg` busca en una carpeta vecina; `../` sube un nivel.",
      ],
      [
        "Ruta absoluta",
        "Dirección completa que empieza con https://. Se usa para sitios externos.",
      ],
      [
        "Ancla",
        'Enlace a una sección con un `id`: `href="#contacto"` lleva al elemento `id="contacto"`.',
      ],
      [
        "Texto alternativo (alt)",
        "Descripción que reemplaza la imagen cuando no se puede ver o no cargó.",
      ],
    ],
    theory: `Los enlaces son lo que convierte páginas sueltas en una web. Se crean con \`<a>\` y el atributo \`href\`, que indica el destino.

## Cuatro destinos frecuentes

- Otra página del sitio: \`href="contacto.html"\`.
- Un sitio externo: \`href="https://www.ejemplo.com"\`. Si olvidas \`https://\`, el navegador busca un archivo con ese nombre en tu carpeta.
- Una sección de la misma página: \`href="#precios"\`.
- Un correo: \`href="mailto:hola@ejemplo.com"\`.

El texto del enlace debe entenderse por sí solo. Una persona con lector de pantalla puede pedir la lista de enlaces de la página; escuchar "clic aquí, clic aquí, clic aquí" no le dice nada. "Descargar el programa en PDF" sí.

## Rutas relativas

Se leen desde el archivo donde escribes. Si \`index.html\` está junto a la carpeta \`imagenes\`, usas \`imagenes/foto.jpg\`. Si tu página está dentro de \`blog/\`, primero subes un nivel: \`../imagenes/foto.jpg\`. Nunca uses rutas como \`C:\\Users\\Ana\\foto.jpg\`: solo existen en tu equipo.

## Imágenes

\`<img>\` necesita \`src\`, la ruta, y \`alt\`, la descripción. Agrega también \`width\` y \`height\` con las medidas reales: así el navegador reserva el espacio y el texto no salta mientras carga la foto.

## Cómo escribir un buen alt

Pregúntate qué se pierde si la imagen no está. Describe eso en una frase, sin empezar con "imagen de", porque el lector ya lo anuncia. En una tienda, "Bolso de cuero café con dos asas" sirve; "bolso1" no.

Si la imagen es un adorno que no aporta información, usa \`alt=""\`. El lector la omite. Es distinto de no poner \`alt\`: en ese caso muchos lectores dictan el nombre del archivo.`,
    example: `<nav>
  <a href="index.html">Inicio</a>
  <a href="blog/primer-post.html">Blog</a>
  <a href="#contacto">Contacto</a>
</nav>

<img
  src="imagenes/bolso-cuero.jpg"
  alt="Bolso de cuero café con dos asas y cierre dorado"
  width="600"
  height="400"
>

<h2 id="contacto">Contacto</h2>
<p>
  Escríbeme a <a href="mailto:hola@ejemplo.com">hola@ejemplo.com</a>
</p>`,
    exampleLanguage: "html",
    slidesTitle: "Enlaces e imágenes",
    slides: [
      {
        title: "Un enlace, varios destinos",
        diagram: {
          kind: "tabla",
          headers: ["Destino", "href"],
          rows: [
            ["Otra página tuya", "`contacto.html`"],
            ["Otro sitio", "`https://www.ejemplo.com`"],
            ["Una sección", "`#precios`"],
            ["Un correo", "`mailto:hola@ejemplo.com`"],
          ],
        },
      },
      {
        title: "El texto del enlace importa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No dice nada", items: ['"Clic aquí"', '"Ver más"'] },
            {
              title: "Se entiende solo",
              items: ['"Descargar el programa en PDF"', '"Ver los horarios de marzo"'],
            },
          ],
        },
        note: "Quien usa lector de pantalla puede escuchar solo la lista de enlaces.",
      },
      {
        title: "Rutas relativas",
        code: {
          language: "text",
          source: `mi-pagina/
├── index.html         → imagenes/foto.jpg
├── imagenes/foto.jpg
└── blog/post.html     → ../imagenes/foto.jpg`,
        },
        note: 'Los dos puntos (../) significan "sube una carpeta".',
      },
      {
        title: "La ruta que solo funciona en tu equipo",
        code: {
          language: "html",
          source: `<!-- Nadie más tiene esta carpeta -->
<img src="C:\\Users\\Ana\\foto.jpg" alt="...">

<!-- Funciona en cualquier lugar -->
<img src="imagenes/foto.jpg" alt="...">`,
        },
      },
      {
        title: "Una imagen completa",
        code: {
          language: "html",
          source: `<img
  src="imagenes/bolso-cuero.jpg"
  alt="Bolso de cuero café con dos asas"
  width="600"
  height="400"
>`,
        },
        note: "width y height reservan el espacio y evitan que el texto salte al cargar.",
      },
      {
        title: "¿Qué escribo en alt?",
        points: [
          "Lo que se pierde si la imagen no está.",
          'Una frase, sin "imagen de".',
          "Depende del contexto: en una tienda, el producto; en una noticia, lo que ocurre.",
        ],
      },
      {
        title: "¿La imagen aporta información?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Descríbela", '`alt="Plano del salón con dos salidas"`'] },
            { title: "No, es un adorno", items: ["Déjalo vacío", '`alt=""`'] },
          ],
        },
        note: "Vacío no es lo mismo que ausente. Si falta alt, el lector puede dictar el nombre del archivo.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "https:// para sitios externos; rutas relativas para tus archivos.",
          "Enlaces que se entienden fuera de contexto.",
          "alt siempre: con descripción o vacío.",
        ],
      },
    ],
    activity: {
      title: "Dos páginas conectadas",
      instructions: `Crea \`index.html\` y \`trabajos.html\`.

- Enlázalas entre sí con un menú que aparezca en ambas.
- En \`trabajos.html\` agrega tres imágenes de la carpeta \`imagenes\`, con \`width\`, \`height\` y \`alt\`. Una de ellas debe ser decorativa.
- Agrega un enlace a una sección con \`id\` y otro a un sitio externo.

Comprueba el \`alt\`: cambia a propósito el nombre de una imagen en \`src\` y mira si el texto que aparece permite entender qué falta.`,
    },
    questions: [
      opcion(
        "Estás en blog/post.html y la foto está en imagenes/foto.jpg, en la raíz del proyecto. ¿Qué ruta usas?",
        "`../imagenes/foto.jpg`",
        ["`imagenes/foto.jpg`", "`C:\\proyecto\\imagenes\\foto.jpg`", "`blog/imagenes/foto.jpg`"],
        "Primero subes de la carpeta blog con ../ y luego entras a imagenes.",
      ),
      opcion(
        'Escribes `<a href="www.ejemplo.com">` y el enlace falla. ¿Por qué?',
        "Falta https:// y el navegador lo busca como archivo local",
        [
          "Los enlaces externos no se permiten",
          "El texto del enlace es muy corto",
          "Falta el atributo alt",
        ],
        "Sin el protocolo, el navegador interpreta el valor como una ruta relativa.",
      ),
      opcion(
        "Una línea ondulada separa dos secciones y no aporta información. ¿Qué alt le pones?",
        '`alt=""`',
        ["No le pongo alt", '`alt="linea-ondulada-final-2.png"`', '`alt="imagen"`'],
        "Con alt vacío, el lector de pantalla omite el adorno.",
      ),
      opcion(
        "En una tienda de bolsos, ¿cuál es el mejor alt?",
        "Bolso de cuero café con dos asas",
        ["Imagen de un bolso", "bolso1.jpg", "Comprar bolsos baratos bolsos cuero bolsos"],
        "Describe lo que se ve y lo que le importa a quien compra. Repetir palabras clave no ayuda a nadie.",
      ),
      vf(
        "Indicar width y height evita que el contenido salte mientras cargan las imágenes.",
        true,
        "El navegador calcula la proporción y reserva el espacio desde el principio.",
      ),
    ],
    resources: [
      [
        "MDN: crear enlaces",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content/Creating_links",
      ],
      [
        "W3C: árbol de decisión para el texto alternativo",
        "https://www.w3.org/WAI/tutorials/images/decision-tree/es",
      ],
    ],
  }),

  "Listas y tablas": clase({
    description:
      "Eliges la forma correcta de presentar conjuntos de datos: una lista cuando hay elementos sueltos y una tabla cuando se cruzan filas y columnas.",
    objectives: [
      "Diferenciar listas ordenadas, desordenadas y de descripción",
      "Anidar una lista dentro de otra",
      "Construir una tabla con encabezados asociados",
      "Reconocer cuándo no usar una tabla",
    ],
    topics: [
      "ul, ol y dl",
      "Listas anidadas",
      "table, thead, tbody y caption",
      "Encabezados con scope",
    ],
    concepts: [
      ["ul", "Lista desordenada: el orden no cambia el sentido, como los ingredientes."],
      ["ol", "Lista ordenada: el orden importa, como los pasos de una receta."],
      ["th", "Celda de encabezado. Con `scope` indica si nombra una columna o una fila."],
      ["caption", "Título de la tabla. Se escribe justo después de `<table>`."],
    ],
    theory: `## Listas

La pregunta para elegir es sencilla: si cambio el orden, ¿cambia el sentido? Si no cambia, usa \`<ul>\`. Si cambia, usa \`<ol>\`, que además numera por ti: cuando agregas un paso en medio, los demás se renumeran solos.

Cada elemento va en un \`<li>\`, y dentro de \`ul\` u \`ol\` solo puede haber \`li\` como hijos directos. Para hacer una sublista, la escribes dentro del \`li\` al que pertenece, no después de cerrarlo.

Hay un tercer tipo: \`<dl>\`, para parejas de término y descripción, como un glosario o los datos de contacto. Usa \`<dt>\` para el término y \`<dd>\` para la descripción.

El menú de un sitio suele escribirse como una lista de enlaces. Así un lector de pantalla puede anunciar "lista de cinco elementos" y la persona sabe cuánto falta.

## Tablas

Una tabla sirve cuando un dato solo se entiende al cruzar una fila con una columna: horarios, precios por plan, resultados por mes. Si puedes leer cada fila como una frase independiente, quizá una lista sea suficiente.

La estructura es \`table\`, luego \`tr\` por cada fila, y dentro \`th\` para encabezados y \`td\` para datos. \`thead\` agrupa la fila de encabezados y \`tbody\` el resto. \`caption\` le pone nombre.

El atributo \`scope="col"\` o \`scope="row"\` conecta cada encabezado con sus celdas. Gracias a él, un lector de pantalla puede decir "Martes, 10:00, Inglés" en vez de solo "Inglés".

## Lo que no se hace

Hace años se usaban tablas para acomodar menús y columnas en la página. Hoy no: se leen en un orden confuso y no se adaptan al celular. Para distribuir elementos se usa CSS.`,
    example: `<table>
  <caption>Horario de clases</caption>
  <thead>
    <tr>
      <th scope="col">Hora</th>
      <th scope="col">Lunes</th>
      <th scope="col">Martes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">8:00</th>
      <td>Matemáticas</td>
      <td>Español</td>
    </tr>
    <tr>
      <th scope="row">10:00</th>
      <td>Ciencias</td>
      <td>Inglés</td>
    </tr>
  </tbody>
</table>`,
    exampleLanguage: "html",
    slidesTitle: "Listas y tablas",
    slides: [
      {
        title: "¿Si cambio el orden, cambia el sentido?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No: ul", items: ["Ingredientes", "Requisitos", "Enlaces de un menú"] },
            { title: "Sí: ol", items: ["Pasos de una receta", "Instrucciones", "Un ranking"] },
          ],
        },
      },
      {
        title: "Escribir una lista",
        code: {
          language: "html",
          source: `<ol>
  <li>Bate los huevos.</li>
  <li>Agrega la harina.</li>
  <li>Hornea 30 minutos.</li>
</ol>`,
        },
        note: "Los números los pone el navegador. Si agregas un paso en medio, se renumeran solos.",
      },
      {
        title: "Una lista dentro de otra",
        code: {
          language: "html",
          source: `<ul>
  <li>Frutas
    <ul>
      <li>Mango</li>
      <li>Guayaba</li>
    </ul>
  </li>
  <li>Lácteos</li>
</ul>`,
        },
        note: "La sublista va dentro del li, antes de cerrarlo.",
      },
      {
        title: "Parejas de término y dato",
        code: {
          language: "html",
          source: `<dl>
  <dt>Horario</dt>
  <dd>Lunes a viernes, 8:00 a 17:00</dd>
  <dt>Dirección</dt>
  <dd>Calle 30 # 10-25</dd>
</dl>`,
        },
      },
      {
        title: "¿Cuándo usar una tabla?",
        points: ["Cuando el dato se entiende al cruzar fila y columna."],
        diagram: {
          kind: "tabla",
          headers: ["Hora", "Lunes", "Martes"],
          rows: [
            ["8:00", "Matemáticas", "Español"],
            ["10:00", "Ciencias", "Inglés"],
          ],
        },
      },
      {
        title: "Las partes de una tabla",
        diagram: {
          kind: "tabla",
          headers: ["Etiqueta", "Función"],
          rows: [
            ["`caption`", "Nombre de la tabla"],
            ["`thead` y `tbody`", "Encabezado y cuerpo"],
            ["`tr`", "Una fila"],
            ["`th`", "Celda de encabezado"],
            ["`td`", "Celda de dato"],
          ],
        },
      },
      {
        title: "scope conecta los datos",
        points: ['Sin scope, el lector dice: "Inglés".', 'Con scope: "Martes, 10:00, Inglés".'],
        code: {
          language: "html",
          source: `<th scope="col">Martes</th>
<th scope="row">10:00</th>`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "ul, ol o dl según el significado.",
          "Tabla solo para datos cruzados, nunca para acomodar la página.",
          "caption y scope hacen que se entienda sin verla.",
        ],
      },
    ],
    activity: {
      title: "Receta y horario",
      instructions: `Crea \`practica.html\` con dos partes.

- Una receta: ingredientes en una lista desordenada, con dos grupos anidados (por ejemplo, "masa" y "relleno"), y la preparación en una lista ordenada.
- Tu horario de la semana en una tabla con \`caption\`, \`thead\`, \`tbody\` y \`scope\` en todos los encabezados.

Después tapa los encabezados con la mano. ¿Se entienden los datos? Escribe dos líneas sobre lo que perdería alguien que no puede verlos.`,
    },
    questions: [
      opcion(
        "¿Qué usarías para los pasos de instalación de un programa?",
        "ol",
        ["ul", "table", "dl"],
        "El orden importa: si cambias los pasos, la instalación falla.",
      ),
      opcion(
        "¿Dónde se escribe una sublista?",
        "Dentro del li al que pertenece",
        ["Después de cerrar la lista principal", "Dentro de un p", "En el head"],
        "La sublista es parte de ese elemento, así que va antes de su cierre.",
      ),
      opcion(
        '¿Qué aporta `scope="col"` en un th?',
        "Indica que ese encabezado nombra toda la columna",
        ["Cambia el ancho de la columna", "Ordena los datos", "Une dos celdas"],
        "Relaciona el encabezado con sus celdas para que un lector de pantalla los lea juntos.",
      ),
      vf(
        "Las tablas son la forma recomendada de poner un menú al lado del contenido.",
        false,
        "La distribución de la página se hace con CSS. La tabla es para datos.",
      ),
      opcion(
        "¿Cuál de estos contenidos necesita una tabla?",
        "Precio de tres planes según el número de usuarios",
        [
          "Nombres de los integrantes del equipo",
          "Pasos para llegar a la oficina",
          "Una cita textual",
        ],
        "Cada precio depende de dos cosas a la vez: el plan y la cantidad de usuarios.",
      ),
    ],
    resources: [
      [
        "MDN: listas",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content/Lists",
      ],
      [
        "MDN: tablas HTML básicas",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics",
      ],
    ],
  }),

  "Etiquetas semánticas: header, main, section, footer": clase({
    description:
      "Reemplazas cajas sin nombre por zonas con significado, para que la página se pueda recorrer y mantener con facilidad.",
    objectives: [
      "Identificar las zonas de una página y su etiqueta",
      "Diferenciar section, article y div",
      "Armar la estructura completa de una página personal",
    ],
    topics: ["header, nav, main y footer", "section, article y aside", "Cuándo usar div"],
    concepts: [
      ["Etiqueta semántica", "Etiqueta cuyo nombre dice qué es el contenido, no cómo se ve."],
      ["main", "Contenido principal de la página. Debe haber uno solo visible."],
      [
        "article",
        "Pieza que se entiende sola aunque la saques de la página: una noticia, un producto, un comentario.",
      ],
      ["div", "Caja sin significado. Sirve para agrupar elementos al dar estilo."],
    ],
    theory: `Dos páginas pueden verse idénticas y estar hechas de formas muy distintas. Una puede usar solo \`<div>\`; otra, etiquetas que nombran cada zona. La diferencia aparece cuando alguien navega sin ver la pantalla, cuando un buscador analiza la página o cuando tú vuelves al código seis meses después.

## Las zonas principales

- \`header\`: la presentación del sitio, con el logo y el nombre.
- \`nav\`: los enlaces de navegación principales.
- \`main\`: lo que hace única a esta página. Solo uno.
- \`footer\`: datos de cierre, como contacto y derechos.

Los lectores de pantalla ofrecen un atajo para saltar entre estas zonas. Con \`main\`, una persona llega directo al contenido sin escuchar el menú completo en cada página.

## Agrupar el contenido

\`section\` agrupa contenido sobre un mismo tema y normalmente empieza con un título. Si no se te ocurre qué título ponerle, quizá no es una sección.

\`article\` es una pieza independiente. Una prueba: ¿tendría sentido si la compartieras sola? Una noticia o la tarjeta de un producto, sí. El apartado "Horarios", no: ese es un \`section\`.

\`aside\` contiene información relacionada pero secundaria, como enlaces recomendados.

## ¿Y div?

\`div\` no está prohibido. Es la opción correcta cuando necesitas una caja solo para dar estilo, por ejemplo para poner dos elementos lado a lado. La regla práctica es buscar primero una etiqueta con significado y usar \`div\` cuando ninguna encaje.

\`header\` y \`footer\` también pueden aparecer dentro de un \`article\`, por ejemplo para el título y la fecha de una publicación.`,
    example: `<body>
  <header>
    <p>Ana Pérez</p>
    <nav>
      <ul>
        <li><a href="#trabajos">Trabajos</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <h1>Diseño para negocios locales</h1>

    <section id="trabajos">
      <h2>Trabajos</h2>
      <article>
        <h3>Menú para El Fogón</h3>
        <p>Carta de 12 páginas, impresa y digital.</p>
      </article>
    </section>
  </main>

  <footer id="contacto">
    <p>hola@ejemplo.com</p>
  </footer>
</body>`,
    exampleLanguage: "html",
    slidesTitle: "Etiquetas semánticas",
    slides: [
      {
        title: "Se ven igual, no son iguales",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solo cajas", items: ["`<div>`", "`<div>`", "`<div>`", "¿Cuál es el menú?"] },
            {
              title: "Con significado",
              items: ["`<header>`", "`<nav>`", "`<main>`", "`<footer>`"],
            },
          ],
        },
      },
      {
        title: "Mapa de una página",
        code: {
          language: "text",
          source: `┌──────────────────────────┐
│ header     logo + nav    │
├──────────────────────────┤
│ main                     │
│  ├─ section  Trabajos    │
│  │   ├─ article          │
│  │   └─ article          │
│  └─ section  Sobre mí    │
├──────────────────────────┤
│ footer     contacto      │
└──────────────────────────┘`,
        },
      },
      {
        title: "main: solo uno",
        points: [
          "Contiene lo que hace única a esta página.",
          "No incluye el logo ni el menú que se repiten.",
        ],
        note: "Los lectores de pantalla permiten saltar directo a main y evitar el menú.",
      },
      {
        title: "¿section o article?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "article",
              items: ["Tiene sentido por sí solo", "Una noticia", "Un producto", "Un comentario"],
            },
            {
              title: "section",
              items: ["Es parte de un tema mayor", '"Horarios"', '"Sobre mí"', "Lleva título"],
            },
          ],
        },
      },
      {
        title: "Prueba para decidir",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Se entiende si la comparto sola? article",
            "¿Agrupa un tema con título? section",
            "¿Es solo para dar estilo? div",
          ],
        },
        note: "Haz las preguntas en ese orden y quédate con el primer sí.",
      },
      {
        title: "div no es el enemigo",
        points: [
          "Úsalo cuando ninguna etiqueta describe el contenido.",
          "Ejemplo: una caja para poner dos tarjetas lado a lado.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "header, nav, main y footer ubican a la persona.",
          "section agrupa; article se sostiene solo.",
          "div es el último recurso, no el primero.",
        ],
      },
    ],
    activity: {
      title: "Dibuja y luego escribe",
      instructions: `Elige la portada de un medio de noticias o de una tienda.

- En papel, dibuja sus zonas y escribe sobre cada una la etiqueta que usarías.
- Con el inspector, compara tu dibujo con el código real. Anota dos diferencias.
- Escribe la estructura de tu página personal con \`header\`, \`nav\`, \`main\`, dos \`section\`, al menos dos \`article\` y \`footer\`.

Esta estructura es la base del proyecto del curso, así que guárdala.`,
    },
    questions: [
      opcion(
        "¿Cuántos main visibles debe tener una página?",
        "Uno",
        ["Uno por cada sección", "Los que quieras", "Ninguno si hay header"],
        "main marca el contenido principal. Si hubiera varios, el atajo dejaría de ser útil.",
      ),
      opcion(
        "Tienes una lista de noticias. ¿Qué etiqueta usas para cada noticia?",
        "article",
        ["section", "aside", "nav"],
        "Cada noticia se entiende aunque se comparta sola.",
      ),
      opcion(
        "Necesitas una caja solo para alinear dos botones. ¿Cuál usas?",
        "div",
        ["section", "main", "article"],
        "No hay un significado que expresar, solo un ajuste visual. Para eso existe div.",
      ),
      vf(
        "Una section normalmente debería tener un título.",
        true,
        "Si no encuentras un título que la describa, probablemente no es una sección.",
      ),
      opcion(
        "¿Qué gana alguien que usa lector de pantalla con estas etiquetas?",
        "Puede saltar entre las zonas de la página",
        ["Las imágenes se describen solas", "La página carga sin conexión", "El texto se traduce"],
        "Las zonas funcionan como puntos de referencia para moverse rápido.",
      ),
    ],
    resources: [
      [
        "MDN: estructura de documentos y sitios",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content/Structuring_documents",
      ],
      ["W3C: regiones de la página", "https://www.w3.org/WAI/tutorials/page-structure/regions/"],
    ],
  }),

  "Campos de formulario y etiquetas": clase({
    description:
      "Construyes un formulario que se entiende, se completa rápido en el celular y envía los datos con nombres claros.",
    objectives: [
      "Relacionar cada campo con su etiqueta visible",
      "Elegir el type adecuado para cada dato",
      "Agrupar opciones con fieldset y legend",
      "Explicar para qué sirven name y value",
    ],
    topics: [
      "form, label e input",
      "Tipos de campo",
      "select, textarea, radio y checkbox",
      "Envío con name y button",
    ],
    concepts: [
      [
        "label",
        "Texto que nombra un campo. Se conecta con el `id` del campo mediante el atributo `for`.",
      ],
      ["name", "Nombre con el que viaja el dato al servidor. Sin `name`, el dato no se envía."],
      [
        "type",
        "Tipo de dato que espera el campo. Cambia el teclado del celular y las comprobaciones del navegador.",
      ],
      ["fieldset y legend", "Grupo de campos relacionados y el título de ese grupo."],
    ],
    theory: `Un formulario es el momento en que la persona deja de leer y empieza a darte información. Cada duda en ese punto hace que alguien abandone.

## La etiqueta no es opcional

Cada campo necesita un \`<label>\`. Se conectan así: el \`for\` de la etiqueta es igual al \`id\` del campo. Eso logra dos cosas: el lector de pantalla anuncia qué se pide, y al tocar el texto se activa el campo, lo que amplía la zona de toque en el celular.

El \`placeholder\`, ese texto gris dentro del campo, no reemplaza a la etiqueta. Desaparece al empezar a escribir, justo cuando la persona podría querer confirmar qué le pedían. Úsalo, si acaso, para un ejemplo de formato.

## El type correcto

\`type="email"\` muestra en el celular un teclado con arroba. \`type="tel"\` muestra números. \`type="date"\` abre un calendario. \`type="password"\` oculta lo que se escribe. Elegir bien le ahorra trabajo a la persona sin escribir una línea de programación.

Un detalle: el número de documento o de teléfono no es una cantidad, no vas a sumarlo. Para esos datos no uses \`type="number"\`, que agrega flechas y puede eliminar ceros iniciales. Usa \`type="text"\` con \`inputmode="numeric"\` para el documento.

## Elegir entre opciones

- \`radio\`: una sola opción de pocas. Todas comparten el mismo \`name\`.
- \`checkbox\`: ninguna, una o varias.
- \`select\`: una de muchas, como el departamento.
- \`textarea\`: texto largo.

Las opciones de radio van dentro de un \`<fieldset>\` con su \`<legend>\`, que hace de pregunta para todo el grupo.

## El envío

Al presionar el botón, el navegador junta los campos en parejas \`name=value\`. Un campo sin \`name\` se ve en pantalla, pero no llega a ninguna parte. El atributo \`action\` del formulario indica a qué dirección se envían los datos. Este curso cubre el lado visible; recibirlos requiere un servidor.`,
    example: `<form action="/contacto" method="post">
  <label for="nombre">Nombre completo</label>
  <input id="nombre" name="nombre" type="text" autocomplete="name">

  <label for="correo">Correo electrónico</label>
  <input id="correo" name="correo" type="email" autocomplete="email">

  <fieldset>
    <legend>¿Cómo prefieres que te contactemos?</legend>
    <input id="via-correo" name="via" type="radio" value="correo">
    <label for="via-correo">Por correo</label>
    <input id="via-tel" name="via" type="radio" value="telefono">
    <label for="via-tel">Por teléfono</label>
  </fieldset>

  <label for="mensaje">Mensaje</label>
  <textarea id="mensaje" name="mensaje" rows="5"></textarea>

  <button type="submit">Enviar mensaje</button>
</form>`,
    exampleLanguage: "html",
    slidesTitle: "Campos de formulario y etiquetas",
    slides: [
      {
        title: "Cada campo necesita nombre",
        code: {
          language: "html",
          source: `<label for="correo">Correo electrónico</label>
<input id="correo" name="correo" type="email">`,
        },
        note: "for e id deben ser idénticos. Al tocar el texto se activa el campo.",
      },
      {
        title: "placeholder no es una etiqueta",
        points: [
          "Desaparece al escribir.",
          "Suele tener poco contraste.",
          "Úsalo solo para mostrar un formato.",
        ],
      },
      {
        title: "id y name cumplen tareas distintas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "id", items: ["Único en la página", "Lo usa label"] },
            { title: "name", items: ["Viaja al servidor", "Sin él, el dato no se envía"] },
          ],
        },
      },
      {
        title: "El type le ahorra trabajo a la gente",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "type", "Qué gana"],
          rows: [
            ["Correo", "`email`", "Teclado con @"],
            ["Teléfono", "`tel`", "Teclado numérico"],
            ["Fecha", "`date`", "Calendario"],
            ["Contraseña", "`password`", "Texto oculto"],
          ],
        },
      },
      {
        title: "¿Qué control uso?",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Control"],
          rows: [
            ["Una de pocas opciones", "`radio`"],
            ["Varias a la vez", "`checkbox`"],
            ["Una de muchas", "`select`"],
            ["Texto largo", "`textarea`"],
          ],
        },
      },
      {
        title: "Un grupo, una pregunta",
        code: {
          language: "html",
          source: `<fieldset>
  <legend>Turno</legend>
  <input id="m" type="radio" name="turno" value="manana">
  <label for="m">Mañana</label>
  <input id="n" type="radio" name="turno" value="noche">
  <label for="n">Noche</label>
</fieldset>`,
        },
        note: "Mismo name: solo se puede elegir uno.",
      },
      {
        title: "Qué se envía",
        code: { language: "text", source: "nombre=Ana&correo=ana@ejemplo.com&via=correo" },
        diagram: {
          kind: "flujo",
          steps: [
            "La persona presiona Enviar",
            "El navegador arma parejas name=value",
            "Viajan a la dirección de action",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un label visible por campo.",
          "El type adecuado mejora el celular.",
          "Pide solo lo que de verdad necesitas.",
        ],
      },
    ],
    activity: {
      title: "Formulario de inscripción a un taller",
      instructions: `Construye un formulario que pida nombre, correo, teléfono, fecha de nacimiento, turno (una sola opción), temas de interés (varios) y un comentario.

- Todos los campos con \`label\` y \`name\`.
- Turno y temas dentro de su \`fieldset\`.
- Botón con texto que diga lo que hace: "Inscribirme", no "Enviar".

Pruébalo en tu celular: ¿aparece el teclado correcto en cada campo? Luego revisa si todos los datos son necesarios y elimina uno. Explica por qué lo quitaste.`,
    },
    questions: [
      opcion(
        "Un campo se ve bien, pero su dato nunca llega al servidor. ¿Qué falta probablemente?",
        "El atributo name",
        ["El atributo placeholder", "Un fieldset", "Un título h2"],
        "El navegador solo envía los campos que tienen name.",
      ),
      opcion(
        "¿Cómo se conecta un label con su campo?",
        "El for del label coincide con el id del campo",
        [
          "El for coincide con el name",
          "Se escriben en la misma línea",
          "Con el atributo placeholder",
        ],
        "La relación es entre for e id. Estar cerca no basta si el campo no va dentro del label.",
      ),
      opcion(
        "La persona puede elegir varios temas de interés. ¿Qué usas?",
        "checkbox",
        ["radio", "textarea", 'type="number"'],
        "checkbox permite ninguna, una o varias. radio obliga a una sola.",
      ),
      opcion(
        "Tres botones radio permiten marcar los tres a la vez. ¿Cuál es el error?",
        "Cada uno tiene un name distinto",
        ["Tienen el mismo name", "Les falta placeholder", "Están dentro de un fieldset"],
        "Compartir el mismo name es lo que los convierte en un grupo de opción única.",
      ),
      vf(
        "El placeholder puede reemplazar al label para ahorrar espacio.",
        false,
        "Desaparece al escribir y no siempre se anuncia bien. La etiqueta debe permanecer visible.",
      ),
    ],
    resources: [
      [
        "MDN: tu primer formulario",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Your_first_form",
      ],
      ["W3C: etiquetas en formularios", "https://www.w3.org/WAI/tutorials/forms/labels/"],
    ],
  }),

  "Validación nativa del navegador": clase({
    description:
      "Agregas comprobaciones a un formulario solo con atributos HTML y conoces hasta dónde puedes confiar en ellas.",
    objectives: [
      "Usar required, minlength, min, max y pattern",
      "Explicar en pantalla las reglas antes del error",
      "Reconocer por qué el servidor debe validar otra vez",
    ],
    topics: [
      "Atributos de validación",
      "Mensajes y ayudas",
      "Expresiones con pattern",
      "Límites de la validación en el navegador",
    ],
    concepts: [
      ["Validación", "Comprobación de que un dato cumple las reglas antes de aceptarlo."],
      ["required", "Atributo que impide enviar el formulario si el campo está vacío."],
      ["pattern", 'Regla que describe la forma del texto permitido, como "seis dígitos".'],
      ["aria-describedby", "Atributo que conecta un campo con el texto de ayuda que lo explica."],
    ],
    theory: `El navegador puede revisar un formulario sin que escribas JavaScript. Agregas atributos y, si algo no cumple, detiene el envío, enfoca el primer campo con problema y muestra un mensaje.

## Los atributos básicos

- \`required\`: el campo no puede quedar vacío.
- \`minlength\` y \`maxlength\`: cantidad de caracteres.
- \`min\` y \`max\`: límites para números y fechas.
- \`type="email"\` y \`type="url"\`: revisan la forma general.
- \`pattern\`: una regla propia. \`pattern="[0-9]{6}"\` exige exactamente seis dígitos.

\`type="email"\` solo comprueba la forma. \`ana@ejemplo\` se acepta aunque falte el \`.com\`, y no hay manera de saber desde el navegador si la dirección existe. Para eso se envía un correo de confirmación.

## Avisa antes, no después

Un mensaje como "utiliza un formato que coincida con el solicitado" no ayuda si nadie dijo cuál era. Escribe la regla junto al campo: "Seis dígitos, sin espacios". Conéctala con \`aria-describedby\` para que también se escuche al entrar al campo.

Marca los campos obligatorios con texto, no solo con un color. Quien no distingue el rojo necesita otra señal.

## Reglas que expulsan gente

Cuidado con ser más estricto de lo necesario. Una regla de solo letras de la A a la Z en el nombre rechaza a "Núñez" y a "O'Brien". Un teléfono puede escribirse con espacios. Valida lo que de verdad necesitas.

## El límite importante

Esta validación es una ayuda para la persona, no una medida de seguridad. Cualquiera puede abrir el inspector, borrar \`required\` y enviar el formulario, o enviar datos sin usar tu página. Por eso el servidor debe comprobar todo de nuevo. Las dos validaciones conviven: una da comodidad y la otra, protección.`,
    example: `<form action="/inscripcion" method="post">
  <label for="correo">Correo electrónico (obligatorio)</label>
  <input id="correo" name="correo" type="email" required>

  <label for="edad">Edad (obligatorio)</label>
  <input id="edad" name="edad" type="number" min="14" max="99" required>

  <label for="codigo">Código postal</label>
  <input
    id="codigo"
    name="codigo"
    inputmode="numeric"
    pattern="[0-9]{6}"
    aria-describedby="ayuda-codigo"
  >
  <p id="ayuda-codigo">Seis dígitos, sin espacios. Ejemplo: 130001</p>

  <button type="submit">Inscribirme</button>
</form>`,
    exampleLanguage: "html",
    slidesTitle: "Validación nativa del navegador",
    slides: [
      {
        title: "El navegador revisa por ti",
        diagram: {
          kind: "flujo",
          steps: [
            "Presionas Enviar",
            "Revisa las reglas",
            "Si falla, enfoca el campo y avisa",
            "Si cumple, envía",
          ],
        },
      },
      {
        title: "Atributos que ya existen",
        diagram: {
          kind: "tabla",
          headers: ["Atributo", "Comprueba"],
          rows: [
            ["`required`", "Que no esté vacío"],
            ['`minlength="8"`', "Mínimo de caracteres"],
            ["`min` y `max`", "Rango de números o fechas"],
            ['`type="email"`', "Forma de un correo"],
            ["`pattern`", "Una regla tuya"],
          ],
        },
      },
      {
        title: "Leer un pattern",
        code: {
          language: "text",
          source: `[0-9]{6}

[0-9]   un dígito del 0 al 9
{6}     repetido seis veces

130001  ✓     1300  ✗     13 0001  ✗`,
        },
      },
      {
        title: "Explica la regla antes",
        code: {
          language: "html",
          source: `<input id="codigo" pattern="[0-9]{6}"
       aria-describedby="ayuda-codigo">
<p id="ayuda-codigo">Seis dígitos, sin espacios.</p>`,
        },
        note: "Un error que se puede prevenir es mejor que un buen mensaje de error.",
      },
      {
        title: "Reglas que dejan gente afuera",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Demasiado estricto",
              items: [
                "Nombre solo con A-Z",
                "Teléfono sin espacios",
                "Un solo apellido obligatorio de 3 letras",
              ],
            },
            {
              title: "Razonable",
              items: [
                "Aceptar tildes y apóstrofos",
                "Limpiar los espacios después",
                'Aceptar "Li"',
              ],
            },
          ],
        },
      },
      {
        title: "Un correo con forma correcta puede no existir",
        points: [
          '`type="email"` revisa la forma, no el buzón.',
          "`ana@ejemplo` pasa la prueba.",
          "Para confirmar, se envía un mensaje a esa dirección.",
        ],
      },
      {
        title: "Esto no es seguridad",
        points: [
          "Con el inspector, cualquiera borra `required`.",
          "También se pueden enviar datos sin abrir tu página.",
        ],
        note: "El servidor siempre valida otra vez.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Atributos primero, programación después.",
          "Reglas visibles y justas.",
          "Navegador: comodidad. Servidor: protección.",
        ],
      },
    ],
    activity: {
      title: "Valida y luego intenta romperlo",
      instructions: `Toma el formulario de la clase anterior.

- Haz obligatorios nombre y correo. Limita la fecha de nacimiento con \`max\`. Agrega un campo con \`pattern\` y su texto de ayuda.
- Prueba cinco entradas que deberían fallar y tres que deberían pasar, incluido un apellido con tilde o eñe. Regístralas en una tabla HTML.
- Con el inspector, elimina \`required\` y envía el formulario vacío.

Explica en tres líneas qué demuestra la última prueba.`,
    },
    questions: [
      opcion(
        '¿Qué hace `pattern="[0-9]{4}"`?',
        "Exige exactamente cuatro dígitos",
        ["Exige un número menor que 4", "Permite cuatro letras", "Muestra cuatro campos"],
        "[0-9] es un dígito y {4} lo repite cuatro veces.",
      ),
      opcion(
        "¿Por qué el servidor debe validar aunque el navegador ya lo haga?",
        "Porque la validación del navegador se puede saltar",
        [
          "Porque el navegador se equivoca con las tildes",
          "Porque required no funciona en celulares",
          "Porque así el envío es más rápido",
        ],
        "Cualquiera puede quitar los atributos o enviar datos sin usar la página.",
      ),
      opcion(
        "Un campo exige solo letras de la A a la Z en el apellido. ¿Qué problema tiene?",
        "Rechaza apellidos reales como Núñez",
        ["Acepta números", "No funciona sin JavaScript", "Impide usar label"],
        "La eñe y las tildes quedan fuera de A-Z. La regla excluye a personas reales.",
      ),
      vf(
        '`type="email"` garantiza que la dirección existe.',
        false,
        "Solo revisa la forma del texto. Para confirmar el buzón hay que enviar un mensaje.",
      ),
      opcion(
        "¿Dónde conviene explicar el formato que se pide?",
        "Junto al campo, antes de que la persona escriba",
        ["Solo en el mensaje de error", "En otra página", "En el atributo name"],
        "Así se evita el error. aria-describedby permite además que se escuche al entrar al campo.",
      ),
    ],
    resources: [
      [
        "MDN: validación de formularios",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Form_validation",
      ],
      ["W3C: instrucciones en formularios", "https://www.w3.org/WAI/tutorials/forms/instructions/"],
    ],
  }),

  "Revisión de accesibilidad con el teclado": clase({
    description:
      "Revisas tu página sin tocar el mouse y corriges los problemas más comunes antes de entregar el proyecto.",
    objectives: [
      "Recorrer una página completa solo con el teclado",
      "Detectar problemas de foco, orden y nombre",
      "Usar una herramienta automática y conocer sus límites",
      "Aplicar una lista de control antes de publicar",
    ],
    topics: [
      "Teclas de navegación",
      "Foco visible y orden",
      "Elementos nativos e improvisados",
      "Lista de control",
    ],
    concepts: [
      [
        "Accesibilidad",
        "Que las personas puedan usar el sitio con distintas capacidades, equipos y situaciones.",
      ],
      ["Foco", "Indicador del elemento que recibe lo que escribes en el teclado."],
      [
        "Orden de tabulación",
        "Secuencia en la que el foco recorre la página. Sigue el orden del HTML.",
      ],
      [
        "Contraste",
        "Diferencia de luminosidad entre texto y fondo. Las pautas WCAG piden al menos 4,5 a 1 para texto normal.",
      ],
    ],
    theory: `Hay personas que no usan mouse: por una lesión, por temblor, porque no ven el puntero o porque se les dañó. Si tu página funciona con teclado, también funciona mejor con lectores de pantalla y otros dispositivos de apoyo. Por eso es la primera prueba, y solo toma cinco minutos.

## Las teclas

- \`Tab\` avanza al siguiente elemento interactivo; \`Shift + Tab\` retrocede.
- \`Enter\` activa enlaces y botones.
- \`Espacio\` activa botones y marca casillas.
- Las flechas cambian entre opciones de radio o de un \`select\`.

## Qué observar

Primero, el foco visible: en todo momento debes saber dónde estás. El navegador dibuja un borde por defecto. Es común que alguien lo elimine con CSS porque "se ve feo"; sin él, la persona navega a ciegas. Se puede cambiar por otro más bonito, no quitarlo.

Segundo, el orden: debe seguir la lectura. Como depende del orden en el HTML, si salta de forma extraña, normalmente hay que mover el código. No lo arregles con valores positivos de \`tabindex\`, porque crean un orden paralelo difícil de mantener.

Tercero, que todo sea alcanzable. Un \`<div>\` con apariencia de botón no recibe el foco ni responde a \`Enter\`. Un \`<button>\` hace ambas cosas gratis. Esa es la gran ventaja de las etiquetas correctas.

## Herramientas automáticas

Lighthouse, incluido en Chrome dentro de las herramientas de desarrollo, encuentra imágenes sin \`alt\`, campos sin etiqueta y contraste bajo. Pero no sabe si tu \`alt\` tiene sentido ni si el orden es lógico. Una nota de 100 indica que no hay errores detectables, no que la página sea accesible. La revisión manual sigue siendo necesaria.`,
    example: `<!-- No recibe el foco ni responde a Enter -->
<div class="boton">Enviar</div>

<!-- Funciona con mouse, teclado y lector de pantalla -->
<button type="submit">Enviar</button>

<!-- Enlace para saltar el menú: primer elemento del body -->
<a href="#contenido">Saltar al contenido</a>
...
<main id="contenido">
  <h1>Ana Pérez</h1>
</main>`,
    exampleLanguage: "html",
    slidesTitle: "Revisión de accesibilidad con el teclado",
    slides: [
      {
        title: "Suelta el mouse cinco minutos",
        points: [
          "Es la prueba más rápida de accesibilidad.",
          "Revela problemas que afectan también a lectores de pantalla.",
        ],
      },
      {
        title: "Las teclas que necesitas",
        diagram: {
          kind: "tabla",
          headers: ["Tecla", "Qué hace"],
          rows: [
            ["`Tab`", "Siguiente elemento"],
            ["`Shift + Tab`", "Elemento anterior"],
            ["`Enter`", "Activa enlace o botón"],
            ["`Espacio`", "Activa botón, marca casilla"],
            ["Flechas", "Cambia de opción"],
          ],
        },
      },
      {
        title: "Tres preguntas en cada paso",
        diagram: {
          kind: "flujo",
          steps: ["¿Veo dónde estoy?", "¿El orden tiene sentido?", "¿Llego a todo?"],
        },
      },
      {
        title: "El borde no se quita",
        code: {
          language: "css",
          source: `/* Deja a la persona a ciegas */
a:focus { outline: none; }

/* Lo hace más visible */
a:focus-visible { outline: 3px solid #0a7e8c; }`,
        },
      },
      {
        title: "Un div disfrazado no es un botón",
        diagram: {
          kind: "tabla",
          headers: ["Comportamiento", "div", "button"],
          rows: [
            ["Recibe el foco", "No", "Sí"],
            ["Responde a Enter y Espacio", "No", "Sí"],
            ["Se anuncia como botón", "No", "Sí"],
          ],
        },
        note: "La etiqueta correcta trae el comportamiento incluido.",
      },
      {
        title: "Lighthouse ayuda, no decide",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Detecta", items: ["Imagen sin alt", "Campo sin label", "Contraste bajo"] },
            {
              title: "No detecta",
              items: ["Un alt que no describe", "Un orden confuso", "Un texto difícil de entender"],
            },
          ],
        },
      },
      {
        title: "Lista antes de publicar",
        points: [
          "Un h1 y títulos en orden.",
          "Todas las imágenes con alt.",
          "Todos los campos con label.",
          "Enlaces que se entienden solos.",
          "Recorrido completo con Tab.",
          "Idioma declarado en html.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Si funciona con teclado, funciona para más gente.",
          "Usa button y a, no div.",
          "La herramienta empieza la revisión; tú la terminas.",
        ],
      },
    ],
    activity: {
      title: "Audita y corrige tu proyecto",
      instructions: `Aplica la revisión a tu página personal.

- Recórrela completa con \`Tab\`. Escribe la lista de elementos en el orden en que recibieron el foco.
- Ejecuta Lighthouse, categoría Accesibilidad, y guarda el resultado.
- Corrige al menos tres problemas y vuelve a medir.
- Pide a otra persona que envíe tu formulario sin usar el mouse. Observa en silencio y anota dónde duda.

Entrega una tabla con tres columnas: problema, a quién afecta y cómo lo resolviste.`,
    },
    questions: [
      opcion(
        "¿Qué tecla avanza al siguiente elemento interactivo?",
        "Tab",
        ["Enter", "Escape", "Espacio"],
        "Tab avanza y Shift + Tab retrocede.",
      ),
      opcion(
        "Un `<div>` con estilo de botón no se activa con el teclado. ¿Cuál es la mejor solución?",
        "Cambiarlo por un `<button>`",
        ["Hacerlo más grande", "Agregarle un title", 'Escribir "usa el mouse" al lado'],
        "button recibe el foco, responde a Enter y Espacio y se anuncia como botón sin trabajo adicional.",
      ),
      opcion(
        "El foco salta del menú al pie y luego vuelve al contenido. ¿Qué revisas?",
        "El orden de los elementos en el HTML",
        ["El color de los enlaces", "La velocidad de Internet", "El title de la página"],
        "El foco sigue el orden del código. Reordenar el HTML lo corrige de raíz.",
      ),
      vf(
        "Si Lighthouse da 100 en accesibilidad, no hace falta revisar a mano.",
        false,
        "La herramienta no juzga si un alt describe bien ni si el orden tiene lógica.",
      ),
      opcion(
        "¿Qué pasa si quitas el borde de foco con `outline: none` sin reemplazarlo?",
        "Quien navega con teclado no sabe dónde está",
        [
          "La página carga más rápido",
          "Los enlaces dejan de funcionar",
          "El buscador oculta la página",
        ],
        "Los enlaces siguen funcionando, pero la persona pierde la referencia visual.",
      ),
    ],
    resources: [
      [
        "W3C: revisiones fáciles de accesibilidad",
        "https://www.w3.org/WAI/test-evaluate/preliminary/es",
      ],
      [
        "MDN: HTML y accesibilidad",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Accessibility/HTML",
      ],
    ],
  }),
};

export default content;
