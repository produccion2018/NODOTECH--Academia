import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Pensar en componentes": clase({
    description:
      "Miras una pantalla y la divides en piezas con un solo trabajo antes de escribir código.",
    durationMinutes: 35,
    objectives: [
      "Dividir una interfaz en componentes",
      "Decidir qué pieza merece ser independiente",
      "Construir una versión sin interacción",
    ],
    topics: [
      "Dividir la pantalla",
      "Una responsabilidad",
      "Árbol de componentes",
      "Versión estática",
    ],
    concepts: [
      ["Componente", "Función que devuelve una parte de la interfaz."],
      ["Árbol de componentes", "Dibujo de qué componente contiene a cuál."],
      ["Responsabilidad única", "Idea de que cada pieza haga una sola cosa."],
      ["children", "Contenido que se escribe entre la apertura y el cierre de un componente."],
    ],
    theory: `Mira la página de un curso. ¿Qué se repite? Las tarjetas. ¿Qué podrías mover sin tocar lo demás? El buscador. Acabas de encontrar componentes.

## Dividir

Imprime la pantalla, o dibújala, y encierra cada parte en un recuadro. Ponle un nombre según lo que **es**: \`TarjetaCurso\`, no \`CajaAzul\`. Luego escribe el árbol: quién contiene a quién.

Una pieza merece ser componente si se repite, si tiene un trabajo claro o si el archivo ya no se entiende. No dividas por deporte: un componente por cada etiqueta obliga a saltar entre veinte archivos.

## Reglas

El nombre empieza en **mayúscula**. Si escribes \`<tarjeta />\`, React cree que es una etiqueta HTML. Decláralos en el nivel superior del archivo, nunca dentro de otro componente: se crearían de nuevo en cada dibujo y perderían lo escrito en sus campos.

Un componente debe ser **puro** al dibujar: con los mismos datos, el mismo resultado. No modifica variables de afuera mientras se dibuja.

## Componer

Con \`children\` creas marcos reutilizables: un \`Panel\` que pone borde y título, y recibe cualquier contenido. Es más flexible que un componente con quince opciones.

## Primero quieto

Construye una versión estática con datos inventados en un array. Comprueba que se vea bien con cero, uno y cien elementos, y con un título larguísimo. Solo después agrega estado y eventos.

Ese orden evita mezclar dos problemas: cómo se ve y cómo reacciona.`,
    example: `const cursos = [
  { id: 1, titulo: "HTML desde cero", horas: 5 },
  { id: 2, titulo: "Excel básico", horas: 4 },
];

function Panel({ titulo, children }) {
  return (
    <section className="panel">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

function TarjetaCurso({ curso }) {
  return (
    <article>
      <h3>{curso.titulo}</h3>
      <p>{curso.horas} horas</p>
    </article>
  );
}

export default function PaginaCursos() {
  return (
    <Panel titulo="Cursos gratuitos">
      {cursos.map((curso) => (
        <TarjetaCurso key={curso.id} curso={curso} />
      ))}
    </Panel>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Pensar en componentes",
    slides: [
      {
        title: "Primero el lápiz",
        diagram: {
          kind: "flujo",
          steps: ["Mira la pantalla", "Encierra partes", "Ponles nombre", "Dibuja el árbol"],
        },
      },
      {
        title: "El árbol",
        code: {
          language: "text",
          source: `PaginaCursos
├── Buscador
└── Panel
    ├── TarjetaCurso
    ├── TarjetaCurso
    └── TarjetaCurso`,
        },
      },
      {
        title: "Nombra lo que es",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Confuso", items: ["`CajaAzul`", "`Componente2`"] },
            { title: "Claro", items: ["`TarjetaCurso`", "`Buscador`"] },
          ],
        },
      },
      {
        title: "¿Lo separo?",
        diagram: {
          kind: "tabla",
          headers: ["Señal", "Decisión"],
          rows: [
            ["Se repite", "Sí"],
            ["Tiene un trabajo claro", "Sí"],
            ["Son dos líneas usadas una vez", "Todavía no"],
          ],
        },
      },
      {
        title: "Marcos con children",
        code: {
          language: "jsx",
          source: `<Panel titulo="Mis notas">
  <Tabla notas={notas} />
