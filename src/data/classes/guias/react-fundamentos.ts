import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Por qué React y cómo crear un proyecto": {
    opening:
      "Imagina que agregas un producto al carrito y tienes que actualizar a mano el contador, el total, el botón y el aviso de envío gratis. Se te olvida uno y la página miente. React nació para que eso no te pase.",
    demo: [
      [
        "Terminal con npm create vite",
        "Escribo el comando, elijo React y JavaScript, entro a la carpeta e instalo. Cuando corre npm run dev aparece una dirección local: ese es mi proyecto encendido.",
      ],
      [
        "App.jsx junto al navegador",
        "Borro el contenido de ejemplo y escribo mi nombre. Guardo y la página cambia sola, sin recargar.",
      ],
    ],
    realCase:
      "Una panadería con una página de tres secciones que cambia dos veces al año no necesita React. El sistema donde esa misma panadería toma pedidos, suma, aplica descuentos y avisa cuando algo se agota, sí lo aprovecha.",
    closing:
      "Tú describes cómo se ve la pantalla con ciertos datos y React se encarga de actualizarla. Ya tienes el proyecto encendido; en la próxima clase empezamos a escribir en él.",
    mistakes: [
      ["Abrir index.html con doble clic", "Usa siempre la dirección que muestra npm run dev"],
      [
        "Ejecutar los comandos fuera de la carpeta del proyecto",
        "Revisa la ruta de la terminal; debe haber un package.json",
      ],
      [
        "Usar React para cualquier página",
        "Pregunta primero cuánto cambia la pantalla mientras se usa",
      ],
    ],
    practices: [
      "Lee el mensaje de error completo antes de cambiar código",
      "Deja abierta la terminal: ahí también avisa",
      "Empieza con una plantilla limpia y borra lo que no uses",
    ],
    activity: {
      objective: "Tener un proyecto de React funcionando y entender para qué casos sirve.",
      minutes: 40,
      resources: ["Node.js instalado", "Editor de código", "Terminal"],
      criteria: [
        "El proyecto arranca y muestra tu contenido",
        "Copiaste y explicaste el mensaje de la etiqueta sin cerrar",
        "Justificas React en los tres sitios con una razón sobre cambios en pantalla",
      ],
      deliverable: "Captura del proyecto y lista de los tres sitios con tu decisión.",
      feedback:
        'Si tu razón fue "porque es moderno", vuelve a pensarla: la pista está en cuántas partes de la pantalla cambian a la vez con un mismo dato.',
    },
    review: [
      [
        "¿Qué problema principal resuelve React?",
        "Mantener la pantalla de acuerdo con los datos cuando estos cambian",
        "Guardar datos en una base",
        "Hacer más bonitas las páginas",
        "Reemplazar a HTML en los buscadores",
      ],
      [
        "Detienes el servidor de Vite y recargas el navegador. ¿Qué pasa?",
        "La página deja de responder porque nadie la está sirviendo",
        "Sigue igual para siempre",
        "Se borra el proyecto",
        "Vite se enciende solo",
      ],
      {
        open: "¿Para qué sirve la carpeta src de un proyecto de Vite?",
        expected:
          "Es donde escribes tu código: componentes, estilos y el archivo que arranca la aplicación.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "JSX: HTML dentro de JavaScript": {
    opening:
      "Copias un pedazo de HTML que funciona perfecto, lo pegas en React y la pantalla se llena de rojo. No está dañado: está escrito para otro lugar. Hoy aprendes a traducirlo.",
    demo: [
      [
        "Un HTML con class, for y br pegado en App.jsx",
        "Leo el error y corrijo uno por uno: class pasa a className, for pasa a htmlFor y br se cierra con una barra.",
      ],
      [
        "Contador de cursos en cero con el operador and",
        "Aparece un cero suelto. Cambio la condición a mayor que cero y desaparece. Recuerda este cero: lo vas a encontrar en proyectos reales.",
      ],
    ],
    realCase:
      'En la app de un banco, el mismo espacio muestra "No tienes movimientos" o la lista de compras. Es una sola pantalla con una condición, no dos pantallas distintas.',
    closing:
      "Una sola raíz, todo cerrado, atributos con nombre de JavaScript, y llaves para insertar valores. Con eso conviertes casi cualquier HTML.",
    mistakes: [
      [
        "Escribir un if dentro de las llaves",
        "Usa el operador ternario o calcula antes del return",
      ],
      ["Usar lista.length con &&", "Compara: lista.length > 0 &&"],
      ["Poner comillas alrededor de las llaves", "Escribe src={foto}, sin comillas"],
    ],
    practices: [
      "Calcula los valores antes del return y deja el JSX limpio",
      "Usa un fragmento cuando no necesitas un div",
      "Prueba siempre con cero, uno y varios elementos",
    ],
    activity: {
      objective: "Convertir HTML en JSX y mostrar contenido según una condición.",
      minutes: 35,
      resources: ["Tu proyecto de Vite", "El HTML del enunciado"],
      criteria: [
        "El HTML queda convertido sin avisos en la consola",
        "Las dos condiciones funcionan con 0 y con 1 curso",
        "Explicas por qué se ven las etiquetas del texto con negrita",
      ],
      deliverable: "El archivo App.jsx y dos capturas, con 0 y con 2 cursos.",
      feedback:
        "Si las etiquetas de Cali aparecieron como texto, todo va bien: React te protege de insertar código que alguien escribió en un campo.",
    },
    review: [
      [
        '¿Cómo conviertes <label for="correo"> a JSX?',
        'Con htmlFor="correo"',
        'Con labelFor="correo"',
        "Se deja igual",
        "Con for={correo}",
      ],
      [
        "¿Por qué falla <br> en JSX?",
        "Porque toda etiqueta debe cerrarse, como <br />",
        "Porque br no existe en HTML",
        "Porque falta un className",
        "Porque va en mayúscula",
      ],
      {
        open: "¿Qué diferencia hay entre usar un ternario y usar && para mostrar algo?",
        expected: "El ternario elige entre dos opciones; && muestra una sola cosa o nada.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Componentes y props": {
    opening:
      "Tienes doce tarjetas de producto copiadas y pegadas. Te piden cambiar el borde. ¿Doce cambios? Hoy escribes la tarjeta una vez y la usas doce.",
    demo: [
      [
        "Captura de una tienda con recuadros de colores",
        "Encierro el encabezado, el panel y cada tarjeta. Los recuadros que se repiten son el mismo componente con datos distintos.",
      ],
      [
        "Componente Tarjeta con titulo, horas y nivel",
        "Cambio el texto en App y cambia la tarjeta. El componente no sabe de dónde viene el dato, solo lo recibe.",
      ],
    ],
    realCase:
      "El formulario de una EPS es un componente: la hoja es igual para todos y cada persona llega con sus datos. Nadie diseña una hoja nueva por paciente.",
    closing:
      "Un componente es una función que devuelve una parte de la pantalla, y las props son sus datos de entrada. Bajan del padre al hijo y el hijo solo las lee.",
    mistakes: [
      ["Pasar un número entre comillas", "Usa llaves: horas={20}"],
      ["Definir un componente dentro de otro", "Decláralo fuera o en su propio archivo"],
      [
        "Recibir (titulo, horas) como parámetros sueltos",
        "Las props llegan en un solo objeto: ({ titulo, horas })",
      ],
    ],
    practices: [
      "Nombra las props por lo que significan, no por su aspecto",
      "Un archivo por componente que se reutiliza",
      "Da valores por defecto a lo opcional",
    ],
    activity: {
      objective: "Dividir una pantalla en componentes y pasarles datos por props.",
      minutes: 60,
      resources: ["Papel para el boceto", "Tu proyecto de React"],
      criteria: [
        "El árbol dibujado coincide con el código",
        "Tarjeta recibe cuatro props y una tiene valor por defecto",
        "Panel muestra dos contenidos distintos con children",
      ],
      deliverable: "Foto del árbol y los tres archivos de componentes.",
      feedback:
        "Si para usar la Tarjeta tuviste que cambiarla por dentro, le faltaba una prop. Un buen componente se adapta desde afuera.",
    },
    review: [
      [
        "¿Con qué letra empieza el nombre de un componente?",
        "Con mayúscula, para distinguirlo de una etiqueta de HTML",
        "Con minúscula",
        "Con un guion",
        "Con el signo pesos",
      ],
      [
        'En ({ nivel = "Inicial" }), ¿cuándo se usa "Inicial"?',
        "Cuando quien usa el componente no envía nivel",
        "Siempre",
        "Cuando nivel es un número",
        "Solo la primera vez",
      ],
      {
        open: "¿En qué dirección viajan las props?",
        expected: "Del componente padre al hijo; el hijo no las modifica.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "useState: datos que cambian": {
    opening:
      "Escribes un contador con una variable, haces clic y no pasa nada. La consola dice que subió a cinco, pero la pantalla sigue en cero. ¿Quién miente? Nadie: nadie le avisó a React.",
    demo: [
      [
        "Contador con let y consola abierta",
        "La variable sube y la pantalla no. Cambio let por useState y ahora cada clic vuelve a dibujar.",
      ],
      [
        "Botón que suma tres veces",
        "Con cuenta más uno, sube solo uno, porque las tres líneas miran la misma foto. Con la función que recibe el valor anterior, suben tres.",
      ],
    ],
    realCase:
      "Piensa en el tablero de turnos de un banco. Cuando el cajero oprime el botón, el número cambia para todos. Si solo lo anotara en su libreta, nadie en la sala se enteraría.",
    closing:
      "El estado es la memoria del componente. Se cambia con su función, nunca directamente, y lo que se puede calcular no se guarda.",
    mistakes: [
      [
        "Escribir lista.push(...) y guardar la misma lista",
        "Crea una nueva: setLista([...lista, nuevo])",
      ],
      [
        "Leer el estado justo después de cambiarlo",
        "El valor nuevo llega en el siguiente dibujo; usa una constante",
      ],
      ["Guardar el total además de los productos", "Calcúlalo cada vez a partir de la lista"],
    ],
    practices: [
      "Usa la forma con función cuando dependes del valor anterior",
      "Pon el estado en el componente más bajo que lo necesite",
      "Nombra en pareja: cantidad y setCantidad",
    ],
    activity: {
      objective: "Manejar estado de una lista y calcular valores a partir de él.",
      minutes: 70,
      resources: ["Tu proyecto de React", "React Developer Tools, si lo tienes instalado"],
      criteria: [
        "Las cantidades nunca bajan de cero",
        "El total se calcula y no está en otro estado",
        "El botón de tres unidades funciona y explicas por qué falló la primera versión",
      ],
      deliverable: "Código del carrito y un párrafo con la diferencia entre las dos versiones.",
      feedback:
        "El estado quedó en el padre porque Producto lo cambia y Resumen lo lee. Si lo pusiste dentro de Producto, Resumen no puede verlo.",
    },
    review: [
      [
        "¿Qué devuelve useState(0)?",
        "Un arreglo con el valor actual y la función para cambiarlo",
        "Solo el número 0",
        "Un objeto con el total",
        "Una promesa",
      ],
      [
        "¿Cómo cambias solo la ciudad de un objeto usuario en estado?",
        'setUsuario({ ...usuario, ciudad: "Cali" })',
        'usuario.ciudad = "Cali"',
        'setUsuario("Cali")',
        "setCiudad(usuario)",
      ],
      {
        open: "¿Por qué se dice que el estado es una foto?",
        expected:
          "Porque durante un mismo dibujo el valor no cambia, aunque hayas pedido actualizarlo.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Eventos y formularios controlados": {
    opening:
      "Llenas un formulario largo, oprimes enviar, la página parpadea y todo se borra. Hoy evitas que eso le pase a tus usuarios.",
    demo: [
      [
        "Campo con value y sin onChange",
        "Escribo y no aparece nada. El campo está pegado al estado y nadie lo actualiza. Agrego onChange y vuelve a vivir.",
      ],
      [
        "Un solo objeto con cinco campos",
        "Una función cambiar sirve para todos: mira el nombre del campo y actualiza esa propiedad. Para la casilla leo checked.",
      ],
    ],
    realCase:
      "En la reserva de un restaurante, dos clics rápidos con mala señal terminan en dos mesas apartadas. Un botón desactivado mientras se envía evita la llamada incómoda.",
    closing:
      "El campo muestra el estado y cada tecla lo actualiza. Al enviar: preventDefault, validar, desactivar el botón y contar qué pasó.",
    mistakes: [
      ["Escribir onClick={borrar(id)}", "Se ejecuta al dibujar; usa onClick={() => borrar(id)}"],
      [
        "Poner la acción en el clic del botón",
        "Usa onSubmit en el formulario para que Enter también funcione",
      ],
      ["Empezar el campo con undefined", 'Usa "" como valor inicial'],
    ],
    practices: [
      "Cada campo con su label",
      "El error junto al campo, no en una alerta",
      "Conserva lo escrito cuando algo falla",
    ],
    activity: {
      objective: "Construir un formulario controlado con validación y envío seguro.",
      minutes: 70,
      resources: ["Tu proyecto de React", "Teclado, para probar sin ratón"],
      criteria: [
        "Un solo estado y una sola función manejan todos los campos",
        "Los errores aparecen junto a su campo",
        "Con doble clic se registra una sola reserva",
      ],
      deliverable:
        "Código del formulario y video corto o capturas del error, el envío y el resultado.",
      feedback:
        "Si con doble clic se registró dos veces, revisa que el botón se desactive antes de empezar la espera, no después.",
    },
    review: [
      [
        "¿Para qué sirve e.preventDefault() en onSubmit?",
        "Evita que el navegador recargue la página",
        "Borra el formulario",
        "Valida los campos",
        "Envía el correo",
      ],
      [
        "¿De dónde lee su valor un campo controlado?",
        "Del estado de React",
        "Del HTML original",
        "De la base de datos",
        "Del navegador",
      ],
      {
        open: "¿Por qué conviene usar onSubmit y no onClick en el botón?",
        expected:
          "Porque así el envío también funciona al oprimir Enter y se aprovecha el comportamiento del formulario.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Listas y claves": {
    opening:
      "Escribes una nota en el contacto de Ana, agregas a Beto al inicio y la nota de Ana ahora la tiene Beto. No es un fantasma: es una key mal puesta.",
    demo: [
      [
        "Lista con index como key y un campo de texto",
        "Escribo en la primera fila, agrego otra arriba y la nota se queda en la posición, no en la persona.",
      ],
      [
        "La misma lista con el id",
        "Repito el experimento y la nota viaja con su dueña. React ahora sabe quién es quién.",
      ],
    ],
    realCase:
      "En la fila de un hospital no te identifican por el puesto, sino por el documento. Si alguien entra primero, tu historia clínica sigue siendo la tuya.",
    closing:
      "Con map conviertes datos en elementos, y con una key estable React reconoce a cada uno. Filtrar y ordenar se calculan sin tocar la lista original.",
    mistakes: [
      [
        "Usar Math.random() como key",
        "Cambia en cada dibujo y se pierde lo escrito; usa el id del dato",
      ],
      ["Poner la key dentro del componente Tarjeta", "Va en el elemento que devuelve map"],
      ["Ordenar el estado con sort directo", "Copia primero: [...lista].sort(...)"],
    ],
    practices: [
      "Trae el id desde los datos, no lo inventes al dibujar",
      "Diseña el mensaje de lista vacía",
      "Compara nombres con localeCompare para respetar tildes",
    ],
    activity: {
      objective: "Mostrar, filtrar y ordenar una lista, y comprobar el efecto de la key.",
      minutes: 60,
      resources: ["Tu proyecto de React", "Ocho contactos inventados"],
      criteria: [
        "La búsqueda ignora mayúsculas",
        "Combina búsqueda, orden y favoritos a la vez",
        "Describes lo que pasó con la nota en los dos experimentos",
      ],
      deliverable: "Código del directorio y descripción del experimento con capturas.",
      feedback:
        "Si no viste diferencia entre índice e id, revisa que el campo de nota no esté controlado y que agregues al inicio, no al final.",
    },
    review: [
      [
        "¿Qué característica debe tener una key?",
        "Ser estable y única entre los elementos de esa lista",
        "Ser un número consecutivo",
        "Ser visible en pantalla",
        "Cambiar en cada dibujo",
      ],
      [
        "¿Qué método convierte una lista de datos en una lista de elementos?",
        "map",
        "push",
        "find",
        "forEach",
      ],
      {
        open: "¿Qué debe ver la persona cuando un filtro no encuentra nada?",
        expected: "Un mensaje que lo diga y una salida, como limpiar el filtro.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "useEffect y consumo de una API": {
    opening:
      'Buscas "ana", luego "anabel", y al final la pantalla muestra los resultados de "ana". La respuesta vieja llegó tarde y ganó. Hoy aprendes a no dejarla entrar.',
    demo: [
      [
        "Pestaña Red con conexión lenta",
        "Escribo rápido y veo varias peticiones que terminan en desorden. La última en llegar no es la última que pedí.",
      ],
      [
        "Función de limpieza que cancela",
        "Agrego el AbortController. Ahora las peticiones viejas aparecen canceladas y la pantalla siempre corresponde a lo escrito.",
      ],
    ],
    realCase:
      "Pides un domicilio y cambias la dirección. Si no cancelas el primer pedido, llegan los dos, y quizá el equivocado llega de último y es el que te quedas.",
    closing:
      "Un efecto sincroniza el componente con algo externo. Declara de qué depende, limpia lo que dejó andando y no lo uses para lo que cabe en un clic.",
    mistakes: [
      ["Olvidar el arreglo de dependencias", "Se ejecuta en cada dibujo; indica de qué depende"],
      [
        "Cambiar en el efecto un estado que está en sus dependencias",
        "Provoca un ciclo; revisa si ese valor se puede calcular",
      ],
      ["Marcar async la función del efecto", "Crea una función async adentro y llámala"],
    ],
    practices: [
      "Abre primero la API en el navegador para conocer el JSON",
      "Limpia siempre temporizadores, eventos y peticiones",
      "Espera un momento entre teclas antes de pedir",
    ],
    activity: {
      objective: "Consumir una API pública sin que una respuesta vieja reemplace a la nueva.",
      minutes: 75,
      resources: ["rickandmortyapi.com", "Pestaña Red del navegador"],
      criteria: [
        "Las imágenes tienen texto alternativo",
        "Con conexión lenta, los resultados corresponden a la última búsqueda",
        "Comparas el comportamiento con limpieza y sin ella",
      ],
      deliverable: "Código del buscador y dos capturas de la pestaña Red.",
      feedback:
        "Las peticiones marcadas como canceladas no son errores: son la prueba de que tu limpieza funciona.",
    },
    review: [
      [
        "¿Qué significa un arreglo de dependencias vacío?",
        "El efecto se ejecuta al aparecer el componente",
        "El efecto nunca se ejecuta",
        "Se ejecuta en cada tecla",
        "Es un error de sintaxis",
      ],
      [
        "Quieres filtrar una lista que ya tienes en estado. ¿Necesitas un efecto?",
        "No, se calcula mientras se dibuja",
        "Sí, siempre",
        "Solo si la lista es grande",
        "Sí, con setInterval",
      ],
      {
        open: "¿Qué hace la función que devuelve un efecto?",
        expected:
          "Deshace lo que el efecto dejó activo, antes de repetirlo o cuando el componente desaparece.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Estados de carga y error": {
    opening:
      "Una pantalla en blanco. ¿Está cargando? ¿Falló? ¿No hay nada? Tu usuario tampoco lo sabe, y se va. Hoy diseñas esas tres pantallas que casi nadie diseña.",
    demo: [
      [
        "Dirección de la API mal escrita",
        "El fetch no se queja: recibo un 404 y sigue de largo. Reviso response.ok y ahora sí lo trato como error.",
      ],
      [
        "Red en modo sin conexión",
        "Aparece el mensaje con el botón Reintentar. Vuelvo a conectar, lo oprimo y todo sigue. No hubo que recargar.",
      ],
    ],
    realCase:
      'Cuando un cajero automático dice "Transacción no realizada, no se debitó de su cuenta", respiras. Si solo dijera "Error 51", llamarías al banco.',
    closing:
      "Cargando, error, vacío y con datos. Una sola variable dice en cuál estás y cada una le cuenta a la persona qué hacer.",
    mistakes: [
      [
        'Mostrar "No hay resultados" mientras carga',
        "Decide según el estado, no según si la lista está vacía",
      ],
      ["Usar tres booleanos que se contradicen", "Una variable con cuatro valores posibles"],
      [
        "Mostrar el mensaje técnico",
        "Explica qué pasó y qué se puede hacer; lo técnico va a la consola",
      ],
    ],
    practices: [
      "Ofrece siempre un botón para reintentar",
      "Conserva lo que la persona escribió",
      "Prueba con la red lenta y apagada antes de entregar",
    ],
    activity: {
      objective: "Diseñar y provocar los cuatro estados de una pantalla con datos remotos.",
      minutes: 50,
      resources: ["Tu buscador de la clase anterior", "Pestaña Red"],
      criteria: [
        "Una sola variable controla los cuatro estados",
        "Reintentar funciona sin recargar",
        'El 404 de "sin resultados" no se muestra como falla',
      ],
      deliverable: "Cuatro capturas, una por estado, y lo que entendió quien leyó tus mensajes.",
      feedback:
        'Si la persona que leyó tus mensajes te preguntó "¿y ahora qué hago?", al texto le falta una acción, no una disculpa.',
    },
    review: [
      [
        "¿Qué propiedad indica si una respuesta de fetch fue exitosa?",
        "response.ok",
        "response.error",
        "response.done",
        "response.fail",
      ],
      [
        "¿Cuál es el primer estado al abrir una pantalla que pide datos?",
        "Cargando",
        "Vacío",
        "Error",
        "Con datos",
      ],
      {
        open: "¿Qué dos partes tiene un buen mensaje de error?",
        expected: "Qué pasó en palabras sencillas y qué puede hacer la persona ahora.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Navegación entre páginas con React Router": {
    opening:
      "Encuentras el personaje perfecto, copias la dirección, se la mandas a un amigo y él ve la página de inicio. Una aplicación sin direcciones es una casa sin número.",
    demo: [
      [
        "Rutas / , /personaje/:id y *",
        "Entro a un personaje y la dirección cambia. Escribo una ruta inventada y aparece mi página 404, con salida al inicio.",
      ],
      [
        "Búsqueda guardada en la dirección",
        "Escribo rick, copio el enlace y lo abro en otra pestaña. La búsqueda sigue ahí. Atrás y adelante también funcionan.",
      ],
    ],
    realCase:
      "Cuando compartes una casa de un portal inmobiliario, la otra persona ve esa casa con esas fotos. Alguien decidió que ese dato viviera en la dirección.",
    closing:
      "Cada pantalla con su dirección, Link para moverse, parámetros para el detalle y una ruta para lo que no existe. Con esto cierras un proyecto completo.",
    mistakes: [
      ["Usar <a href> para rutas internas", "Recarga todo y borra el estado; usa Link"],
      ["Olvidar la ruta comodín", 'Agrega path="*" con un enlace al inicio'],
      [
        "Probar solo entrando desde el inicio",
        "Recarga en el detalle, también después de publicar",
      ],
    ],
    practices: [
      "Guarda en la URL lo que se quiera compartir",
      "Cambia el título de la pestaña en cada página",
      "Haz que volver conserve la búsqueda",
    ],
    activity: {
      objective:
        "Completar una aplicación con varias páginas, direcciones propias y manejo de rutas inexistentes.",
      minutes: 120,
      resources: ["Tu buscador", "react-router", "Una cuenta de publicación gratuita"],
      criteria: [
        "Recargar en el detalle funciona en línea",
        "La búsqueda se conserva al volver",
        "Un personaje inexistente muestra un mensaje, no una pantalla rota",
      ],
      deliverable: "Enlace publicado, repositorio y lista de las cuatro comprobaciones.",
      feedback:
        "Si en tu equipo funciona y publicado da 404 al recargar, el código está bien: falta decirle al servidor que entregue index.html para todas las rutas.",
    },
    review: [
      [
        "En la ruta /personaje/:id, ¿qué representa :id?",
        "Una parte variable de la dirección",
        "Una palabra fija",
        "Un comentario",
        "El número de página",
      ],
      [
        "¿Qué componente crea un enlace interno sin recargar?",
        "Link",
        "Route",
        "Fetch",
        "Redirect",
      ],
      {
        open: "¿Por qué tener una página 404 propia?",
        expected:
          "Para que quien llega a una dirección equivocada entienda qué pasó y pueda seguir navegando.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
