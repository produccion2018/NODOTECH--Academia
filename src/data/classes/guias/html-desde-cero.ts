import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué pasa cuando abres una página": {
    opening:
      "Hola. Hoy vas a mirar algo que haces cientos de veces al día sin verlo: qué ocurre en el segundo que pasa entre escribir una dirección y ver la página.",
    demo: [
      [
        "Navegador con la pestaña Red abierta",
        "Abro las herramientas con F12, entro a Red y recargo. Cada renglón que aparece es una petición. Fíjate en la primera: es el documento HTML y respondió 200.",
      ],
      [
        "Clic en una hoja de estilos y en una imagen de la lista",
        "Este archivo da los colores y este otro es la foto. El navegador los pidió después de leer el HTML.",
      ],
      [
        "Dirección con una ruta inventada",
        "Ahora escribo una página que no existe. El servidor sí contestó, con 404: te oyó, pero no encontró lo que pediste.",
      ],
    ],
    realCase:
      "Cuando el sitio de tu colegio no abre el día de las notas, un 404 y un 500 cuentan historias distintas: en el primero la dirección está mal; en el segundo, el servidor tuvo un problema y recargar diez veces lo empeora.",
    closing:
      "Quédate con el recorrido: nombre, dirección numérica, petición, respuesta y dibujo en pantalla. En la próxima clase preparamos las herramientas para crear tu propia página.",
    mistakes: [
      [
        'Pensar que la página "vive" en tu navegador',
        "Recuerda que se pide al servidor en cada visita, aunque parte quede en caché",
      ],
      ["Culpar al internet por un 404", "Lee el código: 404 es una dirección que no existe"],
      [
        "Creer que abrir una página es una sola petición",
        "Mira la pestaña Red y cuenta los archivos",
      ],
    ],
    practices: [
      "Mira el código de estado antes de suponer la causa",
      "Lee la dirección completa: protocolo, dominio y ruta",
      "Separa el problema: ¿falla un sitio o fallan todos?",
    ],
    activity: {
      objective:
        "Reconocer en un sitio real las peticiones, los tipos de archivo y los códigos de respuesta.",
      minutes: 20,
      resources: ["Navegador de escritorio", "Un sitio que uses a diario", "Conexión a internet"],
      criteria: [
        "Registra el total de peticiones y el código de la primera",
        "Identifica un HTML, un CSS y una imagen",
        "El párrafo final explica el recorrido en orden y con palabras propias",
      ],
      deliverable: "Documento de una página con dos capturas y el párrafo.",
      feedback:
        "Si tu número de peticiones no coincide con el de otra persona, no es un error: depende de la caché y de los anuncios. Lo que sí debe coincidir es el orden del recorrido.",
    },
    review: [
      [
        "¿Qué servicio traduce un dominio a una dirección numérica?",
        "DNS",
        "CSS",
        "Lighthouse",
        "El editor de código",
      ],
      [
        "Un sitio responde con código 500. ¿Dónde está el problema?",
        "En el servidor",
        "En tu teclado",
        "En la ortografía de la dirección",
        "En la hoja de estilos",
      ],
      {
        open: "¿Qué hace cada uno: HTML, CSS y JavaScript?",
        expected:
          "HTML da estructura y significado, CSS da apariencia y JavaScript da comportamiento.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Herramientas: editor de código y navegador": {
    opening:
      "Un cocinero no empieza sin su tabla y su cuchillo. Tú necesitas dos herramientas, ambas gratuitas: un editor de código y un navegador. Vamos a dejarlas listas.",
    demo: [
      [
        "Visual Studio Code con la carpeta mi-pagina abierta",
        "Abro la carpeta completa, no un archivo suelto. A la izquierda veo todo mi proyecto y puedo crear index.html aquí mismo.",
      ],
      [
        "Editor y navegador lado a lado",
        "Escribo un párrafo, guardo con Control S y recargo. Si no guardo, el navegador sigue mostrando la versión anterior.",
      ],
      [
        "Inspector abierto cambiando un texto",
        "Cambio mi nombre desde el inspector. Se ve distinto, pero al recargar vuelve el original, porque nunca toqué el archivo.",
      ],
    ],
    realCase:
      "Muchas personas pierden una tarde entera porque tienen dos copias de index.html, una en Descargas y otra en el Escritorio, y editan una mientras miran la otra. Una sola carpeta por proyecto evita ese dolor de cabeza.",
    closing:
      "Ya tienes el ciclo que repetirás todo el curso: escribir, guardar, recargar y mirar. La próxima vez escribimos la estructura de un documento completo.",
    mistakes: [
      ["Editar una copia y mirar otra", "Comprueba la ruta en la barra del navegador"],
      [
        'Nombres como "Mi Página Final.html"',
        "Usa minúsculas, sin espacios ni tildes: mi-pagina.html",
      ],
      [
        "Hacer cambios en el inspector y perderlos",
        "Pásalos al archivo del editor antes de recargar",
      ],
    ],
    practices: [
      "Una carpeta por proyecto y una subcarpeta para imágenes",
      "Guarda antes de recargar, siempre",
      "Activa las extensiones visibles de archivo en tu sistema",
    ],
    activity: {
      objective:
        "Dejar funcionando el lugar de trabajo y comprobar la diferencia entre el archivo y lo que muestra el inspector.",
      minutes: 25,
      resources: [
        "Visual Studio Code",
        "Navegador",
        "Permiso para instalar programas, o un editor en línea si no lo tienes",
      ],
      criteria: [
        "La carpeta tiene index.html e imagenes con nombres correctos",
        "El cambio hecho en el editor se ve en el navegador",
        "Explica por qué el cambio del inspector desapareció",
      ],
      deliverable: "Dos capturas, editor y navegador, con la explicación debajo.",
      feedback:
        "Si el navegador muestra tus etiquetas como texto, el archivo quedó guardado como .txt. Cámbiale la extensión a .html y vuelve a abrirlo.",
    },
    review: [
      [
        "¿Qué archivo abre por defecto un servidor web en una carpeta?",
        "index.html",
        "inicio.docx",
        "pagina.txt",
        "principal.css",
      ],
      [
        "¿Cuál es el orden correcto para ver un cambio?",
        "Escribir, guardar y recargar",
        "Recargar, escribir y cerrar",
        "Inspeccionar y guardar",
        "Cerrar el editor y esperar",
      ],
      {
        open: "¿Para qué sirve el inspector si sus cambios no se guardan?",
        expected:
          "Para probar ideas y encontrar errores sobre la página antes de cambiar el archivo.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Estructura mínima de un documento HTML": {
    opening:
      "Copiar una plantilla toma dos segundos. Entenderla te ahorra horas. Hoy vas a escribir desde cero las líneas que tiene toda página del mundo, sabiendo qué hace cada una.",
    demo: [
      [
        "Archivo vacío donde se escribe doctype y html",
        "La primera línea le dice al navegador que use las reglas actuales. Después abro html y le pongo lang igual a es.",
      ],
      [
        "Se completa head con charset, viewport y title",
        "Todo esto es información sobre la página. No aparece en el contenido, pero sin charset las tildes se dañan y sin viewport el celular la muestra diminuta.",
      ],
      [
        "Validador del W3C con un error de cierre",
        "Olvidé cerrar un párrafo. El validador me dice la línea. Corrijo y vuelvo a comprobar.",
      ],
    ],
    realCase:
      '¿Has recibido un enlace por WhatsApp que muestra un título raro como "Documento sin título"? Alguien dejó vacío el title. Es lo primero que ven tus visitantes antes de entrar.',
    closing:
      "Doctype, html con idioma, head para la información y body para lo visible. Practica hasta escribirlo de memoria; la siguiente clase llena ese body.",
    mistakes: [
      ["Poner contenido visible dentro de head", "Lo que se ve va en body"],
      ["Cruzar etiquetas al cerrar", "Cierra primero la última que abriste"],
      ["Olvidar el idioma en html", 'Escribe lang="es" para que el lector pronuncie bien'],
    ],
    practices: [
      "Escribe un title distinto y descriptivo en cada página",
      "Usa sangría para ver qué contiene a qué",
      "Pasa el validador antes de dar por terminada una página",
    ],
    activity: {
      objective: "Escribir la estructura completa sin ayuda y corregirla con el validador.",
      minutes: 25,
      resources: [
        "Editor de código",
        "Validador del W3C",
        "La plantilla de la clase para comparar",
      ],
      criteria: [
        "Incluye doctype, lang, charset, viewport y title",
        "No quedan errores de anidación en el validador",
        "Anota con honestidad lo que olvidó en el primer intento",
      ],
      deliverable: "El archivo .html final y la lista de olvidos.",
      feedback:
        "Casi todos olvidan el viewport la primera vez. Si te pasó, no copies la línea: vuelve a escribirla mañana. La memoria se construye con el segundo intento.",
    },
    review: [
      [
        "¿Dónde va la línea meta viewport?",
        "Dentro de head",
        "Dentro de body",
        "Después de cerrar html",
        "En el archivo CSS",
      ],
      [
        "¿Qué cierra correctamente `<p><strong>Hola`?",
        "</strong></p>",
        "</p></strong>",
        "</p>",
        "</strong>",
      ],
      {
        open: "¿Qué diferencia hay entre head y body?",
        expected:
          "head guarda información sobre la página, como título y codificación; body contiene lo que la persona ve.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Títulos, párrafos y énfasis": {
    opening:
      "Imagina un periódico sin titulares: todo el texto del mismo tamaño, seguido. Nadie lo leería. Hoy conviertes un texto plano en algo que se entiende de un vistazo.",
    demo: [
      [
        "Una receta pegada como texto corrido en el navegador",
        "Escribí la receta con saltos de línea, pero el navegador los ignora y la muestra pegada. Necesita etiquetas.",
      ],
      [
        "Se agregan h1, h2 y párrafos",
        "Un h1 para el nombre del plato, un h2 para ingredientes y otro para preparación. No elegí h2 por su tamaño, sino porque es el segundo nivel.",
      ],
      [
        "Se marca una advertencia con strong",
        '"El aceite debe estar tibio" cambia el resultado, así que lo marco. Si marco todo, nada se destaca.',
      ],
    ],
    realCase:
      "Quien usa lector de pantalla suele saltar de título en título para encontrar lo que busca, igual que tú recorres un mercado mirando los letreros. Si pones un texto grande sin etiqueta de título, ese letrero no existe para esa persona.",
    closing:
      "Títulos en orden, una idea por párrafo y énfasis con cuentagotas. El tamaño se cambia después con CSS; el significado se decide aquí.",
    mistakes: [
      [
        "Elegir h4 porque se ve más pequeño",
        "Usa el nivel que corresponde y ajusta el tamaño con CSS",
      ],
      ["Separar párrafos con varios br", "Cada idea en su propio p"],
      ["Poner en negrita media página", "Marca solo lo que cambia una decisión"],
    ],
    practices: [
      "Un solo h1 que diga de qué trata la página",
      "Lee solo los títulos: deben contar la historia",
      "Usa em para el tono y strong para la importancia",
    ],
    activity: {
      objective: "Dar jerarquía a un texto real y justificar cada énfasis.",
      minutes: 30,
      resources: ["Un texto de al menos 200 palabras", "Editor y navegador"],
      criteria: [
        "Los niveles de título no se saltan",
        "Ningún párrafo reúne ideas distintas",
        "Cada strong y em tiene un comentario que lo justifica",
      ],
      deliverable: "El archivo HTML y la lista de títulos leída en orden.",
      feedback:
        "Haz la prueba con otra persona: léele solo tus títulos. Si no adivina el tema, el problema no está en las etiquetas sino en cómo los redactaste.",
    },
    review: [
      ["Después de un h2, ¿qué título corresponde a una subsección?", "h3", "h1", "h5", "strong"],
      [
        "¿Qué hace el navegador con varios espacios seguidos en un párrafo?",
        "Los muestra como uno solo",
        "Los respeta todos",
        "Marca un error",
        "Crea un renglón nuevo",
      ],
      {
        open: "¿Cuándo es correcto usar br?",
        expected: "Cuando el salto hace parte del contenido, como en una dirección o un poema.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Enlaces e imágenes con texto alternativo": {
    opening:
      "La web se llama red por una razón: las páginas están unidas con enlaces. Hoy conectas las tuyas y agregas imágenes que también entiende quien no puede verlas.",
    demo: [
      [
        "Árbol de carpetas y un enlace relativo",
        "Estoy en trabajos.html y quiero volver al inicio. Escribo index.html, sin barra ni dominio, porque están en la misma carpeta.",
      ],
      [
        "Ruta con dos puntos y barra",
        "Si estoy dentro de la carpeta blog, primero subo un nivel con punto punto barra y después entro a imagenes.",
      ],
      [
        "Se daña a propósito el nombre de una foto",
        "Cambio el nombre y la foto desaparece. Queda el texto alternativo. ¿Alcanza para saber qué falta? Si no, hay que reescribirlo.",
      ],
    ],
    realCase:
      'Una tienda de Bucaramanga escribía "imagen1" en el alt de todos sus zapatos. Para una compradora ciega, el catálogo decía: imagen uno, imagen uno, imagen uno. "Sandalia de cuero café, talla 37" sí vende.',
    closing:
      "El enlace dice a dónde lleva, la ruta parte del archivo donde estás y el alt cuenta lo que la imagen aporta. Si no aporta nada, va vacío.",
    mistakes: [
      ['Escribir "clic aquí" como texto del enlace', 'Describe el destino: "Ver mis trabajos"'],
      [
        "Usar una ruta de tu disco, como C:/fotos/ana.jpg",
        "Usa rutas relativas dentro del proyecto",
      ],
      ["Quitar el atributo alt en imágenes decorativas", 'Déjalo vacío: alt=""'],
    ],
    practices: [
      "Indica width y height para que la página no salte",
      "Nombra las fotos sin espacios ni tildes",
      "Lee el alt en voz alta, como por teléfono",
    ],
    activity: {
      objective: "Conectar dos páginas y describir imágenes según la función que cumplen.",
      minutes: 35,
      resources: ["Tres imágenes propias o con licencia libre", "Editor y navegador"],
      criteria: [
        "El menú funciona en las dos direcciones",
        "Cada alt corresponde a la función de la imagen y una decorativa lo tiene vacío",
        "Hay un enlace interno a una sección y uno externo",
      ],
      deliverable: "Carpeta comprimida con las dos páginas y las imágenes.",
      feedback:
        "Si las imágenes se ven en tu computador y no al enviar la carpeta, busca rutas que empiecen por tu disco. También revisa mayúsculas: Foto.jpg y foto.jpg son distintos en un servidor.",
    },
    review: [
      [
        "¿Qué valor de href abre el programa de correo?",
        "mailto:ana@ejemplo.com",
        "www.ana.com",
        "correo:ana",
        "#ana",
      ],
      [
        '¿Cómo enlazas a la sección con id "contacto" de la misma página?',
        'href="#contacto"',
        'href="contacto"',
        'href="/id/contacto"',
        'src="#contacto"',
      ],
      {
        open: "¿Qué debe decir el alt de un ícono de lupa que sirve como botón de búsqueda?",
        expected: '"Buscar", porque describe la función y no el dibujo.',
      },
    ],
    reviewMode: "sin-ia",
  },
  "Listas y tablas": {
    opening:
      "La lista del mercado y el horario del colegio se escriben distinto en papel. En HTML también. Hoy aprendes a elegir entre lista y tabla sin dudar.",
    demo: [
      [
        "Una receta escrita con guiones dentro de un párrafo",
        "Con guiones se parece a una lista, pero no lo es. La paso a ul y cada ingrediente a li: ahora un lector anuncia cuántos hay.",
      ],
      [
        "Preparación cambiada a ol",
        "Aquí el orden importa: si horneo antes de amasar, no hay pan. Uso ol y los números salen solos.",
      ],
      [
        "Horario construido con caption, thead y scope",
        'El encabezado con scope conecta cada dato con su día. Tapo los encabezados y mira: "inglés, física" ya no significa nada.',
      ],
    ],
    realCase:
      "Los horarios de los buses intermunicipales suelen publicarse como una foto de una tabla. No se puede buscar, ni ampliar bien, ni escuchar. Una tabla HTML de diez renglones resuelve las tres cosas.",
    closing:
      "Elementos sueltos, lista. Datos que se cruzan, tabla. Y las tablas nunca se usan para acomodar el diseño de la página.",
    mistakes: [
      ["Poner una sublista fuera del li", "Escríbela dentro del elemento al que pertenece"],
      ["Usar una tabla para poner cosas lado a lado", "Eso lo hace CSS"],
      ["Dejar una tabla sin encabezados", "Usa th con scope en filas y columnas"],
    ],
    practices: [
      "Pregunta si el orden cambia el resultado: si sí, usa ol",
      "Agrega caption para decir de qué trata la tabla",
      "Mantén tablas pequeñas pensando en el celular",
    ],
    activity: {
      objective: "Escoger la estructura adecuada para dos conjuntos de información cotidianos.",
      minutes: 30,
      resources: ["Una receta que conozcas", "Tu horario de la semana"],
      criteria: [
        "La receta tiene lista anidada y lista ordenada correctas",
        "La tabla incluye caption, thead, tbody y scope",
        "La reflexión nombra qué se pierde sin encabezados",
      ],
      deliverable: "El archivo practica.html y dos líneas de reflexión.",
      feedback:
        "Si el validador señala tus sublistas, casi siempre es porque quedaron entre dos li. Mueve la etiqueta de cierre del li hasta después de la sublista.",
    },
    review: [
      ["¿Qué etiqueta contiene cada elemento de una lista?", "li", "td", "ol", "dt"],
      [
        "¿Para qué sirve caption?",
        "Para dar título a una tabla",
        "Para crear una columna",
        "Para numerar una lista",
        "Para poner un pie de foto",
      ],
      {
        open: "¿Cómo decides entre ul y ol?",
        expected: "Si cambiar el orden altera el sentido se usa ol; si no, ul.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Etiquetas semánticas: header, main, section, footer": {
    opening:
      'Una casa donde todos los cuartos se llaman "cuarto" es difícil de recorrer. Así es una página hecha solo con div. Hoy les ponemos nombre a las zonas.',
    demo: [
      [
        "Portada de un medio con zonas resaltadas",
        "Dibujo recuadros: arriba la cabecera, debajo el menú, en el centro lo principal y al final el pie. Cada recuadro tiene su etiqueta.",
      ],
      [
        "Se reemplazan div por header, nav, main y footer",
        "La página se ve exactamente igual. Lo que cambió es que ahora cada parte dice qué es.",
      ],
      [
        "Árbol de accesibilidad del navegador",
        "Aquí se ven las regiones. Alguien con lector de pantalla puede saltar directo a main sin escuchar otra vez el menú.",
      ],
    ],
    realCase:
      "Piensa en la página de la alcaldía: treinta enlaces antes del contenido. Si no hay un main, quien usa lector de pantalla los oye todos cada vez que abre una noticia.",
    closing:
      "header, nav, main, section, article y footer describen; div solo agrupa. Pregunta qué es cada parte antes de escribirla.",
    mistakes: [
      ["Usar section para dar estilo", "Si no tiene tema ni título, usa div"],
      ["Poner dos main visibles", "Solo uno por página"],
      ["Creer que header solo puede ir arriba", "También puede ser la cabecera de un article"],
    ],
    practices: [
      "Dibuja las zonas en papel antes de programar",
      "Da un título a cada section",
      "Usa article para lo que se entendería por separado",
    ],
    activity: {
      objective:
        "Traducir una portada real a etiquetas con significado y armar la base del proyecto.",
      minutes: 35,
      resources: ["Papel y lápiz", "La portada de un sitio conocido", "Inspector del navegador"],
      criteria: [
        "El dibujo identifica al menos cinco zonas",
        "Señala dos diferencias con el código real",
        "La estructura propia tiene un solo main y títulos en cada section",
      ],
      deliverable: "Foto del dibujo y archivo con la estructura de tu página personal.",
      feedback:
        'Si dudas entre section y article, pregúntate si alguien podría compartir ese bloque solo. Una noticia sí: article. "Mis habilidades", no: section.',
    },
    review: [
      [
        "¿Qué etiqueta agrupa los enlaces principales de navegación?",
        "nav",
        "aside",
        "main",
        "article",
      ],
      ["¿Qué etiqueta NO tiene significado propio?", "div", "footer", "article", "header"],
      {
        open: "¿Qué diferencia hay entre section y article?",
        expected:
          "article se entiende por sí solo si se saca de la página; section agrupa contenido de un mismo tema dentro de ella.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Campos de formulario y etiquetas": {
    opening:
      "Todos hemos abandonado un formulario por cansancio. Hoy construyes uno que se llena rápido, incluso con una mano y en el bus.",
    demo: [
      [
        "Campo sin label y luego con label",
        "Hago clic en la palabra Correo y no pasa nada. La conecto con for e id, vuelvo a hacer clic y el cursor entra al campo.",
      ],
      [
        'Vista de celular con type="email" y type="tel"',
        "Mira el teclado: aquí aparece la arroba; en teléfono aparecen números. Solo cambié el type.",
      ],
      [
        "Grupo de radio dentro de fieldset",
        "Los tres comparten el mismo name, turno. Por eso, al elegir uno, se desmarca el otro.",
      ],
    ],
    realCase:
      'En una jornada de vacunación, un formulario pedía escribir la fecha como "dd/mm/aaaa" y cada quien la puso a su modo. Con type="date" todos los datos llegan en el mismo formato.',
    closing:
      "Cada campo necesita etiqueta, tipo y nombre. Y cada dato que pides necesita una razón. Si no la tienes, bórralo.",
    mistakes: [
      ["Usar el placeholder como etiqueta", "Desaparece al escribir; usa label"],
      ["Olvidar name", "Sin name, el dato no se envía"],
      ["Dar a cada radio un name distinto", "Comparte el mismo name en el grupo"],
    ],
    practices: [
      "Pide solo lo indispensable",
      "Escribe botones que digan la acción",
      "Prueba siempre en un celular real",
    ],
    activity: {
      objective:
        "Construir un formulario completo eligiendo el tipo de campo y justificando cada dato.",
      minutes: 40,
      resources: ["Editor de código", "Un celular para la prueba", "Navegador"],
      criteria: [
        "Todos los campos tienen label conectado y name",
        "Turno y temas están en fieldset con legend",
        "Justifica el dato que eliminó",
      ],
      deliverable: "Archivo HTML, captura en celular y explicación del dato eliminado.",
      feedback:
        'Para comprobar los nombres, envía el formulario con method="get" y mira la dirección: cada dato debe aparecer con su name. El que falte, no lo tiene.',
    },
    review: [
      ["¿Qué type muestra el teclado con arroba en el celular?", "email", "text", "arroba", "mail"],
      [
        "¿Qué etiqueta agrupa varias opciones relacionadas?",
        "fieldset",
        "label",
        "option",
        "group",
      ],
      {
        open: "¿Cuándo usas radio y cuándo checkbox?",
        expected: "radio para elegir una sola opción; checkbox para elegir varias o ninguna.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Validación nativa del navegador": {
    opening:
      "Con tres atributos puedes evitar la mitad de los errores de un formulario, sin una línea de JavaScript. También vas a descubrir por qué eso no basta.",
    demo: [
      [
        "Formulario con required y min",
        "Intento enviar vacío. El navegador me detiene, enfoca el campo y explica qué falta. No programé nada.",
      ],
      [
        "Campo con pattern y texto de ayuda",
        "Pido un código de cuatro números. Escribo la regla y, al lado, un ejemplo. La regla sin ejemplo solo produce rabia.",
      ],
      [
        "Inspector borrando required",
        "Borro el atributo y el formulario se envía vacío. Me tomó tres segundos. Por eso el servidor siempre debe comprobar otra vez.",
      ],
    ],
    realCase:
      'Un formulario de una beca rechazaba "Muñoz" y "D\'Luyz" porque solo permitía de la A a la Z. La validación no estaba protegiendo nada: estaba dejando personas por fuera.',
    closing:
      "La validación del navegador ayuda a la gente a no equivocarse. La del servidor protege el sistema. Necesitas las dos.",
    mistakes: [
      [
        "Exigir solo letras de la A a la Z en nombres",
        "Acepta tildes, eñes, espacios y apóstrofos",
      ],
      [
        'Confiar en que type="email" verifica el correo',
        "Solo mira el formato; se confirma enviando un mensaje",
      ],
      ["Dar la regla solo después del error", "Escríbela junto al campo desde el inicio"],
    ],
    practices: [
      "Prueba con datos que deben pasar y con datos que deben fallar",
      "Escribe un ejemplo del formato esperado",
      "Repite siempre las reglas en el servidor",
    ],
    activity: {
      objective: "Agregar reglas razonables y demostrar su límite.",
      minutes: 35,
      resources: ["El formulario de la clase anterior", "Inspector del navegador"],
      criteria: [
        "Hay ocho pruebas registradas con resultado",
        "Un apellido con eñe o tilde pasa sin problema",
        "Explica qué demuestra borrar required",
      ],
      deliverable: "Formulario actualizado y tabla de pruebas.",
      feedback:
        "Si tu pattern rechaza un caso válido, es demasiado estricto. Ante la duda, permite más y avisa: es peor perder una inscripción que corregir un dato.",
    },
    review: [
      ["¿Qué atributo impide enviar un campo vacío?", "required", "placeholder", "name", "title"],
      [
        "¿Quién tiene la última palabra al validar un dato?",
        "El servidor",
        "El navegador",
        "El CSS",
        "El teclado",
      ],
      {
        open: "¿Por qué se puede saltar la validación del navegador?",
        expected:
          "Porque la página está en manos de quien la visita y puede cambiarla con el inspector o enviar datos sin ella.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Revisión de accesibilidad con el teclado": {
    opening:
      "Guarda el mouse en el cajón. Durante esta clase vas a recorrer tu página solo con el teclado, como lo hace a diario mucha gente que no puede usar otra cosa.",
    demo: [
      [
        "Página recorrida con Tab",
        "Presiono Tab y sigo el recuadro con la mirada. Cada salto debe tener sentido: menú, contenido, formulario, pie.",
      ],
      [
        "Un div con apariencia de botón",
        "Este parece un botón, pero Tab lo ignora y Enter no hace nada. Lo cambio por button y funciona sin programar más.",
      ],
      [
        "Informe de Lighthouse con dos hallazgos",
        'Me señala contraste y una imagen sin alt. No detectó que mi enlace dice "clic aquí". Esa parte me toca a mí.',
      ],
    ],
    realCase:
      'Un mouse sin batería, un brazo enyesado o un temblor en las manos bastan para depender del teclado. La accesibilidad no es para "otros": es para cualquiera en algún momento.',
    closing:
      "Con esta revisión cierras el curso. Tu página tiene estructura, enlaces, formularios y ahora la puede usar más gente. Entrégala con orgullo.",
    mistakes: [
      [
        'Quitar el borde de foco porque "se ve feo"',
        "Diséñalo a tu gusto, pero que siempre se note",
      ],
      ["Confiar en el 100 de Lighthouse", "Es un comienzo; recorre la página a mano"],
      ["Simular botones con div", "Usa button para acciones y a para navegar"],
    ],
    practices: [
      "Haz el recorrido con Tab en cada entrega",
      "Revisa que el orden siga la lectura",
      "Observa a otra persona sin ayudarle",
    ],
    activity: {
      objective: "Encontrar y corregir barreras reales en tu propio proyecto.",
      minutes: 45,
      resources: [
        "Tu página personal",
        "Lighthouse en Chrome",
        "Una persona que te ayude diez minutos",
      ],
      criteria: [
        "La lista de foco está completa y en orden",
        "Corrige tres problemas y muestra el antes y el después",
        "Relata una duda observada en la otra persona",
      ],
      deliverable:
        "Tabla de problema, a quién afecta y solución, con los dos resultados de Lighthouse.",
      feedback:
        "Si el orden del foco salta, casi siempre el HTML está en un orden distinto al que se ve. Arréglalo moviendo el HTML, no con tabindex positivo.",
    },
    review: [
      [
        "¿Qué tecla activa un botón que tiene el foco?",
        "Enter o barra espaciadora",
        "Escape",
        "Tab",
        "Suprimir",
      ],
      [
        "¿Qué combinación retrocede al elemento anterior?",
        "Mayús + Tab",
        "Ctrl + Z",
        "Alt + F4",
        "Fin",
      ],
      {
        open: "¿Qué problema de accesibilidad no detecta una herramienta automática?",
        expected:
          'Que un texto alternativo o un enlace tenga sentido, por ejemplo un alt equivocado o "clic aquí".',
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
