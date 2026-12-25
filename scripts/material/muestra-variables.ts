/**
 * Muestra para los propietarios: la clase «Variables con let y const» con un ritmo más pausado
 * (pregunta sola, respuesta, ejemplo, pausa para pensar, práctica). Todavía no reemplaza a la clase
 * publicada.
 *
 *   bun scripts/material/muestra-variables.ts <archivo.pdf>
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createServer } from "vite";
import type { Presentation, Slide } from "../../src/data/curriculum-types";

type Draft = Omit<Slide, "id"> & { id?: string };

const js = (source: string) => ({ language: "javascript", source });
/** Título solo, o con una frase en el recuadro. */
const frase = (title: string, highlight: string, text?: string): Draft => ({
  title,
  highlight,
  look: "oscura",
  ...(text ? { points: [text] } : {}),
});
const hoja = (title: string, rest: Partial<Draft>): Draft => ({ title, look: "clara", ...rest });
const circulos = (title: string, ...columns: [string, string][]): Draft =>
  hoja(title, {
    diagram: {
      kind: "comparacion",
      columns: columns.map(([name, text]) => ({ title: name, items: [text] })),
    },
  });
const foto = (title: string, highlight: string, photo: string, points: string[]): Draft => ({
  title,
  highlight,
  photo,
  points,
  look: "portada",
});

