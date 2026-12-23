import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Por qué React y cómo crear un proyecto": clase({
    description:
      "Entiendes qué problema resuelve React y dejas funcionando un proyecto en tu computador.",
    objectives: [
      "Explicar la diferencia entre dar instrucciones al DOM y describir la interfaz",
      "Crear y ejecutar un proyecto de React con Vite",
      "Ubicar los archivos principales",
      "Reconocer cuándo React no hace falta",
    ],
    topics: [
      "Interfaz declarativa",
      "Node.js, npm y Vite",
      "Estructura del proyecto",
      "Cuándo no usar React",
    ],
    concepts: [
      [
        "Biblioteca",
        "Código que otra persona escribió para que lo uses en tu proyecto. React es una biblioteca para construir interfaces.",
      ],
      [
        "Declarativo",
        "Describes cómo debe verse el resultado y la herramienta se ocupa de los pasos para lograrlo.",
      ],
      [
        "npm",
        "Gestor de paquetes que viene con Node.js. Instala bibliotecas y ejecuta tareas del proyecto.",
      ],
      [
        "Vite",
        "Herramienta que crea el proyecto, lo sirve mientras programas y lo prepara para publicar.",
      ],
    ],
    theory: `Con JavaScript puro, cada cambio en los datos te obliga a decidir qué parte de la página tocar: buscar el elemento, cambiar el texto, agregar la clase, borrar el que sobra. En una página pequeña está bien. Cuando el mismo dato aparece en cinco lugares, olvidar uno deja la pantalla contradictoria.

React propone otra forma: describes cómo se ve la interfaz para unos datos determinados. Cuando los datos cambian, React compara la descripción nueva con la anterior y modifica solo lo necesario en el DOM.

## Preparar el entorno

Los proyectos de React se escriben en varios archivos y con una sintaxis que el navegador no entiende directamente, así que se necesita una herramienta que los convierta. Instala Node.js en su versión LTS, que incluye \`npm\`. Después, en una terminal, creas el proyecto con Vite y eliges React y JavaScript.

\`npm install\` descarga las bibliotecas en la carpeta \`node_modules\`. \`npm run dev\` inicia un servidor local y te da una dirección, normalmente \`http://localhost:5173\`. Mientras esté encendido, cada vez que guardas se actualiza el navegador. Para detenerlo, \`Ctrl + C\`.

En tutoriales viejos verás \`create-react-app\`. Fue descontinuado; no lo uses para proyectos nuevos.

## Qué hay en la carpeta

\`index.html\` tiene un \`<div id="root">\` vacío. \`src/main.jsx\` conecta React con ese elemento. \`src/App.jsx\` es tu componente principal: ahí vas a trabajar.

## Cuándo no usarlo

Una página informativa que casi no cambia no necesita React: HTML y CSS cargan más rápido y son más simples. React vale la pena cuando la pantalla cambia mucho según lo que hace la persona.`,
    example: `# 1. Comprueba que Node.js está instalado
node --version

# 2. Crea el proyecto (elige React y luego JavaScript)
npm create vite@latest mi-primera-app

# 3. Entra a la carpeta, instala y ejecuta
cd mi-primera-app
npm install
npm run dev

# 4. Abre la dirección que aparece, por ejemplo:
#    http://localhost:5173`,
    exampleLanguage: "bash",
    slidesTitle: "Por qué React y cómo crear un proyecto",
    slides: [
      {
        title: "El problema: muchos cambios a mano",
        points: [
          "Un dato aparece en cinco lugares.",
          "Cambia una vez y debes actualizar cinco elementos.",
          "Si olvidas uno, la pantalla se contradice.",
        ],
      },
      {
        title: "Dos formas de pensar",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "JavaScript puro",
              items: [
                "Busca el elemento",
                "Cambia el texto",
                "Agrega la clase",
                "Borra el anterior",
              ],
            },
            { title: "React", items: ['"Con estos datos, la pantalla se ve así"'] },
          ],
        },
      },
      {
        title: "Qué hace React por ti",
        diagram: {
          kind: "flujo",
          steps: [
            "Cambian los datos",
            "Describes la pantalla",
            "React compara",
            "Actualiza solo lo distinto",
          ],
        },
      },
      {
        title: "Lo que necesitas instalar",
        diagram: {
          kind: "tabla",
          headers: ["Herramienta", "Para qué"],
          rows: [
            ["Node.js (LTS)", "Ejecutar las herramientas"],
            ["npm", "Instalar bibliotecas; viene con Node.js"],
            ["Vite", "Crear y servir el proyecto"],
          ],
        },
      },
      {
        title: "Cuatro comandos",
        code: {
          language: "bash",
          source: `npm create vite@latest mi-primera-app
cd mi-primera-app
npm install
npm run dev`,
        },
        note: "Para detener el servidor presiona Ctrl + C en la terminal.",
      },
      {
        title: "Los archivos importantes",
        code: {
          language: "text",
          source: `mi-primera-app/
├── index.html        tiene <div id="root">
├── package.json      bibliotecas y comandos
├── node_modules/     no se edita ni se sube a Git
└── src/
    ├── main.jsx      conecta React con root
    └── App.jsx       tu punto de partida`,
        },
      },
      {
        title: "¿Siempre React?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Sí",
              items: ["Buscadores con filtros", "Paneles", "Formularios de varios pasos"],
            },
            {
              title: "No hace falta",
              items: ["Página informativa", "Un artículo", "Una invitación"],
            },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Describes la pantalla según los datos.",
          "Vite crea y sirve el proyecto.",
          "Tu código vive en src.",
        ],
      },
    ],
    activity: {
      title: "Enciende tu primer proyecto",
      instructions: `Crea un proyecto con Vite y ejecútalo.

- Borra el contenido de ejemplo de \`App.jsx\` y deja un título con tu nombre y un párrafo.
- Cambia el párrafo con el navegador a la vista. ¿Tuviste que recargar?
- Detén el servidor, recarga el navegador y anota qué ocurre. Vuelve a encenderlo.
- Escribe un error a propósito, como una etiqueta sin cerrar, y copia el mensaje que aparece.

Entrega una captura y una lista de tres sitios que usas: decide en cuáles tendría sentido React y por qué.`,
    },
    questions: [
      opcion(
        "¿Qué significa que React sea declarativo?",
        "Describes cómo debe verse la interfaz según los datos",
        [
          "Tienes que declarar cada paso para cambiar el DOM",
          "Solo funciona con const",
          "No usa JavaScript",
        ],
        "Tú describes el resultado y React se encarga de los pasos.",
      ),
      opcion(
        "¿Qué comando inicia el servidor de desarrollo en un proyecto de Vite?",
        "`npm run dev`",
        ["`npm install`", "`node --version`", "`npm create`"],
        "install descarga las bibliotecas; dev sirve el proyecto mientras programas.",
      ),
      opcion(
        "Clonas un proyecto y falla porque falta la carpeta node_modules. ¿Qué haces?",
        "Ejecutar `npm install`",
        ["Crear la carpeta vacía", "Reinstalar el navegador", "Borrar package.json"],
        "npm lee package.json y descarga todo lo que el proyecto necesita.",
      ),
      opcion(
        "¿En cuál caso React aporta menos?",
        "Una página con la dirección y el horario de un local",
        ["Un tablero con filtros", "Un carrito de compras", "Un buscador con resultados en vivo"],
        "Es contenido casi fijo: HTML y CSS bastan y cargan más rápido.",
      ),
      vf(
        "Conviene empezar los proyectos nuevos con create-react-app.",
        false,
        "Fue descontinuado. Se usan herramientas como Vite o marcos de trabajo basados en React.",
      ),
    ],
    resources: [
      [
        "React: crear una aplicación desde cero",
        "https://es.react.dev/learn/build-a-react-app-from-scratch",
      ],
      ["Vite: primeros pasos", "https://es.vite.dev/guide/"],
    ],
  }),

  "JSX: HTML dentro de JavaScript": clase({
    description:
      "Escribes interfaces con JSX, insertas valores y muestras u ocultas partes según una condición.",
    objectives: [
      "Escribir JSX válido y reconocer sus diferencias con HTML",
      "Insertar expresiones de JavaScript con llaves",
      "Mostrar contenido según una condición",
      "Corregir los errores habituales de sintaxis",
    ],
    topics: [
      "Reglas de JSX",
      "Expresiones entre llaves",
      "Renderizado condicional",
      "className, htmlFor y style",
    ],
    concepts: [
      [
        "JSX",
        "Extensión de JavaScript que permite describir la interfaz con una sintaxis parecida a HTML.",
      ],
      ["Expresión", "Código que produce un valor: `2 + 2`, `nombre`, `lista.length`."],
      [
        "Fragmento",
        "Envoltorio vacío `<>...</>` que agrupa elementos sin agregar una etiqueta a la página.",
      ],
      [
        "Renderizado condicional",
        "Mostrar una parte de la interfaz solo cuando se cumple una condición.",
      ],
    ],
    theory: `JSX parece HTML dentro de JavaScript, pero es JavaScript. La herramienta de desarrollo convierte cada etiqueta en una llamada a una función. Por eso puedes guardar JSX en una variable o devolverlo desde una función.

## Las tres reglas

- Devuelve un solo elemento. Si tienes dos hermanos, envuélvelos en un elemento o en un fragmento \`<>...</>\`.
- Cierra todo. \`<br>\` e \`<img>\` se escriben \`<br />\` e \`<img ... />\`.
- Usa los nombres de JavaScript para los atributos: \`className\` en lugar de \`class\`, \`htmlFor\` en lugar de \`for\`, \`onClick\`, \`tabIndex\`. Los atributos \`aria-\` y \`data-\` conservan su guion.

## Llaves: la puerta a JavaScript

Dentro de \`{ }\` puedes escribir cualquier expresión: una variable, una suma, una llamada a función. No puedes escribir instrucciones como \`if\` o \`for\`, porque no producen un valor.

El estilo en línea usa doble llave, \`style={{ color: "teal" }}\`. No es una sintaxis especial: las primeras abren JavaScript y las segundas son un objeto.

## Condiciones

Hay tres formas habituales. La primera es un \`if\` antes del \`return\`, útil cuando toda la pantalla cambia. La segunda es el ternario, \`{activo ? "Abierto" : "Cerrado"}\`, para elegir entre dos opciones. La tercera es \`&&\`, \`{hayError && <p>...</p>}\`, para mostrar algo o nada.

Con \`&&\` hay una trampa: si a la izquierda queda el número 0, React dibuja un 0 en pantalla. Escribe una comparación, \`{mensajes.length > 0 && ...}\`, y no \`{mensajes.length && ...}\`.

## Seguridad incluida

React muestra los valores como texto. Si una variable contiene \`<b>hola</b>\`, se ve tal cual, sin interpretarse. Eso evita buena parte de los ataques XSS.`,
    example: `export default function App() {
  const curso = "React";
  const clases = 9;
  const vistas = 4;
  const pendientes = clases - vistas;

  return (
    <main className="tarjeta">
      <h1>Curso de {curso}</h1>
      <p>
        Llevas {vistas} de {clases} clases (
        {Math.round((vistas / clases) * 100)} %).
      </p>
      {pendientes > 0 && <p>Te faltan {pendientes}.</p>}
      <p>{pendientes === 0 ? "¡Terminaste!" : "Sigue así"}</p>
      <img src="/portada.png" alt="" />
    </main>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "JSX: HTML dentro de JavaScript",
    slides: [
      {
        title: "Parece HTML, es JavaScript",
        code: { language: "jsx", source: "const saludo = <h1>Hola, Ana</h1>;" },
        note: "Vite convierte esa etiqueta en una llamada a una función antes de llegar al navegador.",
      },
      {
        title: "Tres reglas",
        diagram: {
          kind: "tabla",
          headers: ["Regla", "Incorrecto", "Correcto"],
          rows: [
            ["Un solo elemento raíz", "`<h1/><p/>`", "`<><h1/><p/></>`"],
            ["Todo se cierra", "`<br>`", "`<br />`"],
            ["Nombres de JavaScript", "`class`", "`className`"],
          ],
        },
      },
      {
        title: "Las llaves abren JavaScript",
        code: {
          language: "jsx",
          source: `const precio = 12000;

<p>Precio: \${precio}</p>
<p>Con descuento: \${precio * 0.9}</p>
<p>{precio > 10000 ? "Envío gratis" : "Envío aparte"}</p>`,
        },
        note: "Aquí el primer $ es solo el símbolo de pesos; lo que cuenta son las llaves.",
      },
      {
        title: "Entran expresiones, no instrucciones",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["`{nombre}`", "`{a + b}`", '`{activo ? "Sí" : "No"}`'] },
            { title: "No", items: ["`{if (activo) ...}`", "`{for (...) ...}`"] },
          ],
        },
      },
      {
        title: "Mostrar u ocultar",
        code: {
          language: "jsx",
          source: `{hayError && <p>No se pudo guardar.</p>}

{cargando ? <p>Cargando…</p> : <Resultados />}`,
        },
      },
      {
        title: "Cuidado con el cero",
        code: {
          language: "jsx",
          source: `{mensajes.length && <Lista />}     // dibuja "0"
{mensajes.length > 0 && <Lista />} // no dibuja nada`,
        },
      },
      {
        title: "Doble llave no es magia",
        points: ["La primera llave abre JavaScript.", "La segunda es un objeto."],
        code: {
          language: "jsx",
          source: '<p style={{ color: "teal", fontWeight: 700 }}>Listo</p>',
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un elemento raíz, todo cerrado, className.",
          "Llaves para expresiones.",
          "Con && usa una comparación.",
        ],
      },
    ],
    activity: {
      title: "Convierte HTML en JSX",
      instructions: `Copia este HTML en \`App.jsx\` y corrígelo hasta que funcione:

\`<h1 class="titulo">Perfil</h1> <label for="correo">Correo</label> <input id="correo"> <br>\`

- Agrega constantes para nombre, ciudad y cantidad de cursos terminados, y muéstralas.
- Si terminó al menos un curso, muestra "Estudiante activo"; si no, "Recién empieza".
- Muestra un aviso solo cuando la ciudad esté vacía.

Prueba con 0 cursos y comprueba que no aparezca un cero suelto. Guarda en la ciudad el texto \`<b>Cali</b>\` y explica lo que ves.`,
    },
    questions: [
      opcion(
        "¿Cómo se escribe el atributo class en JSX?",
        "className",
        ["class", "cssClass", "classList"],
        "class es una palabra reservada en JavaScript, por eso se usa className.",
      ),
      opcion(
        "`{lista.length && <Lista />}` muestra un 0 en pantalla. ¿Por qué?",
        "Porque la expresión vale 0 y React dibuja los números",
        ["Porque falta un fragmento", "Porque Lista tiene un error", "Porque lista es undefined"],
        "Con lista.length > 0 la expresión vale false, y false no se dibuja.",
      ),
      opcion(
        "Un componente devuelve `<h1>` y `<p>` como hermanos y da error. ¿Cuál es el arreglo más simple?",
        "Envolverlos en `<>...</>`",
        ["Separarlos con una coma", "Borrar el return", "Cambiar h1 por h2"],
        "El fragmento cumple la regla de un solo elemento raíz sin agregar etiquetas a la página.",
      ),
      opcion(
        "¿Qué se puede escribir dentro de las llaves?",
        "Una expresión, como `precio * 2`",
        ["Un bloque if completo", "Un bucle for", "Una etiqueta HTML sin cerrar"],
        "Las llaves esperan algo que produzca un valor.",
      ),
      vf(
        "Si una variable contiene `<b>hola</b>`, React muestra las etiquetas como texto.",
        true,
        "No interpreta el contenido como HTML, lo que protege contra código insertado.",
      ),
    ],
    resources: [
      ["React: escribir marcado con JSX", "https://es.react.dev/learn/writing-markup-with-jsx"],
      ["React: renderizado condicional", "https://es.react.dev/learn/conditional-rendering"],
    ],
  }),

  "Componentes y props": clase({
    description: "Divides una pantalla en piezas reutilizables y les pasas datos desde afuera.",
    objectives: [
      "Identificar los componentes de una pantalla",
      "Crear componentes y usarlos en otros archivos",
      "Pasar datos con props y recibirlos",
      "Usar children para crear contenedores",
    ],
    topics: [
      "Dividir una interfaz",
      "Definir, exportar e importar",
      "Props y valores por defecto",
      "children",
    ],
    concepts: [
      ["Componente", "Función de JavaScript cuyo nombre empieza por mayúscula y que devuelve JSX."],
      ["Props", "Datos que un componente recibe de quien lo usa. Son de solo lectura."],
      [
        "children",
        "Prop especial con lo que escribes entre la etiqueta de apertura y la de cierre.",
      ],
      ["Composición", "Construir algo complejo combinando componentes simples."],
    ],
    theory: `Mira una tienda en línea: encabezado, buscador y una cuadrícula de tarjetas iguales con datos distintos. Cada pieza puede ser un componente. La tarjeta se escribe una vez y se usa cincuenta.

## Cómo dividir

Encierra en rectángulos las partes de un boceto. Si una parte se repite, o hace una tarea que puedes nombrar, probablemente es un componente. No exageres: un componente por cada párrafo complica más de lo que ayuda. Puedes empezar con uno grande y separar cuando te estorbe.

## Escribirlo

Un componente es una función que empieza por mayúscula. La mayúscula es obligatoria: con \`<tarjeta />\` React busca una etiqueta de HTML; con \`<Tarjeta />\`, tu función. Lo normal es un archivo por componente, con \`export default\` para compartirlo e \`import\` para usarlo.

Define los componentes en el nivel principal del archivo, nunca dentro de otro componente. Si lo haces, se crea una función nueva en cada actualización y se pierde lo que la persona estaba escribiendo.

## Props

Se parecen a los argumentos de una función. Quien usa el componente escribe \`<Tarjeta titulo="HTML" horas={12} />\`. Los textos van entre comillas y todo lo demás entre llaves. El componente los recibe en un objeto que se suele desarmar en los parámetros: \`function Tarjeta({ titulo, horas = 10 })\`.

Las props son de solo lectura. Un componente no cambia lo que recibe; si algo debe cambiar, se usa estado, el tema de la próxima clase. Los datos viajan hacia abajo, de padre a hijo, y por eso es fácil saber de dónde viene cada valor.

## children

Lo que escribes entre \`<Panel>\` y \`</Panel>\` llega como \`children\`. Permite crear marcos reutilizables sin saber qué tendrán adentro.`,
    example: `// src/Tarjeta.jsx
export default function Tarjeta({ titulo, horas, gratis = false, children }) {
  return (
    <article className="tarjeta">
      <h2>{titulo}</h2>
      <p>{horas} horas</p>
      {gratis && <strong>Gratis</strong>}
      {children}
    </article>
  );
}

// src/App.jsx
import Tarjeta from "./Tarjeta.jsx";

export default function App() {
  return (
    <main>
      <Tarjeta titulo="HTML desde cero" horas={12} gratis>
        <a href="/html">Ver temario</a>
      </Tarjeta>
      <Tarjeta titulo="React" horas={20} />
    </main>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Componentes y props",
    slides: [
      {
        title: "Una pantalla hecha de piezas",
        code: {
          language: "text",
          source: `App
├── Encabezado
├── Buscador
└── ListaDeCursos
    ├── Tarjeta  "HTML"
    ├── Tarjeta  "JavaScript"
    └── Tarjeta  "React"`,
        },
      },
      {
        title: "¿Cuándo separar?",
        points: [
          "Se repite.",
          "Tiene una tarea que puedes nombrar.",
          "El archivo ya es difícil de leer.",
        ],
        note: "Separar demasiado pronto también complica.",
      },
      {
        title: "Un componente es una función",
        code: {
          language: "jsx",
          source: `function Saludo() {
  return <h2>Bienvenida</h2>;
}

<Saludo />  // tu componente
<saludo />  // React busca una etiqueta HTML`,
        },
        note: "La mayúscula inicial es obligatoria.",
      },
      {
        title: "Un archivo para cada uno",
        diagram: {
          kind: "flujo",
          steps: ["Tarjeta.jsx: export default", "App.jsx: import Tarjeta", "`<Tarjeta />`"],
        },
      },
      {
        title: "Props: datos desde afuera",
        code: {
          language: "jsx",
          source: `<Tarjeta titulo="React" horas={20} gratis />

function Tarjeta({ titulo, horas, gratis = false }) {
  return <h2>{titulo}: {horas} h</h2>;
}`,
        },
        note: "Texto entre comillas; números, listas y objetos entre llaves.",
      },
      {
        title: "Los datos bajan",
        points: ["Un componente no modifica sus props."],
        diagram: {
          kind: "flujo",
          steps: ["App tiene los datos", "Lista los recibe", "Tarjeta los muestra"],
        },
      },
      {
        title: "children: el hueco",
        code: {
          language: "jsx",
          source: `function Panel({ titulo, children }) {
  return (
    <section>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

<Panel titulo="Contacto">
  <p>hola@ejemplo.com</p>
</Panel>`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Mayúscula, una función, un archivo.",
          "Props para lo que cambia entre usos.",
          "children para contenedores.",
        ],
      },
    ],
    activity: {
      title: "De un boceto a componentes",
      instructions: `Elige una pantalla con tarjetas: noticias, recetas o productos.

- Dibújala y encierra los componentes. Escribe el árbol.
- Crea \`Encabezado\`, \`Tarjeta\` y \`Panel\`, cada uno en su archivo.
- \`Tarjeta\` recibe al menos cuatro props, una de ellas opcional con valor por defecto.
- \`Panel\` usa \`children\`. Úsalo con dos contenidos distintos.

Prueba a modificar una prop dentro de \`Tarjeta\` y describe qué pasa. Luego explica en dos líneas por qué conviene que los datos vivan en \`App\`.`,
    },
    questions: [
      opcion(
        "¿Por qué `<tarjeta />` no muestra tu componente?",
        "Porque en minúscula React lo trata como etiqueta HTML",
        [
          "Porque falta un return en App",
          "Porque debe ir entre llaves",
          "Porque necesita children",
        ],
        "La mayúscula inicial distingue tus componentes de las etiquetas del navegador.",
      ),
      opcion(
        "¿Cómo pasas el número 20 en la prop horas?",
        "`horas={20}`",
        ['`horas="{20}"`', "`horas=20`", "`horas:20`"],
        "Todo lo que no es texto va entre llaves.",
      ),
      opcion(
        "¿Qué contiene children?",
        "Lo que se escribe entre la apertura y el cierre del componente",
        [
          "La lista de componentes del proyecto",
          "Los datos guardados en el navegador",
          "El primer hijo del body",
        ],
        "Permite crear contenedores que no conocen de antemano su contenido.",
      ),
      vf(
        "Un componente puede modificar las props que recibe para actualizar la pantalla.",
        false,
        "Las props son de solo lectura. Para datos que cambian se usa estado.",
      ),
      opcion(
        "¿Dónde debes definir un componente nuevo?",
        "En el nivel principal de un archivo",
        ["Dentro del return de otro componente", "Dentro de otro componente", "En index.html"],
        "Si se define dentro de otro, se vuelve a crear en cada actualización y se pierde su estado.",
      ),
    ],
    resources: [
      ["React: tu primer componente", "https://es.react.dev/learn/your-first-component"],
      [
        "React: pasar props a un componente",
        "https://es.react.dev/learn/passing-props-to-a-component",
      ],
    ],
  }),

  "useState: datos que cambian": clase({
    description:
      "Das memoria a tus componentes para que la pantalla cambie cuando cambian los datos.",
    objectives: [
      "Declarar estado con useState",
      "Explicar por qué una variable común no actualiza la pantalla",
      "Actualizar objetos y listas sin modificar los originales",
      "Ubicar el estado en el componente adecuado",
    ],
    topics: [
      "Estado y actualización",
      "Actualización a partir del valor anterior",
      "Copias de objetos y arrays",
      "Elevar el estado",
    ],
    concepts: [
      [
        "Estado",
        "Dato que un componente recuerda entre actualizaciones y que, al cambiar, vuelve a dibujar la interfaz.",
      ],
      [
        "Hook",
        "Función de React cuyo nombre empieza por `use` y que conecta tu componente con sus capacidades.",
      ],
      ["Renderizar", "Momento en que React llama a tu componente para saber cómo debe verse."],
      ["Inmutabilidad", "No modificar un valor existente, sino crear uno nuevo con el cambio."],
    ],
    theory: `Si creas \`let cuenta = 0\` dentro de un componente y le sumas uno en un clic, la pantalla no cambia. Hay dos razones: React no se entera del cambio y, cuando vuelve a llamar a tu función, la variable empieza otra vez en cero.

\`useState\` resuelve ambas. \`const [cuenta, setCuenta] = useState(0)\` te entrega el valor actual y una función para cambiarlo. Al llamar a \`setCuenta(1)\`, React guarda el dato y vuelve a ejecutar el componente con el valor nuevo.

## El valor es una foto

Durante un renderizado, \`cuenta\` no cambia. Si escribes \`setCuenta(cuenta + 1)\` tres veces seguidas partiendo de 0, el resultado es 1, porque las tres leen el mismo 0. Cuando el valor nuevo depende del anterior, entrega una función: \`setCuenta((c) => c + 1)\`. Así cada actualización recibe el resultado de la previa.

## Objetos y listas

React decide si algo cambió comparando referencias. Si haces \`tareas.push(nueva)\`, la lista es la misma y puede no notar nada. Crea una copia con el cambio:

- Agregar: \`setTareas([...tareas, nueva])\`.
- Quitar: \`setTareas(tareas.filter((t) => t.id !== id))\`.
- Modificar: \`setTareas(tareas.map((t) => t.id === id ? { ...t, hecha: true } : t))\`.
- Objeto: \`setPersona({ ...persona, ciudad: "Cali" })\`.

## Menos estado es mejor

No guardes lo que puedes calcular. Si tienes \`tareas\`, la cantidad de pendientes es \`tareas.filter(...).length\`; otro estado podría desincronizarse.

Si dos componentes necesitan el mismo dato, súbelo al padre común y pásalo por props junto con la función para cambiarlo.

Regla de los hooks: llámalos siempre al inicio del componente, nunca dentro de un \`if\` o un bucle.`,
    example: `import { useState } from "react";

export default function Tareas() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Leer", hecha: false },
    { id: 2, texto: "Practicar", hecha: true },
  ]);

  // Se calcula, no se guarda
  const pendientes = tareas.filter((t) => !t.hecha).length;

  function alternar(id) {
    setTareas(
      tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)),
    );
  }

  return (
    <section>
      <p>Pendientes: {pendientes}</p>
      <button onClick={() => alternar(1)}>
        {tareas[0].hecha ? "Desmarcar" : "Marcar"} {tareas[0].texto}
      </button>
    </section>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "useState: datos que cambian",
    slides: [
      {
        title: "Una variable común no alcanza",
        points: ["React no se entera del cambio.", "Al volver a ejecutarse, empieza en 0."],
        code: {
          language: "jsx",
          source: `function Contador() {
  let cuenta = 0;
  return <button onClick={() => cuenta++}>{cuenta}</button>;
}`,
        },
      },
      {
        title: "Con memoria",
        code: {
          language: "jsx",
          source: `import { useState } from "react";

function Contador() {
  const [cuenta, setCuenta] = useState(0);
  return (
    <button onClick={() => setCuenta(cuenta + 1)}>{cuenta}</button>
  );
}`,
        },
      },
      {
        title: "Qué ocurre al hacer clic",
        diagram: {
          kind: "flujo",
          steps: [
            "Clic",
            "setCuenta(1)",
            "React ejecuta Contador otra vez",
            "cuenta vale 1",
            "Pantalla actualizada",
          ],
        },
      },
      {
        title: "Cada renderizado es una foto",
        code: {
          language: "jsx",
          source: `// cuenta vale 0
setCuenta(cuenta + 1);
setCuenta(cuenta + 1);
// resultado: 1

setCuenta((c) => c + 1);
setCuenta((c) => c + 1);
// resultado: 2`,
        },
        note: "Si el valor nuevo depende del anterior, entrega una función.",
      },
      {
        title: "Listas: copia, no modifiques",
        diagram: {
          kind: "tabla",
          headers: ["Acción", "Escribe"],
          rows: [
            ["Agregar", "`[...tareas, nueva]`"],
            ["Quitar", "`tareas.filter((t) => t.id !== id)`"],
            ["Cambiar una", "`tareas.map((t) => ...)`"],
          ],
        },
        note: "push modifica la lista original y React puede no notar el cambio.",
      },
      {
        title: "No guardes lo que puedes calcular",
        code: {
          language: "jsx",
          source: `const [tareas, setTareas] = useState([]);
const pendientes = tareas.filter((t) => !t.hecha).length;`,
        },
      },
      {
        title: "Un dato, un dueño",
        code: {
          language: "text",
          source: `        App  (busqueda, setBusqueda)
       /   \\
Buscador   Resultados`,
        },
        note: "Si dos componentes lo necesitan, súbelo al padre común.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "useState guarda y avisa.",
          "Copias nuevas para objetos y listas.",
          "Hooks siempre al inicio, nunca en un if.",
        ],
      },
    ],
    activity: {
      title: "Carrito pequeño",
      instructions: `Crea un componente con tres productos fijos y un carrito en estado.

- Botones para sumar y restar unidades. Nunca menos de 0.
- Muestra el total calculado, sin guardarlo en otro estado.
- Un botón que agregue tres unidades de una vez llamando tres veces a la actualización. Hazlo primero con \`cantidad + 1\` y luego con la función; explica la diferencia.
- Un botón para vaciar.

Después separa \`Producto\` y \`Resumen\` en componentes. ¿En cuál quedó el estado y por qué?`,
    },
    questions: [
      opcion(
        "¿Por qué `let cuenta = 0; cuenta++` no actualiza la pantalla?",
        "Porque React no sabe que cambió y no vuelve a renderizar",
        ["Porque ++ no funciona en React", "Porque falta un id", "Porque hay que usar var"],
        "Solo la función de actualización del estado le avisa a React.",
      ),
      opcion(
        "cuenta vale 0 y ejecutas dos veces `setCuenta(cuenta + 1)` en el mismo clic. ¿Cuánto vale después?",
        "1",
        ["2", "0", "NaN"],
        "Ambas leen el mismo valor, 0. Con setCuenta((c) => c + 1) sería 2.",
      ),
      opcion(
        "¿Cuál agrega bien un elemento a una lista en estado?",
        "`setLista([...lista, nuevo])`",
        ["`lista.push(nuevo)`", "`setLista(lista.push(nuevo))`", "`lista = lista + nuevo`"],
        "Crea una lista nueva. push modifica la original y además devuelve la longitud.",
      ),
      opcion(
        "Tienes la lista de productos en estado y necesitas el total. ¿Qué haces?",
        "Calcularlo a partir de la lista en cada renderizado",
        ["Guardarlo en otro useState", "Guardarlo en localStorage", "Leerlo desde el HTML"],
        "Un estado duplicado puede quedar desactualizado.",
      ),
      vf(
        "Se puede llamar a useState dentro de un if.",
        false,
        "Los hooks deben llamarse siempre en el mismo orden, al inicio del componente.",
      ),
    ],
    resources: [
      [
        "React: el estado, la memoria de un componente",
        "https://es.react.dev/learn/state-a-components-memory",
      ],
      [
        "React: actualizar arrays en el estado",
        "https://es.react.dev/learn/updating-arrays-in-state",
      ],
    ],
  }),

  "Eventos y formularios controlados": clase({
    description:
      "Conectas los campos de un formulario con el estado para validar, mostrar y enviar datos.",
    objectives: [
      "Manejar eventos con funciones propias",
      "Controlar campos con value y onChange",
      "Manejar varios campos con un solo objeto",
      "Validar y mostrar errores al enviar",
    ],
    topics: [
      "onClick, onChange y onSubmit",
      "Campos controlados",
      "Un estado para varios campos",
      "Validación y envío",
    ],
    concepts: [
      ["Manejador", "Función que se ejecuta cuando ocurre un evento, por ejemplo `manejarEnvio`."],
      [
        "Campo controlado",
        "Campo cuyo valor viene del estado. React es la única fuente de ese dato.",
      ],
      ["Propiedad calculada", "Clave de un objeto tomada de una variable: `{ [nombre]: valor }`."],
      ["onSubmit", "Evento del formulario que se dispara al enviarlo con el botón o con Enter."],
    ],
    theory: `En React los eventos se escriben en el propio JSX: \`onClick={guardar}\`. Como con \`addEventListener\`, entregas la función, no su resultado. \`onClick={guardar()}\` la ejecutaría durante el renderizado. Si necesitas pasar un dato, usa una función flecha: \`onClick={() => borrar(id)}\`.

## El campo controlado

Un campo de HTML recuerda por su cuenta lo que escribes. En un campo controlado, el estado es quien manda:

\`<input value={nombre} onChange={(e) => setNombre(e.target.value)} />\`

En cada tecla ocurre un ciclo corto: el evento trae el texto nuevo, se actualiza el estado y React dibuja el campo con ese valor. Parece un rodeo, pero gana mucho: puedes contar caracteres, habilitar un botón o filtrar una lista mientras la persona escribe, porque el dato siempre está disponible.

Si pones \`value\` sin \`onChange\`, el campo queda bloqueado. Y si el estado empieza en \`undefined\`, React avisa que el campo pasó de no controlado a controlado: usa \`""\` como valor inicial. En las casillas se usa \`checked\` y \`e.target.checked\`.

## Varios campos

Con cinco campos no hacen falta cinco estados. Guarda un objeto y usa el \`name\` de cada campo para saber cuál cambió: \`setDatos({ ...datos, [e.target.name]: e.target.value })\`. Los corchetes toman el nombre de la propiedad desde la variable.

## Enviar

Escucha \`onSubmit\` en el formulario y empieza con \`e.preventDefault()\`. Valida, guarda los errores en otro estado y detén el envío si hay alguno. Muestra cada mensaje junto a su campo, conectado con \`aria-describedby\`. Mientras se envía, desactiva el botón para evitar dobles registros.`,
    example: `import { useState } from "react";

export default function Registro() {
  const [datos, setDatos] = useState({ nombre: "", correo: "" });
  const [errores, setErrores] = useState({});

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  }

  function enviar(e) {
    e.preventDefault();
    const nuevos = {};
    if (datos.nombre.trim() === "") nuevos.nombre = "Escribe tu nombre.";
    if (!datos.correo.includes("@")) nuevos.correo = "El correo debe tener una @.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length === 0) console.log("Enviar", datos);
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="nombre">Nombre</label>
      <input
        id="nombre"
        name="nombre"
        value={datos.nombre}
        onChange={cambiar}
        aria-describedby="error-nombre"
      />
      <p id="error-nombre">{errores.nombre}</p>

      <label htmlFor="correo">Correo</label>
      <input
        id="correo"
        name="correo"
        value={datos.correo}
        onChange={cambiar}
        aria-describedby="error-correo"
      />
      <p id="error-correo">{errores.correo}</p>

      <button type="submit">Registrarme</button>
    </form>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Eventos y formularios controlados",
    slides: [
      {
        title: "Entregar la función",
        code: {
          language: "jsx",
          source: `<button onClick={guardar}>Bien</button>
<button onClick={guardar()}>Se ejecuta al dibujar</button>
<button onClick={() => borrar(3)}>Con un dato</button>`,
        },
      },
      {
        title: "El estado manda",
        code: {
          language: "jsx",
          source: `const [nombre, setNombre] = useState("");

<input
  value={nombre}
  onChange={(e) => setNombre(e.target.value)}
/>`,
        },
      },
      {
        title: "El ciclo de cada tecla",
        diagram: {
          kind: "flujo",
          steps: [
            "Escribes una letra",
            "onChange",
            "setNombre",
            "Nuevo renderizado",
            "El campo muestra nombre",
          ],
        },
      },
      {
        title: "¿Qué ganas?",
        points: [
          "Contador de caracteres en vivo.",
          "Botón activo solo cuando está completo.",
          "Lista que se filtra mientras escribes.",
        ],
        note: "El dato siempre está a mano, sin buscarlo en la página.",
      },
      {
        title: "Varios campos, un objeto",
        code: {
          language: "jsx",
          source: `const [datos, setDatos] = useState({ nombre: "", correo: "" });

function cambiar(e) {
  setDatos({ ...datos, [e.target.name]: e.target.value });
}`,
        },
        note: "name del campo y clave del objeto deben coincidir.",
      },
      {
        title: "Problemas típicos",
        diagram: {
          kind: "tabla",
          headers: ["Síntoma", "Causa"],
          rows: [
            ["No puedo escribir", "Hay `value` sin `onChange`"],
            ['Aviso "uncontrolled to controlled"', "El estado empezó en undefined"],
            ["La página se recarga", "Falta `preventDefault`"],
            ["La casilla no cambia", "Usaste `value` y no `checked`"],
          ],
        },
      },
      {
        title: "Enviar",
        diagram: {
          kind: "flujo",
          steps: ["onSubmit", "preventDefault", "Validar", "¿Errores? Mostrarlos", "Si no, enviar"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "value más onChange: campo controlado.",
          "Un objeto para todo el formulario.",
          "onSubmit en form, no onClick en el botón.",
        ],
      },
    ],
    activity: {
      title: "Formulario de reserva",
      instructions: `Crea un formulario para reservar un puesto: nombre, correo, cantidad de personas, turno y aceptación de condiciones.

- Un solo objeto de estado y una sola función \`cambiar\` que también maneje la casilla.
- Un resumen en vivo: "Ana reserva para 3 personas en la noche".
- Errores junto a cada campo al enviar.
- El botón cambia a "Reservando…" y se desactiva durante dos segundos; puedes simularlo con \`setTimeout\`.

Pruébalo con Enter y con doble clic rápido en el botón. ¿Se registró dos veces?`,
    },
    questions: [
      opcion(
        "Un campo no deja escribir nada. ¿Qué le falta?",
        "onChange que actualice el estado",
        ["Un placeholder", "Un label", "Un id distinto"],
        "Con value fijo y sin onChange, React siempre vuelve a dibujar el mismo valor.",
      ),
      opcion(
        "¿Cómo pasas un id a la función borrar en un clic?",
        "`onClick={() => borrar(id)}`",
        ["`onClick={borrar(id)}`", '`onClick="borrar(id)"`', "`onClick={borrar, id}`"],
        "borrar(id) sin la flecha se ejecutaría durante el renderizado.",
      ),
      opcion(
        "¿Qué hace `[e.target.name]` en el objeto?",
        "Usa el valor de name como clave",
        ["Crea un array", "Convierte el texto en número", "Borra la propiedad"],
        "Es una propiedad calculada: permite una sola función para todos los campos.",
      ),
      opcion(
        "¿Qué valor inicial conviene para un campo de texto controlado?",
        '`""`',
        ["`undefined`", "`null`", "`0`"],
        "Con undefined React considera que el campo no está controlado y luego avisa del cambio.",
      ),
      vf(
        "En una casilla de verificación se lee e.target.checked.",
        true,
        "value de una casilla no indica si está marcada; checked sí.",
      ),
    ],
    resources: [
      ["React: responder a eventos", "https://es.react.dev/learn/responding-to-events"],
      [
        "React: reaccionar a la entrada con el estado",
        "https://es.react.dev/learn/reacting-to-input-with-state",
      ],
    ],
  }),

  "Listas y claves": clase({
    description:
      "Conviertes un array en elementos de la interfaz y ayudas a React a seguir cada uno cuando la lista cambia.",
    objectives: [
      "Dibujar una lista con map",
      "Elegir una key estable y única",
      "Predecir los errores de usar el índice como key",
      "Filtrar, ordenar y mostrar el caso vacío",
    ],
    topics: ["map en JSX", "La prop key", "Filtrar y ordenar sin modificar", "Lista vacía"],
    concepts: [
      [
        "key",
        "Identificador que le dice a React qué elemento es cada uno entre una actualización y otra.",
      ],
      [
        "Identificador estable",
        "Valor que acompaña siempre al mismo dato, como el id de la base de datos.",
      ],
      ["Estado derivado", "Resultado que se calcula desde el estado, como la lista ya filtrada."],
      ["Estado vacío", "Lo que se muestra cuando no hay elementos."],
    ],
    theory: `Los datos suelen llegar como un array de objetos. Para mostrarlos usas \`map\`, que transforma cada objeto en un elemento de JSX: \`{cursos.map((c) => <li key={c.id}>{c.titulo}</li>)}\`.

## Por qué hace falta key

Cuando la lista cambia, React necesita saber quién es quién. Imagina una fila de personas: si alguien sale del medio, ¿cambiaron de nombre todos los que venían detrás o simplemente se fue uno? Con \`key\`, React identifica a cada elemento, conserva lo que tenía y mueve solo lo necesario.

Una buena \`key\` es única entre hermanos y no cambia. El \`id\` de los datos es ideal. Si creas elementos en el navegador, genera el id al crearlos, por ejemplo con \`crypto.randomUUID()\`, y guárdalo con el dato. No lo generes dentro de \`map\`: sería distinto en cada renderizado y React recrearía toda la lista.

## El problema del índice

Usar la posición como \`key\` funciona mientras la lista no cambie de orden. Si agregas un elemento al principio, el que era 0 ahora es 1. React cree que son los mismos de antes con otros textos, y lo que se había escrito en un campo aparece en la fila equivocada.

La \`key\` va en el elemento que devuelve \`map\`, no más adentro. No llega como prop: si el componente necesita el id, pásalo aparte.

## Filtrar, ordenar y vacío

Guarda la lista completa y el texto buscado; calcula la lista visible en cada renderizado. \`sort\` modifica el array original, así que copia antes: \`[...cursos].sort(...)\`, o usa \`toSorted\`.

Piensa siempre en la lista sin resultados. Un espacio en blanco parece un error; "No hay cursos con ese nombre" explica qué pasó.`,
    example: `import { useState } from "react";

const cursos = [
  { id: "html", titulo: "HTML desde cero", horas: 12 },
  { id: "js", titulo: "JavaScript desde cero", horas: 24 },
  { id: "react", titulo: "React", horas: 20 },
];

export default function Catalogo() {
  const [busqueda, setBusqueda] = useState("");

  const visibles = cursos
    .filter((c) => c.titulo.toLowerCase().includes(busqueda.toLowerCase()))
    .sort((a, b) => a.horas - b.horas); // filter ya creó una copia

  return (
    <section>
      <label htmlFor="buscar">Buscar curso</label>
      <input
        id="buscar"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      {visibles.length === 0 ? (
        <p>No hay cursos que coincidan con "{busqueda}".</p>
      ) : (
        <ul>
          {visibles.map((c) => (
            <li key={c.id}>
              {c.titulo}, {c.horas} horas
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Listas y claves",
    slides: [
      {
        title: "De datos a elementos",
        code: { language: "jsx", source: "{cursos.map((c) => <li key={c.id}>{c.titulo}</li>)}" },
        diagram: {
          kind: "flujo",
          steps: ["Array de objetos", "map", "Array de `<li>`", "Lista en pantalla"],
        },
      },
      {
        title: "¿Quién es quién?",
        points: [
          "Sale un elemento del medio de la lista.",
          "¿Cambiaron todos los siguientes o se fue uno?",
          "`key` responde esa pregunta.",
        ],
      },
      {
        title: "Una buena key",
        diagram: {
          kind: "tabla",
          headers: ["key", "¿Sirve?", "Motivo"],
          rows: [
            ["`curso.id`", "Sí", "Única y estable"],
            ["`indice`", "Solo si nunca cambia el orden", "Se desplaza"],
            ["`Math.random()`", "No", "Distinta en cada renderizado"],
          ],
        },
      },
      {
        title: "Qué falla con el índice",
        diagram: {
          kind: "tabla",
          headers: ["Antes", 'Agregas "Ana" al inicio'],
          rows: [
            ['0: Luis, con nota "8"', '0: Ana, con nota "8"'],
            ["1: Marta", "1: Luis"],
          ],
        },
        note: "Lo escrito se quedó en la posición 0 y ahora aparece junto a otra persona.",
      },
      {
        title: "Dónde va la key",
        points: ["En el elemento que devuelve map.", "No llega como prop al componente."],
        code: {
          language: "jsx",
          source: `{cursos.map((c) => (
  <Tarjeta key={c.id} titulo={c.titulo} />
))}`,
        },
      },
      {
        title: "Filtra sin perder la lista",
        code: {
          language: "jsx",
          source: `const [busqueda, setBusqueda] = useState("");
const visibles = cursos.filter((c) =>
  c.titulo.toLowerCase().includes(busqueda.toLowerCase()),
);`,
        },
        note: "Guarda la búsqueda, no la lista filtrada.",
      },
      {
        title: "sort modifica el original",
        code: {
          language: "jsx",
          source: `cursos.sort(porHoras);       // cambia la lista guardada
[...cursos].sort(porHoras);  // ordena una copia`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "map para dibujar, id como key.",
          "Filtrar y ordenar se calcula, no se guarda.",
          "Una lista vacía también necesita un mensaje.",
        ],
      },
    ],
    activity: {
      title: "Directorio de contactos",
      instructions: `Crea una lista de ocho contactos con id, nombre, ciudad y si es favorito.

- Búsqueda por nombre sin distinguir mayúsculas.
- Selector para ordenar por nombre o por ciudad. Para nombres con tildes usa \`localeCompare\`.
- Casilla para ver solo favoritos.
- Mensaje cuando no haya resultados.

Experimento: agrega un campo de nota en cada fila y un botón que inserte un contacto al inicio. Usa el índice como \`key\`, escribe una nota y agrega. Luego cambia a \`id\`, repite y describe la diferencia.`,
    },
    questions: [
      opcion(
        "¿Qué hace React con la prop key?",
        "Identifica cada elemento entre actualizaciones",
        ["Ordena la lista", "Cifra los datos", "Aplica un estilo"],
        "Con ella conserva y mueve elementos en lugar de recrearlos.",
      ),
      opcion(
        "¿Cuál es la mejor key para una lista de usuarios de una base de datos?",
        "usuario.id",
        ["El índice del array", "Math.random()", "usuario.nombre"],
        "El id es único y estable. Dos personas pueden llamarse igual.",
      ),
      opcion(
        "¿Cuándo es aceptable usar el índice?",
        "Cuando la lista nunca cambia de orden ni de tamaño",
        ["Siempre", "Cuando la lista es larga", "Cuando se puede filtrar"],
        "Si la posición no cambia, el índice identifica siempre al mismo elemento.",
      ),
      opcion(
        "¿Por qué copiar antes de usar sort en datos del estado?",
        "Porque sort modifica el array original",
        [
          "Porque sort no funciona con objetos",
          "Porque así ordena más rápido",
          "Porque sort borra elementos",
        ],
        "El estado no debe modificarse directamente. Se ordena una copia.",
      ),
      vf(
        "Es buena idea calcular la lista filtrada en cada renderizado en vez de guardarla en otro estado.",
        true,
        "Así siempre coincide con la lista completa y con la búsqueda actual.",
      ),
    ],
    resources: [
      ["React: renderizado de listas", "https://es.react.dev/learn/rendering-lists"],
      [
        "React: elegir la estructura del estado",
        "https://es.react.dev/learn/choosing-the-state-structure",
      ],
    ],
  }),

  "useEffect y consumo de una API": clase({
    description:
      "Traes datos de Internet y los muestras, controlando cuándo se piden y qué pasa si la búsqueda cambia a mitad de camino.",
    objectives: [
      "Explicar para qué existe useEffect",
      "Escribir la lista de dependencias correcta",
      "Pedir datos con fetch y async/await",
      "Descartar respuestas que ya no sirven",
    ],
    topics: [
      "Efectos y dependencias",
      "fetch y JSON",
      "Función de limpieza",
      "Respuestas que llegan tarde",
    ],
    concepts: [
      [
        "API",
        "Conjunto de direcciones que un servidor ofrece para entregar o recibir datos, normalmente en JSON.",
      ],
      [
        "Efecto",
        "Código que sincroniza el componente con algo externo: la red, un temporizador, el título de la pestaña.",
      ],
      [
        "Dependencias",
        "Lista de valores que, al cambiar, hacen que el efecto se ejecute otra vez.",
      ],
      [
        "Función de limpieza",
        "Función que devuelve un efecto y se ejecuta antes de repetirlo o al desmontar el componente.",
      ],
    ],
    theory: `Un componente debe calcular su JSX y nada más. Pedir datos a un servidor, en cambio, es interactuar con el exterior. Si escribieras \`fetch\` directamente en el cuerpo, se pediría en cada renderizado; la respuesta cambia el estado, eso provoca otro renderizado y otra petición: un ciclo sin fin.

\`useEffect\` ejecuta código después de dibujar, y solo cuando hace falta.

## Dependencias

- \`useEffect(fn, [])\`: al mostrarse por primera vez.
- \`useEffect(fn, [id])\`: al inicio y cada vez que cambia \`id\`.
- \`useEffect(fn)\` sin lista: después de cada renderizado, casi nunca lo que quieres.

Incluye todo valor del componente que uses dentro. Si lo omites, el efecto trabajará con un dato viejo. El linter del proyecto te avisa.

En desarrollo, el modo estricto ejecuta los efectos dos veces a propósito para descubrir limpiezas olvidadas. Ver dos peticiones no es un error de tu código.

## Pedir datos

\`fetch\` devuelve una promesa: un resultado que llegará después. Con \`await\` esperas la respuesta y luego su contenido con \`.json()\`. La función del efecto no puede ser \`async\`, por eso se crea otra adentro y se llama.

## La carrera de respuestas

La persona busca "ri" y enseguida "rick". Salen dos peticiones y nada garantiza que vuelvan en orden. Si la de "ri" llega última, pisa el resultado correcto. La función de limpieza lo resuelve: marca la petición anterior como cancelada y su respuesta se ignora.

## Cuándo no usar un efecto

Si algo ocurre por un clic, va en el manejador del clic. Si se puede calcular, calcúlalo. En proyectos grandes se usan bibliotecas como TanStack Query, que ya resuelven caché y repeticiones; entender el mecanismo te permitirá usarlas bien.`,
    example: `import { useEffect, useState } from "react";

export default function Personajes({ nombre }) {
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    let cancelado = false;

    async function cargar() {
      const url =
        "https://rickandmortyapi.com/api/character/?name=" +
        encodeURIComponent(nombre);
      const respuesta = await fetch(url);
      const datos = await respuesta.json();
      if (!cancelado) setPersonajes(datos.results ?? []);
    }

    cargar();

    return () => {
      cancelado = true; // ignora la respuesta anterior
    };
  }, [nombre]);

  return (
    <ul>
      {personajes.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "useEffect y consumo de una API",
    slides: [
      {
        title: "Hablar con el exterior",
        points: [
          "Un componente calcula JSX.",
          "Pedir datos, usar un temporizador o cambiar el título es otra cosa.",
          "Para eso existe `useEffect`.",
        ],
      },
      {
        title: "El ciclo sin fin",
        diagram: {
          kind: "flujo",
          steps: ["Renderiza", "fetch", "setDatos", "Renderiza otra vez", "fetch otra vez…"],
        },
        note: "Pasa cuando pides datos en el cuerpo del componente.",
      },
      {
        title: "¿Cuándo se ejecuta?",
        diagram: {
          kind: "tabla",
          headers: ["Escribes", "Se ejecuta"],
          rows: [
            ["`useEffect(fn, [])`", "Al aparecer"],
            ["`useEffect(fn, [id])`", "Al aparecer y cuando cambia id"],
            ["`useEffect(fn)`", "Después de cada renderizado"],
          ],
        },
      },
      {
        title: "Pedir datos",
        code: {
          language: "jsx",
          source: `useEffect(() => {
  async function cargar() {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    setPersonajes(datos.results);
  }
  cargar();
}, [url]);`,
        },
        note: "El efecto no puede ser async; por eso la función va adentro.",
      },
      {
        title: "Respuestas que llegan tarde",
        diagram: {
          kind: "tabla",
          headers: ["Tiempo", "Qué pasa"],
          rows: [
            ["1", 'Buscas "ri"'],
            ["2", 'Buscas "rick"'],
            ["3", 'Llega la respuesta de "rick"'],
            ["4", 'Llega la de "ri" y la reemplaza'],
          ],
        },
      },
      {
        title: "Limpiar",
        code: {
          language: "jsx",
          source: `useEffect(() => {
  let cancelado = false;
  cargar(nombre).then((datos) => {
    if (!cancelado) setPersonajes(datos);
  });
  return () => { cancelado = true; };
}, [nombre]);`,
        },
      },
      {
        title: "¿De verdad necesitas un efecto?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Sí",
              items: [
                "Datos al mostrar la pantalla",
                "Un temporizador",
                "Escuchar el tamaño de la ventana",
              ],
            },
            {
              title: "No",
              items: ["Guardar al hacer clic", "Calcular un total", "Filtrar una lista"],
            },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un efecto sincroniza con algo externo.",
          "Las dependencias son todo lo que usas adentro.",
          "Limpia para ignorar respuestas viejas.",
        ],
      },
    ],
    activity: {
      title: "Buscador con API pública",
      instructions: `Usa la API de Rick and Morty, que no pide registro.

- Abre \`https://rickandmortyapi.com/api/character/?name=rick\` en el navegador y ubica en el JSON el nombre, la imagen y el estado.
- Crea un campo de búsqueda y muestra los resultados con imagen y \`alt\`.
- Agrega la función de limpieza.
- En la pestaña Red, activa una conexión lenta y escribe rápido. Compara el resultado con la limpieza y sin ella.

Opcional: espera 400 ms después de la última tecla antes de pedir, con \`setTimeout\` y \`clearTimeout\` en la limpieza.`,
    },
    questions: [
      opcion(
        "¿Cuándo se ejecuta `useEffect(fn, [ciudad])`?",
        "Al aparecer el componente y cuando cambia ciudad",
        ["Solo una vez", "Después de cada renderizado", "Cuando se hace clic"],
        "Las dependencias indican qué cambios vuelven a disparar el efecto.",
      ),
      opcion(
        "¿Para qué sirve la función de limpieza en una búsqueda?",
        "Para ignorar la respuesta de una búsqueda anterior",
        [
          "Para borrar el campo de texto",
          "Para vaciar la caché del navegador",
          "Para pedir los datos más rápido",
        ],
        "Las respuestas pueden llegar en desorden; la limpieza descarta la que ya no corresponde.",
      ),
      opcion(
        "Tu componente pide datos sin parar. ¿Qué causa es probable?",
        "Se llama a fetch en el cuerpo del componente o falta la lista de dependencias",
        ["La API está caída", "Falta la prop key", "El JSON es muy grande"],
        "Cada respuesta cambia el estado, provoca otro renderizado y otra petición.",
      ),
      vf(
        "Guardar un formulario al hacer clic en un botón debe hacerse con useEffect.",
        false,
        "Lo provoca una acción de la persona, así que va en el manejador del evento.",
      ),
      opcion(
        "En desarrollo ves dos peticiones iguales al cargar. ¿Qué explicación es correcta?",
        "El modo estricto repite los efectos para detectar errores",
        [
          "El servidor está duplicando las respuestas",
          "Hay dos navegadores abiertos",
          "fetch siempre pide dos veces",
        ],
        "Ocurre solo en desarrollo y ayuda a encontrar limpiezas olvidadas.",
      ),
    ],
    resources: [
      ["React: sincronizar con efectos", "https://es.react.dev/learn/synchronizing-with-effects"],
      [
        "React: quizá no necesites un efecto",
        "https://es.react.dev/learn/you-might-not-need-an-effect",
      ],
      ["API de Rick and Morty: documentación", "https://rickandmortyapi.com/documentation"],
    ],
  }),

  "Estados de carga y error": clase({
    description:
      "Diseñas lo que se ve mientras llegan los datos, cuando fallan y cuando no hay ninguno.",
    objectives: [
      "Reconocer los cuatro estados de una pantalla con datos",
      "Detectar errores de red y respuestas con código de error",
      "Representar el proceso con un solo estado",
      "Ofrecer una salida cuando algo falla",
    ],
    topics: [
      "Carga, éxito, vacío y error",
      "try, catch y respuesta.ok",
      "Un estado para todo el proceso",
      "Mensajes y botón de reintento",
    ],
    concepts: [
      [
        "respuesta.ok",
        "Propiedad de fetch que es verdadera cuando el código de estado está entre 200 y 299.",
      ],
      ["try...catch", "Estructura que intenta ejecutar un código y atrapa el error si falla."],
      [
        "Estado imposible",
        "Combinación contradictoria, como estar cargando y mostrar un error a la vez.",
      ],
      [
        'role="status"',
        "Atributo que hace que un lector de pantalla anuncie un cambio sin mover el foco.",
      ],
    ],
    theory: `En tu computador, con buena conexión, los datos llegan al instante. En un bus con señal débil pueden tardar ocho segundos o no llegar. Si tu pantalla solo contempla el éxito, esa persona ve un espacio en blanco y no sabe si esperar o irse.

## Cuatro situaciones

Toda pantalla que pide datos puede estar cargando, con datos, vacía o con error. Vacío y error no son lo mismo: "no hay resultados para tu búsqueda" invita a buscar otra cosa; "no pudimos conectarnos" invita a reintentar.

## fetch no falla cuando crees

\`fetch\` solo lanza un error si no hubo respuesta, por ejemplo sin conexión. Un 404 o un 500 son respuestas, así que no llegan al \`catch\`. Debes revisar \`respuesta.ok\` y lanzar tú el error. Conoce también la API que usas: la de Rick and Morty responde 404 cuando no encuentra personajes, y eso para ti es "vacío", no un fallo.

## Un solo estado

Con tres booleanos sueltos, \`cargando\`, \`error\` y \`listo\`, aparecen combinaciones absurdas, como cargando y con error al mismo tiempo. Es más seguro guardar una sola palabra: \`"cargando"\`, \`"listo"\` o \`"error"\`. Las contradicciones dejan de ser posibles.

## Mensajes útiles

"Error 500" no ayuda. "No pudimos cargar los personajes. Revisa tu conexión e inténtalo de nuevo", con un botón Reintentar, sí. Guarda el detalle técnico en la consola para ti, no lo muestres.

Para la carga, un texto con \`role="status"\` se anuncia a quien usa lector de pantalla. Si puedes, reserva el espacio de los resultados con siluetas grises, de modo que la página no salte al llegar los datos.`,
    example: `import { useEffect, useState } from "react";

export default function Personajes({ nombre }) {
  const [estado, setEstado] = useState("cargando");
  const [personajes, setPersonajes] = useState([]);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelado = false;
    setEstado("cargando");

    async function cargar() {
      try {
        const r = await fetch(
          \`https://rickandmortyapi.com/api/character/?name=\${encodeURIComponent(nombre)}\`,
        );
        if (r.status !== 404 && !r.ok) throw new Error(\`Código \${r.status}\`);
        const datos = r.status === 404 ? { results: [] } : await r.json();
        if (cancelado) return;
        setPersonajes(datos.results);
        setEstado("listo");
      } catch (error) {
        console.error(error);
        if (!cancelado) setEstado("error");
      }
    }

    cargar();
    return () => {
      cancelado = true;
    };
  }, [nombre, intento]);

  if (estado === "cargando") return <p role="status">Buscando personajes…</p>;
  if (estado === "error")
    return (
      <div role="alert">
        <p>No pudimos cargar los personajes. Revisa tu conexión.</p>
        <button onClick={() => setIntento(intento + 1)}>Reintentar</button>
      </div>
    );
  if (personajes.length === 0) return <p>Nadie se llama "{nombre}".</p>;
  return (
    <ul>
      {personajes.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Estados de carga y error",
    slides: [
      {
        title: "No todos tienen tu conexión",
        points: [
          "En tu equipo: 100 milisegundos.",
          "En un bus con mala señal: 8 segundos, o nunca.",
        ],
        note: "Una pantalla en blanco parece dañada.",
      },
      {
        title: "Cuatro pantallas, no una",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Cargando", items: ['"Buscando…"'] },
            { title: "Con datos", items: ["La lista"] },
            { title: "Vacío", items: ['"No hay resultados. Prueba otro nombre"'] },
            { title: "Error", items: ['"No pudimos conectarnos"', "Botón Reintentar"] },
          ],
        },
      },
      {
        title: "fetch y los errores",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "¿Entra al catch?"],
          rows: [
            ["Sin conexión", "Sí"],
            ["Respuesta 404", "No"],
            ["Respuesta 500", "No"],
          ],
        },
        note: "Un 500 es una respuesta. Revisa respuesta.ok.",
      },
      {
        title: "Lanza el error tú",
        code: {
          language: "jsx",
          source: `try {
  const r = await fetch(url);
  if (!r.ok) throw new Error(\`Código \${r.status}\`);
  setDatos(await r.json());
  setEstado("listo");
} catch (error) {
  setEstado("error");
}`,
        },
      },
      {
        title: "Un estado, cero contradicciones",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Tres booleanos", items: ["cargando: true", "error: true", "¿Qué muestro?"] },
            { title: "Una palabra", items: ['"cargando"', '"listo"', '"error"'] },
          ],
        },
      },
      {
        title: "Los mensajes también son diseño",
        diagram: {
          kind: "tabla",
          headers: ["Evita", "Prefiere"],
          rows: [
            ['"Error 500"', '"No pudimos cargar los datos"'],
            ['"Fetch failed"', '"Revisa tu conexión e inténtalo de nuevo"'],
            ["Nada en pantalla", "Un botón Reintentar"],
          ],
        },
      },
      {
        title: "Prueba lo que casi nunca ves",
        diagram: {
          kind: "flujo",
          steps: ["F12, Red", "Elige conexión lenta", "Elige Sin conexión", "Revisa cada pantalla"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Carga, datos, vacío y error: siempre los cuatro.",
          "respuesta.ok, porque fetch no juzga el código.",
          "Todo error necesita una salida.",
        ],
      },
    ],
    activity: {
      title: "Las cuatro pantallas",
      instructions: `Toma tu buscador y completa sus estados.

- Usa una sola variable \`estado\`.
- Muestra un texto distinto para vacío y para error.
- Agrega el botón Reintentar.
- Distingue el 404 de "sin resultados" de los demás códigos.

Provoca cada situación desde la pestaña Red y guarda cuatro capturas. Escribe mal la dirección de la API y comprueba que aparece el error y no la pantalla vacía. Pide a alguien que lea tus mensajes y te diga qué haría en cada caso.`,
    },
    questions: [
      opcion(
        "El servidor responde 500. ¿Qué hace fetch?",
        "Entrega la respuesta sin lanzar un error",
        ["Lanza un error y entra al catch", "Reintenta tres veces", "Devuelve null"],
        "Solo falla cuando no hay respuesta. El código de estado lo revisas tú con ok.",
      ),
      opcion(
        "La búsqueda funcionó, pero no hay coincidencias. ¿Qué muestras?",
        'Un mensaje de "sin resultados" que sugiera otra búsqueda',
        ['"Ocurrió un error"', "La pantalla en blanco", "El indicador de carga"],
        "No falló nada. La persona necesita saber que puede probar con otro texto.",
      ),
      opcion(
        "¿Qué ventaja tiene una sola variable estado frente a tres booleanos?",
        "Evita combinaciones contradictorias",
        [
          "Ocupa menos memoria en el servidor",
          "Hace innecesario useEffect",
          "Muestra los datos más rápido",
        ],
        "Con una palabra no se puede estar cargando y con error al mismo tiempo.",
      ),
      opcion(
        "¿Cuál mensaje de error es más útil?",
        "No pudimos cargar tus pedidos. Revisa tu conexión y reintenta",
        ["TypeError: Failed to fetch", "Error desconocido", "Código 503"],
        "Dice qué pasó y qué puede hacer la persona.",
      ),
      vf(
        "Conviene probar la aplicación con una conexión lenta simulada.",
        true,
        "Las herramientas del navegador permiten ver los estados que en tu equipo pasan inadvertidos.",
      ),
    ],
    resources: [
      ["MDN: usar Fetch", "https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch"],
      ["React: referencia de useEffect", "https://es.react.dev/reference/react/useEffect"],
    ],
  }),

  "Navegación entre páginas con React Router": clase({
    description:
      "Agregas varias páginas a tu aplicación, cada una con su dirección, y completas el buscador del proyecto con su página de detalle.",
    objectives: [
      "Explicar qué es una aplicación de una sola página",
      "Definir rutas fijas y con parámetros",
      "Navegar con Link, NavLink y useNavigate",
      "Guardar la búsqueda en la URL",
    ],
    topics: [
      "BrowserRouter, Routes y Route",
      "Link y NavLink",
      "Parámetros con useParams",
      "Búsqueda en la URL y página 404",
    ],
    concepts: [
      [
        "Aplicación de una sola página",
        "Sitio que carga un HTML y cambia el contenido con JavaScript, sin recargar.",
      ],
      ["Ruta", "Relación entre una dirección y el componente que se muestra."],
      [
        "Parámetro de ruta",
        "Parte variable de una dirección. En `/personaje/:id`, `id` puede ser 1, 2 o 300.",
      ],
      ["Parámetros de búsqueda", "Datos después de `?` en la URL, como `?q=rick`."],
    ],
    theory: `Tu aplicación tiene un solo \`index.html\`. Si una persona comparte el enlace de un personaje o presiona Atrás, espera que funcione como en cualquier sitio. React Router relaciona cada dirección con un componente y maneja el historial.

## Preparar

Instala con \`npm install react-router\` y envuelve tu aplicación en \`<BrowserRouter>\` dentro de \`main.jsx\`. En tutoriales anteriores verás el paquete \`react-router-dom\`; en las versiones actuales todo se importa desde \`react-router\`.

## Definir rutas

\`<Routes>\` contiene las rutas y muestra la que coincide. \`path="/"\` es el inicio. \`path="/personaje/:id"\` acepta cualquier valor en \`id\`, que lees con \`useParams()\`. Siempre llega como texto. \`path="*"\` atrapa todo lo demás: es tu página de "no encontrada".

## Moverse

Usa \`<Link to="/personaje/1">\` en lugar de \`<a href>\`. Un enlace común recarga todo y borra el estado. \`NavLink\` además indica cuál es la página actual, útil en menús. Para navegar después de una acción, como guardar un formulario, usa \`useNavigate()\`.

Si algo lleva a otra dirección, es un enlace; si ejecuta una acción, es un botón. Respetarlo permite abrir en otra pestaña y usar el teclado.

## La URL también guarda estado

Si la búsqueda vive solo en \`useState\`, al volver desde el detalle se pierde. Con \`useSearchParams\` queda en la dirección, \`/?q=rick\`: se puede compartir, recargar y recuperar con Atrás.

## Al publicar

Si alguien entra directo a \`/personaje/1\`, el servidor busca ese archivo y no existe. Hay que configurarlo para que entregue \`index.html\` en todas las rutas. En Vercel se hace con una regla \`rewrites\` en \`vercel.json\`.`,
    example: `// src/main.jsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

// src/App.jsx
import { Link, Route, Routes, useParams, useSearchParams } from "react-router";

function Inicio() {
  const [parametros, setParametros] = useSearchParams();
  const q = parametros.get("q") ?? "";
  return (
    <>
      <label htmlFor="q">Buscar</label>
      <input
        id="q"
        value={q}
        onChange={(e) => setParametros({ q: e.target.value }, { replace: true })}
      />
      <Link to="/personaje/1">Ver el personaje 1</Link>
    </>
  );
}

function Detalle() {
  const { id } = useParams(); // siempre es texto
  return <h1>Personaje {id}</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/personaje/:id" element={<Detalle />} />
      <Route path="*" element={<h1>Página no encontrada</h1>} />
    </Routes>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Navegación con React Router",
    slides: [
      {
        title: "Un HTML, muchas direcciones",
        diagram: {
          kind: "flujo",
          steps: [
            "Clic en Link",
            "Cambia la URL",
            "Router busca la ruta",
            "Muestra otro componente",
          ],
        },
        note: "No hay recarga: el estado de la aplicación se conserva.",
      },
      {
        title: "Definir rutas",
        code: {
          language: "jsx",
          source: `<Routes>
  <Route path="/" element={<Inicio />} />
  <Route path="/personaje/:id" element={<Detalle />} />
  <Route path="*" element={<NoEncontrada />} />
</Routes>`,
        },
      },
      {
        title: "La parte variable",
        code: {
          language: "jsx",
          source: `// URL: /personaje/42
const { id } = useParams();
id;         // "42" (texto)
Number(id); // 42`,
        },
      },
      {
        title: "Link en vez de a",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "`<a href>`",
              items: ["Recarga la página", "Pierde el estado", "Bien para otros sitios"],
            },
            {
              title: "`<Link to>`",
              items: ["Cambia sin recargar", "Conserva el estado", "Para rutas internas"],
            },
          ],
        },
      },
      {
        title: "¿Enlace o botón?",
        diagram: {
          kind: "tabla",
          headers: ["Si…", "Usa"],
          rows: [
            ["Lleva a otra dirección", "`Link`"],
            ["Marca la página actual en un menú", "`NavLink`"],
            ["Ejecuta una acción", "`button`"],
            ["Navega después de guardar", "`useNavigate`"],
          ],
        },
      },
      {
        title: "La búsqueda en la URL",
        points: ["Se puede compartir.", "Sobrevive a recargar y a Atrás."],
        code: {
          language: "jsx",
          source: `const [parametros, setParametros] = useSearchParams();
const q = parametros.get("q") ?? "";
// /?q=rick`,
        },
      },
      {
        title: "Funciona aquí, falla publicado",
        code: {
          language: "json",
          source: `{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}`,
        },
        note: "vercel.json: el servidor entrega index.html para cualquier ruta y Router decide qué mostrar.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una ruta une dirección y componente.",
          "Link para moverse, useParams para leer.",
          "Lo que quieras compartir, ponlo en la URL.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: buscador con detalle",
      instructions: `Completa el proyecto del curso.

- Inicio con buscador, resultados y sus cuatro estados. La búsqueda queda en la URL.
- Cada resultado enlaza a \`/personaje/:id\`, que pide \`https://rickandmortyapi.com/api/character/1\` con el id correspondiente y tiene su propia carga y error.
- Un enlace para volver que conserve la búsqueda.
- Página 404 con enlace al inicio.

Comprueba: recargar en el detalle, usar Atrás, entrar a \`/personaje/999999\` y recorrer todo con el teclado. Publica el proyecto y prueba esas mismas direcciones.`,
    },
    questions: [
      opcion(
        "¿Por qué usar Link y no `<a href>` para una ruta interna?",
        "Porque cambia de página sin recargar ni perder el estado",
        [
          "Porque a no funciona en React",
          "Porque Link carga más rápido las imágenes",
          "Porque a no es accesible",
        ],
        "a sigue siendo correcto para sitios externos.",
      ),
      opcion(
        "Con la ruta `/curso/:slug` y la URL `/curso/react`, ¿qué devuelve useParams?",
        '`{ slug: "react" }`',
        ['`{ curso: "react" }`', '`"react"`', '`["curso", "react"]`'],
        "El nombre después de los dos puntos es la clave del objeto.",
      ),
      opcion(
        "¿Para qué sirve la ruta `*`?",
        "Para mostrar algo cuando ninguna otra coincide",
        ["Para multiplicar parámetros", "Para proteger con contraseña", "Para la página de inicio"],
        'Es el lugar de la página "no encontrada".',
      ),
      opcion(
        "Quieres que alguien pueda compartir el resultado de una búsqueda. ¿Dónde guardas el texto?",
        "En los parámetros de búsqueda de la URL",
        ["Solo en useState", "En una prop", "En la consola"],
        "La dirección contiene todo lo necesario para reproducir la pantalla.",
      ),
      vf(
        "Al publicar, el servidor debe entregar index.html también para rutas como /personaje/1.",
        true,
        "Ese archivo no existe en el servidor; React Router necesita cargar primero la aplicación.",
      ),
    ],
    resources: [
      [
        "React Router: instalación en modo declarativo",
        "https://reactrouter.com/start/declarative/installation",
      ],
      ["React Router: rutas", "https://reactrouter.com/start/declarative/routing"],
    ],
  }),
};

export default content;
