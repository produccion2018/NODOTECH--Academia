import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Navegadores y servidores": clase({
    description:
      "Observas con tus propios ojos lo que piden y responden el navegador y el servidor, usando las herramientas de desarrollo.",
    durationMinutes: 35,
    objectives: [
      "Describir una petición y una respuesta HTTP",
      "Interpretar métodos y códigos de estado",
      "Inspeccionar tráfico en la pestaña Red",
    ],
    topics: [
      "Petición y respuesta",
      "Métodos HTTP",
      "Códigos de estado",
      "Herramientas de desarrollo",
    ],
    concepts: [
      ["HTTP", "Protocolo con el que un cliente pide recursos y un servidor contesta."],
      [
        "Cabecera HTTP",
        "Dato que acompaña una petición o respuesta, como el tipo de contenido o el idioma.",
      ],
      ["Código de estado", "Número de tres cifras que resume el resultado: 200, 404, 500."],
      ["Motor de renderizado", "Parte del navegador que convierte HTML y CSS en píxeles."],
    ],
    theory: `Un sitio web es una conversación. El navegador dice "dame /cursos" y el servidor contesta con un número, unas cabeceras y un cuerpo. Todo lo que construirás en esta carrera, desde un formulario hasta una tienda, se apoya en ese intercambio.

## La petición

Tiene un **método** y una dirección. \`GET\` pide sin cambiar nada; \`POST\` envía datos nuevos; \`PUT\` y \`PATCH\` modifican; \`DELETE\` borra. Lleva cabeceras, por ejemplo \`Accept-Language: es-CO\`.

## La respuesta

El primer número lo dice casi todo:

- **2xx**: salió bien. \`200\`, \`201\` creado.
- **3xx**: está en otra parte. \`301\` para siempre.
- **4xx**: el error es de quien pide. \`401\` no se identificó, \`403\` no tiene permiso, \`404\` no existe.
- **5xx**: falló el servidor.

Esta división ahorra horas: con un 404 revisas la dirección; con un 500, los registros del servidor.

## Lo que hace el navegador

Al recibir el HTML lo lee de arriba abajo y descubre que necesita más cosas: hojas de estilo, scripts, imágenes. Pide cada una por separado. Una página sencilla puede generar cincuenta peticiones. Después combina HTML y CSS, calcula posiciones y pinta.

## Míralo tú

Abre las herramientas con \`F12\` y entra a **Red** (Network). Recarga. Verás cada petición con su estado, tamaño y tiempo. Haz clic en la primera para leer cabeceras y respuesta. Con "Desactivar caché" simulas una primera visita y con la limitación de velocidad, un celular con mala señal. La pestaña **Consola** muestra errores y **Elementos**, el HTML ya procesado.`,
    example: `GET /cursos/html HTTP/1.1
Host: nodotech.example
Accept: text/html
Accept-Language: es-CO

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: max-age=300

<!DOCTYPE html>
<html lang="es"> ... </html>`,
    exampleLanguage: "http",
    slidesTitle: "Navegadores y servidores",
    slides: [
      {
        title: "Una conversación con turnos",
        diagram: {
          kind: "flujo",
          steps: ["Navegador pide", "Servidor procesa", "Servidor responde", "Navegador pinta"],
        },
      },
      {
        title: "Verbos de la web",
        diagram: {
          kind: "tabla",
          headers: ["Método", "Intención"],
          rows: [
            ["GET", "Consultar"],
            ["POST", "Crear o enviar"],
            ["PUT / PATCH", "Modificar"],
            ["DELETE", "Borrar"],
          ],
        },
      },
      {
        title: "El número cuenta la historia",
        diagram: {
          kind: "tabla",
          headers: ["Familia", "Significa", "Ejemplo"],
          rows: [
            ["2xx", "Bien", "200, 201"],
            ["3xx", "Está en otro lugar", "301"],
            ["4xx", "Error de quien pide", "401, 403, 404"],
            ["5xx", "Error del servidor", "500, 503"],
          ],
        },
      },
      {
        title: "Así se ve una petición",
        code: {
          language: "http",
          source: `GET /cursos/html HTTP/1.1
Host: nodotech.example
Accept-Language: es-CO`,
        },
      },
      {
        title: "Una página, muchas peticiones",
        diagram: {
          kind: "barras",
          items: [
            { label: "Imágenes", value: 28 },
            { label: "Scripts", value: 14 },
            { label: "Estilos", value: 4 },
            { label: "Documento", value: 1 },
          ],
          unit: "peticiones",
        },
        note: "Cifras de ejemplo. Cuenta las de tu sitio favorito en la pestaña Red.",
      },
      {
        title: "F12: tu consultorio",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Elementos", items: ["HTML y CSS actuales"] },
            { title: "Consola", items: ["Errores y pruebas"] },
            { title: "Red", items: ["Peticiones, tiempos y estados"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Petición: método y dirección.",
          "4xx mira tu pedido; 5xx mira el servidor.",
          "La pestaña Red muestra la verdad.",
        ],
      },
    ],
    activity: {
      title: "Radiografía de una página",
      instructions: `Abre un sitio que uses, con la pestaña Red activa y la caché desactivada, y recarga.

- Anota número de peticiones, tamaño total y tiempo de carga.
- Identifica el documento principal, la imagen más pesada y una redirección si existe.
- Escribe una dirección que no exista y registra el código.
- Repite con una velocidad 3G simulada.

Explica en un párrafo qué mejorarías para alguien con pocos datos.`,
    },
    questions: [
      opcion(
        "Recibes un 500. ¿Dónde está el problema, en principio?",
        "En el servidor",
        ["En la dirección que escribiste", "En la conexión wifi", "En la caché"],
        "Los códigos 5xx indican que el servidor falló al procesar.",
      ),
      opcion(
        "¿Qué método corresponde a consultar una lista de cursos?",
        "GET",
        ["DELETE", "POST", "PATCH"],
        "GET pide información sin modificarla.",
      ),
      opcion(
        "¿Cuál es la diferencia entre 401 y 403?",
        "401: no te identificaste; 403: te conozco, pero no tienes permiso",
        ["Son iguales", "401 es del servidor y 403 del navegador", "403 significa que no existe"],
        "En el primer caso inicias sesión; en el segundo, necesitas otro permiso.",
      ),
      opcion(
        "¿Para qué desactivas la caché en la pestaña Red?",
        "Para ver la carga como en una primera visita",
        ["Para borrar tus contraseñas", "Para acelerar la página", "Para ocultar errores"],
        "Si no, muchos archivos se toman de tu equipo y no se descargan.",
      ),
      vf(
        "El navegador recibe toda la página en una sola petición.",
        false,
        "Pide el documento y luego cada estilo, script e imagen que este necesita.",
      ),
    ],
    resources: [
      [
        "MDN: generalidades del protocolo HTTP",
        "https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview",
      ],
      [
        "MDN: códigos de estado HTTP",
        "https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status",
      ],
    ],
  }),

  CSS: clase({
    description:
      "Conectas una hoja de estilos, dominas el modelo de caja y entiendes por qué un estilo gana sobre otro.",
    durationMinutes: 40,
    objectives: [
      "Enlazar una hoja de estilos externa",
      "Calcular el tamaño de una caja",
      "Elegir unidades según el caso",
      "Usar variables de CSS",
    ],
    topics: ["Reglas y declaraciones", "Modelo de caja", "Unidades", "Variables"],
    concepts: [
      ["Regla CSS", "Selector más un bloque de declaraciones entre llaves."],
      ["Modelo de caja", "Contenido, relleno, borde y margen que forman cada elemento."],
      ["Herencia", "Paso automático de ciertas propiedades, como el color del texto, a los hijos."],
      ["rem", "Unidad relativa al tamaño de letra de la raíz, normalmente 16 px."],
    ],
    theory: `El HTML dice qué es cada cosa; CSS dice cómo se ve. Mantenerlos separados permite cambiar el color de cien páginas editando una línea.

## Conectar

Crea \`estilos.css\` y enlázalo en el \`head\`. Evita el atributo \`style\` en cada etiqueta: no se reutiliza y es difícil de corregir.

## Todo es una caja

Cada elemento tiene contenido, relleno (\`padding\`), borde (\`border\`) y margen (\`margin\`). El relleno separa el borde de lo de adentro; el margen separa la caja de sus vecinas.

Por defecto, \`width: 200px\` mide solo el contenido. Si agregas 20 de relleno y 2 de borde por lado, ocupa 244. Con \`box-sizing: border-box\` esos 200 incluyen todo. Por eso casi todos los proyectos empiezan aplicándolo a todos los elementos.

Los márgenes verticales de dos bloques vecinos no se suman: se queda el mayor. Se llama colapso y explica muchos "¿por qué no baja más?".

## Unidades

- \`rem\` para letras y espacios: respeta el tamaño que la persona eligió en su navegador.
- \`%\` y \`fr\` para anchos.
- \`px\` para bordes y detalles.
- \`ch\` para limitar el largo de línea: \`max-width: 65ch\`.

## Variables

Declara valores en \`:root\` con dos guiones y úsalos con \`var()\`. Si mañana cambia el azul de la marca, lo cambias una vez.

## Cuando no funciona

Abre Elementos en \`F12\`, selecciona la etiqueta y mira la lista de reglas. Las tachadas perdieron ante otra. Un triángulo de aviso indica una propiedad mal escrita.`,
    example: `*,
*::before,
*::after {
  box-sizing: border-box;
}

:root {
  --tinta: #14213d;
  --acento: #0f766e;
  --espacio: 1rem;
}

body {
  margin: 0;
  color: var(--tinta);
  font: 1rem/1.6 system-ui, sans-serif;
}

.tarjeta {
  max-width: 24rem;
  padding: calc(var(--espacio) * 1.5);
  border: 1px solid #d5dae3;
  border-radius: 0.75rem;
}`,
    exampleLanguage: "css",
    slidesTitle: "CSS: del contenido al diseño",
    slides: [
      {
        title: "Dos trabajos separados",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "HTML", items: ["Qué es", "Título, lista, botón"] },
            { title: "CSS", items: ["Cómo se ve", "Color, tamaño, espacio"] },
          ],
        },
      },
      {
        title: "Anatomía de una regla",
        code: {
          language: "css",
          source: `.tarjeta {          /* selector */
  padding: 1rem;    /* propiedad: valor; */
}`,
        },
      },
      {
        title: "Todo es una caja",
        diagram: { kind: "flujo", steps: ["Contenido", "padding", "border", "margin"] },
        note: "El relleno está dentro del borde. El margen, fuera.",
      },
      {
        title: "¿Cuánto mide de verdad?",
        diagram: {
          kind: "tabla",
          headers: ["width 200, padding 20, border 2", "Ancho total"],
          rows: [
            ["`content-box`", "244 px"],
            ["`border-box`", "200 px"],
          ],
        },
      },
      {
        title: "Unidad según el trabajo",
        diagram: {
          kind: "tabla",
          headers: ["Para", "Unidad"],
          rows: [
            ["Letra y espacios", "`rem`"],
            ["Anchos", "`%`, `fr`"],
            ["Bordes", "`px`"],
            ["Largo de línea", "`ch`"],
          ],
        },
      },
      {
        title: "Una variable, cien usos",
        code: {
          language: "css",
          source: `:root { --acento: #0f766e; }

a { color: var(--acento); }
.boton { background: var(--acento); }`,
        },
      },
      {
        title: "¿No se aplica?",
        points: ["F12, Elementos, lista de reglas.", "Tachada: otra ganó.", "Aviso: mal escrita."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Hoja externa y `border-box`.",
          "Relleno adentro, margen afuera.",
          "Variables para lo que se repite.",
        ],
      },
    ],
    activity: {
      title: "Viste una tarjeta de curso",
      instructions: `Crea una página con tres tarjetas de curso: imagen, título, texto, duración y enlace.

- Enlaza una hoja externa y aplica \`border-box\`.
- Define al menos cinco variables.
- Usa \`rem\` para letra y espacio, y limita el largo del texto.
- Dibuja a mano la caja de una tarjeta con sus medidas y compárala con la que muestra el inspector.

Cambia el color principal modificando una sola línea y entrega dos capturas.`,
    },
    questions: [
      opcion(
        "Un elemento tiene width 300px, padding 10px y border 1px por lado, sin border-box. ¿Cuánto ocupa de ancho?",
        "322 px",
        ["300 px", "311 px", "320 px"],
        "300 + 20 de relleno + 2 de borde.",
      ),
      opcion(
        "¿Qué separa el texto del borde de su caja?",
        "padding",
        ["margin", "color", "width"],
        "El margen actúa por fuera del borde.",
      ),
      opcion(
        "¿Por qué se prefiere rem para el tamaño de letra?",
        "Porque respeta la preferencia de tamaño del usuario",
        [
          "Porque es más corto de escribir",
          "Porque solo funciona en celulares",
          "Porque evita usar clases",
        ],
        "Si alguien agranda la letra base, tu página responde.",
      ),
      opcion(
        "Dos párrafos tienen margen de 24 y 16 px entre sí. ¿Cuánto espacio queda?",
        "24 px",
        ["40 px", "16 px", "8 px"],
        "Los márgenes verticales colapsan y queda el mayor.",
      ),
      vf(
        "Con variables de CSS puedes cambiar un color en todo el sitio desde un lugar.",
        true,
        "Todos los usos de var() toman el nuevo valor.",
      ),
    ],
    resources: [
      [
        "MDN: introducción al modelo de caja",
        "https://developer.mozilla.org/es/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model",
      ],
    ],
  }),

  Selectores: clase({
    description:
      "Eliges exactamente qué elementos cambiar y resuelves conflictos sin recurrir a !important.",
    durationMinutes: 35,
    objectives: [
      "Usar selectores de clase, relación y estado",
      "Calcular la especificidad",
      "Escribir estilos fáciles de mantener",
    ],
    topics: ["Tipos de selectores", "Combinadores", "Pseudoclases", "Cascada y especificidad"],
    concepts: [
      ["Selector", "Patrón que indica a qué elementos se aplica una regla."],
      ["Especificidad", "Peso de un selector para decidir quién gana en un conflicto."],
      ["Cascada", "Proceso que elige el valor final según importancia, especificidad y orden."],
      ["Pseudoclase", "Estado o posición de un elemento, como `:hover` o `:first-child`."],
    ],
    theory: `Un selector es una puntería. Si apuntas muy amplio, cambias lo que no querías; si apuntas demasiado fino, la próxima corrección será una pelea.

## Lo básico

- \`p\`: todas las etiquetas de ese tipo.
- \`.aviso\`: los elementos con esa clase. Es el que más usarás.
- \`#menu\`: el elemento con ese id. Resérvalo para enlaces internos y scripts.
- \`[type="email"]\`: por atributo.

## Relaciones

\`.menu a\` busca enlaces a cualquier profundidad. \`.menu > a\`, solo hijos directos. \`h2 + p\`, el párrafo inmediatamente después de un título.

## Estados

\`:hover\` responde al ratón, \`:focus-visible\` al teclado, \`:disabled\` a un control apagado. Nunca quites el contorno de foco sin poner otro: quien navega con teclado quedaría a ciegas. \`:nth-child(even)\` ayuda con filas de tablas y \`:not(.activo)\` excluye. \`:has()\` permite elegir un padre según lo que contiene.

## ¿Quién gana?

Cuenta en tres columnas: ids, clases y etiquetas. \`.menu a\` vale 0-1-1; \`#menu a\`, 1-0-1. Se compara de izquierda a derecha: un id le gana a cualquier cantidad de clases. En empate gana la última escrita. Las pseudoclases y atributos cuentan como clase. \`:where()\` vale cero.

\`!important\` salta la fila y obliga a usar otro \`!important\` mañana. Si lo necesitas, casi siempre sobra especificidad en otra parte.

## Un estilo mantenible

Usa una clase por componente y evita cadenas como \`.pagina main div ul li a\`. Se rompen al mover una etiqueta.`,
    example: `/* 0-0-1 */
a {
  color: #0b5fa5;
}

/* 0-1-1 */
.menu a {
  color: #14213d;
}

/* 0-2-1: gana dentro del menú */
.menu a.activo {
  color: #0f766e;
  font-weight: 700;
}

/* Estados, siempre con foco visible */
.menu a:hover {
  text-decoration: underline;
}
.menu a:focus-visible {
  outline: 3px solid #0f766e;
  outline-offset: 2px;
}`,
    exampleLanguage: "css",
    slidesTitle: "Selectores: apuntar con precisión",
    slides: [
      {
        title: "Apuntar bien",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Muy amplio", items: ["`a { }`", "Cambia todo el sitio"] },
            { title: "Preciso", items: ["`.menu a { }`"] },
            { title: "Frágil", items: ["`.pagina main div ul li a { }`"] },
          ],
        },
      },
      {
        title: "Cuatro formas de apuntar",
        diagram: {
          kind: "tabla",
          headers: ["Selector", "Elige"],
          rows: [
            ["`p`", "Etiqueta"],
            ["`.aviso`", "Clase"],
            ["`#menu`", "Id"],
            ['`[type="email"]`', "Atributo"],
          ],
        },
      },
      {
        title: "Relaciones",
        diagram: {
          kind: "tabla",
          headers: ["Escribes", "Significa"],
          rows: [
            ["`.menu a`", "Dentro, a cualquier nivel"],
            ["`.menu > a`", "Hijo directo"],
            ["`h2 + p`", "Justo después"],
          ],
        },
      },
      {
        title: "Estados que importan",
        points: [
          "`:hover` para el ratón.",
          "`:focus-visible` para el teclado.",
          "`:disabled` para lo apagado.",
        ],
        note: "Nunca elimines el foco sin poner otro indicador.",
      },
      {
        title: "¿Quién gana?",
        diagram: {
          kind: "tabla",
          headers: ["Selector", "Ids", "Clases", "Etiquetas"],
          rows: [
            ["`a`", "0", "0", "1"],
            ["`.menu a`", "0", "1", "1"],
            ["`.menu a.activo`", "0", "2", "1"],
            ["`#menu a`", "1", "0", "1"],
          ],
        },
      },
      {
        title: "Orden de la cascada",
        diagram: {
          kind: "flujo",
          steps: ["¿!important?", "¿Más específico?", "¿Escrito después?", "Valor final"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Clases para casi todo.",
          "Especificidad baja y pareja.",
          "`!important` es una alarma.",
        ],
      },
    ],
    activity: {
      title: "Menú sin peleas",
      instructions: `Construye un menú de cinco enlaces, uno marcado como activo, con estados de ratón y teclado.

- Usa solo selectores de clase, etiqueta y pseudoclase.
- Escribe junto a cada regla su especificidad.
- Provoca un conflicto con un id, explica quién gana y resuélvelo sin \`!important\`.
- Da color alterno a las filas de una tabla con \`:nth-child\`.

Recorre el menú con Tab y entrega una captura del foco visible.`,
    },
    questions: [
      opcion(
        "¿Cuál selector tiene más especificidad?",
        "`#menu a`",
        ["`.menu a.activo`", "`nav ul li a`", "`.menu .lista .item a`"],
        "Un id pesa más que cualquier cantidad de clases.",
      ),
      opcion(
        "Dos reglas empatan en especificidad. ¿Cuál se aplica?",
        "La que aparece después",
        ["La primera", "Ninguna", "La más corta"],
        "En empate decide el orden de aparición.",
      ),
      opcion(
        "¿Qué selecciona `.lista > li`?",
        "Los li que son hijos directos de .lista",
        ["Todos los li de la página", "El primer li", "Los li con clase lista"],
        "El signo > limita a un nivel.",
      ),
      opcion(
        "¿Qué estado muestra dónde está quien navega con teclado?",
        "`:focus-visible`",
        ["`:hover`", "`:visited`", "`:first-child`"],
        "Debe tener un estilo claramente visible.",
      ),
      vf(
        "Usar !important es la forma recomendada de resolver un conflicto.",
        false,
        "Conviene bajar la especificidad del selector que estorba.",
      ),
    ],
    resources: [
      ["MDN: selectores CSS", "https://developer.mozilla.org/es/docs/Web/CSS/CSS_selectors"],
      [
        "MDN: especificidad",
        "https://developer.mozilla.org/es/docs/Web/CSS/CSS_cascade/Specificity",
      ],
    ],
  }),

  Flexbox: clase({
    description:
      "Alineas y repartes elementos en una fila o columna, desde un menú hasta un pie que siempre queda abajo.",
    durationMinutes: 40,
    objectives: [
      "Identificar eje principal y transversal",
      "Repartir espacio con justify-content, align-items y gap",
      "Controlar el crecimiento con flex",
    ],
    topics: ["Contenedor y elementos", "Ejes", "Reparto de espacio", "Crecer y encoger"],
    concepts: [
      ["Contenedor flex", "Elemento con `display: flex`. Ordena a sus hijos directos."],
      ["Eje principal", "Dirección en la que se acomodan los hijos: fila o columna."],
      ["Eje transversal", "Dirección perpendicular a la principal."],
      ["gap", "Espacio entre los hijos, sin afectar los bordes exteriores."],
    ],
    theory: `Centrar algo en vertical fue durante años un chiste entre programadores. Con Flexbox son tres líneas.

## El padre manda

Escribe \`display: flex\` en el contenedor, no en los hijos. Se forman en fila y aparecen dos ejes:

- **Principal**: horizontal si es fila. Se controla con \`justify-content\`.
- **Transversal**: vertical si es fila. Se controla con \`align-items\`.

Con \`flex-direction: column\` los ejes giran, y \`justify-content\` pasa a trabajar en vertical. Si algo "no alinea", pregunta primero cuál es el eje principal.

## Repartir

\`justify-content\` acepta \`flex-start\`, \`center\`, \`flex-end\` y \`space-between\`, que manda el primero y el último a los extremos. \`gap\` separa a los hijos sin márgenes raros. Un truco útil: \`margin-left: auto\` en un hijo lo empuja al final de la fila.

## Crecer

\`flex: 1\` le dice a un hijo "toma lo que sobra". Si dos lo tienen, comparten. \`flex: 0 0 16rem\` significa no crezcas, no te encojas y mide 16 rem, ideal para una barra lateral.

\`flex-wrap: wrap\` permite pasar a otra línea cuando no caben. Un texto largo puede impedir que un hijo se encoja: \`min-width: 0\` lo soluciona.

## Cuándo usarlo

Flexbox ordena en **una** dirección: menús, botones, icono con texto, tarjeta con pie abajo. Para filas y columnas a la vez está Grid.

No uses \`order\` para cambiar el orden visual: el teclado y los lectores de pantalla siguen el del HTML.`,
    example: `/* Logo a la izquierda, menú a la derecha */
.encabezado {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.encabezado .menu {
  margin-left: auto;
}

/* El botón siempre al fondo de la tarjeta */
.tarjeta {
  display: flex;
  flex-direction: column;
}
.tarjeta p {
  flex: 1;
}

/* Centrado total */
.portada {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}`,
    exampleLanguage: "css",
    slidesTitle: "Flexbox: ordenar en una línea",
    slides: [
      {
        title: "Tres líneas para centrar",
        code: {
          language: "css",
          source: `.portada {
  display: flex;
  justify-content: center;
  align-items: center;
}`,
        },
      },
      {
        title: "Dos ejes",
        diagram: {
          kind: "tabla",
          headers: ["Dirección", "Principal", "Transversal"],
          rows: [
            ["`row`", "Horizontal", "Vertical"],
            ["`column`", "Vertical", "Horizontal"],
          ],
        },
        note: "`justify-content` trabaja en el principal; `align-items`, en el otro.",
      },
      {
        title: "Repartir en el eje principal",
        diagram: {
          kind: "tabla",
          headers: ["Valor", "Efecto"],
          rows: [
            ["`flex-start`", "Juntos al inicio"],
            ["`center`", "Juntos al centro"],
            ["`space-between`", "Extremos pegados a los bordes"],
          ],
        },
      },
      {
        title: "¿Quién toma lo que sobra?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Barra lateral, `flex: 0 0 16rem`", value: 25 },
            { label: "Contenido, `flex: 1`", value: 75 },
          ],
          unit: "% (ejemplo)",
        },
      },
      {
        title: "Que el botón quede abajo",
        code: {
          language: "css",
          source: `.tarjeta { display: flex; flex-direction: column; }
.tarjeta p { flex: 1; }`,
        },
        note: "El párrafo crece y empuja el botón.",
      },
      {
        title: "No caben: ¿qué pasa?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin wrap", items: ["Se encogen o se salen"] },
            { title: "`flex-wrap: wrap`", items: ["Pasan a otra línea"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "`display: flex` va en el padre.",
          "Primero identifica el eje.",
          "Una dirección: Flexbox. Dos: Grid.",
        ],
      },
    ],
    activity: {
      title: "Tres piezas con Flexbox",
      instructions: `Construye en una página:

- Un encabezado con logo, menú y botón, donde el botón quede a la derecha.
- Tres tarjetas de igual altura con textos de largo distinto y el botón siempre alineado abajo.
- Un mensaje centrado en ambos ejes.

Dibuja sobre una captura el eje principal de cada una. Reduce la ventana a 360 px, describe qué se rompe y arréglalo con \`flex-wrap\` o cambiando la dirección.`,
    },
    questions: [
      opcion(
        "En una fila flex quieres centrar los hijos en vertical. ¿Qué usas?",
        "`align-items: center`",
        ["`justify-content: center`", "`text-align: center`", "`vertical-align: middle`"],
        "En una fila, el eje transversal es el vertical.",
      ),
      opcion(
        "¿Dónde se escribe `display: flex`?",
        "En el contenedor de los elementos",
        ["En cada hijo", "En el body siempre", "En el selector universal"],
        "El padre ordena a sus hijos directos.",
      ),
      opcion(
        "¿Qué logra `flex: 1` en un solo hijo?",
        "Que ocupe el espacio sobrante",
        ["Que mida 1 px", "Que se oculte", "Que vaya de primero"],
        "Crece hasta llenar lo que dejan los demás.",
      ),
      opcion(
        "Cambias a `flex-direction: column`. ¿Qué hace ahora justify-content?",
        "Reparte en vertical",
        ["Reparte en horizontal", "Deja de funcionar", "Cambia el color"],
        "El eje principal pasó a ser vertical.",
      ),
      vf(
        "Con `order` cambias también el orden en que navega el teclado.",
        false,
        "Solo cambia lo visual; el teclado sigue el HTML, por eso puede confundir.",
      ),
    ],
    resources: [
      [
        "MDN: conceptos básicos de Flexbox",
        "https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox",
      ],
      ["Flexbox Froggy: juego para practicar", "https://flexboxfroggy.com/#es"],
    ],
  }),

  Grid: clase({
    description: "Diseñas galerías y páginas completas con una rejilla que se adapta casi sola.",
    durationMinutes: 40,
    objectives: [
      "Definir columnas con fr y repeat",
      "Crear una galería que se adapte sin media queries",
      "Ubicar zonas con nombres",
    ],
    topics: ["Columnas y filas", "Unidad fr", "auto-fit y minmax", "Áreas con nombre"],
    concepts: [
      ["Rejilla", "Estructura de filas y columnas creada con `display: grid`."],
      ["fr", "Fracción del espacio disponible después de restar tamaños fijos y espacios."],
      ["Pista", "Una fila o una columna de la rejilla."],
      ["minmax()", "Función que fija un tamaño mínimo y uno máximo para una pista."],
    ],
    theory: `Flexbox acomoda una fila de libros; Grid construye el estante. Tú defines la estructura y los hijos se ubican en ella.

## Definir

\`grid-template-columns: 200px 1fr 1fr\` crea tres columnas: una fija y dos que comparten el resto. \`repeat(3, 1fr)\` evita repetir. \`gap\` separa filas y columnas. Las filas se crean solas según el contenido, así que casi nunca las necesitas.

## La línea más útil de CSS

\`grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))\` se lee así: "pon tantas columnas como quepan, de al menos 16 rem, y que se repartan lo que sobre". En un celular cabe una; en una pantalla grande, cuatro. Sin escribir ninguna condición.

Si la pantalla es más angosta que 16 rem más los márgenes, se desborda. \`minmax(min(16rem, 100%), 1fr)\` lo evita.

\`auto-fill\` se parece, pero conserva columnas vacías cuando hay pocos elementos. \`auto-fit\` las elimina y estira los que hay.

## Ocupar más de una celda

\`grid-column: span 2\` hace que un elemento tome dos columnas; \`grid-column: 1 / -1\` lo lleva de la primera a la última línea, perfecto para un título dentro de la rejilla.

## Dibujar con palabras

\`grid-template-areas\` permite escribir el plano: cada texto es una fila y cada palabra, una zona. Se lee como el dibujo de una página, y en móvil basta con escribir otro plano.

## Combinar

Usa Grid para la página y Flexbox dentro de cada tarjeta. Con \`subgrid\`, los hijos pueden alinearse con la rejilla del padre. El inspector dibuja las líneas numeradas: actívalo con la etiqueta "grid" junto al elemento.`,
    example: `/* Galería que se adapta sola */
.galeria {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(16rem, 100%), 1fr)
  );
  gap: 1.5rem;
}

/* Página con zonas */
.pagina {
  display: grid;
  grid-template-columns: 16rem 1fr;
  grid-template-areas:
    "cabeza cabeza"
    "menu   contenido"
    "pie    pie";
}
.pagina > header { grid-area: cabeza; }
.pagina > nav    { grid-area: menu; }
.pagina > main   { grid-area: contenido; }
.pagina > footer { grid-area: pie; }`,
    exampleLanguage: "css",
    slidesTitle: "Grid: filas y columnas a la vez",
    slides: [
      {
        title: "¿Una dirección o dos?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Flexbox", items: ["Menú", "Botones", "Icono y texto"] },
            { title: "Grid", items: ["Galería", "Página", "Tablero"] },
          ],
        },
      },
      {
        title: "Columnas con `fr`",
        diagram: {
          kind: "tabla",
          headers: ["Escribes", "Resultado"],
          rows: [
            ["`1fr 1fr`", "Dos iguales"],
            ["`200px 1fr`", "Fija y el resto"],
            ["`repeat(4, 1fr)`", "Cuatro iguales"],
          ],
        },
      },
      {
        title: "La línea más útil",
        code: {
          language: "css",
          source: `grid-template-columns:
  repeat(auto-fit, minmax(16rem, 1fr));`,
        },
        note: "Tantas columnas como quepan, de mínimo 16 rem.",
      },
      {
        title: "La misma línea en tres pantallas",
        diagram: {
          kind: "barras",
          items: [
            { label: "Celular", value: 1 },
            { label: "Tableta", value: 2 },
            { label: "Computador", value: 4 },
          ],
          unit: "columnas",
        },
      },
      {
        title: "Escribe el plano",
        code: {
          language: "css",
          source: `grid-template-areas:
  "cabeza cabeza"
  "menu   contenido"
  "pie    pie";`,
        },
      },
      {
        title: "Ocupar más espacio",
        diagram: {
          kind: "tabla",
          headers: ["Declaración", "Efecto"],
          rows: [
            ["`grid-column: span 2`", "Dos columnas"],
            ["`grid-column: 1 / -1`", "Todo el ancho"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Grid para la estructura, Flexbox para el detalle.",
          "`auto-fit` con `minmax` se adapta solo.",
          "Las áreas se leen como un dibujo.",
        ],
      },
    ],
    activity: {
      title: "Página de catálogo",
      instructions: `Diseña una página de catálogo con cabecera, filtros a la izquierda, contenido y pie usando áreas con nombre.

- Dentro del contenido crea una galería de ocho cursos con \`auto-fit\` y \`minmax\`.
- Haz que un curso destacado ocupe dos columnas.
- Escribe otro plano para pantallas menores de 700 px, con los filtros encima del contenido.
- Prueba en 360, 768 y 1366 px y entrega capturas con las líneas del inspector.

Explica por qué el destacado puede causar un desbordamiento en móvil y cómo lo resolviste.`,
    },
    questions: [
      opcion(
        "¿Qué significa `1fr`?",
        "Una parte del espacio disponible",
        ["Un pixel fijo", "Una fila", "Un tercio de la pantalla siempre"],
        "Es una fracción que se reparte entre las pistas con fr.",
      ),
      opcion(
        "Quieres una galería que pase de cuatro a una columna sin media queries. ¿Qué usas?",
        "`repeat(auto-fit, minmax(16rem, 1fr))`",
        ["`repeat(4, 1fr)`", "`display: block`", "`float: left`"],
        "Calcula cuántas columnas caben en cada ancho.",
      ),
      opcion(
        "¿Cómo haces que un título cruce toda la rejilla?",
        "`grid-column: 1 / -1`",
        ["`grid-row: 1`", "`width: 1fr`", "`flex: 1`"],
        "Va de la primera a la última línea de columnas.",
      ),
      opcion(
        "Con pocos elementos, ¿qué hace `auto-fit`?",
        "Elimina las columnas vacías y estira los elementos",
        ["Conserva columnas vacías", "Duplica los elementos", "Oculta la rejilla"],
        "Quien conserva las columnas vacías es auto-fill.",
      ),
      vf(
        "Es normal usar Grid para la página y Flexbox dentro de cada componente.",
        true,
        "Se complementan: uno define la estructura y el otro alinea en una dirección.",
      ),
    ],
    resources: [
      [
        "MDN: conceptos básicos de Grid",
        "https://developer.mozilla.org/es/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout",
      ],
      ["CSS Grid Garden: juego para practicar", "https://cssgridgarden.com/#es"],
    ],
  }),

  "Responsive Design": clase({
    description:
      "Haces que una página funcione igual de bien en un celular económico y en un monitor grande.",
    durationMinutes: 40,
    objectives: [
      "Trabajar primero para pantallas pequeñas",
      "Escribir media queries donde el diseño lo pide",
      "Servir imágenes del tamaño adecuado",
      "Detectar desbordamientos horizontales",
    ],
    topics: ["Viewport", "Primero el celular", "Media queries", "Imágenes adaptables"],
    concepts: [
      [
        "Viewport",
        "Área visible de la página. En el celular se configura con una etiqueta `meta`.",
      ],
      ["Media query", "Condición que aplica estilos según ancho, orientación o preferencias."],
      ["Mobile first", "Escribir primero los estilos del celular y ampliar después."],
      ["Punto de quiebre", "Ancho en el que el diseño necesita cambiar."],
    ],
    theory: `En Colombia mucha gente entra a internet solo desde el celular. Si tu página se ve bien únicamente en tu monitor, no está terminada.

## La etiqueta que no puede faltar

\`<meta name="viewport" content="width=device-width, initial-scale=1">\`. Sin ella, el celular finge ser una pantalla de 980 px y muestra todo diminuto. No agregues \`user-scalable=no\`: impide ampliar a quien lo necesita.

## Empieza pequeño

Escribe los estilos base para 360 px, casi siempre una columna. Luego agrega con \`@media (min-width: 48rem)\` lo que una pantalla mayor permite. Así el celular descarga lo simple y no tienes que deshacer nada.

¿Dónde poner los puntos de quiebre? No en modelos de teléfono. Abre el modo adaptable del navegador, ensancha despacio y, cuando el diseño se vea mal, ahí va uno.

## Muchas cosas ya se adaptan

- \`max-width: 100%\` y \`height: auto\` en imágenes.
- Rejillas con \`auto-fit\`.
- Letra fluida: \`font-size: clamp(1.75rem, 5vw, 3rem)\`, con mínimo y máximo.

Las **container queries** van un paso más allá: un componente responde al ancho de su contenedor, no de la pantalla.

## Imágenes

No envíes 3000 px a un teléfono. Con \`srcset\` y \`sizes\` ofreces varias versiones y el navegador escoge. Declara \`width\` y \`height\` para que la página no salte al cargar, y usa \`loading="lazy"\` en las que están más abajo.

## Prueba de verdad

Busca desplazamiento horizontal en 360 px. Suele venir de una tabla, un código, una palabra larga o un ancho fijo. Comprueba también con el dedo: los botones necesitan unos 44 px.`,
    example: `<meta name="viewport" content="width=device-width, initial-scale=1" />

<style>
  .contenido {
    padding: 1rem;
  }
  h1 {
    font-size: clamp(1.75rem, 5vw, 3rem);
  }
  img {
    max-width: 100%;
    height: auto;
  }

  @media (min-width: 48rem) {
    .contenido {
      display: grid;
      grid-template-columns: 1fr 18rem;
      gap: 2rem;
    }
  }
</style>

<img
  src="clase-800.jpg"
  srcset="clase-400.jpg 400w, clase-800.jpg 800w, clase-1600.jpg 1600w"
  sizes="(min-width: 48rem) 60vw, 100vw"
  width="800"
  height="450"
  alt="Estudiantes en una clase de programación"
/>`,
    exampleLanguage: "html",
    slidesTitle: "Diseño que se adapta",
    slides: [
      {
        title: "Sin esta línea, nada funciona",
        code: {
          language: "html",
          source: `<meta name="viewport"
  content="width=device-width, initial-scale=1" />`,
        },
      },
      {
        title: "Primero el celular",
        diagram: {
          kind: "flujo",
          steps: ["360 px: una columna", "Ensancha", "¿Se ve mal?", "Ahí va el punto de quiebre"],
        },
      },
      {
        title: "Agregar, no deshacer",
        code: {
          language: "css",
          source: `.lista { display: grid; gap: 1rem; }

@media (min-width: 48rem) {
  .lista { grid-template-columns: 1fr 1fr; }
}`,
        },
      },
      {
        title: "Letra con límites",
        code: {
          language: "css",
          source: `h1 { font-size: clamp(1.75rem, 5vw, 3rem); }
/*                  mínimo   ideal  máximo */`,
        },
      },
      {
        title: "¿Qué imagen descarga cada quien?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Celular, 400 px", value: 40 },
            { label: "Tableta, 800 px", value: 120 },
            { label: "Monitor, 1600 px", value: 380 },
          ],
          unit: "KB",
        },
        note: "Pesos de ejemplo. `srcset` evita enviar 380 KB a un celular.",
      },
      {
        title: "¿Por qué se mueve a los lados?",
        points: [
          "Tabla ancha.",
          "Bloque de código.",
          "Palabra o enlace largo.",
          "`width` fijo en px.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Viewport y una columna primero.",
          "El contenido decide los quiebres.",
          "Prueba en 360 px y con el dedo.",
        ],
      },
    ],
    activity: {
      title: "Rescata una página fija",
      instructions: `Toma la página de catálogo que hiciste con Grid, o una propia con ancho fijo, y adáptala.

- Revisa 360, 390, 768, 1024 y 1366 px y anota cada problema.
- Corrige desbordamientos sin usar \`overflow-x: hidden\` en el body, porque solo los esconde.
- Usa como máximo dos puntos de quiebre.
- Agrega letra con \`clamp\` y una imagen con \`srcset\`.
- Verifica botones de 44 px y ampliación al 200 %.

Entrega una tabla de problemas y capturas de antes y después.`,
    },
    questions: [
      opcion(
        "¿Qué ocurre sin la etiqueta viewport?",
        "El celular muestra la página como si fuera ancha y diminuta",
        ["La página no carga", "Se borran los estilos", "Solo funciona en iPhone"],
        "El navegador simula una pantalla de escritorio.",
      ),
      opcion(
        "¿Dónde pones un punto de quiebre?",
        "Donde el diseño deja de verse bien",
        ["En el ancho del último iPhone", "Cada 100 px", "Siempre en 1000 px"],
        "El contenido manda; los modelos de teléfono cambian cada año.",
      ),
      opcion(
        "¿Qué hace `clamp(1rem, 4vw, 2rem)`?",
        "Escala entre un mínimo de 1rem y un máximo de 2rem",
        ["Fija el tamaño en 4vw", "Divide 4 entre 2", "Elige al azar"],
        "El valor del medio se usa mientras no salga de los límites.",
      ),
      opcion(
        "¿Por qué no basta `overflow-x: hidden` en el body?",
        "Porque esconde el problema y puede cortar contenido",
        ["Porque no existe", "Porque aumenta el peso", "Porque solo sirve en Grid"],
        "Hay que encontrar el elemento que se desborda y corregirlo.",
      ),
      vf(
        "Conviene bloquear el zoom para que el diseño no se dañe.",
        false,
        "Muchas personas necesitan ampliar. Tu diseño debe soportarlo.",
      ),
    ],
    resources: [
      ["web.dev: aprende diseño responsive", "https://web.dev/learn/design?hl=es"],
      [
        "MDN: imágenes adaptables",
        "https://developer.mozilla.org/es/docs/Web/HTML/Guides/Responsive_images",
      ],
    ],
  }),

  Bootstrap: clase({
    description:
      "Usas una biblioteca de estilos para construir rápido, sin que tu página se parezca a todas las demás.",
    durationMinutes: 35,
    objectives: [
      "Incluir Bootstrap 5 en un proyecto",
      "Maquetar con su sistema de 12 columnas",
      "Personalizar componentes con variables",
      "Decidir cuándo no conviene",
    ],
    topics: [
      "Instalación",
      "Sistema de 12 columnas",
      "Componentes y utilidades",
      "Personalización",
    ],
    concepts: [
      ["Framework de CSS", "Conjunto de estilos y componentes listos para usar."],
      ["Clase de utilidad", "Clase que hace una sola cosa, como `mt-3` para margen superior."],
      [
        "Sistema de columnas",
        "División de una fila en doce partes que se reparten según el ancho.",
      ],
      ["CDN", "Red de servidores que entrega archivos comunes desde un lugar cercano."],
    ],
    theory: `Bootstrap nació en Twitter y sigue muy presente en empresas y paneles internos. Te da botones, formularios, menús y una rejilla probados en muchos navegadores. Cambias libertad por velocidad.

## Incluirlo

Para practicar basta con los enlaces de su CDN, que copias de la documentación oficial con la versión exacta. En un proyecto con herramientas, \`npm install bootstrap\`. El archivo de JavaScript solo hace falta para menús desplegables, ventanas y otros componentes interactivos.

## Doce columnas

La estructura es siempre la misma: \`container\`, dentro \`row\`, dentro \`col\`. Cada fila suma 12. \`col-12 col-md-6 col-lg-4\` se lee: en celular ocupa todo, desde tableta la mitad y en pantalla grande un tercio. Las letras son puntos de quiebre: \`sm\`, \`md\`, \`lg\`, \`xl\`.

## Utilidades

\`p-3\` es relleno, \`mt-4\` margen arriba, \`d-flex\` activa Flexbox, \`text-center\` centra. Los números van de 0 a 5. Resuelven detalles, pero veinte clases en una etiqueta piden a gritos una propia.

## Que no parezca plantilla

Bootstrap 5 usa variables de CSS. Cambia \`--bs-primary\` y las variables del botón después de cargar su hoja. No edites el archivo original: perderías todo al actualizar. Tampoco hagas una guerra de \`!important\`.

## ¿Lo necesito?

Conviene para prototipos, paneles y equipos que comparten reglas. No conviene si solo usarás la rejilla, que Grid ya resuelve, o si el diseño es muy particular. También existe Tailwind, que trabaja con utilidades y pocos componentes. Primero CSS, luego el framework: así entenderás qué hace cada clase cuando algo falle.`,
    example: `<div class="container py-4">
  <h1 class="mb-4">Cursos gratuitos</h1>

  <div class="row g-4">
    <div class="col-12 col-md-6 col-lg-4">
      <article class="card h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="h5 card-title">HTML desde cero</h2>
          <p class="card-text">Tu primera página, bien hecha.</p>
          <a class="btn btn-primary mt-auto" href="/cursos/html">
            Ver curso
          </a>
        </div>
      </article>
    </div>
    <!-- más columnas -->
  </div>
</div>`,
    exampleLanguage: "html",
    slidesTitle: "Bootstrap: empezar con piezas hechas",
    slides: [
      {
        title: "Velocidad a cambio de libertad",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Ganas", items: ["Componentes probados", "Rejilla lista", "Documentación"] },
            { title: "Cedes", items: ["Peso", "Aspecto conocido", "Reglas ajenas"] },
          ],
        },
      },
      {
        title: "Siempre tres niveles",
        diagram: { kind: "flujo", steps: ["container", "row", "col"] },
      },
      {
        title: "Cada fila suma 12",
        diagram: {
          kind: "tabla",
          headers: ["Clase", "Celular", "Tableta", "Grande"],
          rows: [
            ["`col-12 col-md-6 col-lg-4`", "12", "6", "4"],
            ["Tarjetas por fila", "1", "2", "3"],
          ],
        },
      },
      {
        title: "Leer utilidades",
        diagram: {
          kind: "tabla",
          headers: ["Clase", "Hace"],
          rows: [
            ["`mt-4`", "Margen arriba"],
            ["`p-3`", "Relleno"],
            ["`d-flex`", "Flexbox"],
            ["`text-center`", "Centra texto"],
          ],
        },
      },
      {
        title: "Personaliza sin romper",
        code: {
          language: "css",
          source: `/* después de bootstrap.min.css */
.btn-primary {
  --bs-btn-bg: #0f766e;
  --bs-btn-border-color: #0f766e;
  --bs-btn-hover-bg: #115e59;
}`,
        },
      },
      {
        title: "¿Lo uso?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Panel interno", "Prototipo", "Equipo grande"] },
            { title: "Quizá no", items: ["Página de una hoja", "Diseño muy propio"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "container, row, col.",
          "12 partes por fila.",
          "Variables para personalizar, nunca el archivo original.",
        ],
      },
    ],
    activity: {
      title: "Panel en una hora",
      instructions: `Crea con Bootstrap 5 una página de administración ficticia: menú, tres indicadores, tabla de estudiantes y formulario.

- Usa la rejilla para que funcione en celular, tableta y escritorio.
- Envuelve la tabla con la clase que permite desplazarla.
- Personaliza el color principal y la forma de los botones con variables.
- Rehaz después una sola sección con tu propio CSS y compara líneas, peso y tiempo.

Concluye en cinco líneas en qué proyecto lo usarías y en cuál no.`,
    },
    questions: [
      opcion(
        "¿Qué hace `col-12 col-md-6`?",
        "Todo el ancho en celular y la mitad desde tableta",
        ["La mitad siempre", "Doce columnas en tableta", "Oculta la columna en celular"],
        "La clase sin letra aplica desde el ancho menor y `md` la cambia.",
      ),
      opcion(
        "¿Cómo cambias el color de los botones sin problemas al actualizar?",
        "Con variables en mi hoja, cargada después",
        ["Editando bootstrap.min.css", "Con !important en cada botón", "Pintando una imagen"],
        "Tu archivo se conserva al cambiar la versión de Bootstrap.",
      ),
      opcion(
        "¿Cuándo es necesario el JavaScript de Bootstrap?",
        "Con componentes interactivos como ventanas o desplegables",
        ["Para usar la rejilla", "Para los colores", "Siempre"],
        "La rejilla y las utilidades son solo CSS.",
      ),
      opcion(
        "¿Cuál es el orden correcto?",
        "container, row, col",
        ["row, col, container", "col, row, container", "row, container, col"],
        "El contenedor da los márgenes, la fila agrupa y las columnas dividen.",
      ),
      vf(
        "Si sabes Bootstrap ya no necesitas aprender CSS.",
        false,
        "Sin CSS no podrás corregir ni personalizar lo que falle.",
      ),
    ],
    resources: [
      [
        "Bootstrap: documentación oficial (en inglés)",
        "https://getbootstrap.com/docs/5.3/getting-started/introduction/",
      ],
    ],
  }),

  Sass: clase({
    description:
      "Organizas estilos grandes en archivos pequeños y evitas repetir código con variables, mixins y anidamiento.",
    durationMinutes: 35,
    objectives: [
      "Compilar SCSS a CSS",
      "Usar parciales, mixins y anidamiento con medida",
      "Distinguir qué ofrece hoy el CSS nativo",
    ],
    topics: ["Compilación", "Parciales con @use", "Mixins y funciones", "Sass y CSS moderno"],
    concepts: [
      ["Preprocesador", "Herramienta que convierte un lenguaje ampliado en CSS normal."],
      ["Parcial", "Archivo que empieza con guion bajo y se incluye en otro, como `_botones.scss`."],
      ["Mixin", "Grupo de declaraciones reutilizable que puede recibir datos."],
      ["Compilar", "Traducir SCSS al CSS que entiende el navegador."],
    ],
    theory: `Un archivo de 3.000 líneas donde nadie se atreve a borrar nada: ese es el problema que Sass ayudó a resolver. Escribes en \`.scss\`, una versión ampliada de CSS, y una herramienta genera el \`.css\`. El navegador nunca ve Sass.

## Instalar

\`npm install -D sass\` y luego \`npx sass --watch src/estilos.scss dist/estilos.css\`. Con Vite basta instalarlo e importar el archivo \`.scss\`. Todo CSS válido es SCSS válido, así que puedes empezar renombrando.

## Dividir

Crea parciales: \`_variables.scss\`, \`_botones.scss\`, \`_tarjetas.scss\`. El archivo principal los reúne con \`@use\`. Verás \`@import\` en tutoriales viejos: está en retirada. Con \`@use "variables" as v\` escribes \`v.$acento\` y siempre sabes de dónde sale.

## Reutilizar

Un **mixin** guarda declaraciones: \`@mixin desde($ancho)\` puede envolver tu media query y la usas con \`@include\`. Una **función** devuelve un valor, como convertir píxeles a rem.

## Anidar poco

Puedes escribir \`&:hover\` dentro de la regla. Es cómodo, pero anidar cinco niveles genera selectores largos y específicos, justo lo que querías evitar. Límite sano: dos niveles.

## ¿Sigue valiendo la pena?

CSS ya tiene variables y anidamiento propios. La diferencia: las variables de Sass desaparecen al compilar; las de CSS viven en el navegador y pueden cambiar con el tema oscuro. En un proyecto nuevo y pequeño quizá no lo necesites. En una empresa lo encontrarás con frecuencia, y Bootstrap se personaliza a fondo con él.

No edites nunca el CSS generado: se sobrescribe en la siguiente compilación.`,
    example: `// _herramientas.scss
$quiebres: (
  "tableta": 48rem,
  "escritorio": 64rem,
);

@mixin desde($nombre) {
  @media (min-width: map-get($quiebres, $nombre)) {
    @content;
  }
}

// estilos.scss
@use "herramientas" as h;

.tarjeta {
  padding: 1rem;

  &:hover {
    border-color: var(--acento);
  }

  @include h.desde("tableta") {
    padding: 2rem;
  }
}`,
    exampleLanguage: "scss",
    slidesTitle: "Sass: CSS con superpoderes medidos",
    slides: [
      {
        title: "Escribes SCSS, el navegador recibe CSS",
        diagram: {
          kind: "flujo",
          steps: ["estilos.scss", "Compilador sass", "estilos.css", "Navegador"],
        },
      },
      {
        title: "Un archivo por tema",
        code: {
          language: "text",
          source: `estilos/
  _variables.scss
  _botones.scss
  _tarjetas.scss
  estilos.scss   ← reúne con @use`,
        },
      },
      {
        title: "Un mixin, muchos usos",
        code: {
          language: "scss",
          source: `@mixin foco {
  outline: 3px solid var(--acento);
  outline-offset: 2px;
}

.boton:focus-visible { @include foco; }
.enlace:focus-visible { @include foco; }`,
        },
      },
      {
        title: "Anida con freno",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Bien", items: ["`.menu { a { } }`", "Dos niveles"] },
            { title: "Mal", items: ["Cinco niveles", "Selectores imposibles de sobrescribir"] },
          ],
        },
      },
      {
        title: "¿Qué variable uso?",
        diagram: {
          kind: "tabla",
          headers: ["", "`$sass`", "`--css`"],
          rows: [
            ["Existe en el navegador", "No", "Sí"],
            ["Cambia con tema oscuro", "No", "Sí"],
            ["Sirve en una media query", "Sí", "No"],
          ],
        },
      },
      {
        title: "¿Aún lo necesito?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "CSS ya tiene", items: ["Variables", "Anidamiento"] },
            { title: "Sass aporta", items: ["Mixins", "Funciones", "Dividir y compilar"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: ["`@use`, no `@import`.", "Dos niveles como máximo.", "No toques el CSS generado."],
      },
    ],
    activity: {
      title: "Ordena una hoja de estilos",
      instructions: `Toma el CSS de un proyecto anterior y pásalo a Sass.

- Divide en al menos cuatro parciales reunidos con \`@use\`.
- Crea un mixin para tus puntos de quiebre y otro para el foco.
- Anida solo pseudoclases y un nivel de hijos.
- Compila y compara el CSS resultante con el original: la página debe verse igual.

Entrega la estructura de carpetas, el resultado y una lista de tres cosas que habrías resuelto igual con CSS nativo.`,
    },
    questions: [
      opcion(
        "¿Qué recibe el navegador cuando usas Sass?",
        "CSS compilado",
        ["El archivo .scss", "JavaScript", "Una imagen"],
        "Sass trabaja antes de publicar.",
      ),
      opcion(
        "¿Cómo se incluyen hoy los parciales?",
        "Con `@use`",
        ["Con `@import`, que es lo más nuevo", "Copiando y pegando", "Con una etiqueta script"],
        "@import está en retirada; @use evita choques de nombres.",
      ),
      opcion(
        "Necesitas que un color cambie en modo oscuro sin recompilar. ¿Qué usas?",
        "Una variable de CSS",
        ["Una variable de Sass", "Un parcial", "Un comentario"],
        "Las variables de Sass ya no existen en el navegador.",
      ),
      opcion(
        "¿Qué riesgo tiene anidar muchos niveles?",
        "Selectores largos y muy específicos",
        ["El navegador se apaga", "No compila nunca", "Se pierden las imágenes"],
        "Después cuesta sobrescribirlos y mantenerlos.",
      ),
      vf(
        "Si ves un error en el CSS generado, conviene corregirlo directamente ahí.",
        false,
        "Se perdería al compilar. Corrige el archivo .scss.",
      ),
    ],
    resources: [["Sass: guía básica (en inglés)", "https://sass-lang.com/guide/"]],
  }),
  "Modelo de caja": clase({
    description:
      "Calculas cuánto ocupa un elemento y controlas relleno, borde y margen sin adivinar.",
    durationMinutes: 35,
    objectives: [
      "Identificar las cuatro partes de una caja",
      "Calcular su tamaño real",
      "Elegir entre padding, margin y gap",
    ],
    topics: [
      "Contenido, relleno, borde y margen",
      "box-sizing",
      "Bloque y en línea",
      "Desbordamiento",
    ],
    concepts: [
      [
        "Modelo de caja",
        "Regla que describe cada elemento como contenido, relleno, borde y margen.",
      ],
      ["Padding", "Espacio interno entre el contenido y el borde."],
      ["Margin", "Espacio externo que separa de otros elementos."],
      ["box-sizing", "Propiedad que decide si el ancho incluye relleno y borde."],
    ],
    theory: `Un cuadro enmarcado tiene la pintura, el paspartú, el marco y el espacio hasta el siguiente cuadro. En CSS se llaman **contenido**, **padding**, **border** y **margin**. Todo elemento, hasta una palabra en negrita, es una caja.

## La cuenta que sorprende

Escribes \`width: 300px\`, \`padding: 20px\` y \`border: 2px solid\`. Por defecto, el ancho visible es 300 + 40 + 4 = **344**. En un celular de 340 aparece una barra horizontal.

Con \`box-sizing: border-box\`, los 300 incluyen relleno y borde. Por eso casi todos los proyectos comienzan aplicándolo a todos los elementos.

## ¿Padding o margin?

- **Padding**: aire dentro. El fondo lo pinta y, en un botón, agranda la zona que se puede tocar.
- **Margin**: distancia con otros. Es transparente. \`margin-inline: auto\` centra un bloque con ancho definido.
- **Gap**: distancia entre hijos de flexbox o grid; evita márgenes sobrantes al final.

Dos márgenes verticales vecinos pueden **unirse**: 24 y 16 no dan 40, sino 24. No es un error.

## Bloque y en línea

Un \`div\` o un \`p\` son de bloque: ocupan el renglón completo. Un \`a\` o un \`strong\` van en línea: ignoran \`width\` y \`height\`. Con \`inline-block\` siguen en el renglón y aceptan medidas.

## Cuando el contenido no cabe

Evita alturas fijas: si alguien agranda la letra, el texto se sale. Usa \`min-height\`. Para imágenes, \`max-width: 100%\`.

## Mirarlo

En las herramientas del navegador, la pestaña de estilos calculados dibuja la caja con sus números. Antes de cambiar valores al azar, míralos.`,
    example: `/* Punto de partida de casi cualquier proyecto */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.tarjeta {
  width: 100%;
  max-width: 300px; /* incluye relleno y borde */
  padding: 20px; /* aire dentro */
  border: 2px solid #1f6f78;
  margin-inline: auto; /* centrada */
  min-height: 120px; /* crece si el texto crece */
}

.boton {
  display: inline-block; /* un enlace que acepta medidas */
  padding: 12px 20px; /* zona cómoda para el dedo */
}

.lista {
  display: grid;
  gap: 16px; /* distancia entre hijos, sin sobras */
}

img {
  max-width: 100%;
  height: auto;
}`,
    exampleLanguage: "css",
    slidesTitle: "Todo en la página es una caja",
    slides: [
      {
        title: "Un cuadro en la pared",
        diagram: {
          kind: "tabla",
          headers: ["Cuadro", "CSS"],
          rows: [
            ["Pintura", "contenido"],
            ["Paspartú", "padding"],
            ["Marco", "border"],
            ["Espacio al siguiente", "margin"],
          ],
        },
      },
      {
        title: "300 que ocupan 344",
        diagram: { kind: "flujo", steps: ["300 ancho", "+ 40 relleno", "+ 4 borde", "= 344"] },
      },
      {
        title: "Cambiar la cuenta",
        code: {
          language: "css",
          source: `* {
  box-sizing: border-box; /* 300 son 300 */
}`,
        },
      },
      {
        title: "¿Dónde pongo el espacio?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "padding", items: ["Dentro", "Lo pinta el fondo"] },
            { title: "margin", items: ["Fuera", "Transparente"] },
            { title: "gap", items: ["Entre hijos"] },
          ],
        },
      },
      {
        title: "24 y 16 no siempre suman 40",
        diagram: {
          kind: "flujo",
          steps: ["Margen inferior 24", "Margen superior 16", "Se unen", "Quedan 24"],
        },
      },
      {
        title: "Bloque o en línea",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ancho propio", "Ejemplo"],
          rows: [
            ["block", "Sí, llena el renglón", "p, div"],
            ["inline", "No", "a, strong"],
            ["inline-block", "Sí, en el renglón", "botón"],
          ],
        },
      },
      {
        title: "Si algo se sale de la pantalla",
        points: [
          "Mira la caja en el navegador.",
          "Busca anchos y altos fijos.",
          "Comprueba box-sizing.",
        ],
      },
    ],
    activity: {
      title: "Radiografía de una tarjeta",
      instructions: `Construye una tarjeta de producto con foto, título, precio y botón.

- Calcula a mano su ancho total con y sin \`border-box\` y compruébalo en el navegador.
- Dibuja las cuatro partes con sus medidas.
- Logra un botón de al menos 44 px de alto usando relleno.
- Pon un título de cuatro renglones y amplía la letra al 200 %: nada debe cortarse.
- Provoca la unión de dos márgenes y explícala.`,
    },
    questions: [
      opcion(
        "Con el cálculo por defecto, width 200, padding 10 y border 5 ocupan…",
        "230 px",
        ["200 px", "215 px", "220 px"],
        "Se suman ambos lados: 200 + 20 + 10.",
      ),
      opcion(
        "Quieres agrandar la zona que se puede tocar de un botón. ¿Qué usas?",
        "padding",
        ["margin", "outline", "gap"],
        "El relleno hace parte del botón; el margen no.",
      ),
      opcion(
        "Un enlace ignora el width que escribiste. ¿Por qué?",
        "Es un elemento en línea",
        ["Los enlaces no aceptan CSS", "Falta una imagen", "El ancho debe ir en HTML"],
        "Con inline-block o block acepta medidas.",
      ),
      opcion(
        "¿Qué propiedad hace que el ancho incluya relleno y borde?",
        "box-sizing: border-box",
        ["display: none", "overflow: auto", "margin: auto"],
        "Facilita calcular los tamaños.",
      ),
      vf(
        "Es mejor fijar la altura exacta de una tarjeta con texto.",
        false,
        "Si el texto crece se sale; conviene min-height.",
      ),
    ],
    resources: [
      [
        "MDN: el modelo de caja",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Styling_basics/Box_model",
      ],
    ],
  }),
};

export default content;
