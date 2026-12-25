import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "escritorio",
    hello:
      "Vas a construir una aplicación completa: lo que se ve, lo que piensa detrás, dónde se guardan los datos y cómo llega a internet.",
    hook: [
      "Full Stack es entender el viaje entero",
      "Alguien toca «Reservar». El navegador valida, el servidor decide, la base guarda y la pantalla responde. Cuando termines podrás construir cada tramo y encontrar en cuál se rompió.",
    ],
    firstWeek: [
      "Crea una carpeta de trabajo ordenada por módulos",
      "Mira la primera clase sobre cómo funciona Internet y dibuja el recorrido",
      "Instala el editor y configura tu navegador",
      "Abre un cuaderno de errores: qué falló, qué decía y cómo se arregló",
    ],
    ai: "Los fundamentos se escriben a mano. Puedes pedirle a un asistente que te explique un error o un concepto, pero no que resuelva el ejercicio: en la defensa del proyecto vas a cambiar tu código en el momento.",
    doubts: [
      ["¿Se puede empezar sin saber nada?", "Sí. La primera etapa parte de qué es Internet"],
      ["¿Cuánto tiempo pide?", "La práctica pesa más que los videos: varias sesiones por semana"],
      [
        "¿Qué pasa si me atraso?",
        "Las clases están grabadas; las fechas de entrega las ves en el aula",
      ],
    ],
    closing:
      "El cuaderno de errores te va a parecer una tarea de más durante dos semanas. Después será lo primero que abras.",
  },
  intro: {
    photo: "puesto",
    lead: "Tres etapas para ir de una página sola a una aplicación con usuarios, datos y dirección propia.",
    ideas: [
      [
        "Las capas de una aplicación",
        {
          kind: "tabla",
          headers: ["Capa", "Pregunta que responde", "Con qué"],
          rows: [
            ["Interfaz", "¿Qué ve y toca la persona?", "HTML, CSS, React"],
            ["Servidor", "¿Está permitido? ¿Es correcto?", "Node.js y Express"],
            ["Datos", "¿Qué hay que recordar?", "SQL"],
            ["Publicación", "¿Dónde vive?", "Vercel y Render"],
          ],
        },
      ],
      [
        "Una reserva, de punta a punta",
        {
          kind: "flujo",
          steps: [
            "Clic en Reservar",
            "Pedido al servidor",
            "¿Sesión válida?",
            "¿Hay cupo?",
            "Se guarda",
            "«Reserva confirmada»",
          ],
        },
        "Cada módulo de la carrera te enseña a construir una de estas flechas.",
      ],
    ],
    tools: [
      ["Editor de código y navegador", "Escribir, probar y depurar"],
      ["Git y GitHub", "Guardar el historial y colaborar"],
      ["Node.js", "Ejecutar JavaScript en el servidor"],
      ["MySQL o Neon", "Guardar y consultar datos"],
      ["Vercel y Render", "Publicar interfaz y servidor"],
    ],
    closing:
      "Durante la primera etapa ve anotando problemas de tu entorno que una aplicación podría resolver. Al llegar a React necesitarás elegir uno.",
  },
  project: {
    brief:
      "Construyes y publicas una aplicación para alguien que existe: un club que presta implementos, una fundación que recibe donaciones, un taller que agenda turnos. Tiene cuentas de usuario, datos que se conservan y reglas que el servidor hace cumplir. La base del código es tuya y la explicas.",
    requirements: [
      "Problema validado con al menos dos personas que lo tienen",
      "Interfaz en React adaptada a celular y computador",
      "Servidor con rutas que validan todo lo que reciben",
      "Base de datos con tres tablas relacionadas o más",
      "Registro, ingreso y dos niveles de permiso",
      "Estados de carga, vacío y error en cada pantalla con datos",
      "Claves en variables de entorno, nunca en el repositorio",
      "Versión publicada e historial de commits que cuente el avance",
    ],
    deliverables: [
      "Repositorio con instrucciones para ejecutarlo",
      "Dirección de la aplicación publicada y cuentas de prueba",
      "Diagrama de la base y lista de rutas",
      "Presentación de diez minutos y defensa individual",
    ],
    criteria: [
      "Una persona del público completa la tarea principal sin ayuda",
      "Nadie accede a datos ajenos cambiando una dirección",
      "El código se lee: nombres claros y funciones cortas",
      "Explicas y modificas la parte que se te pida",
    ],
  },
  milestones: [
    {
      after: "m4",
      title: "Propuesta y prototipo con datos locales",
      objective:
        "Comprobar que el problema es real y que ya puedes resolver la interacción principal en el navegador.",
      steps: [
        "Conversa con dos personas que tengan el problema y escribe qué hacen hoy.",
        "Define la tarea principal y dibuja sus pantallas.",
        "Construye con HTML, CSS y JavaScript la pantalla central, con datos en `localStorage`.",
        "Escribe una lista de lo que quedará fuera de la primera versión.",
      ],
      deliverable: "Documento de dos páginas y prototipo de la pantalla principal",
      criteria: [
        "El problema viene de las conversaciones",
        "La tarea principal se completa en el prototipo",
        "Hay límites claros de alcance",
      ],
      feedback:
        "El error habitual es querer demasiado. Si tu lista de funciones pasa de seis, quita las que no impidan completar la tarea principal y vuelve a presentar el alcance.",
      days: 180,
    },
    {
      after: "m8",
      title: "Aplicación conectada de punta a punta",
      objective: "Tener un solo recorrido funcionando completo antes de ampliar.",
      steps: [
        "Entrega el diagrama de la base con claves y relaciones.",
        "Implementa el recorrido principal desde React hasta la base y de regreso.",
        "Agrega registro e ingreso, y protege en el servidor la ruta que guarda.",
        "Pídele a otra persona que clone el repositorio y lo ejecute con tus instrucciones.",
      ],
      deliverable: "Repositorio, diagrama de la base y lista de rutas",
      criteria: [
        "Los datos sobreviven a reiniciar el servidor",
        "El servidor rechaza datos inválidos aunque la interfaz los deje pasar",
        "Otra persona logró ejecutarlo",
      ],
      feedback:
        "Mira primero si el servidor confía en lo que llega de la interfaz: identificadores, precios o permisos enviados por el navegador se vuelven a comprobar. Corrige eso antes de agregar pantallas.",
      days: 420,
    },
    {
      after: "m9",
      title: "Revisión de seguridad",
      objective: "Encontrar y cerrar puertas antes de publicar.",
      steps: [
        "Con dos cuentas de prueba, intenta ver y cambiar datos de la otra modificando identificadores.",
        "Envía a cada ruta datos vacíos, enormes y de otro tipo.",
        "Busca claves en el historial del repositorio, no solo en los archivos actuales.",
        "Escribe cada hallazgo con su riesgo y su arreglo.",
      ],
      deliverable: "Tabla de hallazgos, correcciones y prueba de que funcionan",
      criteria: [
        "Se probó cada ruta que modifica datos",
        "Los mensajes de error no muestran detalles internos",
        "Las claves expuestas fueron reemplazadas y no solo borradas",
      ],
      feedback:
        "Una clave que estuvo en el historial se considera pública: se cambia en el servicio que la emitió. Después de corregir, repite exactamente las mismas pruebas.",
      days: 480,
    },
  ],
  modules: {
    m1: {
      photo: "globo",
      lead: "Entiendes qué ocurre cuando se abre una página y escribes las tuyas con HTML ordenado.",
      why: [
        "Todo lo demás se apoya aquí",
        "React, los formularios, la accesibilidad y los buscadores dependen de un HTML bien escrito. Un error en la base se paga en cada capa que le pongas encima.",
      ],
      ideas: [
        [
          "Pedir y responder",
          {
            kind: "flujo",
            steps: [
              "El navegador pide",
              "DNS dice dónde",
              "El servidor responde",
              "El navegador arma la página",
            ],
          },
          "Esta conversación se llama HTTP y la vas a programar tú en el módulo de backend.",
        ],
        [
          "Leer una respuesta del servidor",
          {
            kind: "tabla",
            headers: ["Código", "Significa"],
            rows: [
              ["200", "Aquí está"],
              ["301", "Se mudó a otra dirección"],
              ["404", "No existe"],
              ["500", "Falló el servidor"],
            ],
          },
        ],
      ],
      before: [
        "Ordenas archivos en carpetas sin perderlos",
        "Puedes instalar programas en tu computador",
      ],
      project: "Aprendes a escribir la estructura y los formularios que tendrá tu aplicación.",
      check: [
        "¿Qué hace el DNS y qué hace el servidor?",
        "¿Qué etiqueta usarías para un botón que envía y cuál para ir a otra página?",
        "¿Qué ve quien no carga tus imágenes?",
      ],
      guide: {
        title: "La ficha de un servicio",
        objective: "maquetar con HTML una página parecida a la que tendrá tu proyecto.",
        minutes: 150,
        steps: [
          "Elige un servicio cercano, como una peluquería o una cancha, y reúne sus datos reales con permiso.",
          "Escribe la página con sus regiones semánticas, horario en tabla y servicios en lista.",
          "Agrega un formulario de reserva con los tipos de campo adecuados y validación nativa.",
          "Abre la pestaña de red del navegador, recarga y anota tres pedidos con su código de respuesta.",
          "Pásala por el validador y recórrela solo con el teclado.",
        ],
        deliverable: "Carpeta de la página y los tres pedidos anotados",
        criteria: [
          "Sin errores graves en el validador",
          "El formulario se completa con el teclado",
          "Se explica qué trae cada pedido",
        ],
        feedback: "Si no aparece ningún pedido, abre la pestaña de red antes de recargar.",
      },
    },
    m2: {
      photo: "colores",
      lead: "Pasas del documento gris a una interfaz que se acomoda a cualquier pantalla.",
      why: [
        "Mucha gente solo te verá en un celular",
        "Diseñar primero para lo pequeño te obliga a decidir qué importa. Ampliar después es fácil; recortar, no.",
      ],
      ideas: [
        [
          "¿Flexbox o Grid?",
          {
            kind: "comparacion",
            columns: [
              { title: "Flexbox", items: ["Una dirección", "Menú, botones en fila"] },
              { title: "Grid", items: ["Filas y columnas a la vez", "Galería, tablero"] },
            ],
          },
        ],
        [
          "Por qué no se aplica mi estilo",
          {
            kind: "flujo",
            steps: [
              "¿Cargó el archivo?",
              "¿El selector encuentra algo?",
              "¿Otra regla le gana?",
              "¿La propiedad vale para ese elemento?",
            ],
          },
          "El inspector del navegador responde las cuatro preguntas.",
        ],
      ],
      before: ["Tu HTML usa etiquetas con significado", "Sabes abrir el inspector"],
      project:
        "Defines la apariencia base: colores, tipografía, espacios y comportamiento en celular.",
      check: [
        "¿Qué incluye el ancho de una caja con `box-sizing: border-box`?",
        "¿Cuándo usarías Bootstrap y cuándo CSS propio?",
        "¿Qué contraste mínimo necesita un texto normal?",
      ],
      guide: {
        title: "De 360 a 1440 píxeles",
        objective: "lograr que una misma página funcione en todos los tamaños.",
        minutes: 180,
        needs: ["La página del módulo anterior"],
        steps: [
          "Dibuja la versión de celular y la de computador.",
          "Define en variables cuatro colores, tres tamaños de letra y una escala de espacios.",
          "Maqueta primero para 360 píxeles y agrega cambios a medida que crece.",
          "Prueba a 360, 768 y 1440: no debe haber desplazamiento horizontal.",
          "Revisa contraste y foco visible, y corrige.",
        ],
        deliverable: "Página con estilos y tres capturas",
        criteria: [
          "Nada se sale del ancho",
          "Los valores se repiten desde variables",
          "El foco del teclado se ve siempre",
        ],
        feedback:
          "Para encontrar qué se desborda, pon un borde a todos los elementos por un momento: `* { outline: 1px solid red }`.",
      },
    },
    m3: {
      photo: "teclado",
      lead: "El módulo más largo de la etapa, y el que más cambia la forma de pensar.",
      why: [
        "Antes de escribir código, se piensa",
        "Un algoritmo mal pensado no se arregla con un lenguaje mejor. Por eso empiezas con papel y terminas depurando errores reales.",
      ],
      ideas: [
        [
          "Descomponer un problema",
          {
            kind: "flujo",
            steps: [
              "¿Qué recibo?",
              "¿Qué devuelvo?",
              "Un caso a mano",
              "Pasos",
              "Código",
              "Casos límite",
            ],
          },
        ],
        [
          "Un turno de taller, en datos",
          {
            kind: "tabla",
            headers: ["Dato", "Tipo", "Cuidado"],
            rows: [
              ["Placa", "Texto", "Mayúsculas y espacios"],
              ["Hora", "Texto o número", "No comparar «9» con «10» como texto"],
              ["Pagado", "Booleano", "No guardar «sí» y «no»"],
              ["Repuestos", "Array", "Puede estar vacío"],
            ],
          },
        ],
      ],
      before: ["Conectas archivos a una página", "Tienes cuaderno de errores en marcha"],
      project: "Escribes las reglas de tu aplicación como funciones que se prueban sin pantalla.",
      check: [
        "¿Qué diferencia hay entre devolver un valor y mostrarlo?",
        "¿Cuándo una función flecha no conviene?",
        "¿Cómo averiguas en qué línea se dañó un dato?",
      ],
      guide: {
        title: "El motor de los turnos",
        objective: "resolver con funciones las reglas de un caso parecido a tu proyecto.",
        minutes: 240,
        steps: [
          "Escribe en papel las reglas: horario de 8 a 17, turnos de una hora, dos vehículos por turno.",
          "Haz una tabla con diez casos y su resultado esperado.",
          "Programa `hayCupo`, `reservar`, `cancelar` y `resumenDelDia`.",
          "Ejecuta los diez casos y muestra cuáles pasan.",
          "Introduce un error a propósito, encuéntralo con el depurador y escribe el recorrido.",
        ],
        deliverable: "Archivo con las funciones, los diez casos y el relato de la depuración",
        criteria: [
          "Los casos incluyen la última hora y el turno lleno",
          "Cada función devuelve un resultado",
          "Se usó el depurador y no solo `console.log`",
        ],
        feedback:
          "Si fallan los casos del borde, busca comparaciones con `<` donde corresponde `<=`, y horas guardadas como texto.",
      },
    },
    m4: {
      photo: "pantalla",
      lead: "Unes lógica y página, hablas con otros servidores y le pones tipos a tu código.",
      why: [
        "Aquí la página se vuelve aplicación",
        "Formularios que explican el error, datos que no se pierden, información que llega de afuera. Es lo mismo que hará React, visto por dentro.",
      ],
      ideas: [
        [
          "Un error que TypeScript ve antes",
          {
            kind: "comparacion",
            columns: [
              { title: "JavaScript", items: ["`usuario.nombe`", "Falla cuando alguien lo usa"] },
              {
                title: "TypeScript",
                items: ["«nombe no existe en Usuario»", "Falla mientras escribes"],
              },
            ],
          },
        ],
        [
          "Esperar sin congelar",
          {
            kind: "flujo",
            steps: ["Pides", "Muestras «Cargando»", "¿`ok`?", "Sí: datos", "No: aviso y reintento"],
          },
        ],
      ],
      before: ["Tus funciones devuelven resultados", "Usas `map` y `filter` con soltura"],
      project:
        "Construyes el prototipo de la pantalla principal. Al terminar haces el primer parcial y la primera preentrega.",
      check: [
        "¿Qué guarda `localStorage` y qué no deberías guardar ahí?",
        "¿Qué pasa si olvidas `await`?",
        "¿Por qué los datos de una API necesitan un tipo y además una comprobación?",
      ],
      guide: {
        title: "Agenda en el navegador",
        objective: "construir la interacción central de tu proyecto sin servidor.",
        minutes: 240,
        needs: ["Las funciones del módulo 3"],
        steps: [
          "Conecta tus funciones a un formulario y a una lista en pantalla.",
          "Muestra cada error junto a su campo, en palabras claras.",
          "Guarda en `localStorage` y maneja el caso de datos dañados.",
          "Trae un dato de una API pública, con carga y error.",
          "Pasa el archivo de reglas a TypeScript y anota qué errores encontró.",
        ],
        deliverable: "Prototipo funcionando y lista de errores que mostró TypeScript",
        criteria: [
          "La pantalla se dibuja desde los datos",
          "Un JSON dañado no rompe la página",
          "No se usa `any` para callar errores",
        ],
        feedback:
          "Si TypeScript marca muchos errores, empieza por definir el tipo principal, por ejemplo `Turno`. La mayoría desaparece sola.",
      },
    },
    m5: {
      photo: "terminal",
      lead: "Guardas la historia de tu proyecto y aprendes a trabajar con otros sin pisarse.",
      why: [
        "«final_v3_ahora_sí.zip»",
        "Todos hemos hecho esa carpeta. Git la reemplaza por una historia donde cada cambio tiene autor, fecha y motivo, y se puede volver atrás.",
      ],
      ideas: [
        [
          "Un cambio, de tu equipo al proyecto",
          {
            kind: "flujo",
            steps: ["Rama nueva", "Cambios", "Commit", "Push", "Pull request", "Revisión", "Merge"],
          },
        ],
        [
          "Mensajes que sirven",
          {
            kind: "comparacion",
            columns: [
              { title: "No dicen nada", items: ["cambios", "arreglo", "asdf"] },
              {
                title: "Cuentan qué y por qué",
                items: ["Rechaza turnos en domingo", "Corrige el total cuando no hay repuestos"],
              },
            ],
          },
        ],
      ],
      before: [
        "Usas la terminal para moverte entre carpetas",
        "Tienes un proyecto propio para versionar",
      ],
      project:
        "Abres el repositorio donde vivirá todo tu proyecto y fijas cómo vas a trabajar en él.",
      check: [
        "¿Qué diferencia hay entre `git add` y `git commit`?",
        "¿Qué te dice Git cuando hay un conflicto?",
        "¿Qué archivos no deben subirse nunca?",
      ],
      guide: {
        title: "Un conflicto en buenos términos",
        objective: "practicar el flujo completo, incluido lo que todos temen.",
        minutes: 120,
        steps: [
          "Crea el repositorio de tu prototipo con un `.gitignore` y un README.",
          "Haz una rama y dos commits pequeños con mensajes claros.",
          "En otra rama cambia la misma línea y provoca un conflicto al unir.",
          "Resuélvelo leyendo las marcas y comprueba que la aplicación sigue funcionando.",
          "Abre un pull request y pide a alguien, o a ti al día siguiente, una revisión escrita.",
        ],
        deliverable: "Enlace al repositorio con el pull request",
        criteria: [
          "Los commits son pequeños",
          "El conflicto quedó resuelto sin perder cambios",
          "La revisión tiene al menos una observación útil",
        ],
        feedback:
          "Si te asustaste y quieres volver, `git merge --abort` deja todo como estaba antes de unir.",
      },
    },
    m6: {
      photo: "monitor",
      lead: "Reconstruyes tu interfaz con componentes que se mantienen al día con los datos.",
      why: [
        "De dar órdenes a describir",
        "Con el DOM dibujabas la lista a mano. React hace ese trabajo; el tuyo pasa a ser decidir qué datos existen y dónde viven.",
      ],
      ideas: [
        [
          "¿Dónde vive el estado?",
          {
            kind: "flujo",
            steps: [
              "¿Quién lo usa?",
              "¿Uno solo? Ahí",
              "¿Varios? En el padre común",
              "¿Se calcula? No lo guardes",
            ],
          },
        ],
        [
          "Carpetas por tema",
          {
            kind: "comparacion",
            columns: [
              { title: "Por tipo", items: ["`componentes/` con 60 archivos", "`hooks/` con 20"] },
              { title: "Por función", items: ["`turnos/`", "`cuenta/`", "`compartido/`"] },
            ],
          },
        ],
      ],
      before: [
        "Entiendes módulos, promesas y desestructuración",
        "Tu proyecto está en un repositorio",
      ],
      project:
        "Armas la interfaz del proyecto con rutas, formularios y todos sus estados, usando datos de prueba.",
      check: [
        "¿Qué provoca que un componente se vuelva a ejecutar?",
        "¿Cuándo no hace falta `useEffect`?",
        "¿Qué muestra tu pantalla cuando la lista llega vacía?",
      ],
      guide: {
        title: "La interfaz de tu proyecto",
        objective: "pasar de prototipo a una interfaz por componentes.",
        minutes: 300,
        steps: [
          "Dibuja el árbol de componentes y marca dónde vive cada estado.",
          "Crea las rutas principales y una para dirección inexistente.",
          "Construye el formulario principal con mensajes por campo.",
          "Simula un servidor con un retraso de un segundo y prueba carga, vacío y error.",
          "Escribe un hook propio para el pedido de datos y úsalo en dos pantallas.",
        ],
        deliverable: "Aplicación de React en el repositorio y el dibujo del árbol",
        criteria: [
          "Ningún dato calculable está en el estado",
          "Las tres situaciones se pueden provocar",
          "El hook se usa de verdad en dos lugares",
        ],
        feedback:
          "Si pasas una propiedad por cuatro niveles, revisa el dibujo: quizá ese estado vive demasiado arriba o falta componer con `children`.",
      },
    },
    m7: {
      photo: "servidores",
      lead: "Programas la parte que nadie ve y en la que todos confían.",
      why: [
        "El navegador es territorio ajeno",
        "Cualquiera puede cambiar lo que tu página envía. Las reglas que importan se comprueban en el servidor, siempre.",
      ],
      ideas: [
        [
          "El camino de un pedido",
          {
            kind: "flujo",
            steps: [
              "Llega `POST /turnos`",
              "¿Quién eres?",
              "¿Puedes?",
              "¿Los datos sirven?",
              "Guardar",
              "201",
            ],
          },
        ],
        [
          "Responder con precisión",
          {
            kind: "tabla",
            headers: ["Situación", "Código"],
            rows: [
              ["Datos incorrectos", "400"],
              ["No ha ingresado", "401"],
              ["Ingresó, pero no tiene permiso", "403"],
              ["No existe", "404"],
              ["Falla nuestra", "500"],
            ],
          },
        ],
      ],
      before: ["Manejas promesas y errores", "Sabes qué significa cada código de respuesta"],
      project: "Creas las rutas de tu aplicación, con ingreso y permisos.",
      check: [
        "¿Qué diferencia hay entre autenticar y autorizar?",
        "¿Por qué no se guarda una contraseña, ni siquiera cifrada?",
        "¿Qué hace `next()` en un middleware?",
      ],
      guide: {
        title: "Una API con reglas",
        objective: "programar el servidor del recorrido principal de tu proyecto.",
        minutes: 300,
        steps: [
          "Escribe la lista de rutas con método, datos que recibe y respuestas posibles.",
          "Prográmalas con datos en memoria.",
          "Agrega validación y devuelve qué campo falló y por qué.",
          "Implementa registro e ingreso con la contraseña procesada por una función de hash con sal.",
          "Con dos usuarios, comprueba que ninguno pueda modificar lo del otro.",
        ],
        deliverable: "Servidor en el repositorio y colección de pruebas de cada ruta",
        criteria: [
          "Cada ruta tiene al menos un caso correcto y dos incorrectos",
          "401 y 403 se usan bien",
          "El dueño de un dato sale de la sesión y no del cuerpo del pedido",
        ],
        feedback:
          "Si un usuario pudo tocar lo ajeno, seguramente buscas por identificador y no compruebas a quién pertenece. Agrega esa condición a la consulta.",
      },
    },
    m8: {
      photo: "archivo",
      lead: "Diseñas dónde y cómo se guarda la información para que siga siendo cierta con el tiempo.",
      why: [
        "El código cambia; los datos se quedan",
        "Una pantalla se rehace en una tarde. Una base mal diseñada con dos años de datos adentro acompaña al proyecto toda su vida.",
      ],
      ideas: [
        [
          "De la frase a las tablas",
          {
            kind: "tabla",
            headers: ["Frase", "Diseño"],
            rows: [
              ["Un cliente tiene muchos turnos", "`turnos.cliente_id`"],
              [
                "Un turno usa varios servicios y un servicio está en muchos turnos",
                "Tabla intermedia `turno_servicio`",
              ],
              ["El correo no se repite", "`UNIQUE`"],
            ],
          },
        ],
        [
          "Que la base también cuide",
          [
            "`NOT NULL` impide huecos",
            "`UNIQUE` impide duplicados",
            "La clave foránea impide huérfanos",
            "Una transacción hace todo o nada",
          ],
        ],
      ],
      before: [
        "Tu API funciona con datos en memoria",
        "Tienes clara la lista de datos del proyecto",
      ],
      project:
        "Conectas la base real. Cierras la etapa con el segundo parcial y la segunda preentrega.",
      check: [
        "¿Qué problema resuelve una tabla intermedia?",
        "¿Por qué se usan parámetros y no texto pegado en una consulta?",
        "¿Qué cambia si usas PostgreSQL en vez de MySQL?",
      ],
      guide: {
        title: "La memoria de tu aplicación",
        objective: "diseñar la base, cargarla y conectarla con tu servidor.",
        minutes: 270,
        steps: [
          "Escribe en frases las reglas del negocio y subraya sustantivos y relaciones.",
          "Dibuja tablas, claves y restricciones. Pídele a alguien que te haga tres preguntas que la base deba responder.",
          "Crea las tablas con un archivo SQL que se pueda volver a ejecutar.",
          "Carga datos inventados y responde las tres preguntas.",
          "Reemplaza los datos en memoria por consultas con parámetros.",
        ],
        deliverable: "Diagrama, archivo de creación, consultas y servidor conectado",
        criteria: [
          "Las restricciones reflejan las reglas",
          "Las tres preguntas se responden",
          "Ninguna consulta se arma uniendo texto",
        ],
        feedback:
          "Si te encuentras con columnas `servicio1`, `servicio2`, `servicio3`, ahí hay una relación de muchos a muchos esperando su tabla.",
      },
    },
    m9: {
      photo: "cerraduras",
      lead: "Miras tu propia aplicación con ojos de quien quiere aprovecharse de ella, y la corriges.",
      why: [
        "Funciona no es lo mismo que segura",
        "Una aplicación puede pasar todas sus pruebas y mostrar los datos de cualquiera a quien cambie un número en la dirección.",
      ],
      ideas: [
        [
          "Dónde no va una clave",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Queda expuesta",
                items: [
                  "En el código",
                  "En el frontend, aunque tenga un nombre raro",
                  "En un commit borrado",
                ],
              },
              {
                title: "Queda guardada",
                items: ["Variable de entorno del servidor", "Gestor de secretos del proveedor"],
              },
            ],
          },
        ],
        [
          "El error, para cada quien",
          {
            kind: "tabla",
            headers: ["Quién lo lee", "Qué recibe"],
            rows: [
              ["La persona", "«No pudimos guardar. Intenta de nuevo»"],
              ["Tú, en el registro", "Hora, ruta y causa, sin contraseñas"],
              ["Un curioso", "Nada que le sirva"],
            ],
          },
        ],
      ],
      before: ["El recorrido principal funciona completo", "Atendiste la segunda preentrega"],
      project:
        "Haces la revisión de seguridad sobre tu propia aplicación. Es la tercera preentrega.",
      check: [
        "¿Qué protege CORS y qué no?",
        "¿Qué haces si una clave llegó al repositorio?",
        "¿Por qué se limita la cantidad de intentos de ingreso?",
      ],
      guide: {
        title: "Auditoría de tu propia API",
        objective: "encontrar fallas reales en tu proyecto, y solo en el tuyo.",
        minutes: 180,
        needs: ["Dos cuentas de prueba", "Aplicación en local, con datos inventados"],
        steps: [
          "Haz una tabla con todas las rutas: quién debería poder usarlas y qué comprueba hoy el servidor.",
          "Repite cada una sin sesión, con la otra cuenta y con datos absurdos.",
          "Revisa que ningún mensaje muestre consultas, rutas de archivos ni versiones.",
          "Limita los intentos de ingreso y el tamaño de lo que se recibe.",
          "Vuelve a ejecutar todas las pruebas.",
        ],
        deliverable: "Tabla de rutas antes y después",
        criteria: [
          "Están todas las rutas",
          "Cada hallazgo tiene prueba y arreglo",
          "Se trabajó solo en el entorno propio",
        ],
        feedback:
          "Si no encontraste nada, prueba lo aburrido: listar, borrar y actualizar. Suelen quedar fuera de la revisión.",
      },
    },
    m10: {
      photo: "cables",
      lead: "Tu aplicación sale de tu computador y queda al alcance de cualquiera.",
      why: [
        "«En mi equipo funciona»",
        "Publicar descubre lo que dabas por hecho: una ruta de archivo, una clave que solo tú tienes, un servicio que se duerme. Por eso se publica pronto y no el último día.",
      ],
      ideas: [
        [
          "Dónde vive cada parte",
          {
            kind: "tabla",
            headers: ["Parte", "Dónde", "Necesita"],
            rows: [
              ["Interfaz", "Vercel", "La dirección de la API"],
              ["Servidor", "Render", "Claves y puerto"],
              ["Base", "Neon o MySQL alojado", "Copias y acceso limitado"],
              ["Imágenes", "Cloudinary", "Límite de tamaño y tipo"],
            ],
          },
        ],
        [
          "Antes de avisar que está listo",
          [
            "Prueba desde otro celular con datos móviles",
            "Crea una cuenta nueva desde cero",
            "Revisa el registro de errores",
            "Comprueba que sabes volver a la versión anterior",
          ],
        ],
      ],
      before: ["La revisión de seguridad está cerrada", "Las claves salen de variables de entorno"],
      project: "Publicas, pruebas con personas y preparas la defensa. Es el último parcial.",
      check: [
        "¿Qué diferencia hay entre vista previa y producción?",
        "¿Qué registros de DNS cambias para usar tu dominio?",
        "¿Qué haces si la nueva versión falla?",
      ],
      guide: {
        title: "Publicar sin sustos",
        objective: "dejar tu proyecto en línea y con un plan si algo falla.",
        minutes: 240,
        steps: [
          "Escribe la lista de variables de entorno, sin sus valores.",
          "Publica base, servidor e interfaz, en ese orden, y conéctalos.",
          "Envía un correo de prueba y sube una imagen desde la versión publicada.",
          "Pide a tres personas que completen la tarea principal desde su celular y anota qué pasó.",
          "Publica un cambio con un error, detéctalo en el registro y vuelve a la versión anterior.",
        ],
        deliverable: "Dirección publicada, notas de las tres personas y relato de la vuelta atrás",
        criteria: [
          "Funciona fuera de tu red",
          "Las tres personas terminaron, o se corrigió lo que lo impidió",
          "La vuelta atrás se practicó",
        ],
        feedback:
          "Si la primera visita tarda mucho, algunos planes gratuitos apagan el servidor cuando no se usa. Avísalo en la pantalla de carga y cuéntalo en tu presentación.",
      },
    },
  },
  exams: {
    m4: {
      title: "Parcial de la etapa 1: web y JavaScript",
      questions: [
        opcion(
          "Al enviar un formulario la página se recarga y se pierde lo escrito. ¿Qué falta?",
          "`evento.preventDefault()`",
          ["`return true`", "`await`", "Un `id` en el botón"],
          "El envío normal del formulario recarga; ese método lo evita.",
        ),
        opcion(
          "Quieres seis tarjetas en tres columnas que se vuelvan una en el celular. La herramienta más directa es",
          "Grid con una regla para pantallas pequeñas",
          ["una tabla HTML", "posición absoluta", "saltos de línea"],
          "Grid organiza filas y columnas y se ajusta con una regla.",
        ),
        opcion(
          "Dos reglas dan color al mismo título: `.aviso h2` y `h2`. Gana",
          "`.aviso h2`, por ser más específica",
          ["`h2`, por ser más corta", "la que esté en otro archivo", "ninguna"],
          "Una clase más una etiqueta pesa más que una etiqueta sola.",
        ),
        opcion(
          '`const turnos = []; if (turnos) console.log("hay")` muestra',
          "hay",
          ["nada", "un error", "undefined"],
          "Un array vacío cuenta como verdadero. Se pregunta por `turnos.length`.",
        ),
        opcion(
          '`["9", "10", "2"].sort()` devuelve',
          '["10", "2", "9"]',
          ['["2", "9", "10"]', '["9", "10", "2"]', "Un error"],
          "Ordena como texto, carácter por carácter. Para números hace falta una función de comparación.",
        ),
        opcion(
          "Una función usa `fetch` y su resultado se imprime como `Promise { <pending> }`. Hay que",
          "esperarla con `await`",
          ["convertirla con `Number`", "usar `var`", "agregar un `return` vacío"],
          "Una función asíncrona devuelve una promesa.",
        ),
        opcion(
          "¿Cuál dato no debe guardarse en `localStorage`?",
          "La contraseña de la persona",
          ["El tema oscuro", "El filtro elegido", "Un borrador sin datos privados"],
          "Cualquier código que corra en la página puede leerlo.",
        ),
        vf(
          'Una imagen que solo decora debe llevar `alt=""`.',
          true,
          "Así el lector de pantalla la omite en lugar de leer el nombre del archivo.",
        ),
        opcion(
          "TypeScript indica que `cliente` podría ser `undefined`. La mejor respuesta es",
          "comprobar que existe antes de usarlo",
          ["declararlo `any`", "borrar el tipo", "pasar el archivo a JavaScript"],
          "El aviso señala un caso real que hay que atender.",
        ),
        opcion(
          "El servidor contesta 500. El problema está en",
          "el servidor",
          ["la dirección que escribiste", "tu conexión", "la hoja de estilos"],
          "Los códigos 5xx indican fallas del lado del servidor.",
        ),
      ],
    },
    m8: {
      title: "Parcial de la etapa 2: React, servidor y datos",
      questions: [
        opcion(
          "Cometiste un error en `main` y ya lo compartiste. La forma segura de deshacerlo es",
          "`git revert`, que crea un commit contrario",
          [
            "borrar el repositorio",
            "reescribir la historia a la fuerza",
            "editar el commit en GitHub",
          ],
          "Conserva la historia que otros ya tienen.",
        ),
        opcion(
          "Un componente hace `lista.push(x); setLista(lista)` y no se actualiza porque",
          "es el mismo array: React no ve un valor nuevo",
          ["falta una `key`", "`push` no existe", "`setLista` es lenta"],
          "Se envía una copia: `[...lista, x]`.",
        ),
        opcion(
          "Un `useEffect` calcula `total` a partir de `productos` y lo guarda en otro estado. Lo mejor es",
          "calcular `total` directamente al dibujar",
          ["agregar otro efecto", "guardarlo en `localStorage`", "usar un temporizador"],
          "Es un valor derivado; el efecto sobra y puede quedar desactualizado.",
        ),
        opcion(
          "Una persona con sesión intenta borrar el turno de otra. El servidor responde",
          "403",
          ["401", "200", "500"],
          "Está identificada, pero no tiene permiso.",
        ),
        opcion(
          "La interfaz oculta el botón «Eliminar» a quien no es administrador. Eso",
          "no protege nada si el servidor no lo comprueba",
          ["es suficiente", "reemplaza el ingreso", "evita los errores 500"],
          "Cualquiera puede enviar el pedido sin usar el botón.",
        ),
        opcion(
          "La mejor forma de guardar contraseñas es",
          "el resultado de una función de hash lenta con sal",
          [
            "en texto, en una base privada",
            "cifradas, con la clave en el código",
            "en `localStorage`",
          ],
          "No se pueden recuperar ni siquiera desde adentro.",
        ),
        opcion(
          "Un estudiante cursa varios talleres y cada taller tiene varios estudiantes. Hace falta",
          "una tabla intermedia de inscripciones",
          [
            "una columna con nombres separados por comas",
            "una tabla por taller",
            "repetir al estudiante",
          ],
          "Es una relación de muchos a muchos.",
        ),
        opcion(
          '`"SELECT * FROM usuarios WHERE correo = \'" + correo + "\'"` es peligroso porque',
          "lo que escriba la persona puede cambiar la consulta",
          ["es muy lento", "usa mayúsculas", "no funciona en MySQL"],
          "Es una inyección SQL. Se evita con parámetros.",
        ),
        opcion(
          "Se cobra y se descuenta el cupo en dos consultas. Si la segunda falla, el cobro debe deshacerse. Se usa",
          "una transacción",
          ["un `JOIN`", "un índice", "un `LIMIT`"],
          "Todo se confirma junto o nada se guarda.",
        ),
        vf(
          "Una clave foránea impide crear un turno para un cliente que no existe.",
          true,
          "La base rechaza la fila que apunta a un registro inexistente.",
        ),
      ],
    },
    m10: {
      title: "Parcial de la etapa 3: seguridad y publicación",
      questions: [
        opcion(
          "Subiste una clave a GitHub y la borraste en el commit siguiente. Lo primero es",
          "anularla y generar otra en el servicio",
          ["nada, ya se borró", "poner el repositorio en privado", "cambiar el nombre del archivo"],
          "Sigue en el historial y pudo haberse copiado en segundos.",
        ),
        opcion(
          "Una variable que llega al código del navegador",
          "puede leerla cualquier visitante",
          ["queda oculta por el proveedor", "se cifra sola", "solo la ve el administrador"],
          "En la interfaz solo van valores públicos.",
        ),
        opcion(
          "CORS bloquea el pedido de tu interfaz a tu API. La solución correcta es",
          "permitir en el servidor el origen de tu interfaz",
          [
            "permitir cualquier origen con credenciales",
            "pedir a la gente que cambie de navegador",
            "quitar el ingreso",
          ],
          "Se autoriza lo necesario y nada más.",
        ),
        vf(
          "CORS impide que alguien llame a tu API desde un programa que no sea un navegador.",
          false,
          "Es una regla que aplican los navegadores. La protección real es comprobar sesión y permisos.",
        ),
        opcion(
          "Un mensaje muestra al visitante la consulta SQL que falló. El problema es que",
          "revela detalles internos que ayudan a atacar",
          ["es muy largo", "está en inglés", "no tiene color"],
          "El detalle va al registro; la persona recibe un mensaje útil y corto.",
        ),
        opcion(
          "Tu API recibe un `precio` desde el carrito. ¿Qué haces?",
          "Buscar el precio en la base y descartar el recibido",
          ["Usarlo, viene de tu página", "Redondearlo", "Pedirlo dos veces"],
          "Lo que llega del navegador puede haber sido modificado.",
        ),
        opcion(
          "La interfaz publicada llama a `http://localhost:3000`. El resultado es que",
          "falla para todos los demás",
          ["funciona igual", "usa el servidor de Vercel", "solo falla en la noche"],
          "Esa dirección apunta al equipo de quien visita.",
        ),
        opcion(
          "¿Para qué sirve una vista previa?",
          "Probar un cambio en línea antes de que llegue a los usuarios",
          ["Guardar copias de la base", "Acelerar el sitio", "Ocultar errores"],
          "Es una versión publicada aparte de la principal.",
        ),
        opcion(
          "Una hora después de publicar aumentan los errores. Lo más prudente es",
          "volver a la versión anterior y después investigar",
          ["esperar a mañana", "borrar el registro", "publicar más cambios sin probar"],
          "Primero se detiene el daño.",
        ),
        opcion(
          "La gente sube fotos de 15 MB y la página se vuelve lenta. Conviene",
          "limitar tamaño y tipo, y entregar versiones reducidas",
          ["guardarlas en la base como texto", "prohibir las fotos", "aumentar la letra"],
          "Se valida al recibir y se sirve el tamaño que hace falta.",
        ),
      ],
    },
  },
});
