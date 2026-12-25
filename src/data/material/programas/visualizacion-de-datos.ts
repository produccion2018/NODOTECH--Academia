import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "pizarra",
    hello:
      "Tienes cifras y necesitas que otros las entiendan. Vas a aprender a mostrarlas sin adornos y sin trampas.",
    hook: [
      "Un buen gráfico se entiende antes de explicarlo",
      "Si tienes que decir «fíjense que en realidad…», el gráfico no terminó su trabajo. En cuatro semanas vas a reconocer ese momento y a arreglarlo.",
    ],
    firstWeek: [
      "Guarda tres gráficos que hayas visto en noticias o en tu trabajo",
      "Escribe al lado de cada uno qué pregunta responde",
      "Busca un conjunto de datos abierto sobre un tema que te importe",
      "Abre ese archivo y cuenta filas, columnas y huecos",
    ],
    ai: "Un asistente puede proponer un título o detectar un eje confuso si le describes el gráfico. La elección de qué mostrar y qué callar es tuya, y se evalúa.",
    doubts: [
      [
        "¿Necesito Power BI pagado?",
        "No. Se usa la aplicación de escritorio, que es gratuita y corre en Windows",
      ],
      [
        "¿Y si no tengo Windows?",
        "Puedes hacer el tablero en una hoja de cálculo; los principios son los mismos",
      ],
      ["¿Hay que saber dibujar?", "Nada. Aquí el diseño consiste en quitar"],
    ],
    closing:
      "Empieza a mirar gráficos con desconfianza amable: ¿dónde empieza el eje?, ¿qué falta?, ¿quién lo hizo? En la primera clase usarás esas preguntas.",
  },
  intro: {
    photo: "colores",
    lead: "Visualizar es elegir la forma que hace visible una respuesta que estaba escondida en la tabla.",
    ideas: [
      [
        "Primero la pregunta",
        {
          kind: "flujo",
          steps: ["Pregunta", "Datos que la responden", "Forma", "Limpieza", "Conclusión"],
        },
        "Si empiezas eligiendo el gráfico, terminas buscando una pregunta que le quede bien.",
      ],
      [
        "Los mismos números, dos impresiones",
        {
          kind: "tabla",
          headers: ["Eje", "Lo que parece", "Lo que es"],
          rows: [
            ["De 95 a 100", "Uno triplica al otro", "96 frente a 98"],
            ["De 0 a 100", "Casi iguales", "96 frente a 98"],
          ],
        },
      ],
    ],
    tools: [
      ["Hoja de cálculo", "Explorar y ordenar los datos"],
      ["Power BI Desktop", "Construir el tablero"],
      ["Portales de datos abiertos", "Conseguir datos con fuente y fecha"],
    ],
    closing:
      "Trae tu conjunto de datos a la primera semana. Si no lo encuentras rápido, elige uno sobre tu ciudad: conocer el lugar te ayudará a notar cifras imposibles.",
  },
  project: {
    brief:
      "Con un conjunto de datos abierto vas a construir un tablero de una página para alguien que debe tomar una decisión. Tres indicadores, los gráficos justos y una conclusión escrita que se sostenga con lo que se ve.",
    requirements: [
      "Persona destinataria y decisión escritas en una frase",
      "Tres indicadores con su fórmula y su comparación",
      "Entre dos y cuatro gráficos, cada uno con una pregunta",
      "Títulos que enuncian el hallazgo",
      "Fuente, fecha y límites de los datos a la vista",
      "Colores que se distinguen también para personas con daltonismo",
    ],
    deliverables: [
      "El archivo del tablero y su versión en PDF",
      "Conclusión de media página",
      "Notas de la prueba con una persona que no lo conocía",
    ],
    criteria: [
      "La persona de la prueba dijo la idea principal sin ayuda",
      "Ningún eje exagera una diferencia",
      "Cada elemento tiene una razón para estar",
      "La conclusión no afirma más que los datos",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Tres gráficos honestos",
      objective: "Resolver cada gráfico por separado antes de juntarlos en un tablero.",
      steps: [
        "Escribe quién va a mirar el tablero y qué debe decidir.",
        "Formula tres preguntas y haz un gráfico para cada una.",
        "Revisa ejes, colores y títulos con lo visto en el módulo 2.",
        "Muéstraselos a alguien por diez segundos y pregúntale qué recuerda.",
      ],
      deliverable: "Tres gráficos con su pregunta y la respuesta de la persona",
      criteria: [
        "Cada forma corresponde a su pregunta",
        "Los títulos dicen un hallazgo",
        "La fuente y la fecha están visibles",
      ],
      feedback:
        "Si la persona recordó un color y no una idea, hay demasiado compitiendo. Deja un solo elemento destacado por gráfico y vuelve a probar.",
      days: 18,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "cuentas",
      lead: "Pasas de «tengo datos» a «quiero saber esto» y eliges la forma que lo muestra.",
      why: [
        "El gráfico equivocado esconde la respuesta",
        "Una torta con doce porciones no permite decir cuál es mayor. Las mismas cifras en barras lo muestran en un segundo.",
      ],
      ideas: [
        [
          "De la pregunta a la forma",
          {
            kind: "tabla",
            headers: ["Quieres ver", "Forma"],
            rows: [
              ["Quién tiene más", "Barras ordenadas"],
              ["Cómo cambió en el tiempo", "Líneas"],
              ["Si dos cosas se mueven juntas", "Dispersión"],
              ["Un solo número importante", "El número, grande"],
            ],
          },
        ],
        [
          "Una pregunta que se puede responder",
          {
            kind: "comparacion",
            columns: [
              { title: "Vaga", items: ["¿Cómo está el transporte?"] },
              {
                title: "Concreta",
                items: ["¿En qué hora tarda más la ruta del centro, de lunes a viernes?"],
              },
            ],
          },
        ],
      ],
      before: [
        "Sabes ordenar y filtrar una tabla",
        "Elegiste un conjunto de datos con fuente conocida",
      ],
      project: "Defines a quién va tu tablero y las preguntas que tendrá que responder.",
      check: [
        "¿Qué decisión cambiaría según la respuesta a tu pregunta?",
        "¿Por qué una línea no sirve para comparar ciudades?",
        "¿Qué te dice un diagrama de dispersión que una tabla no?",
      ],
      guide: {
        title: "Tres preguntas, tres bocetos",
        objective: "elegir formas con criterio antes de abrir la herramienta.",
        minutes: 60,
        needs: ["Tu conjunto de datos", "Papel y lápiz"],
        steps: [
          "Anota la fuente, la fecha y qué representa una fila de tus datos.",
          "Escribe diez preguntas y quédate con las tres que cambiarían una decisión.",
          "Dibuja a mano un gráfico para cada una, con datos aproximados.",
          "Dibuja una segunda forma para la primera pregunta y compáralas.",
          "Verifica que tienes las columnas necesarias. Si falta algo, cambia la pregunta.",
        ],
        deliverable: "Ficha de los datos, tres preguntas y cuatro bocetos",
        criteria: [
          "Las preguntas son concretas",
          "Cada boceto responde la suya",
          "Se explica por qué ganó una de las dos formas",
        ],
        feedback:
          "Si no sabes qué forma usar, di la pregunta en voz alta: «más que» pide barras, «desde que» pide líneas.",
      },
    },
    "modulo-2": {
      photo: "lapices",
      lead: "Quitas lo que distrae, corriges lo que engaña y escribes títulos que dicen algo.",
      why: [
        "Se puede mentir sin cambiar un solo número",
        "Basta con cortar un eje o elegir el mes conveniente. Conocer esos trucos te sirve para no hacerlos y para notarlos en otros.",
      ],
      ideas: [
        [
          "Quitar es diseñar",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Sobra",
                items: ["Efecto 3D", "Un color por barra", "Líneas de fondo gruesas"],
              },
              {
                title: "Ayuda",
                items: [
                  "Un color para lo importante",
                  "Gris para el resto",
                  "Valor escrito sobre la barra",
                ],
              },
            ],
          },
        ],
        [
          "Color con trabajo",
          {
            kind: "tabla",
            headers: ["Los datos son", "Usa"],
            rows: [
              ["Categorías sin orden", "Tonos distintos, pocos"],
              ["De menos a más", "Un tono, de claro a oscuro"],
              ["Por encima o debajo de un punto", "Dos tonos que se separan"],
            ],
          },
          "No dejes que el color sea la única pista: agrega etiqueta o forma.",
        ],
      ],
      before: ["Tienes tres preguntas y sus bocetos", "Puedes hacer un gráfico simple en la hoja"],
      project: "Conviertes los bocetos en tres gráficos terminados y los entregas para corrección.",
      check: [
        "¿Cuándo es aceptable que un eje no empiece en cero?",
        "¿Cómo compruebas que tu gráfico se entiende sin color?",
        "¿Qué comparación haría justa a una ciudad grande con una pequeña?",
      ],
      guide: {
        title: "Repara un gráfico engañoso",
        objective: "practicar la corrección en un caso ajeno y aplicarla al tuyo.",
        minutes: 80,
        steps: [
          "Busca un gráfico publicado que te parezca confuso. Guarda el enlace.",
          "Haz una lista de lo que confunde: eje, color, período, base de comparación.",
          "Rehazlo en tu hoja con los mismos datos.",
          "Aplica la misma lista a tus tres gráficos y corrige.",
          "Imprímelos o míralos en blanco y negro: ¿se siguen entendiendo?",
        ],
        deliverable: "El gráfico original, tu versión y tus tres gráficos corregidos",
        criteria: [
          "Los datos no cambiaron, solo la forma",
          "Cada cambio tiene un motivo",
          "Se entienden sin color",
        ],
        feedback:
          "Si tu versión quedó más recargada que la original, borra elementos de a uno y detente cuando se pierda información.",
      },
    },
    "modulo-3": {
      photo: "linea-tiempo",
      lead: "Reúnes todo en una página que alguien puede mirar cada semana y usar.",
      why: [
        "Un tablero no es una colección de gráficos",
        "Es una respuesta organizada. Si quien lo abre no sabe dónde mirar primero, lo cerrará y pedirá el Excel.",
      ],
      ideas: [
        [
          "Un indicador necesita compañía",
          {
            kind: "tabla",
            headers: ["Solo", "Con contexto"],
            rows: [
              ["320 reclamos", "320 reclamos, 40 más que en enero"],
              ["Espera de 12 min", "12 min; la meta es 8"],
              ["95 % de asistencia", "95 % de 20 personas"],
            ],
          },
          "Cifras de ejemplo.",
        ],
        [
          "El orden de lectura",
          {
            kind: "flujo",
            steps: [
              "Título con la conclusión",
              "Tres indicadores",
              "Gráfico que lo explica",
              "Detalle",
              "Fuente y límites",
            ],
          },
        ],
      ],
      before: ["Tus tres gráficos ya fueron corregidos", "Sabes quién va a usar el tablero"],
      project: "Armas el tablero, lo pruebas con una persona y escribes la conclusión.",
      check: [
        "¿Con qué se compara cada uno de tus indicadores?",
        "¿Qué quitarías si solo cupiera la mitad?",
        "¿Qué no se puede concluir con tus datos?",
      ],
      guide: {
        title: "Diez segundos y una persona",
        objective: "comprobar que tu tablero habla solo.",
        minutes: 100,
        steps: [
          "Dibuja la página en papel y numera el orden en que debe leerse.",
          "Constrúyela en Power BI o en tu hoja de cálculo.",
          "Muéstrala diez segundos a alguien, tápala y pídele que cuente lo que entendió.",
          "Dale una tarea: «¿qué mes fue peor y por qué crees?». Observa sin ayudar.",
          "Cambia lo que falló y escribe la conclusión con un límite de los datos.",
        ],
        deliverable: "Tablero corregido, notas de la prueba y conclusión",
        criteria: [
          "Las notas citan lo que dijo la persona",
          "Hubo al menos un cambio por la prueba",
          "La conclusión incluye un límite",
        ],
        feedback:
          "Si entendió otra cosa, no la corrijas a ella: cambia el título o agranda lo que debía ver primero.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Visualización de datos",
      questions: [
        opcion(
          "Quieres mostrar cómo cambió el precio del café en 24 meses. La forma más clara es",
          "líneas",
          ["torta", "barras apiladas", "dispersión sin orden"],
          "La línea muestra continuidad y dirección en el tiempo.",
        ),
        opcion(
          "Un gráfico de barras empieza en 90 y hace ver enorme una diferencia de 92 a 95. ¿Qué corresponde?",
          "Empezar en cero, porque la barra se compara por su largo",
          ["Agregar sombras", "Usar más colores", "Dejarlo: el eje está rotulado"],
          "En barras, cortar el eje rompe la proporción.",
        ),
        opcion(
          "Una ciudad tiene 900 robos y otra 300. Para compararlas con justicia falta",
          "la cantidad de habitantes",
          ["el color de cada una", "el total nacional", "un gráfico en 3D"],
          "Se comparan tasas, por ejemplo por cada 100.000 habitantes.",
        ),
        opcion(
          "De estos títulos, ¿cuál comunica un hallazgo?",
          "Los sábados se atiende la mitad que los lunes",
          ["Atenciones por día", "Gráfico 3", "Datos de atención 2025"],
          "Dice qué se debe ver; los otros solo nombran el contenido.",
        ),
        vf(
          "Si dos variables suben juntas en un gráfico de dispersión, una causa la otra.",
          false,
          "Pueden depender de una tercera o coincidir. El gráfico muestra relación, no causa.",
        ),
        opcion(
          "Rojo para «mal» y verde para «bien», sin nada más, es un problema porque",
          "parte de las personas no distingue esos colores",
          ["el rojo no se imprime", "son colores fríos", "Power BI no los admite"],
          "Se agrega texto, forma o posición.",
        ),
        opcion(
          "Un indicador muestra «Tiempo de respuesta: 6 horas». Lo primero que falta es",
          "una comparación: meta o período anterior",
          ["un ícono", "más decimales", "un borde"],
          "Sin referencia no se sabe si 6 es bueno.",
        ),
        opcion(
          "Tu tablero tiene once gráficos y la persona no sabe dónde mirar. Conviene",
          "dejar los que ayudan a la decisión y pasar el resto a un detalle",
          ["achicarlos para que quepan", "ponerles bordes de colores", "agregar un manual"],
          "Cada elemento compite por atención.",
        ),
        opcion(
          "La conclusión dice «las ventas crecerán 20 % el próximo año» y los datos son de tres meses. Es",
          "una afirmación que los datos no respaldan",
          ["correcta si el gráfico sube", "un indicador", "un buen título"],
          "Tres meses no alcanzan para esa proyección.",
        ),
        opcion(
          "¿Qué información permite a otra persona confiar en tu tablero?",
          "Fuente, fecha de los datos y sus límites",
          ["El nombre de la tipografía", "La cantidad de páginas", "El tiempo que te llevó"],
          "Permite revisar y saber hasta dónde vale.",
        ),
      ],
    },
  },
});
