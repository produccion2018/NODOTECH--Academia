import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué pregunta responde un gráfico": {
    opening:
      '"Hazme un gráfico de ventas." Haces doce. Ninguno sirve. No fallaste en el gráfico: nadie había hecho la pregunta.',
    demo: [
      [
        "Pedido vago convertido en pregunta",
        "Ventas, ¿de qué, separadas cómo, en qué meses? Le agrego una palabra por vez hasta que solo hay una forma de responderla.",
      ],
      [
        "Tabla de cuarenta precios",
        "Aquí no va gráfico. Quien busca un precio exacto necesita una lista. Decir que no también es diseño.",
      ],
    ],
    realCase:
      'Si preguntas en la calle "¿por dónde es?", te contestan "¿a dónde vas?". Un gráfico sin pregunta es alguien señalando en todas direcciones.',
    closing:
      "Quién lee, qué decide, qué mides y en qué periodo. Con eso escrito, el gráfico casi se escoge solo.",
    mistakes: [
      ["Abrir la herramienta antes de tener la pregunta", "Escríbela primero en una frase"],
      ["Mostrar todo lo que exploraste", "Entrega solo lo que responde"],
      ["Poner gráfico donde basta un número", "Usa el número grande con su comparación"],
    ],
    practices: [
      "Pregunta qué cambiará según la respuesta",
      "Anota la unidad y el periodo",
      "Guarda aparte tus exploraciones",
    ],
    activity: {
      objective: "Transformar pedidos vagos en preguntas que se puedan medir.",
      minutes: 45,
      resources: ["Papel", "Un tema con datos que puedas conseguir"],
      criteria: [
        "Cada pregunta tiene medida, separación y periodo",
        "Dices quién decide qué",
        "El tema de tu tablero tiene datos disponibles",
      ],
      deliverable: "Tres fichas de pregunta y el tema elegido.",
      feedback:
        "Prueba cada pregunta con esta: ¿dos personas buscarían los mismos datos? Si no, todavía le falta una palabra.",
    },
    review: [
      [
        "¿Qué convierte un tema en una pregunta medible?",
        "Decir qué se mide, separado cómo y en qué periodo",
        "Ponerle un título bonito",
        "Usar un gráfico grande",
        "Escoger colores",
      ],
      [
        "¿Qué diferencia hay entre explorar y explicar?",
        "Explorar es buscar para ti; explicar es mostrar a otros lo encontrado",
        "Ninguna",
        "Explicar usa más gráficos",
        "Explorar se entrega",
      ],
      {
        open: "¿Cuándo un número solo es mejor que un gráfico?",
        expected:
          "Cuando hay un único dato importante y basta compararlo con su meta o con el periodo anterior.",
      },
    ],
    reviewMode: "practica",
  },
  "Barras, líneas, dispersión y cuándo usar cada uno": {
    opening:
      "Unes Cali, Cúcuta y Leticia con una línea. ¿Qué hay entre Cali y Cúcuta? ¿Media ciudad? La línea promete un camino que no existe.",
    demo: [
      [
        "Los mismos datos en barras y en líneas",
        "Doce meses con línea: se ve la subida. Doce ciudades con línea: parece un electrocardiograma. Cambio a barras y se calma.",
      ],
      [
        "Nube de puntos de horas y notas",
        "Suben juntas. Pero quizá quien tiene más tiempo libre hace ambas cosas. El gráfico muestra compañía, no culpa.",
      ],
    ],
    realCase:
      "Para el sudado usas olla, para el huevo, sartén. Puedes hacer un sudado en sartén, pero vas a terminar limpiando la estufa.",
    closing:
      "Barras comparan, líneas siguen el tiempo, puntos buscan relación e histogramas muestran reparto. Lo demás es excepción.",
    mistakes: [
      ["Usar un circular para catorce barrios", "Barras horizontales y ordenadas"],
      ["Mostrar nueve líneas de colores", "Resalta una y deja las demás en gris"],
      [
        'Decir "causa" al ver dos cosas subir juntas',
        'Di "se relacionan" y busca otra explicación',
      ],
    ],
    practices: [
      "Dibuja a mano antes de abrir el programa",
      "Pon horizontales las barras con nombres largos",
      "Pregunta qué comparación debe ser fácil",
    ],
    activity: {
      objective: "Elegir el gráfico según la pregunta y justificarlo.",
      minutes: 50,
      resources: ["Papel y lápiz"],
      criteria: [
        "Seis elecciones con una frase de razón",
        "Dos dibujos con ejes rotulados",
        "Hay una explicación alterna para horas y notas",
      ],
      deliverable: "Hoja con elecciones y dibujos.",
      feedback:
        'En la pregunta "qué porcentaje terminó" quizá elegiste un circular. Vale con dos partes. También valía un solo número grande.',
    },
    review: [
      [
        "¿Qué gráfico usas para una medida a lo largo de doce meses?",
        "Líneas",
        "Circular",
        "Dispersión",
        "Histograma",
      ],
      [
        "¿Qué muestra un histograma?",
        "Cómo se reparten los valores de una variable",
        "Un orden de categorías",
        "Una ruta",
        "Una meta",
      ],
      {
        open: "¿Por qué barras horizontales para nombres largos?",
        expected: "Porque los nombres se leen completos sin inclinarlos ni cortarlos.",
      },
    ],
    reviewMode: "practica",
  },
  "Ejes, escalas y comparaciones justas": {
    opening:
      "Dos barras: una es el triple de la otra. Miras los números: 98 y 96. Nadie mintió con los datos. Mintió el dibujo.",
    demo: [
      [
        "Eje cortado y eje completo",
        "Los pongo al lado, mismos datos. A la izquierda, escándalo. A la derecha, casi iguales. ¿Cuál compartirías?",
      ],
      [
        "Dos sedes con ventas distintas",
        "Una tiene más devoluciones, pero vende casi cuatro veces más. Divido por cada cien ventas y se voltea la historia.",
      ],
    ],
    realCase:
      "Un equipo ganó veinte partidos y otro, doce. ¿Quién va mejor? Depende: uno jugó cuarenta y el otro, trece. El total solo no alcanza.",
    closing:
      'Cero en las barras, misma base para comparar, periodos parecidos y siempre decir "de cuántos".',
    mistakes: [
      ["Decir que pasar de 40 % a 50 % es subir 10 %", "Son 10 puntos porcentuales, un 25 % más"],
      ["Comparar diciembre con enero en una tienda", "Compara con el mismo mes del año anterior"],
      ['Mostrar "50 %" sin decir de cuántos', "Escribe 2 de 4 o 500 de 1.000"],
    ],
    practices: [
      "Usa tasas cuando los tamaños difieren",
      "Avisa si el eje no empieza en cero",
      "Busca la gráfica que contradiga la tuya",
    ],
    activity: {
      objective: "Detectar gráficos engañosos y proponer una versión justa.",
      minutes: 60,
      resources: ["Dos gráficos de noticias o redes", "Calculadora"],
      criteria: [
        "Cada caso nombra el problema exacto",
        "Hay una versión corregida o descrita",
        "El cálculo por cada 100 ventas es correcto",
      ],
      deliverable: "Dos análisis con fuente y el título honesto de las sedes.",
      feedback:
        "A tiene 3 por cada 100 y B tiene 5. Si tu título menciona solo las 45 devoluciones de A, repite el error que acabas de criticar.",
    },
    review: [
      [
        "¿Qué es una tasa?",
        "Una cantidad comparada con una base, como casos por cada 100",
        "Un total",
        "Un promedio de promedios",
        "Un color",
      ],
      [
        "¿Qué preguntas primero al ver un porcentaje?",
        "¿De cuántos casos?",
        "¿Quién lo dibujó?",
        "¿Qué programa usaron?",
        "¿Qué color tiene?",
      ],
      {
        open: "¿Qué son los puntos porcentuales?",
        expected: "La resta directa entre dos porcentajes; de 40 % a 50 % hay 10 puntos.",
      },
    ],
    reviewMode: "practica",
  },
  "Color con propósito y accesible": {
    opening:
      "Ocho barras, ocho colores, cero mensaje. El ojo no sabe dónde pararse. ¿Y si siete fueran grises?",
    demo: [
      [
        "Arcoíris apagado hasta quedar una",
        "Pinto todo de gris y resalto la que cuenta la historia. No agregué nada. Quité siete distracciones.",
      ],
      [
        "Versión en blanco y negro",
        "El rojo y el verde ahora son el mismo gris. Agrego un signo y una palabra. Ya no depende del color.",
      ],
    ],
    realCase:
      "En un coro, si todos cantan solistas, no hay canción. El color es el solista: uno, y que se note.",
    closing:
      "Gris de base, un color con intención, paleta según el dato y contraste comprobado. Si se entiende sin color, lo hiciste bien.",
    mistakes: [
      ["Usar rojo y verde sin más señal", "Agrega signo, texto o forma"],
      ["Pintar cantidades con colores al azar", "Usa un solo tono, de claro a oscuro"],
      ["Texto gris claro sobre blanco", "Comprueba 4,5 a 1 como mínimo"],
    ],
    practices: [
      "Define qué significa cada color y respétalo",
      "Etiqueta directo sobre la barra",
      "Prueba en escala de grises",
    ],
    activity: {
      objective: "Usar el color para dirigir la mirada sin dejar a nadie por fuera.",
      minutes: 50,
      resources: ["Una hoja de cálculo", "Verificador de contraste en línea"],
      criteria: [
        "La segunda versión resalta una sola barra",
        "Los contrastes están anotados",
        "La paleta tiene un significado por color",
      ],
      deliverable: "Las dos versiones, en color y en grises, y tu paleta.",
      feedback:
        "Si en grises ya no sabes cuál estaba resaltada, el contraste entre tu color y el gris es muy bajo. Oscurece uno de los dos.",
    },
    review: [
      [
        "¿Qué paleta conviene para categorías sin orden?",
        "Una cualitativa, con colores distintos",
        "Una secuencial",
        "Una divergente",
        "Solo negro",
      ],
      [
        "¿Por qué no basta el color para indicar un estado?",
        "Porque algunas personas no distinguen ciertos tonos",
        "Porque imprime mal siempre",
        "Porque es ilegal",
        "Porque ocupa espacio",
      ],
      {
        open: "¿Qué es una paleta secuencial?",
        expected: "Un mismo tono que va de claro a oscuro para mostrar de menos a más.",
      },
    ],
    reviewMode: "practica",
  },
  "Títulos y etiquetas que explican": {
    opening:
      'Mandaste el gráfico por correo y no estabas ahí para explicarlo. Te respondieron: "¿y esto es bueno o malo?". El título tenía que contestarlo por ti.',
    demo: [
      [
        '"Ventas 2027" tachado',
        'Escribo "Las ventas del sur cayeron dos meses seguidos". Doce palabras o menos, con verbo. Se entiende sin ver las barras.',
      ],
      [
        "Leyenda reemplazada por etiquetas",
        "Antes el ojo iba y volvía seis veces. Ahora el nombre está al final de cada línea y no hay viaje.",
      ],
    ],
    realCase:
      "En los museos, un cuadro sin ficha es bonito. Con dos líneas al lado, de pronto entiendes por qué el hombre está llorando.",
    closing:
      "Título que concluye, subtítulo que ubica, etiqueta cerca del dato y pie con fuente y corte. El gráfico ya puede viajar solo.",
    mistakes: [
      ["Afirmar en el título una causa que no comprobaste", "Escribe lo que muestran los datos"],
      ["Mostrar todos los decimales", "Redondea a lo que ayuda a decidir"],
      ["Olvidar la fecha de corte", "Ponla al pie, sobre todo en meses incompletos"],
    ],
    practices: [
      "Máximo doce palabras en el título",
      "Anota solo el punto importante",
      "Lee el gráfico como si no conocieras el tema",
    ],
    activity: {
      objective: "Escribir textos que hagan comprensible un gráfico sin ayuda.",
      minutes: 50,
      resources: ["Tres gráficos tuyos o de una noticia", "Una persona ajena al tema"],
      criteria: [
        "Los tres títulos concluyen",
        "Cada pie tiene fuente, corte y límite",
        "Hay una corrección después de la prueba",
      ],
      deliverable: "Antes y después de los tres gráficos y lo que entendió tu lector.",
      feedback:
        "Si tu lector dijo lo mismo que tu título, felicitaciones. Si dijo algo más interesante, quizá ese era el título.",
    },
    review: [
      [
        "¿Qué aporta el subtítulo de un gráfico?",
        "Medida, lugar y periodo",
        "El autor",
        "Un chiste",
        "El precio",
      ],
      [
        "¿Dónde se escribe de dónde salieron los datos?",
        "En el pie del gráfico",
        "En el eje vertical",
        "En el nombre del archivo",
        "No hace falta",
      ],
      {
        open: "¿Para qué sirve una anotación en un gráfico?",
        expected:
          "Para explicar un punto concreto, como un cierre o un cambio de precio, justo donde ocurre.",
      },
    ],
    reviewMode: "practica",
  },
  "Indicadores clave": {
    opening:
      'Tu tablero tiene cuarenta números. Suben, bajan, titilan. Y el lunes, ¿qué haces distinto? Si la respuesta es "nada", no son indicadores: son decoración.',
    demo: [
      [
        "Ocho métricas y una pregunta",
        "Si esto cambia, ¿quién hace qué? Cinco se quedan sin respuesta. Las quito. Quedan tres que sí mueven a alguien.",
      ],
      [
        'Dos personas calculando "activos"',
        "Una cuenta a quien entró, otra a quien terminó una clase. Mismos datos, dos cifras. Escribo la definición y ya coinciden.",
      ],
    ],
    realCase:
      "Si a un call center le premias solo la rapidez, va a colgar rápido. Consigues exactamente lo que mides, no lo que querías.",
    closing:
      "Pocos, con definición escrita, con meta y con un contrapeso que cuide lo que el indicador podría dañar.",
    mistakes: [
      ["Elegir lo fácil de medir", "Parte del objetivo"],
      ["Mostrar el número sin comparación", "Agrega meta o periodo anterior"],
      ["Cambiar la definición a mitad de año", "Anótalo y recalcula lo anterior"],
    ],
    practices: [
      "Escribe qué cuenta y qué no",
      "Asigna una persona responsable",
      "Revisa cada trimestre si aún sirve",
    ],
    activity: {
      objective: "Definir tres indicadores que otra persona pueda calcular igual.",
      minutes: 60,
      resources: ["El tema de tu tablero", "Diez registros", "Otra persona"],
      criteria: [
        "Cada indicador tiene ficha completa",
        "Hay uno de equilibrio",
        "La otra persona obtuvo el mismo resultado",
      ],
      deliverable: "Tres fichas, indicador de equilibrio y resultado de la prueba.",
      feedback:
        "Si no les dio igual, agradécelo. Una diferencia hoy, con diez filas, es una discusión que te ahorras con diez mil.",
    },
    review: [
      [
        "¿Qué es un indicador de equilibrio?",
        "Uno que vigila lo que podría empeorar al perseguir otro",
        "El promedio de todos",
        "Uno sin meta",
        "El más alto",
      ],
      [
        "¿Cómo se calcula una tasa de finalización?",
        "Quienes terminaron divididos entre quienes empezaron",
        "Inscritos menos retirados",
        "Clases entre días",
        "Horas entre personas",
      ],
      {
        open: "¿Qué debe tener la ficha de un indicador?",
        expected: "Nombre, fórmula, qué incluye y qué no, fuente, frecuencia, meta y responsable.",
      },
    ],
    reviewMode: "practica",
  },
  "Un tablero en Power BI desde cero": {
    opening:
      "Tienes la hoja de cálculo lista y quince gráficos en la cabeza. Calma. Un tablero bueno se parece más a un tablero de carro que a una vitrina: pocas cosas y donde uno mira.",
    demo: [
      [
        "Pasos de Power Query con nombre",
        "Quito una columna, cambio un tipo, renombro. Cada paso queda escrito. El próximo mes no lo hago yo: lo hace él.",
      ],
      [
        "Total del tablero frente al de la hoja",
        "No coinciden por 40 mil. Reviso y era una fecha leída como texto. Mejor lo encuentro yo que la gerente.",
      ],
    ],
    realCase:
      "El tacómetro, la gasolina y la velocidad están al frente. La presión de las llantas, en un menú. Nadie maneja mirando treinta relojes.",
    closing:
      "Limpia, mide, organiza y verifica. Lo importante arriba a la izquierda, y nunca publiques en la web algo que no sea público.",
    mistakes: [
      ["Corregir datos dentro del gráfico", "Hazlo en Power Query, en el paso que toca"],
      ["Poner diez visuales en una página", "Tres tarjetas, uno principal y uno de detalle"],
      ['Usar "Publicar en la web" para el equipo', "Es público; comparte con permisos"],
    ],
    practices: [
      "Pon nombre a cada paso",
      "Verifica siempre dos cifras contra la fuente",
      "Quita nombres reales antes de importar",
    ],
    activity: {
      objective: "Construir una página de tablero verificada con tus propios datos.",
      minutes: 120,
      resources: ["Power BI Desktop o Looker Studio", "Al menos 60 filas"],
      criteria: [
        "Los pasos de limpieza están anotados",
        "Total y un mes coinciden con la hoja",
        "Los títulos concluyen",
      ],
      deliverable: "Archivo o enlace del tablero y las dos verificaciones.",
      feedback:
        "Cuando coincidan las cifras, cambia el filtro y verifica otra vez. Muchos errores solo aparecen al filtrar.",
    },
    review: [
      [
        "¿Qué es una medida en Power BI?",
        "Un cálculo que responde según los filtros activos",
        "Una columna de texto",
        "El tamaño del gráfico",
        "Un usuario",
      ],
      [
        "¿Para qué sirve un segmentador?",
        "Para que quien lee filtre la página",
        "Para imprimir",
        "Para cifrar datos",
        "Para borrar filas",
      ],
      {
        open: "¿Qué se verifica antes de compartir un tablero?",
        expected:
          "Que los totales coincidan con la fuente, también con filtros, y que no muestre datos privados.",
      },
    ],
    reviewMode: "practica",
  },
  "Contar la historia de los datos": {
    opening:
      'Tienes tres minutos y alguien con el celular en la mano. Si empiezas por "primero limpiamos los datos", lo perdiste. Empieza por lo que pasó.',
    demo: [
      [
        "Tres frases en el tablero",
        "Pasó esto, creemos que por esto, proponemos esto. Marco con otro color la que no hemos comprobado.",
      ],
      [
        "Dato que contradice mi idea",
        "Aquí está. No lo escondo: lo muestro yo primero. Si lo encuentra alguien del público, pierdo la sala.",
      ],
    ],
    realCase:
      'Un noticiero abre con "se cayó el puente", no con la historia de los puentes. Después vienen el cómo, el porqué y las rutas alternas.',
    closing:
      "Hallazgo, explicación con su duda, y una acción con fecha y responsable. Así termina el curso y así empieza el trabajo.",
    mistakes: [
      ["Leer cada número en voz alta", "Cuenta qué significan"],
      ["Presentar una sospecha como hecho", 'Di "creemos" y cómo lo comprobarías'],
      ['Cerrar con "gracias" y sin pedir nada', "Termina con una acción concreta"],
    ],
    practices: [
      "Ensaya con cronómetro",
      "Prepara tres preguntas difíciles",
      "Lleva la fuente a la mano",
    ],
    activity: {
      objective: "Presentar un tablero que termine en una recomendación honesta.",
      minutes: 150,
      resources: ["Tu tablero", "Grabadora del celular"],
      criteria: [
        "Tres indicadores con comparación",
        "El cuadro tiene hallazgo, acción y límite",
        "La presentación dura máximo tres minutos",
      ],
      deliverable: "Tablero, video, fichas, verificación y preguntas difíciles.",
      feedback:
        "Mira tu video sin sonido: ¿señalas el punto importante? Luego óyelo sin imagen: ¿se entiende qué propones? Lo que falle, repítelo.",
    },
    review: [
      [
        "¿Qué debe tener un llamado a la acción?",
        "Qué hacer, quién y para cuándo",
        "Una frase motivadora",
        "Más datos",
        "Un gráfico extra",
      ],
      [
        "¿Con qué se empieza una presentación de datos?",
        "Con el hallazgo principal",
        "Con la metodología",
        "Con la tabla completa",
        "Con la biografía",
      ],
      {
        open: "¿Qué haces con un resultado que no apoya tu recomendación?",
        expected:
          "Mostrarlo, explicar qué puede significar y ajustar la recomendación o la confianza en ella.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