</Panel>`,
        },
        note: "Panel no sabe qué contiene, y por eso sirve en todas partes.",
      },
      {
        title: "Prueba con datos difíciles",
        points: ["Cero elementos.", "Cien elementos.", "Un título de tres líneas."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Mayúscula y nombre claro.",
          "Una responsabilidad por pieza.",
          "Primero quieto, luego interactivo.",
        ],
      },
    ],
    activity: {
      title: "Desarma una pantalla",
      instructions: `Elige una aplicación que uses y toma una captura.

- Encierra y nombra al menos ocho componentes.
- Dibuja el árbol y marca cuáles se repiten.
- Construye la versión estática de una sección con tres componentes y un marco que use \`children\`.
- Muéstrala con cero, dos y treinta elementos.

Entrega el dibujo, el código y un caso en que decidiste no separar, con la razón.`,
    },
    questions: [
      opcion(
        "¿Por qué `<tarjeta />` no dibuja tu componente?",
        "Porque en minúscula React lo trata como etiqueta HTML",
        ["Porque falta un punto", "Porque necesita children", "Porque es muy corto"],
        "Los componentes empiezan en mayúscula.",
      ),
      opcion(
        "¿Cuál es una buena razón para separar un componente?",
        "Se repite en varias partes",
        [
          "El archivo debe tener veinte componentes",
          "Para usar más nombres",
          "Porque contiene un párrafo",
        ],
        "También sirve si tiene un trabajo claro o el archivo ya no se entiende.",
      ),
      opcion(
        "¿Qué recibe `children`?",
        "Lo que escribes entre las etiquetas del componente",
        ["Los datos del servidor", "Los componentes hermanos", "El estado anterior"],
        "Permite crear marcos reutilizables.",
      ),
      opcion(
        "¿Dónde se declara un componente?",
        "En el nivel superior del archivo",
        ["Dentro de otro componente", "Dentro de un evento", "En el HTML"],
        "Dentro de otro se recrea en cada dibujo y pierde su estado.",
      ),
      vf(
        "Conviene construir primero una versión estática con datos de ejemplo.",
        true,
        "Así separas cómo se ve de cómo reacciona.",
      ),
    ],
    resources: [
      ["React: pensar en React", "https://es.react.dev/learn/thinking-in-react"],
      ["React: tu primer componente", "https://es.react.dev/learn/your-first-component"],
    ],
  }),

  Hooks: clase({
    description:
      "Comprendes las reglas de los Hooks, conoces useRef y useContext, y creas un Hook propio.",
    durationMinutes: 40,
    objectives: [
      "Aplicar las reglas de los Hooks",
      "Elegir entre useState, useRef y useContext",
      "Extraer lógica repetida a un Hook propio",
    ],
    topics: ["Reglas", "useRef", "useContext", "Hooks propios"],
    concepts: [
      ["Hook", "Función que da a un componente capacidades de React. Su nombre empieza por `use`."],
      [
        "useRef",
        "Guarda un valor que persiste sin volver a dibujar, o señala un elemento del DOM.",
      ],
      ["useContext", "Lee un dato compartido por un ancestro sin pasarlo por cada nivel."],
      ["Hook propio", "Función tuya que usa otros Hooks para reutilizar lógica."],
    ],
    theory: `Ya usaste \`useState\` y \`useEffect\`. Hay más, y todos obedecen las mismas dos reglas.

## Las reglas

- Llámalos **en el nivel superior** del componente. Nunca dentro de un \`if\`, un bucle o un evento.
- Llámalos solo desde componentes o desde otros Hooks.

La razón: React no los reconoce por su nombre, sino por el **orden**. Si un \`if\` salta el primero, el segundo recibe el valor equivocado. El complemento de ESLint te avisa antes de que ocurra.

## useRef

\`const campo = useRef(null)\` y \`<input ref={campo} />\` permiten hacer \`campo.current.focus()\`. También guarda cosas que no se muestran, como el identificador de un temporizador. Cambiar \`current\` no redibuja: si el valor se ve en pantalla, necesitas estado.

## useContext

El tema, el idioma o el usuario actual se necesitan en muchos niveles. Un contexto los ofrece desde arriba y \`useContext\` los lee abajo. No lo uses para todo: cada cambio redibuja a quien lo lee. Si son dos niveles, pasa props.

## Tu propio Hook

Cuando copies la misma combinación de estado y efecto por segunda vez, muévela a una función \`useAlgo\`. Comparte la **lógica**, no el estado: cada componente que la usa tiene su propia copia.

## Optimizar, después

\`useMemo\` y \`useCallback\` recuerdan cálculos y funciones. No los pongas "por si acaso": agregan ruido. Mide primero con el perfilador. Además, el compilador de React puede hacer ese trabajo por ti en proyectos que lo tengan activado.`,
    example: `import { useEffect, useRef, useState } from "react";

// Hook propio: recuerda un valor en el navegador
function useGuardado(clave, inicial) {
  const [valor, setValor] = useState(() => {
    const texto = localStorage.getItem(clave);
    return texto === null ? inicial : JSON.parse(texto);
  });

  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor));
  }, [clave, valor]);

  return [valor, setValor];
}

export default function Notas() {
  const [nota, setNota] = useGuardado("nota", "");
  const campo = useRef(null);

  return (
    <>
      <label htmlFor="nota">Tu nota</label>
      <input
        id="nota"
        ref={campo}
        value={nota}
        onChange={(e) => setNota(e.target.value)}
      />
      <button onClick={() => campo.current.focus()}>Seguir escribiendo</button>
    </>
  );
}`,
    exampleLanguage: "jsx",
    slidesTitle: "Hooks: reglas y herramientas propias",
    slides: [
      {
        title: "Dos reglas, sin excepciones",
        points: ["En el nivel superior.", "Solo en componentes u otros Hooks."],
      },
      {
        title: "¿Por qué importa el orden?",
        code: {
          language: "jsx",
          source: `if (activo) {
  const [a, setA] = useState(1); // mal
}
const [b, setB] = useState(2);`,
        },
        note: "Si el primero se salta, el segundo recibe la posición de otro.",
      },
      {
        title: "¿Estado o referencia?",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Estado", "Ref"],
          rows: [
            ["¿Se ve en pantalla?", "Sí", "No"],
            ["¿Redibuja al cambiar?", "Sí", "No"],
            ["Ejemplo", "Texto escrito", "Temporizador, foco"],
          ],
        },
      },
      {
        title: "Contexto: saltar niveles",
        diagram: {
          kind: "flujo",
          steps: ["App ofrece el tema", "Página", "Panel", "Botón lo lee"],
        },
      },
      {
        title: "Extrae al repetir",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Antes", items: ["Estado y efecto en 3 componentes"] },
            { title: "Después", items: ["`useGuardado()` en 3 líneas"] },
          ],
        },
      },
      {
        title: "Cada quien con su copia",
        points: ["Un Hook propio comparte la lógica.", "No comparte el estado."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Orden fijo, sin condiciones.",
          "Ref para lo que no se ve.",
          "Mide antes de optimizar.",
        ],
      },
    ],
    activity: {
      title: "Dos Hooks propios",
      instructions: `Crea \`useEnLinea\`, que diga si hay conexión y se actualice con los eventos \`online\` y \`offline\`, y \`useTituloPagina\`, que cambie el título de la pestaña.

- Úsalos en dos componentes distintos.
- Limpia los eventos al desmontar.
- Agrega un botón que enfoque un campo con \`useRef\`.
- Rompe a propósito una regla y copia el aviso de ESLint o de la consola.

Explica por qué dos componentes que usan el mismo Hook no comparten su valor automáticamente.`,
    },
    questions: [
      opcion(
        "¿Dónde se puede llamar un Hook?",
        "En el nivel superior de un componente u otro Hook",
        ["Dentro de un if", "En un bucle for", "En cualquier función normal"],
        "React depende de que el orden sea siempre igual.",
      ),
      opcion(
        "Guardas el identificador de un temporizador que no se muestra. ¿Qué usas?",
        "useRef",
        ["useState", "useContext", "Una etiqueta oculta"],
        "Persiste sin provocar otro dibujo.",
      ),
      opcion(
        "Dos componentes usan `useContador()`. ¿Qué comparten?",
        "La lógica, pero cada uno tiene su valor",
        ["El mismo número", "Nada, da error", "El mismo elemento del DOM"],
        "Para compartir el valor, súbelo a un ancestro o usa contexto.",
      ),
      opcion(
        "¿Para qué dato tiene sentido un contexto?",
        "El tema de color usado en toda la aplicación",
        [
          "El texto de un campo usado en un solo lugar",
          "El índice de un bucle",
          "Un cálculo rápido",
        ],
        "Muchos niveles lo necesitan y cambia poco.",
      ),
      vf(
        "Conviene envolver todas las funciones en useCallback desde el principio.",
        false,
        "Agrega complejidad. Primero mide si existe un problema.",
      ),
    ],
    resources: [
      ["React: reglas de los Hooks", "https://es.react.dev/reference/rules/rules-of-hooks"],
      [
        "React: reutilizar lógica con Hooks personalizados",
        "https://es.react.dev/learn/reusing-logic-with-custom-hooks",
      ],
    ],
  }),

  "Arquitectura de componentes": clase({
    description: "Decides dónde vive cada dato y cada archivo para que el proyecto pueda crecer.",
    durationMinutes: 45,
    objectives: [
      "Ubicar el estado en el lugar correcto",
      "Separar datos, lógica y presentación",
      "Organizar carpetas por función",
    ],
    topics: ["Dónde vive el estado", "Separar capas", "Estado del servidor", "Carpetas"],
    concepts: [
      ["Elevar el estado", "Moverlo al ancestro común más cercano de quienes lo necesitan."],
      ["Estado derivado", "Valor que se calcula a partir de otro y no hay que guardar."],
      ["Estado del servidor", "Copia local de datos que viven en otra parte y pueden cambiar."],
      ["Acoplamiento", "Grado en que cambiar una pieza obliga a cambiar otras."],
    ],
    theory: `Con cinco componentes todo cabe en la cabeza. Con ochenta, la pregunta "¿dónde cambio esto?" debe tener una respuesta obvia. Eso es arquitectura.

## ¿Dónde vive cada dato?

Pregunta en orden:

- ¿Se puede **calcular**? No lo guardes. El total del carrito sale de la lista.
- ¿Lo usa **uno solo**? Estado local.
- ¿Lo usan varios hermanos? Súbelo al ancestro común **más cercano**.
- ¿Debe sobrevivir a recargar o compartirse? Ponlo en la **URL**: filtros, página, pestaña.
- ¿Viene del **servidor**? Usa el cargador del enrutador o una biblioteca como TanStack Query, que maneja caché, repetición y estados.
- ¿Lo necesita toda la aplicación? Contexto.

Guardar dos veces el mismo dato garantiza que algún día no coincidan.

## Separar

Los componentes de presentación reciben props y dibujan. Las llamadas a la API viven en funciones aparte, como \`obtenerCursos()\`. Si mañana cambia la dirección, tocas un archivo, y puedes probar cada parte sin las demás.

## Carpetas

Agrupar por tipo, con \`components\`, \`hooks\` y \`services\`, funciona al comienzo. Al crecer, agrupa por **función**: todo lo de cursos junto. Deja en \`ui\` solo lo genérico, como botones.

## Señales de alarma

- Una prop atraviesa cuatro niveles sin usarse.
- Un componente tiene quince props booleanas.
- Un efecto copia un estado a otro.
- Cambiar un texto exige abrir seis archivos.

No diseñes para un millón de usuarios el primer día. Ordena cuando duela, con pasos pequeños.`,
    example: `src/
├── ui/                    piezas genéricas, sin saber del negocio
│   ├── Boton.jsx
│   └── Panel.jsx
├── cursos/
│   ├── api.js             obtenerCursos(), inscribir()
│   ├── useFiltros.js      lee y escribe la URL
│   ├── TarjetaCurso.jsx   solo dibuja props
│   ├── ListaCursos.jsx
│   └── PaginaCursos.jsx   une datos y presentación
├── estudiantes/
│   └── ...
└── App.jsx                rutas y contexto general

¿Dónde vive cada dato?
  texto del buscador   → URL          (?q=html)
  lista de cursos      → servidor
  cantidad encontrada  → se calcula   cursos.length
  menú abierto         → estado local de Menu
  usuario actual       → contexto`,
    exampleLanguage: "text",
    slidesTitle: "Ordenar una aplicación de React",
    slides: [
      {
        title: "La pregunta que define todo",
        diagram: {
          kind: "flujo",
          steps: ["¿Se calcula?", "¿Lo usa uno?", "¿Varios?", "¿Viene del servidor?"],
        },
      },
      {
        title: "Un lugar para cada dato",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "Vive en"],
          rows: [
            ["Total del carrito", "Se calcula"],
            ["Menú abierto", "Estado local"],
            ["Filtro de búsqueda", "URL"],
            ["Lista de cursos", "Servidor con caché"],
            ["Tema oscuro", "Contexto"],
          ],
        },
      },
      {
        title: "Tres trabajos separados",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Datos", items: ["`api.js`", "Pide y envía"] },
            { title: "Lógica", items: ["Hooks propios"] },
            { title: "Presentación", items: ["Recibe props", "Dibuja"] },
          ],
        },
      },
      {
        title: "Carpetas por función",
        code: {
          language: "text",
          source: `cursos/
  api.js
  TarjetaCurso.jsx
  PaginaCursos.jsx
estudiantes/
  ...
ui/`,
        },
      },
      {
        title: "Estado duplicado",
        code: {
          language: "jsx",
          source: `// mal: puede quedar desactualizado
const [total, setTotal] = useState(0);

// bien
const total = items.reduce((s, i) => s + i.precio, 0);`,
        },
      },
      {
        title: "Alarmas",
        points: [
          "Props que cruzan cuatro niveles.",
          "Quince opciones booleanas.",
          "Efectos que copian estados.",
        ],
      },
      {
        title: "Cierre del módulo",
        points: [
          "Cada dato, un solo dueño.",
          "Lo que cambia junto, vive junto.",
          "Ordena de a poco.",
        ],
      },
    ],
    activity: {
      title: "Reorganiza una aplicación",
      instructions: `Toma una de tus aplicaciones de React, o el catálogo de este módulo, y mejora su estructura sin cambiar lo que ve la persona.

- Haz un inventario de todos los estados y dónde deberían vivir.
- Elimina al menos uno que se pueda calcular.
- Mueve un filtro a la URL y comprueba que sobreviva al recargar.
- Separa las llamadas a la API y agrupa por función.

Entrega el árbol de carpetas antes y después, el inventario y una decisión de la que dudaste.`,
    },
    questions: [
      opcion(
        "El total de un carrito se obtiene de la lista. ¿Dónde lo guardas?",
        "En ningún lado: lo calculas al dibujar",
        ["En un segundo useState", "En un contexto", "En la URL"],
        "Un estado duplicado puede dejar de coincidir.",
      ),
      opcion(
        "¿Dónde conviene un filtro que se quiere compartir por enlace?",
        "En la URL",
        ["En useRef", "En una variable global", "En el CSS"],
        "Sobrevive a recargar y viaja con el enlace.",
      ),
      opcion(
        "Dos hermanos necesitan el mismo dato. ¿Qué haces?",
        "Subirlo a su ancestro común más cercano",
        ["Copiarlo en ambos", "Escribirlo en el DOM", "Usar dos efectos"],
        "Un solo dueño lo reparte con props.",
      ),
      opcion(
        "¿Qué ventaja tiene separar `api.js`?",
        "Si cambia el servidor, tocas un solo lugar",
        ["La página pesa cero", "No hacen falta errores", "Desaparece el estado"],
        "También facilita probar la presentación con datos de ejemplo.",
      ),
      vf(
        "Un proyecto pequeño debe empezar con la estructura de una empresa grande.",
        false,
        "Ordena según crece; lo innecesario también cuesta.",
      ),
    ],
    resources: [
      [
        "React: compartir estado entre componentes",
        "https://es.react.dev/learn/sharing-state-between-components",
      ],
      [
        "React: elegir la estructura del estado",
        "https://es.react.dev/learn/choosing-the-state-structure",
      ],
    ],
  }),
};

export default content;
