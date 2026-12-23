import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Navegadores y servidores": {
    opening:
      "Abriste una página de noticias para leer un párrafo y tu celular descargó cinco megas. Hoy vas a ver exactamente en qué se fueron.",
    demo: [
      [
        "Pestaña Red ordenada por tamaño",
        "Ordeno de mayor a menor. Arriba está la foto de portada: ella sola pesa más que todo el texto del sitio.",
      ],
      [
        "Simulación 3G y recarga",
        "Cambio la velocidad y espero. Así la vive alguien en una vereda. Ahora sí duele la foto.",
      ],
    ],
    realCase:
      "Un plan de datos de cinco mil pesos se agota abriendo pocas páginas pesadas. Optimizar no es un lujo técnico: es respeto por el bolsillo de quien te visita.",
    closing:
      "Toda visita es una serie de pedidos y respuestas, y todas se pueden mirar. Acostúmbrate a abrir esta pestaña.",
    mistakes: [
      ["Confundir 401 con 403", '401 es "no sé quién eres"; 403, "no tienes permiso"'],
      ["Medir con la caché activa", "Desactívala para ver lo que vive una visita nueva"],
    ],
    practices: [
      "Revisa primero el documento principal",
      "Compara siempre con una red lenta",
      "Anota tamaño y número de peticiones antes de optimizar",
    ],
    activity: {
      objective: "Medir el peso real de una página y proponer mejoras con datos.",
      minutes: 30,
      resources: ["Navegador de escritorio", "Un sitio que uses"],
      criteria: [
        "Reporta peticiones, tamaño y tiempo con y sin 3G",
        "Identifica el recurso más pesado",
        "La mejora propuesta se apoya en un dato medido",
      ],
      deliverable: "Tabla de mediciones y párrafo de recomendaciones.",
      feedback:
        'Si el total "transferido" y el de "recursos" no coinciden, no te equivocaste: el primero viaja comprimido.',
    },
    review: [
      [
        "¿Qué cabecera o dato indica el resultado de una petición?",
        "El código de estado",
        "El color del botón",
        "El título de la página",
        "La extensión del archivo",
      ],
      [
        "¿Qué método HTTP se usa para enviar un formulario que crea un registro?",
        "POST",
        "GET",
        "HEAD",
        "OPEN",
      ],
      {
        open: "¿Qué diferencia hay entre navegador y servidor?",
        expected:
          "El navegador pide y muestra; el servidor recibe la petición y responde con archivos o datos.",
      },
    ],
    reviewMode: "sin-ia",
  },
  CSS: {
    opening:
      "El mismo HTML puede verse como un documento de 1995 o como una tienda moderna. La diferencia es una hoja de estilos. Vamos a escribirla.",
    demo: [
      [
        "Regla con variables en :root",
        "Guardo el color principal una vez. Lo cambio aquí y mira: cambiaron el título, el botón y los enlaces.",
      ],
      [
        "Regla tachada en el inspector",
        "Escribí un color y no se ve. El inspector la muestra tachada: otra regla le ganó. No adivino, miro.",
      ],
    ],
    realCase:
      "Una cadena de droguerías cambió su verde por otro. Con variables habrían tocado una línea; sin ellas, encontraron tonos viejos durante meses.",
    closing:
      "Conecta la hoja, define variables, usa rem y deja que el inspector te cuente quién gana.",
    mistakes: [
      ["Escribir estilos dentro del HTML", "Usa una hoja externa enlazada"],
      ["Agregar !important cuando algo no se ve", "Busca en el inspector qué regla ganó"],
    ],
    practices: [
      "Declara colores y espacios como variables",
      "Letra en rem, para respetar el tamaño que elige la persona",
      "Limita el largo del texto a unos 65 caracteres",
    ],
    activity: {
      objective: "Diseñar tarjetas con variables y comprobar sus medidas.",
      minutes: 45,
      resources: ["Tres textos e imágenes de cursos", "Editor y navegador"],
      criteria: [
        "Usa al menos cinco variables",
        "El cambio de color toca una sola línea",
        "El dibujo de la caja coincide con el inspector",
      ],
      deliverable: "Archivos y dos capturas con distinto color principal.",
      feedback:
        "Si tus medidas no coinciden, revisa si border-box está activo. Suele ser la causa.",
    },
    review: [
      [
        "¿Cómo se usa una variable de CSS llamada --marca?",
        "var(--marca)",
        "$marca",
        "--marca()",
        "get(marca)",
      ],
      [
        "¿Dónde se enlaza una hoja externa?",
        "En head con link",
        "Al final con img",
        "En el título",
        "Dentro de un párrafo",
      ],
      {
        open: "¿Por qué usar rem y no px para la letra?",
        expected: "Porque rem respeta el tamaño base que la persona configuró en su navegador.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Selectores: {
    opening:
      '"Oye, tú, el de camisa azul." Señalar bien ahorra confusiones. En CSS, elegir a quién le hablas es la mitad del oficio.',
    demo: [
      [
        "Tres reglas sobre el mismo enlace",
        "Etiqueta, clase e id. Gana el id, aunque esté primero. Cuento puntos y ya no es magia.",
      ],
      [
        "Menú recorrido con Tab y :focus-visible",
        "Con el mouse vi el hover. Con teclado necesito este otro estado, o la persona se pierde.",
      ],
    ],
    realCase:
      "En un proyecto heredado encontraron cuarenta !important. Cada uno se puso para ganarle al anterior. Era una discusión a gritos en la que nadie escuchaba.",
    closing: "Clases sencillas, especificidad baja y estados visibles para mouse y teclado.",
    mistakes: [
      ["Dar estilo con id", "Usa clases; un id es muy difícil de sobrescribir"],
      ["Escribir selectores larguísimos", "Una clase con buen nombre basta"],
    ],
    practices: [
      "Nombra por función: .menu-activo, no .azul",
      "Mantén la especificidad pareja",
      "Diseña :focus-visible junto con :hover",
    ],
    activity: {
      objective: "Construir un menú con estados completos y resolver un conflicto con argumentos.",
      minutes: 40,
      resources: ["Editor y navegador", "Una tabla de al menos seis filas"],
      criteria: [
        "Cada regla tiene su especificidad anotada",
        "El conflicto se resuelve sin !important",
        "El foco se distingue claramente",
      ],
      deliverable: "Archivos y captura del foco.",
      feedback:
        "Si al resolver el conflicto necesitaste un selector más largo, intenta al revés: haz más corto el que ganaba.",
    },
    review: [
      [
        "¿Qué selecciona `a:hover`?",
        "Un enlace con el puntero encima",
        "Todos los enlaces visitados",
        "Un enlace roto",
        "El primer enlace",
      ],
      [
        "¿Qué diferencia hay entre `.a .b` y `.a > .b`?",
        "El segundo solo toma hijos directos",
        "Ninguna",
        "El primero es más rápido",
        "El segundo usa id",
      ],
      {
        open: "¿Qué es la especificidad?",
        expected:
          "El peso de un selector, que decide qué regla gana cuando varias afectan al mismo elemento.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Modelo de caja": {
    opening:
      "Le pusiste trescientos de ancho y mide trescientos cuarenta y cuatro. No estás loco. Hoy vas a encontrar esos cuarenta y cuatro píxeles.",
    demo: [
      [
        "Dibujo de la caja en estilos calculados",
        "Aquí están: veinte de relleno a cada lado y dos de borde a cada lado. Sumo y aparece el número.",
      ],
      [
        "box-sizing cambiado en vivo",
        "Activo border-box y la tarjeta vuelve a medir trescientos. El contenido cedió espacio.",
      ],
    ],
    realCase:
      "Compras un marco de cincuenta centímetros y no cabe en el hueco de cincuenta, porque la medida era de la foto y no del marco. CSS hace exactamente lo mismo por defecto.",
    closing: "Contenido, relleno, borde y margen. Antes de mover algo, mira la caja.",
    summary: [
      "Toda caja suma contenido, relleno, borde y margen.",
      "El relleno separa por dentro; el margen separa de los vecinos.",
      "Con box-sizing: border-box, el ancho que escribes es el que ves.",
    ],
    mistakes: [
      ["Usar margen para agrandar un botón", "El margen no se puede tocar; usa padding"],
      ["Fijar height en cajas con texto", "Usa min-height"],
    ],
    practices: [
      "Empieza cada proyecto con border-box",
      "Usa gap entre hermanos",
      "Prueba con letra al 200 %",
    ],
    activity: {
      objective: "Calcular, dibujar y comprobar las medidas de una tarjeta.",
      minutes: 40,
      resources: ["Editor y navegador", "Papel para el dibujo"],
      criteria: [
        "El cálculo manual coincide con el inspector",
        "El botón mide 44 px o más",
        "Con título largo y letra ampliada nada se corta",
      ],
      deliverable: "Página, dibujo y explicación de los márgenes unidos.",
      feedback:
        "¿No lograste unir márgenes? Revisa que los elementos no estén en un contenedor flex o grid: allí no se unen.",
    },
    review: [
      [
        "¿Qué parte de la caja muestra el color de fondo del elemento?",
        "Contenido y relleno",
        "Solo el margen",
        "El espacio con el vecino",
        "Ninguna",
      ],
      [
        "¿Qué centra un bloque con ancho definido?",
        "margin-inline: auto",
        "padding: center",
        "border: auto",
        "float: middle",
      ],
      {
        open: "Nombra las cuatro partes de la caja desde adentro hacia afuera.",
        expected: "Contenido, padding, border y margin.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Flexbox: {
    opening:
      "Durante años, centrar algo en vertical fue un chiste entre programadores. Flexbox lo resolvió en dos líneas. Hoy son tuyas.",
    demo: [
      [
        "Contenedor que cambia a display flex",
        "Los hijos se ponen en fila. No los toqué a ellos: le hablé al padre.",
      ],
      [
        "Cambio de flex-direction a column",
        "El eje giró. Lo que antes repartía a lo ancho ahora reparte a lo alto. Por eso siempre pregunto primero por el eje.",
      ],
    ],
    realCase:
      "Los pasajeros en la fila del bus se acomodan solos: si uno se baja, los demás se corren. Ese es un contenedor flexible.",
    closing: "Padre, eje y reparto. Si algo no se alinea, revisa cuál es el eje principal.",
    mistakes: [
      ["Escribir justify-content en el hijo", "Va en el contenedor"],
      ["Reordenar con order y olvidar el teclado", "Cambia el orden en el HTML"],
    ],
    practices: [
      "Usa gap en vez de márgenes",
      "Permite que se acomode con flex-wrap",
      "Usa margin-left: auto para empujar un elemento",
    ],
    activity: {
      objective: "Resolver tres alineaciones frecuentes y su versión en celular.",
      minutes: 45,
      resources: ["Editor y navegador", "Inspector de Flexbox"],
      criteria: [
        "Los botones de las tarjetas quedan alineados abajo",
        "El eje principal está bien dibujado en las tres",
        "A 360 px no hay desbordamiento",
      ],
      deliverable: "Página y capturas con los ejes dibujados.",
      feedback:
        "¿El botón no baja? La tarjeta debe ser flex en columna, y el texto crecer con flex: 1 o el botón llevar margin-top: auto.",
    },
    review: [
      [
        "¿Qué propiedad alinea en el eje principal?",
        "justify-content",
        "align-items",
        "text-align",
        "flex-wrap",
      ],
      [
        "¿Qué hace flex-wrap: wrap?",
        "Permite pasar a otra línea si no caben",
        "Envuelve el texto en comillas",
        "Centra todo",
        "Invierte el orden",
      ],
      {
        open: "¿Qué cambia cuando pones flex-direction: column?",
        expected:
          "El eje principal pasa a ser vertical: justify-content actúa a lo alto y align-items a lo ancho.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Grid: {
    opening:
      "Un periódico, una vitrina, un tablero de ajedrez. Todos son rejillas. Hoy dibujas una página entera casi con palabras.",
    demo: [
      [
        "grid-template-areas escrito como un plano",
        "Cabecera, filtros, contenido, pie. Se parece al dibujo que hice en papel, porque es el dibujo.",
      ],
      [
        "Galería con auto-fit y minmax al angostar la ventana",
        "Cuatro columnas, tres, dos, una. No escribí ni una media query.",
      ],
    ],
    realCase:
      "Quien organiza un puesto de artesanías marca primero cuadros en la mesa y luego acomoda. Si llega una pieza grande, ocupa dos cuadros.",
    closing: "Grid para la página en dos dimensiones; Flexbox para lo que va adentro.",
    mistakes: [
      ["Un span 2 que se sale en celular", "Quítalo en pantallas angostas"],
      ["Usar 1fr con contenido muy ancho", "Escribe minmax(0, 1fr)"],
    ],
    practices: [
      "Dibuja el plano en papel",
      "Nombra las áreas por función",
      "Activa las líneas del inspector",
    ],
    activity: {
      objective: "Diseñar un catálogo adaptable con áreas y galería automática.",
      minutes: 50,
      resources: ["Papel", "Ocho cursos con título e imagen"],
      criteria: [
        "El plano cambia por debajo de 700 px",
        "La galería se adapta sin media queries",
        "Explica y corrige el problema del destacado",
      ],
      deliverable: "Página y tres capturas con líneas de rejilla.",
      feedback:
        "Si a 360 px aparece una columna fantasma, es tu elemento con span 2: creó una columna que no existía.",
    },
    review: [
      [
        "¿Qué crea tres columnas iguales?",
        "grid-template-columns: repeat(3, 1fr)",
        "columns: grid",
        "flex: 3",
        "grid: tres",
      ],
      [
        "¿Qué hace `grid-column: 1 / -1`?",
        "Ocupa de la primera a la última línea",
        "Oculta la columna",
        "Ocupa una columna",
        "Invierte la rejilla",
      ],
      {
        open: "¿Cuándo eliges Grid y cuándo Flexbox?",
        expected:
          "Grid cuando organizo filas y columnas a la vez; Flexbox para alinear en una sola dirección.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Responsive Design": {
    opening:
      "Tu página se ve perfecta… en tu computador. Pero quien la visita la abre en un celular con la pantalla rota y poca batería. Diseñemos para esa persona.",
    demo: [
      [
        "Página de ancho fijo a 360 px",
        "Aparece la barra horizontal. En vez de esconderla, busco al culpable: esta tabla con 900 de ancho.",
      ],
      [
        "Estilos base sin media query y uno solo para pantallas grandes",
        "Empiezo por lo pequeño. Cuando el texto queda muy ancho, ahí pongo el quiebre. Lo decide el contenido, no el modelo de un teléfono.",
      ],
    ],
    realCase:
      "En la fila del banco, con una mano sosteniendo papeles, intentas tocar un enlace de doce píxeles y abres el de al lado. Un botón de 44 cambia la experiencia.",
    closing: "Viewport, base pequeña, medidas flexibles y prueba en un aparato real.",
    mistakes: [
      ["Ocultar el desborde con overflow-x: hidden", "Encuentra el elemento que se sale"],
      ["Bloquear el zoom", "Déjalo; hay quien lo necesita para leer"],
    ],
    practices: [
      "Pon quiebres donde el diseño se dañe",
      "Imágenes con max-width: 100%",
      "Prueba con letra al 200 %",
    ],
    activity: {
      objective: "Diagnosticar y adaptar una página para cinco anchos.",
      minutes: 60,
      resources: ["Una página propia de ancho fijo", "Un celular"],
      criteria: [
        "La tabla registra problemas por cada ancho",
        "No usa más de dos quiebres",
        "No hay desplazamiento horizontal en ninguno",
      ],
      deliverable: "Tabla y capturas de antes y después.",
      feedback:
        "Para encontrar lo que se sale, agrega temporalmente un borde a todos los elementos. El que cruce la pantalla es el que buscas.",
    },
    review: [
      [
        "¿Por dónde conviene empezar a escribir estilos?",
        "Por la pantalla pequeña",
        "Por la más grande",
        "Por la impresora",
        "Por el modo oscuro",
      ],
      [
        "¿Qué hace srcset en una imagen?",
        "Ofrece varios tamaños para que el navegador elija",
        "Le pone borde",
        "La repite",
        "La convierte en video",
      ],
      {
        open: "¿Cómo decides dónde poner un punto de quiebre?",
        expected:
          "Donde el contenido empieza a verse mal al cambiar el ancho, no según un modelo de celular.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Bootstrap: {
    opening:
      "Tienes una tarde para entregar un panel y nadie va a mirar si el botón es original. Para eso existe Bootstrap. También vas a saber cuándo no usarlo.",
    demo: [
      [
        "Clases col-12 col-md-6 en acción",
        "En celular ocupa todo; desde tamaño mediano, la mitad. No escribí CSS.",
      ],
      [
        "Variables cambiadas para salir del azul",
        'Cambio el color principal y el radio. Ya no grita "hecho con Bootstrap".',
      ],
    ],
    realCase:
      "Es como un traje de alquiler: te saca del apuro y se ve bien, pero si vas a usarlo todos los días conviene uno a tu medida.",
    closing:
      "Úsalo por velocidad, no por miedo a CSS. Y personaliza con variables, nunca editando su archivo.",
    mistakes: [
      ["Modificar bootstrap.css directamente", "Sobrescribe con tus variables en otro archivo"],
      ["Poner columnas sin row ni container", "Respeta contenedor, fila y columna"],
    ],
    practices: [
      "Fija la versión que usas",
      "Revisa contraste de los colores por defecto",
      "Compara el peso con lo que de verdad usas",
    ],
    activity: {
      objective: "Construir rápido y evaluar con datos si valió la pena.",
      minutes: 60,
      resources: ["Documentación de Bootstrap 5", "Editor y navegador"],
      criteria: [
        "Funciona en los tres tamaños",
        "La tabla se desplaza sin romper la página",
        "La comparación incluye líneas, peso y tiempo",
      ],
      deliverable: "Página, sección rehecha y conclusión de cinco líneas.",
      feedback:
        'Si tu conclusión es "depende", dilo con condiciones: "lo usaría si… no lo usaría si…". Así se decide en un equipo.',
    },
    review: [
      ["¿En cuántas columnas divide la fila Bootstrap?", "12", "10", "8", "16"],
      [
        "¿Qué clase permite desplazar una tabla ancha?",
        "table-responsive",
        "table-move",
        "col-table",
        "scroll-12",
      ],
      {
        open: "¿En qué caso no usarías Bootstrap?",
        expected:
          "Cuando el diseño es muy propio o la página es tan pequeña que el peso y las clases sobran.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Sass: {
    opening:
      "Dos mil líneas de CSS en un archivo. Buscas el botón y aparece en siete lugares. Hoy repartes la casa en cuartos.",
    demo: [
      [
        "Carpeta con parciales y un main.scss",
        "Variables, base, botones, tarjetas. El principal solo los reúne con use.",
      ],
      [
        "Compilador en la terminal y CSS resultante",
        "Guardo aquí y se genera acá. El navegador nunca ve Sass, solo este archivo.",
      ],
    ],
    realCase:
      "Un recetario por capítulos se consulta mejor que mil hojas sueltas, pero al final el comensal solo recibe el plato. Sass es el recetario; el CSS, el plato.",
    closing:
      "Divide, reutiliza con mixins y anida poco. Y recuerda que el CSS actual ya trae variables y anidamiento.",
    mistakes: [
      ["Editar el CSS generado", "Cambia el .scss; lo demás se sobrescribe"],
      ["Anidar cinco niveles", "Máximo uno, más pseudoclases"],
    ],
    practices: [
      "Un parcial por componente",
      "Usa @use en lugar de @import",
      "Variables de CSS para lo que cambia en pantalla",
    ],
    activity: {
      objective: "Reorganizar estilos existentes sin cambiar su resultado visual.",
      minutes: 50,
      resources: ["El CSS de un proyecto tuyo", "Sass instalado con npm"],
      criteria: [
        "Al menos cuatro parciales con nombres claros",
        "La página se ve igual antes y después",
        "Señala tres cosas que CSS ya resuelve solo",
      ],
      deliverable: "Carpeta del proyecto y lista comparativa.",
      feedback:
        "Si algo cambió de aspecto, compara el orden: en CSS, dos reglas empatadas se deciden por cuál está de última, y al dividir ese orden pudo variar.",
    },
    review: [
      [
        "¿Qué es un mixin?",
        "Un bloque de estilos reutilizable",
        "Un color",
        "Un archivo de imagen",
        "Un error de compilación",
      ],
      ["¿Cómo se incluye un parcial hoy?", "@use", "@import siempre", "link", "require"],
      {
        open: "¿Qué diferencia hay entre una variable de Sass y una de CSS?",
        expected:
          "La de Sass desaparece al compilar; la de CSS existe en el navegador y puede cambiar mientras la página funciona.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
