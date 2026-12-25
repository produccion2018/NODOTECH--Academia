import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "puesto",
    hello:
      "Ya sabes JavaScript. Ahora vas a construir interfaces por piezas que se combinan, se reutilizan y se mantienen solas al día.",
    hook: [
      "Deja de perseguir la pantalla",
      "Con el DOM decías qué elemento cambiar en cada clic. Con React describes cómo debe verse la pantalla según los datos, y React se encarga de actualizarla.",
    ],
    firstWeek: [
      "Comprueba que tienes Node.js instalado y crea el proyecto de práctica",
      "Repasa `map`, `filter`, desestructuración y `async/await`: aparecen en cada clase",
      "Toma una app que uses y dibuja recuadros alrededor de sus piezas",
      "Convierte uno de esos recuadros en tu primer componente",
    ],
    ai: "Los asistentes escriben componentes con soltura y también inventan efectos que no hacen falta. Úsalos después de resolverlo tú, y no aceptes una línea de `useEffect` que no puedas justificar.",
    doubts: [
      [
        "¿Puedo empezar sin JavaScript?",
        "Se hace cuesta arriba. Toma antes el curso de JavaScript desde cero",
      ],
      ["¿Necesito saber CSS avanzado?", "No. Los estilos del curso son simples"],
      [
        "¿Qué versión se usa?",
        "La que instala el creador de proyectos que muestra la primera clase",
      ],
    ],
    closing:
      "La primera clase deja un proyecto corriendo en tu equipo. A partir de ahí, cada cosa que guardes se ve al instante en el navegador.",
  },
  intro: {
    photo: "monitor",
    lead: "React es una biblioteca de JavaScript para construir interfaces a partir de componentes.",
    ideas: [
      [
        "La pantalla es una función de los datos",
        {
          kind: "flujo",
          steps: [
            "Cambia un dato",
            "React vuelve a ejecutar el componente",
            "Compara con lo anterior",
            "Actualiza solo lo distinto",
          ],
        },
      ],
      [
        "Un buscador, por piezas",
        {
          kind: "tabla",
          headers: ["Componente", "Se ocupa de"],
          rows: [
            ["`Buscador`", "Guardar lo que se escribe"],
            ["`Resultados`", "Recorrer la lista"],
            ["`Tarjeta`", "Mostrar un solo resultado"],
            ["`Detalle`", "La página de uno de ellos"],
          ],
        },
        "Es la estructura del proyecto que vas a entregar.",
      ],
    ],
    tools: [
      ["Node.js", "Ejecutar las herramientas del proyecto"],
      ["Vite", "Crear el proyecto y ver los cambios al guardar"],
      ["React Developer Tools", "Mirar las propiedades y el estado de cada componente"],
      ["Una API pública", "Tener datos reales que buscar"],
    ],
    closing:
      "Mientras avanzas, ve eligiendo la API pública de tu buscador: libros, películas, recetas, países. Revisa que permita consultas gratis y que tenga una dirección para el detalle.",
  },
  project: {
    brief:
      "Construyes un buscador sobre una API pública que elijas. La persona escribe, ve resultados, entra en uno y puede compartir esa dirección. Lo difícil no es mostrar datos: es decidir qué se ve cuando todavía no llegan, cuando no hay o cuando algo falla.",
    requirements: [
      "Búsqueda que no hace un pedido con el campo vacío",
      "Estados distintos para carga, error y sin resultados",
      "Lista con `key` estable que no sea el índice",
      "Página de detalle con su propia dirección",
      "Botón para reintentar tras un error",
      "Al menos cinco componentes con una responsabilidad clara cada uno",
    ],
    deliverables: [
      "Repositorio o carpeta sin `node_modules`, con instrucciones para ejecutarlo",
      "Dibujo del árbol de componentes que muestre dónde vive cada estado",
      "Capturas de los cuatro estados de la búsqueda",
    ],
    criteria: [
      "Al recargar la página de detalle, sigue mostrando ese elemento",
      "Ningún estado se puede calcular a partir de otro que ya existe",
      "La consola no muestra avisos de `key` ni de dependencias",
      "Explicas por qué el estado está en ese componente",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Buscador con datos fijos",
      objective: "Resolver la interacción completa antes de depender de internet.",
      steps: [
        "Copia diez resultados reales de tu API en un archivo del proyecto.",
        "Construye el campo controlado y filtra esos diez mientras se escribe.",
        "Muestra un mensaje cuando nada coincide.",
        "Dibuja el árbol de componentes y marca quién guarda el texto buscado.",
      ],
      deliverable: "Proyecto que filtra datos fijos y el dibujo del árbol",
      criteria: [
        "La lista filtrada se calcula, no se guarda en otro estado",
        "Hay mensaje para cero resultados",
        "Las tarjetas reciben sus datos por propiedades",
      ],
      feedback:
        "El comentario más frecuente es un estado de más. Si puedes calcular algo con lo que ya tienes, bórralo del estado y calcúlalo al dibujar.",
      days: 28,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "plano",
      lead: "Miras una pantalla y ves piezas; escribes una pieza y la usas cien veces.",
      why: [
        "Lo que se repite, se escribe una vez",
        "Una tienda muestra cientos de productos con la misma tarjeta. Si cambia el diseño, se modifica un solo archivo.",
      ],
      ideas: [
        [
          "JSX se parece a HTML, con diferencias",
          {
            kind: "tabla",
            headers: ["HTML", "JSX"],
            rows: [
              ['`class="caja"`', '`className="caja"`'],
              ["`<img>`", "`<img />`"],
              ['`onclick="abrir()"`', "`onClick={abrir}`"],
            ],
          },
          "Entre llaves cabe cualquier expresión de JavaScript, no un `if` ni un `for`.",
        ],
        [
          "Las propiedades viajan hacia abajo",
          {
            kind: "flujo",
            steps: [
              "`App` tiene la lista",
              "`Resultados` la recibe",
              "`Tarjeta` recibe un elemento",
            ],
          },
          "Un componente no cambia las propiedades que recibe.",
        ],
      ],
      before: ["Usas `map` para transformar un array", "Entiendes `{ titulo } = libro`"],
      project: "Dibujas el árbol de componentes de tu buscador y escribes la tarjeta de resultado.",
      check: [
        "¿Por qué el nombre de un componente empieza con mayúscula?",
        "¿Qué pasa si un componente devuelve dos elementos sin envolverlos?",
        "¿Cuándo dividirías un componente en dos?",
      ],
      guide: {
        title: "La tarjeta de tu buscador",
        objective: "crear la pieza que más se repite en tu proyecto.",
        minutes: 80,
        needs: ["El proyecto creado en clase", "Un resultado de ejemplo de tu API"],
        steps: [
          "Mira la respuesta de tu API en el navegador y elige cuatro datos que ayuden a decidir si abrir ese resultado.",
          "Crea `Tarjeta.jsx`, que recibe esos cuatro datos por propiedades.",
          "Úsala tres veces en `App` con datos distintos escritos a mano.",
          "Prueba un caso sin imagen y otro con un título larguísimo. Ajusta la tarjeta.",
        ],
        deliverable: "Tarjeta.jsx y una captura con los tres usos",
        criteria: [
          "No tiene datos escritos adentro",
          "Resiste la falta de imagen",
          "Sus propiedades tienen nombres claros",
        ],
        feedback:
          "Si la pantalla queda en blanco, lee la consola: lo más común es una propiedad de un dato que llegó `undefined`.",
      },
    },
    "modulo-2": {
      photo: "teclado",
      lead: "Tu interfaz recuerda, responde a lo que se escribe y muestra listas que cambian.",
      why: [
        "Una variable común no redibuja nada",
        "Puedes cambiar `let total` mil veces y la pantalla seguirá igual. El estado existe para avisarle a React que algo cambió.",
      ],
      ideas: [
        [
          "¿Merece ser estado?",
          {
            kind: "tabla",
            headers: ["Dato", "¿Estado?", "Motivo"],
            rows: [
              ["Texto que se escribe", "Sí", "Cambia con la persona"],
              ["Lista filtrada", "No", "Se calcula con el texto"],
              ["Título de la página", "No", "Nunca cambia"],
            ],
          },
        ],
        [
          "El campo controlado",
          {
            kind: "flujo",
            steps: [
              "La persona escribe",
              "`onChange` guarda el texto",
              "El estado cambia",
              "El campo muestra el estado",
            ],
          },
          "Hay una sola fuente: el estado. El campo solo lo refleja.",
        ],
      ],
      before: ["Tu tarjeta funciona con datos distintos", "Sabes copiar un array con `...`"],
      project:
        "Tu buscador ya filtra, aunque los datos todavía estén en un archivo. Es la preentrega.",
      check: [
        "¿Por qué no se modifica un array del estado con `push`?",
        "¿Qué problema trae usar el índice como `key`?",
        "Si dos componentes necesitan el mismo dato, ¿dónde se guarda?",
      ],
      guide: {
        title: "Filtrar mientras se escribe",
        objective: "resolver el comportamiento del buscador con datos fijos.",
        minutes: 100,
        steps: [
          "Guarda diez resultados de tu API en `datos.js`.",
          "Crea el campo controlado y muestra debajo lo que se escribe, solo para comprobar.",
          "Calcula la lista filtrada en una constante, sin otro estado.",
          "Agrega un botón «Limpiar» y un mensaje para cero resultados.",
          "Abre React Developer Tools y mira cómo cambia el estado al escribir.",
        ],
        deliverable: "Buscador con datos fijos funcionando",
        criteria: [
          "Ignora mayúsculas y espacios al inicio y al final",
          "Un solo estado: el texto",
          "Cada tarjeta usa el identificador como `key`",
        ],
        feedback:
          "Si el campo no deja escribir, tiene `value` pero le falta `onChange`, o ese `onChange` no actualiza el estado.",
      },
    },
    "modulo-3": {
      photo: "cables",
      lead: "Los datos llegan de internet y tu aplicación gana páginas con dirección propia.",
      why: [
        "La red es la parte que no controlas",
        "Puede tardar, fallar o devolver una respuesta vieja después de la nueva. Lo que muestres en esos momentos es la diferencia entre confianza y desconcierto.",
      ],
      ideas: [
        [
          "Un pedido, cuatro pantallas",
          {
            kind: "comparacion",
            columns: [
              { title: "Cargando", items: ["Aviso visible"] },
              { title: "Con datos", items: ["La lista"] },
              { title: "Vacío", items: ["Qué probar"] },
              { title: "Error", items: ["Reintentar"] },
            ],
          },
        ],
        [
          "La dirección también es un dato",
          {
            kind: "tabla",
            headers: ["Ruta", "Muestra"],
            rows: [
              ["`/`", "El buscador"],
              ["`/libro/:id`", "El detalle de ese libro"],
              ["`*`", "Página no encontrada"],
            ],
          },
          "Si alguien comparte el enlace, quien lo abre debe ver lo mismo.",
        ],
      ],
      before: [
        "La búsqueda con datos fijos está corregida",
        "Usas `async/await` y revisas `respuesta.ok`",
      ],
      project:
        "Cambias los datos fijos por la API, agregas el detalle y completas los estados que se evalúan.",
      check: [
        "¿Qué controla el array de dependencias de `useEffect`?",
        "¿Cómo evitas que una respuesta vieja pise a la nueva?",
        "¿Por qué el detalle debe pedir sus datos usando el identificador de la dirección?",
      ],
      guide: {
        title: "Provoca cada estado",
        objective: "comprobar que tu buscador se explica solo cuando algo sale mal.",
        minutes: 110,
        steps: [
          "Conecta la API y muestra el aviso de carga. En las herramientas del navegador, elige una red lenta para verlo.",
          "Escribe mal la dirección de la API a propósito y revisa el mensaje de error y el botón de reintento.",
          "Busca algo imposible, como «zzzz», y mejora el mensaje de cero resultados.",
          "Agrega la ruta de detalle, ábrela, recarga y comprueba que sigue ahí.",
          "Escribe rápido varias búsquedas seguidas y verifica que se muestra la última.",
        ],
        deliverable: "Cuatro capturas, una por estado, y la aplicación conectada",
        criteria: [
          "Cada estado dice qué hacer después",
          "La ruta de detalle sobrevive a una recarga",
          "La última búsqueda gana siempre",
        ],
        feedback:
          "Si se hacen pedidos sin parar, el efecto cambia un estado del que él mismo depende: revisa qué pusiste entre los corchetes.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: React, fundamentos",
      questions: [
        opcion(
          "`let n = 0` dentro de un componente aumenta con cada clic y la pantalla no cambia. ¿Por qué?",
          "React no se entera: debe ser estado",
          ["Falta una `key`", "`let` no se puede cambiar", "El botón necesita un formulario"],
          "Solo un cambio de estado, o de propiedades, provoca que se vuelva a dibujar.",
        ),
        opcion(
          "Tienes `texto` y `productos`. La lista filtrada debe",
          "calcularse al dibujar",
          [
            "guardarse en otro `useState`",
            "guardarse en `localStorage`",
            "calcularse en un `useEffect` que llena un estado",
          ],
          "Duplicar un dato calculable obliga a mantener los dos sincronizados.",
        ),
        opcion(
          "¿Cuál es la mejor `key` para una lista de libros?",
          "El identificador del libro",
          ["Su posición en la lista", "`Math.random()`", "El título en mayúsculas"],
          "Debe ser única y no cambiar entre un dibujo y otro.",
        ),
        opcion(
          "`setLista(lista.push(nuevo))` rompe la aplicación porque `push`",
          "devuelve la nueva longitud y además modifica el original",
          ["no existe en React", "borra la lista", "necesita `await`"],
          "Se usa `setLista([...lista, nuevo])`.",
        ),
        vf(
          "Un componente puede cambiar directamente las propiedades que recibe de su padre.",
          false,
          "Son de solo lectura. Para cambiar algo, el padre pasa una función.",
        ),
        opcion(
          "Un campo con `value={texto}` y sin `onChange`",
          "no deja escribir",
          ["escribe pero no guarda", "borra el estado", "envía el formulario"],
          "El valor lo manda el estado, y nada lo está actualizando.",
        ),
        opcion(
          "`useEffect(() => { pedir() }, [])` se usa para pedir datos",
          "al aparecer el componente",
          ["en cada tecla", "al cerrar el navegador", "cada segundo"],
          "Sin dependencias que cambien, no se repite por cambios de estado. En desarrollo, el modo estricto lo ejecuta una vez más a propósito.",
        ),
        opcion(
          "La búsqueda termina bien y devuelve una lista vacía. La persona debería ver",
          "un aviso de que no hay resultados y qué probar",
          ["el mensaje de error", "la pantalla en blanco", "el aviso de carga"],
          "Vacío no es un error: el pedido funcionó.",
        ),
        opcion(
          "Dos componentes hermanos necesitan el texto buscado. El estado va",
          "en el padre común",
          ["repetido en ambos", "en el que se escribió primero", "en una variable global"],
          "Se sube al ancestro más cercano y baja por propiedades.",
        ),
        opcion(
          "El detalle funciona al entrar desde la lista, pero queda vacío al recargar. ¿Qué pasa?",
          "Usa datos que venían de la lista y no pide los suyos con el id de la dirección",
          ["Falta un `className`", "La `key` es incorrecta", "El navegador borró la ruta"],
          "Al recargar solo queda la dirección: con ella se deben buscar los datos.",
        ),
      ],
    },
  },
});
