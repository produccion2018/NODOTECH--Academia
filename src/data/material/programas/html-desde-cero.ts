import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "pantalla",
    hello:
      "En cuatro semanas vas a escribir tu propia página, etiqueta por etiqueta, y vas a entender qué hace cada una.",
    hook: [
      "Toda página empieza en un archivo de texto",
      "El sitio de tu banco, el de una noticia y el de una panadería se apoyan en lo mismo: un archivo HTML que cualquiera puede aprender a leer.",
    ],
    firstWeek: [
      "Instala el editor de código que muestra la segunda clase",
      "Crea una carpeta llamada `mi-pagina` y guarda ahí todo lo del curso",
      "Abre una página que te guste y mira su código con las herramientas del navegador",
      "Escribe tu primer archivo a mano, sin copiarlo de otro lado",
    ],
    ai: "En este curso escribes las etiquetas tú. Un asistente puede hacer una página en segundos, pero si no sabes leerla tampoco sabrás arreglarla cuando se vea mal.",
    doubts: [
      ["¿Necesito saber programar?", "No. HTML describe contenido; no hay cálculos ni lógica"],
      [
        "¿Puedo hacerlo desde el celular?",
        "Puedes ver las clases; para escribir la página necesitas un computador",
      ],
      [
        "¿Mi página se verá bonita?",
        "Se verá ordenada. Los colores y la distribución son tema de CSS",
      ],
    ],
    closing:
      "La primera clase responde algo que usas todos los días y quizá nunca te preguntaste: qué ocurre entre que escribes una dirección y aparece la página.",
  },
  intro: {
    photo: "monitor",
    lead: "HTML es el lenguaje con el que se dice qué es cada cosa en una página: esto es un título, esto un enlace, esto un formulario.",
    ideas: [
      [
        "Etiquetas que dicen qué es cada cosa",
        {
          kind: "tabla",
          headers: ["Quieres poner", "Etiqueta", "Por qué importa"],
          rows: [
            ["El título de la página", "`<h1>`", "Un lector de pantalla lo anuncia primero"],
            ["Tu correo", "`<a>`", "Se puede tocar y abre un mensaje"],
            ["Tu foto", "`<img>`", "Lleva una descripción para quien no la ve"],
          ],
        },
      ],
      [
        "HTML no trabaja solo",
        {
          kind: "comparacion",
          columns: [
            { title: "HTML", items: ["El contenido y su significado", "Lo que aprendes aquí"] },
            { title: "CSS", items: ["Colores, tamaños y posición"] },
            { title: "JavaScript", items: ["Lo que pasa al hacer clic"] },
          ],
        },
        "Una página con buen HTML se entiende incluso si las otras dos fallan.",
      ],
    ],
    tools: [
      ["Editor de código", "Escribir los archivos con colores y avisos de error"],
      ["Navegador", "Ver la página e inspeccionar su código"],
      ["Validador del W3C", "Encontrar etiquetas mal cerradas o mal usadas"],
    ],
    closing:
      "Reúne desde ya lo que irá en tu página: un párrafo sobre ti, una foto que puedas publicar y dos trabajos o intereses que quieras mostrar.",
  },
  project: {
    brief:
      "Vas a construir tu página personal: alguien que no te conoce debe poder entrar, saber quién eres, ver tus trabajos y escribirte. Todo con HTML ordenado, sin plantillas.",
    requirements: [
      "Un solo `<h1>` y títulos en orden, sin saltos de nivel",
      "Al menos tres enlaces que funcionan, uno de ellos a un trabajo tuyo",
      "Una imagen propia o con permiso de uso, con texto alternativo que la describa",
      "Una lista o una tabla usada para lo que sirve",
      "Un formulario de contacto con etiquetas visibles y campos validados",
      "Regiones `header`, `main` y `footer`",
    ],
    deliverables: [
      "La carpeta del proyecto comprimida, con el HTML y las imágenes",
      "Una captura del resultado del validador",
      "Una nota de media página con dos decisiones que tomaste y por qué",
    ],
    criteria: [
      "El contenido se entiende leyendo solo los títulos",
      "La página se recorre completa con la tecla Tab",
      "El validador no muestra errores graves",
      "Puedes explicar para qué sirve cualquier etiqueta que usaste",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Página con contenido completo",
      objective:
        "Tener todo el contenido de tu página en su etiqueta correcta antes de sumar el formulario.",
      steps: [
        "Escribe los textos definitivos: presentación, trabajos e intereses. Nada de «texto de ejemplo».",
        "Ubica cada parte en `header`, `main`, `section` o `footer`.",
        "Agrega la imagen con su texto alternativo y prueba los enlaces uno por uno.",
        "Pasa la página por el validador y corrige lo que puedas; anota lo que no entiendas.",
      ],
      deliverable:
        "Carpeta comprimida con la página sin formulario y la lista de dudas del validador",
      criteria: [
        "Los textos son reales y están completos",
        "Los títulos forman un índice con sentido",
        "Ningún enlace está roto",
        "La imagen se entiende sin verla",
      ],
      feedback:
        "Revisa primero los títulos: si al leerlos seguidos no cuentan la página, reorganízalos antes de tocar lo demás. Después corrige los enlaces y por último los detalles del validador.",
      days: 18,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "globo",
      lead: "Antes de escribir una etiqueta vas a saber qué viaja por internet cuando abres una página y con qué se construye.",
      why: [
        "Saber dónde está el problema",
        "Cuando una página no abre puede fallar la dirección, el servidor, la conexión o tu archivo. Quien conoce el recorrido busca en el lugar correcto.",
      ],
      ideas: [
        [
          "El viaje de una página",
          {
            kind: "flujo",
            steps: [
              "Escribes la dirección",
              "Se averigua qué servidor la tiene",
              "El navegador pide el archivo",
              "Llega el HTML",
              "El navegador lo dibuja",
            ],
          },
          "Todo esto suele tardar menos de un segundo.",
        ],
        [
          "El esqueleto que se repite",
          [
            "`<!doctype html>` avisa qué versión es",
            "`<head>` guarda datos que no se ven, como el título de la pestaña",
            "`<body>` contiene lo que la persona lee",
          ],
        ],
      ],
      before: [
        "Sabes crear una carpeta y encontrarla después",
        "Puedes instalar un programa gratuito en tu computador",
      ],
      project:
        "De aquí sale el archivo `index.html` vacío pero correcto sobre el que escribirás tu página.",
      check: [
        "¿Qué diferencia hay entre el navegador y el servidor?",
        "¿Qué va en `head` y qué en `body`?",
        "¿Por qué se guarda el archivo con la extensión .html?",
      ],
      guide: {
        title: "Prepara tu carpeta de trabajo",
        objective: "dejar listo el archivo base de tu página personal.",
        minutes: 40,
        steps: [
          "Crea la carpeta `mi-pagina` con una subcarpeta `imagenes`.",
          'Escribe a mano el esqueleto de `index.html`: doctype, `html` con `lang="es"`, `head` y `body`.',
          "Pon en `title` tu nombre y ábrelo en el navegador: debe leerse en la pestaña.",
          "Agrega un `<h1>` con tu nombre, guarda y recarga.",
          "Rompe algo a propósito, por ejemplo borra el cierre de `title`, mira qué pasa y arréglalo.",
        ],
        deliverable: "El archivo index.html y una frase que cuente qué pasó al romperlo",
        criteria: [
          "El archivo tiene las cuatro partes del esqueleto",
          "El idioma declarado es español",
          "Explica el error que provocó",
        ],
        feedback:
          "Si no ves los cambios, revisa que guardaste y que el navegador abrió ese mismo archivo: mira la ruta en la barra de direcciones.",
      },
    },
    "modulo-2": {
      photo: "periodico",
      lead: "Aprendes a elegir la etiqueta por lo que el contenido significa y no por cómo se ve.",
      why: [
        "Alguien va a escuchar tu página",
        "Una persona ciega la recorre saltando de título en título. Si todo es texto en negrita, para ella no hay títulos y tu página es un bloque sin puertas.",
      ],
      ideas: [
        [
          "Misma apariencia, distinto significado",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Texto grande en negrita",
                items: ["Parece título", "Nadie puede saltar a él"],
              },
              { title: "`<h2>`", items: ["Es un título", "Sale en el índice de la página"] },
            ],
          },
        ],
        [
          "¿Lista, tabla o párrafo?",
          {
            kind: "tabla",
            headers: ["Contenido", "Etiqueta"],
            rows: [
              ["Tus intereses", "`<ul>`: el orden no cambia nada"],
              ["Pasos de una receta", "`<ol>`: el orden importa"],
              ["Horario por día y hora", "`<table>`: se cruzan dos datos"],
            ],
          },
          "Las tablas son para datos, no para acomodar cosas en la página.",
        ],
      ],
      before: [
        "Tu `index.html` abre sin errores",
        "Distingues la etiqueta de apertura de la de cierre",
      ],
      project:
        "Aquí se escribe casi toda tu página: presentación, trabajos, imagen y enlaces. Es lo que entregas en la preentrega.",
      check: [
        "¿Qué escribirías en el `alt` de una foto tuya dando una charla?",
        "¿Cuándo una lista debe ser numerada?",
        "¿Qué va dentro de `main` y qué queda fuera?",
      ],
      guide: {
        title: "Escribe tu presentación con etiquetas correctas",
        objective: "pasar tus textos a HTML con significado y no solo con apariencia.",
        minutes: 90,
        needs: ["Tus textos ya escritos", "Una foto que puedas publicar"],
        steps: [
          "Imprime o copia tu texto y marca con colores qué es título, párrafo, lista o enlace.",
          "Escríbelo en HTML dentro de `main`, con una `section` por tema y su `<h2>`.",
          "Agrega la imagen desde la carpeta `imagenes` y redacta su `alt` como si se la contaras a alguien por teléfono.",
          "Crea tres enlaces: uno a otro sitio, uno a tu correo y uno a una sección de tu misma página.",
          "Lee solo los títulos, en orden. Corrige hasta que cuenten de qué trata la página.",
        ],
        deliverable: "index.html con todo tu contenido, más la carpeta de imágenes",
        criteria: [
          "Cada sección tiene su título",
          "El texto alternativo describe y no dice «foto»",
          "El enlace interno lleva al lugar correcto",
        ],
        feedback:
          "Si la imagen no aparece, casi siempre es la ruta: compara mayúsculas, extensión y carpeta con el nombre real del archivo.",
      },
    },
    "modulo-3": {
      photo: "teclas",
      lead: "Tu página deja de ser solo lectura: alguien puede escribirte, y puede hacerlo sin ratón.",
      why: [
        "Un formulario confuso se abandona",
        "Si un campo no dice qué espera o borra todo al equivocarte, la persona se va. Las buenas etiquetas evitan la mayoría de esos abandonos.",
      ],
      ideas: [
        [
          "El campo correcto ayuda a escribir",
          {
            kind: "tabla",
            headers: ["Dato", "Tipo", "Qué gana la persona"],
            rows: [
              ["Correo", "`email`", "El celular muestra la arroba"],
              ["Teléfono", "`tel`", "Aparece el teclado de números"],
              ["Fecha", "`date`", "Elige en un calendario"],
            ],
          },
        ],
        [
          "Prueba tu página sin ratón",
          {
            kind: "flujo",
            steps: [
              "Tab: avanza",
              "Shift + Tab: vuelve",
              "Enter: abre o envía",
              "¿Siempre ves dónde estás?",
            ],
          },
        ],
      ],
      before: ["Tu página tiene su contenido completo", "Corregiste lo señalado en la preentrega"],
      project:
        "Agregas el formulario de contacto y haces la revisión final. Con esto tu página queda lista para entregar.",
      check: [
        "¿Para qué sirve unir `label` con su campo?",
        "¿Por qué la validación del navegador no alcanza para proteger datos?",
        "¿Qué harías si al usar Tab pierdes de vista dónde estás?",
      ],
      guide: {
        title: "Formulario y revisión con teclado",
        objective: "cerrar tu página con un contacto que cualquiera pueda usar.",
        minutes: 75,
        steps: [
          "Dibuja en papel el formulario con los datos mínimos: nombre, correo y mensaje. Tacha los que no usarías.",
          "Escríbelo con un `label` por campo, el tipo adecuado y `required` donde corresponda.",
          "Intenta enviarlo vacío y con un correo mal escrito. Anota qué mensaje da el navegador.",
          "Guarda el ratón: recorre toda la página con Tab y anota cada tropiezo.",
          "Pásala por el validador y corrige.",
        ],
        deliverable: "La página terminada y tu lista de tropiezos con su arreglo",
        criteria: [
          "Al tocar una etiqueta se activa su campo",
          "Pide solo datos necesarios",
          "Se completa de principio a fin sin ratón",
        ],
        feedback:
          "Si al tocar el nombre del campo no pasa nada, el `for` de la etiqueta y el `id` del campo no son iguales.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: HTML desde cero",
      questions: [
        opcion(
          "Abres un sitio y el navegador dice que no encuentra el servidor. ¿Qué parte del recorrido falló?",
          "Averiguar qué equipo corresponde a esa dirección",
          ["Dibujar el HTML", "Cerrar una etiqueta", "Validar el formulario"],
          "Si no se encuentra el servidor, el HTML nunca llegó a pedirse.",
        ),
        opcion(
          "El nombre que se lee en la pestaña del navegador sale de",
          "la etiqueta `title`, dentro de `head`",
          ["el primer `h1`", "el nombre de la carpeta", "la etiqueta `header`"],
          "`title` va en `head` y no aparece dentro de la página.",
        ),
        opcion(
          "Una página pasa de `h1` a `h4` porque «así se ve del tamaño justo». ¿Qué se corrige?",
          "Usar `h2` y dejar el tamaño para CSS",
          [
            "Nada, el tamaño es lo importante",
            "Cambiar todos los títulos a `h1`",
            "Usar `strong` en lugar de `h4`",
          ],
          "El nivel indica jerarquía; el tamaño se cambia con CSS.",
        ),
        opcion(
          "¿Cuál texto alternativo sirve más para la foto de un pan recién horneado en una tienda?",
          "Pan de masa madre con corteza dorada sobre una rejilla",
          ["imagen1.jpg", "Foto", "Pan pan panadería mejor pan barato"],
          "Describe lo que aporta la imagen, sin rellenar con palabras sueltas.",
        ),
        opcion(
          "Vas a publicar el horario de atención con días y horas. Conviene",
          "una tabla con encabezados",
          ["cuatro párrafos con espacios", "una imagen del horario", "una lista numerada"],
          "Se cruzan dos datos, día y hora, y los encabezados los explican.",
        ),
        opcion(
          "¿Qué contenido va dentro de `main`?",
          "El contenido principal, que no se repite en otras páginas",
          ["El menú del sitio", "El aviso legal del pie", "El título de la pestaña"],
          "El menú va en `nav` o `header` y el aviso legal en `footer`.",
        ),
        vf(
          "Si un campo tiene `placeholder`, ya no hace falta `label`.",
          false,
          "El `placeholder` desaparece al escribir y no siempre se anuncia; la etiqueta sigue siendo necesaria.",
        ),
        opcion(
          'Un campo tiene `id="correo"`. ¿Cómo se une su etiqueta?',
          '`<label for="correo">`',
          ['`<label id="correo">`', '`<label name="correo">`', '`<label href="#correo">`'],
          "`for` toma el valor del `id` del campo.",
        ),
        vf(
          'La validación con `required` y `type="email"` se puede saltar, así que quien recibe los datos debe revisarlos otra vez.',
          true,
          "Ocurre en el navegador de la persona, que puede modificarse.",
        ),
        opcion(
          "Al recorrer tu página con Tab, un «botón» hecho con `div` nunca recibe el foco. ¿Cuál es el mejor arreglo?",
          "Cambiarlo por `button`",
          ["Agrandarlo", "Ponerle color de borde", "Agregarle un título"],
          "`button` ya recibe foco y responde a Enter y a la barra espaciadora.",
        ),
      ],
    },
  },
});
