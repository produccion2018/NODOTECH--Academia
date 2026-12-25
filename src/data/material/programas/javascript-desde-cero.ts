import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "teclado",
    hello:
      "Vas a aprender a programar de verdad: pensar un problema, escribir la solución y encontrar por qué falla cuando falla.",
    hook: [
      "Programar es dar instrucciones sin dejar huecos",
      "Si le pides a alguien «trae café», entiende. A un computador hay que decirle qué taza, cuánta agua y qué hacer si no queda café. Aprender a ver esos huecos es la mitad del curso.",
    ],
    firstWeek: [
      "Abre la consola del navegador y escribe tu primera línea",
      "Consigue un cuaderno: varios ejercicios se resuelven en papel antes del teclado",
      "Escribe cada ejemplo a mano y cámbiale un valor para ver qué pasa",
      "Anota el primer error rojo que te salga y cómo lo resolviste",
    ],
    ai: "Los ejercicios de este curso se resuelven sin IA. Puedes usarla para que te explique un mensaje de error con otras palabras, nunca para que escriba la solución: el parcial y el proyecto te piden explicar y cambiar tu código.",
    doubts: [
      ["¿Tengo que ser bueno en matemáticas?", "Con sumar, restar, multiplicar y dividir alcanza"],
      ["¿Es normal trabarse?", "Sí. Buscar un error es parte del trabajo de quien programa"],
      ["¿Debo memorizar todo?", "No. Se aprende a consultar y a reconocer qué necesitas"],
    ],
    closing:
      "En la primera clase escribes una línea, el computador responde y ya estás programando. Lo demás es hacer eso mismo con problemas cada vez más interesantes.",
  },
  intro: {
    photo: "terminal",
    lead: "JavaScript es el lenguaje que ejecutan los navegadores. Con él una página calcula, responde y recuerda.",
    ideas: [
      [
        "Del problema al código",
        {
          kind: "flujo",
          steps: [
            "¿Qué recibo?",
            "¿Qué debo devolver?",
            "Pasos en papel",
            "Código",
            "Prueba con casos raros",
          ],
        },
        "Quien se salta el papel suele volver a él más tarde.",
      ],
      [
        "Una regla del mundo real, en código",
        {
          kind: "comparacion",
          columns: [
            { title: "Lo que dice la tienda", items: ["Envío gratis desde 80.000 pesos"] },
            {
              title: "Lo que hay que decidir",
              items: [
                "¿Y si compra exactamente 80.000?",
                "¿Y si el carrito está vacío?",
                "¿Se cuenta el descuento?",
              ],
            },
          ],
        },
        "El precio es de un ejemplo inventado.",
      ],
    ],
    tools: [
      ["Navegador y su consola", "Ejecutar código y leer los errores"],
      ["Editor de código", "Escribir los archivos .js"],
      ["Cuaderno", "Seguir el valor de cada variable paso a paso"],
    ],
    closing:
      "Empieza por escribir en papel, con tus palabras, los pasos para marcar una tarea como hecha en una lista. Al final del curso ese texto será tu programa.",
  },
  project: {
    brief:
      "Una lista de tareas parece sencilla hasta que la construyes: hay que agregar, marcar, borrar y no perder nada al recargar. La vas a programar completa, sin librerías y sin que una IA escriba el código.",
    requirements: [
      "Agregar una tarea con botón y con la tecla Enter",
      "Rechazar tareas vacías o de solo espacios, con un mensaje visible",
      "Marcar y desmarcar como hecha",
      "Borrar una tarea sin afectar a las demás",
      "Mostrar cuántas faltan",
      "Conservar todo al cerrar y volver a abrir la página",
    ],
    deliverables: [
      "Carpeta con los archivos HTML, CSS y JavaScript",
      "Tabla con al menos ocho casos probados y su resultado",
      "Video corto o texto donde explicas una función línea por línea",
    ],
    criteria: [
      "Funciona con los casos de la tabla, incluidos los raros",
      "Cada función hace una sola cosa y su nombre lo dice",
      "Los datos viven en un array de objetos y la pantalla se dibuja a partir de él",
      "Puedes cambiar un comportamiento cuando te lo piden",
    ],
  },
  milestones: [
    {
      after: "modulo-3",
      title: "La lógica, sin pantalla",
      objective:
        "Comprobar que las operaciones de la lista funcionan antes de conectarlas a una página.",
      steps: [
        "Decide cómo se ve una tarea como objeto. Necesita algo que la distinga de otra con el mismo texto.",
        "Escribe las funciones agregar, alternar, borrar y contar pendientes. Reciben la lista y devuelven una nueva.",
        "Prueba cada una en la consola con lista vacía, una tarea y varias.",
        "Prueba dos tareas con el mismo texto y borra solo una.",
      ],
      deliverable: "Archivo tareas.js con las cuatro funciones y las pruebas en la consola",
      criteria: [
        "Dos tareas iguales no se confunden",
        "Una tarea vacía no entra en la lista",
        "Las funciones no dependen de la página",
      ],
      feedback:
        "Si al borrar desaparecen dos tareas, estás comparando por texto: compara por identificador. Corrige eso antes de pasar a la pantalla, porque ahí será más difícil verlo.",
      days: 24,
    },
    {
      after: "modulo-4",
      title: "La lista funcionando en la página",
      objective: "Conectar la lógica con lo que la persona ve y toca.",
      steps: [
        "Escribe una función que dibuje la lista completa a partir del array.",
        "Conecta el formulario y los clics. Después de cada cambio, vuelve a dibujar.",
        "Guarda en `localStorage` y recupera al abrir. Prueba también la primera visita, cuando no hay nada guardado.",
        "Pide a alguien que la use sin explicarle nada y anota dónde duda.",
      ],
      deliverable: "La página funcionando y tus notas de la prueba con otra persona",
      criteria: [
        "Los datos sobreviven a una recarga",
        "La primera visita no produce errores en la consola",
        "Se puede usar solo con el teclado",
      ],
      feedback:
        "Busca lugares donde cambias la pantalla sin cambiar el array: ahí aparecen los datos que «reviven» al recargar. Resuelto eso, atiende las dudas de la persona que la probó.",
      days: 36,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "teclas",
      lead: "Guardas datos con nombre, los combinas y aprendes a leer lo que el computador te contesta.",
      why: [
        "Un dato sin nombre se pierde",
        "Todo programa recuerda cosas: un precio, un usuario, si ya pagaste. Las variables son esa memoria, y elegir bien su nombre te ahorra horas.",
      ],
      ideas: [
        [
          "El mismo símbolo, dos resultados",
          {
            kind: "tabla",
            headers: ["Expresión", "Resultado", "Razón"],
            rows: [
              ["`2 + 3`", "5", "Suma números"],
              ['`"2" + 3`', '"23"', "Une textos"],
              ['`"6" * 2`', "12", "Convierte el texto en número"],
            ],
          },
          "Lo que se escribe en un formulario llega como texto. De ahí salen muchos errores.",
        ],
        [
          "Cómo leer un error",
          {
            kind: "flujo",
            steps: [
              "Tipo de error",
              "Qué nombre menciona",
              "En qué línea",
              "Mira esa línea y la anterior",
            ],
          },
        ],
      ],
      before: [
        "Sabes conectar un archivo a una página HTML",
        "Tienes la consola a mano (F12 o clic derecho, Inspeccionar)",
      ],
      project: "Defines los datos que tu lista necesita recordar y de qué tipo es cada uno.",
      check: [
        "¿Cuándo usas `const` y cuándo `let`?",
        "¿Qué diferencia hay entre `null` y `undefined`?",
        "¿Por qué se prefiere `===` sobre `==`?",
      ],
      guide: {
        title: "Los datos de una tarea",
        objective: "decidir qué guarda tu lista y practicar tipos y operadores con esos datos.",
        minutes: 60,
        steps: [
          "Escribe en papel tres tareas reales y todo lo que sabes de cada una.",
          "Declara una variable por dato: texto, si está hecha y la prioridad. Elige `const` o `let` y justifica cada una.",
          "Muestra en la consola una frase que use las tres.",
          "Con un ternario, muestra «Lista» o «Pendiente».",
          'Predice en papel qué da `"3" + 1`, `"3" - 1` y `Boolean("")`. Después compruébalo.',
        ],
        deliverable: "Archivo datos.js y la foto o el texto de tus predicciones",
        criteria: [
          "Cada variable tiene un nombre que se entiende solo",
          "El tipo elegido corresponde al dato",
          "Explica la predicción que falló",
        ],
        feedback:
          "Si dudas entre `let` y `const`, empieza con `const`: el propio error te avisará si ese valor debía cambiar.",
      },
    },
    "modulo-2": {
      photo: "chip",
      lead: "Tu programa empieza a decidir, a repetir y a organizarse en funciones.",
      why: [
        "Aquí se aprende a pensar como quien programa",
        "La sintaxis se consulta; el orden de los pasos, no. Este es el módulo que más conviene practicar en papel.",
      ],
      ideas: [
        [
          "Sigue un ciclo a mano",
          {
            kind: "tabla",
            headers: ["Vuelta", "i", "suma"],
            rows: [
              ["Inicio", "1", "0"],
              ["1", "2", "1"],
              ["2", "3", "3"],
              ["3", "4", "6 y termina"],
            ],
          },
          "Es la suma de 1 a 3. Si puedes llenar esta tabla, puedes encontrar el error de cualquier ciclo.",
        ],
        [
          "Una función, un trabajo",
          {
            kind: "comparacion",
            columns: [
              { title: "Difícil de probar", items: ["Valida, calcula, muestra y guarda"] },
              {
                title: "Fácil de probar",
                items: ["`esValida(texto)`", "`agregar(lista, texto)`", "`mostrar(lista)`"],
              },
            ],
          },
        ],
      ],
      before: [
        "Distingues texto, número y booleano",
        "Lees un mensaje de error sin cerrar la consola",
      ],
      project:
        "Escribes las reglas de tu lista: qué tarea es válida y cómo se cuentan las pendientes.",
      check: [
        "¿Qué ocurre si la condición de un `while` nunca cambia?",
        "¿Qué devuelve una función sin `return`?",
        "¿Desde dónde se puede usar una variable declarada dentro de un `if`?",
      ],
      guide: {
        title: "Las reglas de tu lista",
        objective: "convertir reglas escritas en español en funciones probadas.",
        minutes: 100,
        needs: ["Los datos de la guía anterior", "Papel para las tablas de seguimiento"],
        steps: [
          "Escribe la regla «una tarea no puede estar vacía ni pasar de 80 caracteres» como una lista de casos con su resultado esperado.",
          "Programa `esValida(texto)` y pásale todos los casos, incluido un texto de solo espacios.",
          "Con un ciclo, cuenta cuántas tareas están hechas en una lista de cinco valores verdadero o falso.",
          "Haz la tabla de seguimiento de ese ciclo en papel, vuelta por vuelta.",
          "Convierte el conteo en una función y pruébala con una lista vacía.",
        ],
        deliverable: "Archivo reglas.js y la tabla de seguimiento",
        criteria: [
          "La lista vacía da cero y no falla",
          "Los casos se escribieron antes que el código",
          "La tabla coincide con lo que hace el ciclo",
        ],
        feedback:
          "Si el conteo queda corrido en uno, revisa si el ciclo empieza en 0 y si usa `<` o `<=`.",
      },
    },
    "modulo-3": {
      photo: "archivo",
      lead: "Pasas de guardar datos sueltos a manejar colecciones completas.",
      why: [
        "Los programas trabajan con listas",
        "Mensajes, productos, contactos, tareas: casi todo lo que ves en una pantalla es un array de objetos dibujado de alguna forma.",
      ],
      ideas: [
        [
          "Elige el método por la pregunta",
          {
            kind: "tabla",
            headers: ["Pregunta", "Método", "Devuelve"],
            rows: [
              ["¿Cuáles cumplen?", "`filter`", "Otro array"],
              ["¿Cuál es el primero que cumple?", "`find`", "Un elemento o `undefined`"],
              ["¿Cómo queda cada uno cambiado?", "`map`", "Un array del mismo tamaño"],
            ],
          },
        ],
        [
          "Cambiar o copiar",
          {
            kind: "comparacion",
            columns: [
              { title: "Modifica el original", items: ["`push`", "`sort`", "`splice`"] },
              { title: "Devuelve uno nuevo", items: ["`filter`", "`map`", "`[...lista, nueva]`"] },
            ],
          },
          "Un cambio inesperado en una lista suele venir de la primera columna.",
        ],
      ],
      before: ["Escribes funciones con parámetros y `return`", "Recorres una lista con un ciclo"],
      project: "Construyes la lógica completa de la lista. Es la primera preentrega.",
      check: [
        "¿Qué devuelve `find` cuando no encuentra nada?",
        "¿Por qué dos objetos con los mismos datos no son iguales con `===`?",
        "¿Para qué sirve `try/catch` al leer JSON?",
      ],
      guide: {
        title: "Una colección de tareas",
        objective: "practicar los métodos de arrays sobre datos parecidos a los de tu proyecto.",
        minutes: 100,
        steps: [
          "Crea un array con seis tareas como objetos: identificador, texto, hecha y prioridad.",
          "Obtén las pendientes, los textos en mayúsculas y la primera de prioridad alta, cada cosa con el método que corresponda.",
          "Marca una tarea como hecha creando un array nuevo. Comprueba que el original no cambió.",
          "Convierte la lista a JSON y recupérala. Luego daña el texto quitándole una llave y maneja el error.",
          "Explica en dos líneas qué métodos modifican el array original.",
        ],
        deliverable: "Archivo coleccion.js con cada operación y su resultado comentado",
        criteria: [
          "Usa el método adecuado y no un ciclo para todo",
          "El array original se conserva",
          "Un JSON dañado muestra un aviso y no detiene el programa",
        ],
        feedback:
          "Si el original cambió, copiaste el array pero no el objeto de adentro: crea también un objeto nuevo con `{ ...tarea, hecha: true }`.",
      },
    },
    "modulo-4": {
      photo: "puesto",
      lead: "Lo que programaste en la consola aparece por fin en una página que alguien puede usar.",
      why: [
        "La pantalla es un reflejo de los datos",
        "Cuando los datos mandan y la pantalla solo los muestra, los errores se encuentran rápido. Al revés, cada clic es una sorpresa.",
      ],
      ideas: [
        [
          "El ciclo de toda página interactiva",
          {
            kind: "flujo",
            steps: ["Evento", "Cambian los datos", "Se guardan", "Se vuelve a dibujar"],
          },
        ],
        [
          "Texto ajeno, con cuidado",
          {
            kind: "comparacion",
            columns: [
              {
                title: "`innerHTML`",
                items: ["Interpreta etiquetas", "Alguien puede colar código"],
              },
              {
                title: "`textContent`",
                items: ["Muestra el texto tal cual", "Úsalo con lo que escribe la gente"],
              },
            ],
          },
        ],
      ],
      before: [
        "Tus funciones de la primera preentrega pasan sus pruebas",
        "Sabes usar un formulario HTML",
      ],
      project: "Conectas formulario, lista y almacenamiento. Terminas con la segunda preentrega.",
      check: [
        "¿Por qué se llama a `preventDefault` al enviar el formulario?",
        "¿Qué devuelve `localStorage` si la clave no existe?",
        "¿Qué ganas al escuchar los clics en la lista y no en cada botón?",
      ],
      guide: {
        title: "De la consola a la página",
        objective: "dibujar tu lista y responder a la persona que la usa.",
        minutes: 120,
        needs: ["Archivo tareas.js corregido"],
        steps: [
          "Escribe el HTML con formulario, lista vacía y un lugar para mensajes.",
          "Programa `dibujar()`, que borra la lista visible y la crea de nuevo desde el array.",
          "Conecta el envío del formulario y muestra un mensaje cuando la tarea no es válida.",
          "Escucha los clics en la lista y averigua a qué tarea pertenecen con un atributo `data-id`.",
          "Guarda después de cada cambio, recarga y comprueba.",
        ],
        deliverable: "Carpeta con la página funcionando",
        criteria: [
          "Una sola función dibuja la lista",
          "Los mensajes se ven en la página y no solo en la consola",
          "Al recargar, la lista queda igual",
        ],
        feedback:
          "Si el botón deja de responder tras agregar una tarea, pusiste el evento en botones que ya no existen: escúchalo en la lista.",
      },
    },
    "modulo-5": {
      photo: "servidores",
      lead: "Ordenas el código en archivos, conoces las clases y pides datos a otro equipo sin congelar la página.",
      why: [
        "Lo que viene de internet tarda y a veces falla",
        "Una página bien hecha sigue respondiendo mientras espera y avisa cuando algo no llegó. Ese detalle separa un ejercicio de un producto.",
      ],
      ideas: [
        [
          "Pedir datos tiene tres finales",
          {
            kind: "tabla",
            headers: ["Situación", "Qué ve la persona"],
            rows: [
              ["Todavía no llega", "Un aviso de carga"],
              ["Llegó bien", "Los datos"],
              ["Falló la red o el servidor", "Qué pasó y un botón para reintentar"],
            ],
          },
          "`fetch` no falla con un 404: hay que revisar `respuesta.ok`.",
        ],
        [
          "Cada archivo con su tema",
          [
            "`tareas.js`: las reglas",
            "`guardar.js`: leer y escribir en el navegador",
            "`pantalla.js`: dibujar y escuchar",
          ],
        ],
      ],
      before: [
        "Tu lista funciona y conserva los datos",
        "Resolviste los comentarios de la segunda preentrega",
      ],
      project: "Repartes tu proyecto en módulos y le das la última revisión antes de entregarlo.",
      check: [
        "¿Qué hace `await` mientras llega la respuesta?",
        '¿Qué cambia al poner `type="module"` en el script?',
        "¿Cuándo conviene una clase y cuándo basta un objeto?",
      ],
      guide: {
        title: "Ordena y remata tu proyecto",
        objective: "dejar un código que otra persona entienda al abrirlo.",
        minutes: 110,
        steps: [
          "Separa tu proyecto en tres archivos y conéctalos con `import` y `export`.",
          "Ábrelo con el servidor local de tu editor: los módulos no cargan desde un archivo suelto.",
          "Repite los ocho casos de tu tabla y anota si alguno cambió.",
          "Pide al menos un dato a una API pública de práctica y muestra sus tres estados. Hazlo en un archivo aparte.",
          "Elige una función y explícala en voz alta, línea por línea, grabándote.",
        ],
        deliverable: "Proyecto en módulos, ejercicio de la API y la explicación grabada o escrita",
        criteria: [
          "Ningún archivo mezcla reglas y pantalla",
          "El ejercicio muestra carga, resultado y error",
          "La explicación usa tus palabras",
        ],
        feedback:
          "Si la consola menciona CORS o «origin null», abriste el archivo con doble clic: usa el servidor local.",
      },
    },
  },
  exams: {
    "modulo-5": {
      title: "Parcial: JavaScript desde cero",
      questions: [
        opcion(
          'Un campo de cantidad vale "4" y se calcula `cantidad + 1`. ¿Qué resulta?',
          '"41"',
          ["5", '"5"', "Un error"],
          "El valor de un campo es texto y `+` une textos. Convierte con `Number`.",
        ),
        opcion(
          "`const precios = [10, 20]; precios.push(30);` ¿Qué sucede?",
          "El array queda con tres elementos",
          ["Error, porque es constante", "Se crea otro array", "No pasa nada"],
          "`const` impide reasignar la variable, no modificar el contenido.",
        ),
        opcion(
          "¿Cuántas veces se ejecuta el cuerpo de `for (let i = 0; i <= 3; i++)`?",
          "4",
          ["3", "2", "Sin fin"],
          "Pasa por 0, 1, 2 y 3.",
        ),
        opcion(
          "Las notas van de 0 a 5 y se aprueba desde 3. Se evalúa primero `if (nota >= 0)` y luego `else if (nota >= 3)`. Con nota 4,",
          "entra en la primera y nunca llega a la segunda",
          ["entra en la segunda", "entra en las dos", "produce un error"],
          "Gana la primera condición verdadera: la más exigente va antes.",
        ),
        opcion(
          "Necesitas los nombres de los productos agotados. ¿Qué combinación usas?",
          "`filter` para los agotados y `map` para los nombres",
          ["`map` y luego `push`", "`find` y luego `sort`", "`forEach` con `return`"],
          "`filter` elige elementos y `map` transforma cada uno.",
        ),
        opcion(
          "Una función calcula un total y lo muestra con `console.log`, pero al usar su resultado aparece `undefined`. Falta",
          "`return`",
          ["`break`", "otro parámetro", "declarar con `const`"],
          "Mostrar no es devolver.",
        ),
        vf(
          '`JSON.parse(localStorage.getItem("tareas"))` devuelve `null` la primera vez que alguien entra.',
          true,
          "La clave no existe, `getItem` da `null` y `JSON.parse(null)` también. Hay que prever ese caso.",
        ),
        opcion(
          "Un comentario de un visitante se mostrará en la página. ¿Cuál es la opción segura?",
          "Asignarlo a `textContent`",
          [
            "Asignarlo a `innerHTML`",
            "Escribirlo con `document.write`",
            "Ponerlo en un atributo `onclick`",
          ],
          "`textContent` no interpreta etiquetas ni código.",
        ),
        opcion(
          "Un servidor responde 404 a un `fetch`. ¿Qué ocurre con la promesa?",
          "Se cumple, y `respuesta.ok` vale `false`",
          ["Se rechaza y va a `catch`", "Queda esperando", "Repite el pedido"],
          "`fetch` solo se rechaza cuando no logra comunicarse.",
        ),
        opcion(
          "Al borrar una tarea desaparecen todas las que tienen el mismo texto. La causa más probable es que",
          "se compara por el texto y no por un identificador",
          ["falta `preventDefault`", "el array usa `const`", "`localStorage` está lleno"],
          "Cada tarea necesita algo único que la distinga.",
        ),
      ],
    },
  },
});