const slides: Draft[] = [
  {
    id: "portada",
    ...foto("Variables con let y const", "Variables", "terminal", [
      "JavaScript desde cero. Módulo 1, clase 2.",
    ]),
  },
  frase("Esta clase está grabada", "grabada", "Pausa cuando lo necesites y vuelve a verla."),
  foto("Objetivos de la clase", "de la clase", "teclado", [
    "Entender qué es una variable y para qué sirve.",
    "Crear variables con `let` y con `const`.",
    "Elegir nombres claros.",
    "Unir texto y variables en una frase.",
  ]),
  circulos(
    "¿Dónde estamos?",
    ["Clase anterior", "Qué es JavaScript y cómo mostrar un mensaje en la consola."],
    ["Hoy", "Variables: guardar datos con un nombre y volver a usarlos."],
    ["Próxima clase", "Constantes: datos que no cambian y cómo nombrarlos."],
  ),
  frase(
    "Antes de empezar",
    "empezar",
    "¿Te acuerdas de `console.log()`? Hoy lo vamos a usar en todos los ejemplos.",
  ),

  frase("¿Qué es una variable?", "variable?"),
  hoja("Una variable es…", {
    points: [
      "Un espacio con nombre donde el programa guarda un dato, para usarlo más adelante. Ese dato puede ser un texto, un número o el resultado de una cuenta.",
    ],
  }),
  circulos(
    "Piensa en una caja",
    ["La etiqueta", "Es el nombre de la variable. Por ejemplo: `ciudad`."],
    ["La caja", "Es el lugar donde la computadora guarda el dato."],
    ["Lo de adentro", "Es el valor guardado. Por ejemplo, la palabra Cartagena."],
  ),
  circulos(
    "Las usas todos los días",
    ["En una tienda", "El precio, la cantidad y el total de la compra."],
    ["En una red social", "Tu nombre y el número de seguidores."],
    ["En un juego", "El puntaje y las vidas que te quedan."],
  ),

  frase("¿Cómo creamos una variable?", "creamos"),
  hoja("Se crea en tres pasos", {
    id: "como",
    points: ["Escribe `const` o `let`", "Ponle un nombre", "Guárdale un valor"],
  }),
  hoja("Leamos la línea por partes", {
    points: ['`const ciudad = "Cartagena";`'],
    diagram: {
      kind: "tabla",
      headers: ["Parte", "Qué hace"],
      rows: [
        ["`const`", "Avisa que vamos a crear una variable"],
        ["`ciudad`", "Es el nombre que elegimos"],
        ["`=`", "Guarda lo de la derecha en lo de la izquierda"],
        ['`"Cartagena"`', "Es el valor que queda guardado"],
      ],
    },
  }),
  {
    title: "Ejemplo: tu primera variable",
    code: js('const ciudad = "Cartagena";\nconsole.log(ciudad);\n\n// En la consola: Cartagena'),
    note: "Primero se crea la variable. Después se usa por su nombre.",
  },
  {
    title: "¿Con comillas o sin comillas?",
    code: js(
      'const ciudad = "Cartagena";\n\nconsole.log(ciudad);    // Cartagena\nconsole.log("ciudad");  // ciudad',
    ),
    note: "Sin comillas, muestra lo que hay guardado. Con comillas, muestra la palabra tal cual.",
  },
  {
    title: "Para pensar: ¿qué muestra la consola?",
    highlight: "Para pensar",
    code: js("let clases = 3;\nclases = clases + 1;\nconsole.log(clases);"),
    note: "Pausa el video, escribe tu respuesta y después sigue.",
  },
  hoja("Respuesta: muestra 4", {
    diagram: {
      kind: "flujo",
      steps: ["clases vale 3", "Calcula 3 + 1", "Guarda 4 en clases", "Muestra 4"],
    },
    note: "El signo = no pregunta si son iguales. Da una orden: guarda este valor.",
  }),

  frase(
    "Actividad en clase",
    "en clase",
    "Diez minutos para armar tu ficha personal con variables.",
  ),
  hoja("Tu ficha personal", {
    id: "como",
    points: [
      "Crea el archivo `ficha.js` y conéctalo a tu página.",
      "Guarda tu nombre, tu ciudad y tu edad en tres variables.",
      "Muestra las tres en la consola.",
      "Cambia un valor, guarda el archivo y mira qué pasó.",
      "Si sale un error, lee qué línea indica y corrígela.",
    ],
  }),
  {
    title: "Una solución posible",
    code: js(
      'const nombre = "Laura";\nconst ciudad = "Cartagena";\nconst edad = 24;\n\nconsole.log(nombre);\nconsole.log(ciudad);\nconsole.log(edad);',
    ),
    note: "Los textos llevan comillas. Los números, no.",
  },
  frase("Hagamos una pausa", "pausa", "Tómate cinco minutos, estírate y vuelve."),

  frase("¿let o const?", "const?"),
  hoja("const: el valor no se reasigna", {
    points: [
      "La usamos cuando el dato va a ser el mismo durante todo el programa. Si intentas darle otro valor, JavaScript te muestra un error.",
    ],
    code: js("const precio = 4000;"),
  }),
  hoja("let: el valor puede cambiar", {
    points: [
      "La usamos cuando el dato va a cambiar mientras el programa funciona, como un contador, un puntaje o un total.",
    ],
    code: js("let cantidad = 1;\ncantidad = 2;"),
    note: "La palabra let se escribe solo la primera vez, cuando creas la variable.",
  }),
  {
    title: "Dos cajas con reglas distintas",
    image: "/material/javascript-desde-cero/variables-con-let-y-const.svg",
    imageAlt: "Una variable con const que no acepta otro valor y una con let que sí",
  },
  {
    title: "¿Y si cambio una const?",
    code: js("const total = 5;\ntotal = 6;\n\n// TypeError: Assignment to constant variable."),
    note: "El mensaje dice: estás asignando otro valor a una constante.",
  },
  hoja("¿Cuál uso?", {
    points: [
      "Empieza siempre con `const`. Cámbiala por `let` solo si el valor de verdad tiene que cambiar.",
    ],
    note: "En código antiguo vas a ver var. Se entiende igual, pero hoy no hace falta usarla.",
  }),
  {
    title: "Para pensar: ¿let o const?",
    highlight: "Para pensar",
    points: [
      "Tu fecha de nacimiento",
      "El puntaje de un juego",
      "El precio de un producto durante una compra",
      "Los intentos que te quedan para entrar",
    ],
    note: "Pausa el video y decide cada una antes de seguir.",
  },
  hoja("Respuestas", {
    diagram: {
      kind: "tabla",
      headers: ["Dato", "Usamos", "Por qué"],
      rows: [
        ["Fecha de nacimiento", "`const`", "No cambia"],
        ["Puntaje", "`let`", "Sube y baja en cada jugada"],
        ["Precio", "`const`", "Es el mismo durante la compra"],
        ["Intentos", "`let`", "Se descuenta uno cada vez"],
      ],
    },
  }),

  frase("¿Qué nombre le ponemos?", "nombre"),
  hoja("Tres reglas para el nombre", {
    points: ["Sin espacios", "No empieza con un número", "No usa palabras de JavaScript"],
    note: "Mayúsculas y minúsculas importan: precio y Precio son dos variables distintas.",
  }),
  hoja("¿Funciona o no funciona?", {
    diagram: {
      kind: "tabla",
      headers: ["Nombre", "¿Funciona?", "Por qué"],
      rows: [
        ["`precioTotal`", "Sí", "Se entiende y cumple las reglas"],
        ["`2precio`", "No", "Empieza con un número"],
        ["`precio total`", "No", "Tiene un espacio"],
        ["`x`", "Sí", "Funciona, pero no explica nada"],
      ],
    },
  }),
  hoja("Dos palabras en un nombre", {
    points: [
      "Se escriben juntas y la segunda empieza con mayúscula. Esa forma se llama camelCase.",
    ],
    code: js("const precioTotal = 12000;\nconst diasRestantes = 5;"),
  }),

  frase("¿Cómo unimos texto y variables?", "unimos"),
  {
    title: "Una forma: con el signo +",
    code: js(
      'const nombre = "Laura";\nconst clases = 4;\n\nconsole.log("Hola, " + nombre + ". Llevas " + clases + " clases.");',
    ),
    note: "Funciona, pero hay que cuidar cada comilla y cada espacio.",
  },
  {
    title: "Más fácil: plantilla de texto",
    code: js(
      'const nombre = "Laura";\nconst clases = 4;\n\nconsole.log(`Hola, ${nombre}. Llevas ${clases} clases.`);',
    ),
    note: "Va entre comillas invertidas. Cada variable se escribe dentro de ${ }.",
  },

  frase(
    "Ejemplo paso a paso",
    "paso a paso",
    "El recibo de Laura. Escríbelo en tu editor mientras lo ves.",
  ),
  {
    title: "Paso 1: guardamos los datos",
    code: js('const nombre = "Laura";\nconst precioClase = 25000;\nlet clasesTomadas = 3;'),
    note: "El nombre y el precio no cambian. Las clases tomadas, sí.",
  },
  {
    title: "Paso 2: Laura toma otra clase",
    code: js("clasesTomadas = clasesTomadas + 1;\n\nconsole.log(clasesTomadas); // 4"),
    note: "No repetimos let, porque la variable ya existe.",
  },
  {
    title: "Paso 3: calculamos y mostramos",
    code: js(
      "const total = precioClase * clasesTomadas;\n\nconsole.log(`${nombre} tomó ${clasesTomadas} clases.`);\nconsole.log(`Total: $${total}`);",
    ),
    note: "En la consola: Laura tomó 4 clases. Total: $100000",
  },
  {
    title: "El ejemplo completo",
    code: js(
      'const nombre = "Laura";\nconst precioClase = 25000;\nlet clasesTomadas = 3;\n\nclasesTomadas = clasesTomadas + 1;\nconst total = precioClase * clasesTomadas;\n\nconsole.log(`${nombre} tomó ${clasesTomadas} clases.`);\nconsole.log(`Total: $${total}`);',
    ),
  },

  frase("¿Por qué usamos variables?", "Por qué"),
  circulos(
    "Porque nos ahorran trabajo",
    ["Se escribe una vez", "El dato se guarda y se usa las veces que haga falta."],
    ["Se corrige en un lugar", "Si cambia el precio, lo corriges en una sola línea."],
    ["Se entiende mejor", "`precioClase` explica más que un 25000 suelto."],
  ),
  hoja("Errores comunes", {
    diagram: {
      kind: "tabla",
      headers: ["Error", "Cómo se corrige"],
      rows: [
        ["Repetir `let` para cambiar el valor", "`let` va solo la primera vez"],
        ["Usar la variable antes de crearla", "Créala en una línea anterior"],
        ["Escribir `Nombre` en lugar de `nombre`", "Usa siempre la misma mayúscula o minúscula"],
      ],
    },
  }),

  foto("Actividad para practicar", "para practicar", "calculadora", [
    "Haz una ficha de tus viajes en bus.",
    "Guarda el precio del pasaje y cuántos usas por semana.",
    "Calcula cuánto gastas en una semana y en cuatro.",
    "Suma dos pasajes y vuelve a calcular.",
  ]),
  frase("¿Quedó claro?", "claro?", "Si tienes dudas, abre el material de apoyo de esta clase."),
  {
    title: "Resumen de la clase",
    highlight: "de la clase",
    look: "oscura",
    points: [
      "Una variable guarda un dato con un nombre.",
      "Se empieza con `const`. Si el valor cambia, `let`.",
      "El signo `=` guarda, no compara.",
      "Las comillas invertidas unen texto y variables.",
    ],
  },
  frase(
    "Nos vemos en la próxima clase",
    "próxima clase",
    "Vamos a ver las constantes con más detalle y con más ejemplos.",
  ),
];

const root = join(import.meta.dirname, "../..");
const vite = await createServer({
  root,
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
  resolve: { alias: { "@": join(root, "src") } },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const { buildClassPdf } = (await vite.ssrLoadModule(
  "/src/lib/class-pdf.ts",
)) as typeof import("../../src/lib/class-pdf");
const { diskAssets } = (await vite.ssrLoadModule(
  "/scripts/material/recursos.ts",
)) as typeof import("./recursos");

const presentation: Presentation = {
  title: "Variables con let y const",
  objectives: [],
  pdfDownloadEnabled: true,
  slides: slides.map((slide, i) => ({ id: `d${i + 1}`, ...slide })),
};
const doc = await buildClassPdf(presentation, undefined, diskAssets);
writeFileSync(process.argv[2] ?? "muestra-variables.pdf", Buffer.from(doc.output("arraybuffer")));
console.log(slides.length, "diapositivas,", doc.getNumberOfPages(), "páginas");
await vite.close();
