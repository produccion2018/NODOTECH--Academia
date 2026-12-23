import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué es un dato y qué puede responder": {
    opening:
      '"El bus siempre se demora." ¿Siempre? ¿Cuánto? Eso es una opinión con rabia. Hoy la convertimos en un dato.',
    demo: [
      [
        "Frase subrayada en dos colores",
        '"Esperé 22 minutos" es observación. "El servicio es malo" es conclusión. Entre una y otra hacen falta más filas.',
      ],
      [
        "Tabla de siete días con una celda vacía",
        "No anoté el jueves. No escribo cero: no fue cero, fue que no miré. Lo dejo vacío y lo explico.",
      ],
    ],
    realCase:
      "Un termómetro dice 38. No dice gripa. El médico necesita más datos y también saber qué termómetro usaste.",
    closing:
      "Pregunta, columnas con tipo y unidad, vacíos explicados y la conclusión que no puedes sacar. Así empieza un análisis serio.",
    mistakes: [
      ["Escribir 0 donde no hubo registro", "Déjalo vacío y anota por qué"],
      ["Promediar códigos o cédulas", "Son etiquetas, no cantidades"],
      ["Generalizar desde una encuesta de internet", "Di a quiénes representa y a quiénes no"],
    ],
    practices: [
      "Escribe la decisión antes de recoger",
      "Anota la unidad en el título de la columna",
      "Pide permiso si hay otras personas",
    ],
    activity: {
      objective: "Registrar datos propios con una pregunta y reglas claras.",
      minutes: 90,
      resources: ["Un registro de siete días", "Hoja de cálculo"],
      criteria: [
        "Hay 30 filas con tipos y unidades",
        "Los vacíos tienen regla",
        "Dices qué no se puede concluir",
      ],
      deliverable: "Tabla y hoja de metadatos.",
      feedback:
        "Lo que no puedes concluir es la parte más profesional de tu entrega. Si te costó escribirla, vas bien.",
    },
    review: [
      [
        "¿Qué son los metadatos?",
        "La información que explica una tabla: qué mide, cuándo y cómo",
        "Datos muy grandes",
        "Datos secretos",
        "Los promedios",
      ],
      [
        '"Llegó 12 minutos tarde" es…',
        "Una observación",
        "Una conclusión",
        "Una causa",
        "Una predicción",
      ],
      {
        open: "¿Qué hace buena a una pregunta de datos?",
        expected: "Que se puede medir, tiene un periodo y su respuesta cambia una decisión.",
      },
    ],
    reviewMode: "practica",
  },
  "Limpiar datos en Excel": {
    opening:
      'Bogotá, bogota, BOGOTA y "Bogotá " con un espacio al final. Una ciudad, cuatro filas en tu informe. Nadie mintió: simplemente nadie limpió.',
    demo: [
      [
        "Copia del archivo y hoja de bitácora",
        "Primero la copia. Después anoto lo que encuentro, sin tocar nada. Diagnosticar no es corregir.",
      ],
      [
        "Un valor cien veces mayor",
        "¿Error o una venta enorme? No lo borro. Busco el recibo. Era un cero de más, y lo escribo en la bitácora.",
      ],
    ],
    realCase:
      "Antes de pintar una pared se lija. Es aburrido, no sale en la foto y es la razón por la que la pintura no se cae.",
    closing:
      "Original protegido, diagnóstico, corrección en columnas nuevas y bitácora. Si otra persona no puede repetirlo, no está limpio: está distinto.",
    mistakes: [
      ["Borrar los valores raros", "Investiga y explica qué hiciste"],
      ["Quitar duplicados que no lo son", "Compara el identificador, no solo lo visible"],
      ["Corregir encima del original", "Trabaja en una copia y en columnas nuevas"],
    ],
    practices: [
      "Cuenta filas antes y después",
      "Explica cada decisión en una frase",
      "Compara un total de control",
    ],
    activity: {
      objective: "Limpiar una tabla dejando constancia de cada decisión.",
      minutes: 100,
      resources: ["Tu tabla o un archivo de datos abiertos con 200 filas"],
      criteria: [
        "El diagnóstico es anterior a los cambios",
        "Tres atípicos tienen razón escrita",
        "Otra persona puede repetir los pasos",
      ],
      deliverable: "Original, versión limpia y bitácora.",
      feedback:
        "Compara el total antes y después. Si no sabes explicar la diferencia peso por peso, falta una línea en la bitácora.",
    },
    review: [
      [
        "¿Qué es un valor atípico?",
        "Uno muy alejado del resto, que se debe investigar",
        "Un error siempre",
        "Un vacío",
        "Un promedio",
      ],
      [
        "¿Qué haces antes de cambiar cualquier dato?",
        "Guardar una copia del original",
        "Ordenar la tabla",
        "Hacer un gráfico",
        "Borrar vacíos",
      ],
      {
        open: "¿Qué se anota en una bitácora de limpieza?",
        expected: "Qué se cambió, cuántas filas afectó, por qué y cuándo.",
      },
    ],
    reviewMode: "practica",
  },
  "Power Query: limpiar una vez, repetir siempre": {
    opening:
      "Cada primero de mes repites las mismas veinte correcciones. ¿Y si las hicieras una sola vez y el próximo mes solo oprimieras un botón?",
    demo: [
      [
        "Lista de pasos a la derecha",
        "Cada cosa que hago queda escrita. Hago clic en el tercero y vuelvo a ese momento. Es una máquina del tiempo para mis datos.",
      ],
      [
        "Cuarto archivo en la carpeta",
        "Lo guardo, oprimo Actualizar y sus filas aparecen limpias. No repetí nada.",
      ],
    ],
    realCase:
      "La primera vez que haces hojaldre sigues la receta con miedo. Si la dejaste escrita, el sábado la hace tu hermano.",
    closing:
      "Graba pasos con nombre, une desde una carpeta, corrige en la consulta y no en la salida. El archivo original no se toca.",
    mistakes: [
      ["Corregir en la tabla de salida", "Se pierde al actualizar; hazlo en un paso"],
      ["Dejar una columna por mes", "Anula la dinamización para tener mes y valor"],
      ["Cambiar encabezados en el origen", "Avisa y ajusta el paso que lo usa"],
    ],
    practices: [
      "Nombra los pasos por lo que hacen",
      "Define tipos cerca del final",
      "Compara conteos después de actualizar",
    ],
    activity: {
      objective: "Automatizar una limpieza y comprobar que resiste un archivo nuevo.",
      minutes: 100,
      resources: [
        "Excel de escritorio o Power BI Desktop",
        "Tres archivos con las mismas columnas",
      ],
      criteria: [
        "Los pasos tienen nombre claro",
        "El cuarto archivo entró sin trabajo manual",
        "Resolviste el error del encabezado",
      ],
      deliverable: "Consulta, conteos y tiempo ahorrado.",
      feedback:
        "Suma el tiempo ahorrado por doce meses. Ponlo en tu hoja de vida con ese número, si es real.",
    },
    review: [
      [
        "¿Qué significa anular la dinamización?",
        "Pasar columnas, como los meses, a filas",
        "Borrar una tabla dinámica",
        "Ocultar columnas",
        "Ordenar al revés",
      ],
      [
        "¿Qué pasa con el archivo de origen al usar Power Query?",
        "Queda igual",
        "Se borra",
        "Se sobrescribe",
        "Se comprime",
      ],
      {
        open: "¿Por qué unir archivos desde una carpeta?",
        expected:
          "Porque al agregar uno nuevo con la misma estructura entra al actualizar, sin repetir el trabajo.",
      },
    ],
    reviewMode: "practica",
  },
  "Modelo y medidas en Power BI": {
    opening:
      "El margen de una sede es 10 % y el de la otra 50 %. ¿El total es 30? Solo si vendieron lo mismo. Y nunca venden lo mismo.",
    demo: [
      [
        "Estrella dibujada con hechos al centro",
        "Ventas en medio; productos, sedes y fechas alrededor. Las flechas van de uno a muchos. Si hay flechas cruzadas, algo sobra.",
      ],
      [
        "Medida de margen frente a promedio de márgenes",
        "La medida divide totales. El promedio le da el mismo voto a la tienda grande y a la chiquita. Los pongo lado a lado.",
      ],
    ],
    realCase:
      "En una elección no se promedian los porcentajes de cada pueblo. Se cuentan los votos. Con el margen, igual.",
    closing:
      "Hechos y dimensiones, calendario completo y medidas que calculan sobre totales. Comprueba dos con calculadora.",
    mistakes: [
      ["Crear una columna para lo que debe responder a filtros", "Usa una medida"],
      ["Promediar porcentajes", "Divide la suma entre la suma"],
      ["Usar las fechas de ventas como calendario", "Faltan días; crea una tabla completa"],
    ],
    practices: [
      "Usa DIVIDE para evitar errores con cero",
      "Nombra las medidas como las diría el negocio",
      "Prueba con una tabla de cinco filas",
    ],
    activity: {
      objective: "Convertir un tablero en un modelo en estrella con medidas confiables.",
      minutes: 120,
      resources: ["Tu tablero en Power BI"],
      criteria: [
        "Hay hechos, dos dimensiones y calendario",
        "Cinco medidas funcionan con filtros",
        "Dos se comprobaron a mano",
      ],
      deliverable: "Imagen del modelo, medidas y comprobaciones.",
      feedback:
        "Guarda el ejemplo donde el promedio engañaba. Es la mejor explicación que vas a dar en una reunión este año.",
    },
    review: [
      [
        "¿Qué guarda una dimensión?",
        "Las características para filtrar y agrupar, como producto o sede",
        "Cada venta",
        "Los permisos",
        "Las imágenes",
      ],
      [
        "¿Qué diferencia una medida de una columna calculada?",
        "La medida se calcula según los filtros del momento",
        "La columna es más bonita",
        "La medida se guarda por fila",
        "No hay diferencia",
      ],
      {
        open: "¿Para qué se necesita una tabla de calendario?",
        expected: "Para comparar periodos y mostrar también los días sin movimientos.",
      },
    ],
    reviewMode: "practica",
  },
  "Diseñar un dashboard que se use": {
    opening:
      'Hiciste un tablero con catorce gráficos. La gerente lo abrió una vez, dijo "qué bonito" y siguió pidiendo el dato por WhatsApp. Escuchemos lo que nos dijo sin querer.',
    demo: [
      [
        "Entrevista antes que diseño",
        '"¿Qué decides los lunes?" Si pido más de cinco unidades, llamo al proveedor. Ahí está el tablero completo: un número y un umbral.',
      ],
      [
        "Dos bocetos y un cronómetro",
        '"¿Cuál sede necesita pedido?" Con el primero, cuarenta segundos. Con el segundo, seis. No discutimos gustos.',
      ],
    ],
    realCase:
      "Los letreros de un hospital dicen urgencias en grande y farmacia más pequeño. A nadie se le ocurrió poner la historia del edificio en la entrada.",
    closing:
      "Usuario, decisión, umbral, comparación y pocas piezas. Pruébalo con una tarea y quita sin pena lo que nadie mira.",
    mistakes: [
      ['Preguntar "¿qué gráficos quieres?"', "Pregunta qué decide y cuándo"],
      ["Hacer un tablero para todos", "Uno por decisión"],
      ["Mostrar ventas sin punto de comparación", "Agrega meta o periodo anterior"],
    ],
    practices: [
      "Dibuja en papel primero",
      "Pon fuente y fecha a la vista",
      "Mide el tiempo de respuesta de quien lo usa",
    ],
    activity: {
      objective: "Diseñar un tablero para una decisión real y probarlo.",
      minutes: 150,
      resources: ["Una persona que decida algo cada semana", "Papel", "Power BI"],
      criteria: [
        "Usuario, frecuencia, decisión y umbral escritos",
        "Máximo siete visuales",
        "Tres tiempos medidos antes y después",
      ],
      deliverable: "Bocetos, tablero, tiempos y lo que eliminaste.",
      feedback:
        "Lo eliminado cuenta tanto como lo que quedó. Si no quitaste nada después de tres pruebas, no miraste con suficiente frialdad.",
    },
    review: [
      [
        "¿Qué es un umbral en un tablero?",
        "El valor a partir del cual alguien debe actuar",
        "El borde del gráfico",
        "El color de fondo",
        "El número de páginas",
      ],
      [
        "¿Cómo pruebas un tablero?",
        "Pidiendo a alguien una respuesta y midiendo cuánto tarda",
        "Preguntando si es bonito",
        "Contando los gráficos",
        "Imprimiéndolo",
      ],
      {
        open: "¿Qué necesita un número para tener sentido?",
        expected: "Una comparación: una meta, el periodo anterior o un grupo similar.",
      },
    ],
    reviewMode: "practica",
  },
  "Analizar sin engañarse": {
    opening:
      "Donde hay más bomberos, hay más daños. ¿Los bomberos queman casas? Claro que no. Pero en tu informe del mes pasado quizá escribiste algo muy parecido.",
    demo: [
      [
        "Titular con cuatro preguntas al lado",
        "¿Cuántos casos, comparado con qué, tasa o total, causa o relación? El titular aguanta la primera y se cae en la segunda.",
      ],
      [
        "Precios con dos mansiones",
        "El promedio se fue para el cielo y la mediana ni se movió. ¿Cuál le cuentas a quien busca casa?",
      ],
    ],
    realCase:
      'Si preguntas veinte veces "¿hoy va a llover?", alguna vez aciertas. No eres meteorólogo: hiciste muchos intentos.',
    closing:
      "Tasas para comparar, mediana cuando hay extremos, relación no es causa y desconfianza especial con lo que te da la razón.",
    mistakes: [
      ["Buscar hasta que algo salga llamativo", "Di cuántas comparaciones hiciste"],
      ["Comparar totales de grupos distintos", "Usa proporciones"],
      ['Escribir "por culpa de"', 'Escribe "coincide con" y busca otras explicaciones'],
    ],
    practices: [
      "Pide a alguien que te contradiga",
      "Muestra el tamaño de cada grupo",
      "Revisa si el resultado cambia al separar por categoría",
    ],
    activity: {
      objective: "Corregir conclusiones apresuradas, empezando por las propias.",
      minutes: 90,
      resources: ["Cuatro titulares con cifras", "Un conjunto de datos propio"],
      criteria: [
        "Cada titular respondió las cuatro preguntas",
        "Explicas si usarías media o mediana",
        "Hay una crítica respondida",
      ],
      deliverable: "Titulares corregidos, cálculos y la crítica que más te movió.",
      feedback:
        "Si la crítica no te cambió nada, busca un crítico menos amigo. El objetivo era encontrar tu punto ciego.",
    },
    review: [
      [
        "¿Qué es un sesgo de confirmación?",
        "Prestar más atención a lo que apoya lo que ya creíamos",
        "Un error de cálculo",
        "Un tipo de gráfico",
        "Un dato repetido",
      ],
      [
        "Dos variables suben juntas. ¿Qué otra explicación buscas?",
        "Una tercera que influya en ambas",
        "Ninguna, es causa",
        "Un error de imprenta",
        "Un cambio de color",
      ],
      {
        open: "¿Por qué importa el tamaño de un grupo al comparar?",
        expected: "Porque con pocos casos el azar puede producir diferencias grandes.",
      },
    ],
    reviewMode: "practica",
  },
  "Del análisis a la recomendación": {
    opening:
      "Trabajaste tres semanas. Quien decide te da un minuto en el ascensor. ¿Qué dices? Eso, exactamente eso, es la primera línea de tu informe.",
    demo: [
      [
        "Informe de cabeza",
        "Paso la recomendación de la página nueve a la primera línea. La metodología se va al final. No le quité nada: le cambié el orden.",
      ],
      [
        "Prueba pequeña en vez de cambio total",
        '"Hagámoslo en una sede por cuatro semanas." Es más fácil decir que sí cuando se puede volver atrás.',
      ],
    ],
    realCase:
      'Un mecánico serio no dice "hay que cambiar el motor". Dice "creo que es la bomba; cambiémosla y si en una semana sigue, abrimos".',
    closing:
      "Empieza por el final, separa hechos de lecturas, di qué tan seguro estás y propón una prueba. Aquí termina la carrera, con algo que se puede repetir.",
    summary: [
      "La recomendación va primero; la evidencia la sostiene.",
      "Hallazgo, interpretación y recomendación se escriben por separado.",
      "Un informe completo dice de dónde salen los datos y qué no se sabe.",
    ],
    mistakes: [
      ["Esconder lo que no sabes", "Di el nivel de confianza y de qué depende"],
      ["Entregar solo el tablero", "Agrega la página para decidir"],
      ["Dejar datos personales en la carpeta", "Quita lo que identifique a alguien"],
    ],
    practices: [
      "Practica la versión de un minuto",
      "Anticipa tres objeciones",
      "Ordena la carpeta para que otra persona la ejecute",
    ],
    activity: {
      objective: "Cerrar la carrera con un proyecto completo, defendible y repetible.",
      minutes: 600,
      resources: ["Datos con permiso o abiertos", "SQL, Power BI y tu bitácora"],
      criteria: [
        "Tres consultas y cinco medidas documentadas",
        "Tablero probado con tres personas",
        "Señalas un resultado que te contradijo",
      ],
      deliverable: "Carpeta del proyecto, página para decidir y presentación de diez minutos.",
      feedback:
        "Dale la carpeta a alguien y desaparece un día. Lo que no pudo repetir es lo último que te falta por aprender aquí.",
    },
    review: [
      [
        "¿Qué es un trabajo reproducible?",
        "Uno que otra persona puede repetir y obtener lo mismo",
        "Uno impreso",
        "Uno con muchas copias",
        "Uno automático siempre",
      ],
      [
        "¿Por qué proponer un piloto?",
        "Porque permite aprender con poco riesgo antes de decidir en grande",
        "Porque es más caro",
        "Porque evita medir",
        "Porque lo pide la ley",
      ],
      {
        open: "¿Qué contiene una página para decidir?",
        expected:
          "La recomendación, la evidencia principal, qué tan seguro estás, los límites y el siguiente paso.",
      },
    ],
    reviewMode: "practica",
  },
  "Variables y tipos de datos": {
    opening:
      "El promedio de las cédulas de tu curso es 1.045.332.187. Felicitaciones, no significa nada. Que algo se escriba con números no quiere decir que sea una cantidad.",
    demo: [
      [
        "Cinco columnas y la prueba de la suma",
        "¿Tiene sentido sumar dos de estos? Edades, quizá. Cédulas, no. Estratos, tampoco: tienen orden, pero no se suman.",
      ],
      [
        "Celda vacía en satisfacción",
        "¿No contestó, no aplica o se borró? Son tres historias. Escribo la regla en el diccionario.",
      ],
    ],
    realCase:
      "El número de la camiseta de un jugador no dice que el 10 sea el doble de bueno que el 5. Es su nombre, en cifras.",
    closing:
      "Categorías con o sin orden, cantidades que se cuentan o se miden. El tipo decide el cálculo y el gráfico, así que se decide primero.",
    summary: [
      "Hay categorías, con o sin orden, y cantidades, contadas o medidas.",
      "Un número que no se puede sumar con sentido es una etiqueta.",
      "El tipo decide qué cálculo y qué gráfico sirven.",
    ],
    mistakes: [
      ["Guardar el código 007 como número", "Se vuelve 7; guárdalo como texto"],
      ["Promediar niveles de satisfacción sin más", "Muestra también cuántos hay en cada nivel"],
      ["Dejar unidades en la celda", "Van en el título o en el diccionario"],
    ],
    practices: [
      "Escribe el diccionario antes de analizar",
      "Define qué significa un vacío",
      "Pide a otra persona que lo lea",
    ],
    activity: {
      objective: "Describir una tabla para que cualquiera la interprete igual.",
      minutes: 70,
      resources: ["Una tabla de datos abiertos sin datos personales"],
      criteria: [
        "Ocho columnas con tipo, unidad y regla",
        "Hay cálculos con y sin sentido explicados",
        "Otra persona interpretó bien tres columnas",
      ],
      deliverable: "Diccionario y resultado de la prueba.",
      feedback:
        "Donde tu compañero dudó, no se lo expliques: escríbelo. El diccionario debe hablar cuando tú no estés.",
    },
    review: [
      [
        '¿Qué tipo de variable es "estado civil"?',
        "Categórica sin orden",
        "Numérica continua",
        "Categórica con orden",
        "Fecha",
      ],
      [
        "El número de hijos es una variable…",
        "Numérica que se cuenta",
        "Numérica con decimales",
        "Categórica",
        "De texto",
      ],
      {
        open: "¿Qué es un diccionario de datos?",
        expected:
          "El documento que explica cada columna: qué significa, su tipo, su unidad y sus valores posibles.",
      },
    ],
    reviewMode: "practica",
  },
  "Archivos CSV sin sorpresas": {
    opening:
      "Abres el archivo y Muñoz se volvió MuÃ±oz, el código 0045 quedó en 45 y el 3 de abril es 4 de marzo. Nadie lo dañó. Lo abriste con doble clic.",
    demo: [
      [
        "El CSV en un editor de texto",
        "Mírenlo por dentro: solo texto, comas y renglones. Sin colores, sin fórmulas. Aquí está la verdad.",
      ],
      [
        "Importar con tres decisiones",
        "Codificación, separador y tipo de cada columna. Le digo que el código es texto y el cero se queda.",
      ],
    ],
    realCase:
      "Una carta en un idioma que no entiendes no está dañada. Te falta decirle al traductor cuál es. La codificación es ese idioma.",
    closing:
      "Es texto con separadores. Se importa, no se abre a ciegas, y se comprueba con cuatro miradas antes de trabajar.",
    summary: [
      "Un CSV es texto: filas en líneas y columnas con un separador.",
      "Separador, codificación y tipo de columna se deciden al importar.",
      "Los códigos con ceros a la izquierda se importan como texto.",
    ],
    mistakes: [
      ["Guardar encima al cerrar", "Excel guarda el daño; conserva el original"],
      ["Suponer que siempre se separa con coma", "En español suele ser punto y coma; míralo"],
      ["No contar los registros", "Compara cuántos había y cuántos entraron"],
    ],
    practices: [
      "Usa UTF-8 al exportar",
      "Escribe fechas como año-mes-día",
      "Pon entre comillas los textos con separador",
    ],
    activity: {
      objective: "Reconocer cómo se daña un CSV y recuperarlo.",
      minutes: 60,
      resources: ["Editor de texto", "Excel u otra hoja de cálculo"],
      criteria: [
        "Cada daño está documentado",
        "Los ceros, tildes y fechas quedan bien",
        "El control de cuatro puntos muestra resultados",
      ],
      deliverable: "CSV original, versión importada y comparación.",
      feedback:
        "Si al comparar los dos archivos en el editor hay una diferencia que no esperabas, acabas de encontrar algo que Excel cambió sin avisarte.",
    },
    review: [
      [
        "¿Qué es un CSV?",
        "Un archivo de texto con valores separados por un signo",
        "Un libro de Excel",
        "Una base de datos",
        "Una imagen",
      ],
      [
        "¿Dónde ves el contenido real de un CSV?",
        "En un editor de texto",
        "En la vista previa del correo",
        "En el nombre",
        "En las propiedades",
      ],
      {
        open: "¿Qué cuatro cosas compruebas después de importar?",
        expected:
          "Cantidad de registros, tildes, códigos con ceros y fechas, además de un total conocido si existe.",
      },
    ],
    reviewMode: "practica",
  },
  "Python para datos: primeros pasos": {
    opening:
      "Cuatro líneas de Python y tienes el total por sede. ¿Y Excel? Sigue siendo tu amigo. Pero cuando el archivo llega cada día y tiene cien mil filas, vas a querer esto.",
    demo: [
      [
        "Ciclo con sangría mal puesta",
        "Muevo una línea cuatro espacios y el total cambia. En Python, el espacio es gramática. Lo leo en voz alta: por cada venta, suma.",
      ],
      [
        "KeyError en pantalla",
        'No me asusto. Leo la última línea: falta la clave "Norte". Uso get con cero y sigue.',
      ],
    ],
    realCase:
      "Clasificar monedas en frascos: tomas una, miras cuál es, la echas en su frasco. Si el frasco no existe, sacas uno nuevo. Acabas de describir un diccionario.",
    closing:
      "Lista, ciclo, diccionario y función. Y al final, siempre cuántas filas quedaron por fuera.",
    summary: [
      "Una lista guarda valores en orden; un diccionario, datos con nombre.",
      "Un ciclo repite la misma operación con cada fila.",
      "Una función pone nombre a un cálculo para usarlo de nuevo.",
    ],
    mistakes: [
      ["Contar posiciones desde 1", "La primera es la 0"],
      ["Mezclar texto y número al sumar", "Convierte y maneja lo que no se pueda"],
      ["Ignorar los faltantes sin decirlo", "Cuenta cuántos y anótalo"],
    ],
    practices: [
      "Nombra las variables con palabras",
      "Prueba con tres filas de resultado conocido",
      "Lee el error desde abajo",
    ],
    activity: {
      objective: "Calcular un resumen propio con Python y saber leer sus errores.",
      minutes: 90,
      resources: ["Google Colab u otro cuaderno"],
      criteria: [
        "Totales y cantidades por categoría son correctos",
        "Encontraste el mayor de dos formas",
        "Informas los datos faltantes",
      ],
      deliverable: "Cuaderno con el código y el error explicado.",
      feedback:
        "Si tus dos formas de hallar el mayor dieron distinto, revisa el valor con el que empezaste a comparar. Es el error más clásico.",
    },
    review: [
      [
        "¿Con qué estructura se guardan totales por categoría?",
        "Un diccionario",
        "Un comentario",
        "Un número",
        "Una cadena",
      ],
      ["¿Qué palabra inicia un ciclo que recorre una lista?", "for", "loop", "each", "repeat"],
      {
        open: "¿Por qué convertir un cálculo en función?",
        expected:
          "Para usarlo de nuevo con otros datos, probarlo con casos conocidos y corregirlo en un solo lugar.",
      },
    ],
    reviewMode: "practica",
  },
  "Pandas: tablas con código": {
    opening:
      "Lo que en Excel eran veintitrés clics que no recuerdas, en pandas son ocho líneas que puedes leer mañana. Y lo mejor: que otra persona puede discutir.",
    demo: [
      [
        "Cuatro miradas antes de tocar",
        "Primeras filas, tamaño, tipos y vacíos. Veo que el precio llegó como texto. Todavía no limpio nada.",
      ],
      [
        "groupby con suma y conteo",
        "Norte suma mucho, pero son dos ventas. Si no muestro el conteo, engaño sin querer.",
      ],
    ],
    realCase:
      "Un libro de contabilidad con todas las sumas a la vista deja que cualquiera te revise. Una cifra suelta en una servilleta, no. Este cuaderno es el libro.",
    closing:
      "Carga, mira, limpia contando, resume con conteo y ejecuta desde cero. Si no corre completo, no está terminado.",
    summary: [
      "Primero se carga y se mira; después se toca.",
      "Cada limpieza se cuenta: cuántas filas había y cuántas quedan.",
      "Filtrar, crear columnas y agrupar responden la mayoría de preguntas.",
    ],
    mistakes: [
      ["Usar and entre dos condiciones", "Usa & y pon cada una entre paréntesis"],
      ["Llenar todos los vacíos con cero", "Decide columna por columna"],
      ["Ejecutar celdas en desorden", "Reinicia y corre todo antes de entregar"],
    ],
    practices: [
      "Escribe cuántas filas cambió cada paso",
      "Guarda el resultado en otro archivo",
      "Comprueba un grupo a mano",
    ],
    activity: {
      objective: "Producir un informe con pandas que otra persona pueda repetir.",
      minutes: 110,
      resources: ["Un CSV de datos abiertos con 200 filas", "Google Colab"],
      criteria: [
        "Las cuatro miradas están escritas antes de limpiar",
        "Hay suma y conteo por grupo",
        "El cuaderno corre completo desde cero",
      ],
      deliverable: "Cuaderno, resumen exportado y comprobación.",
      feedback:
        "Si al reiniciar falló, casi seguro usaste algo que definiste en una celda borrada. Mejor descubrirlo tú que quien recibe el informe.",
    },
    review: [
      [
        "¿Qué es un DataFrame?",
        "Una tabla con filas y columnas en pandas",
        "Un gráfico",
        "Un archivo comprimido",
        "Un ciclo",
      ],
      [
        "¿Qué muestra df.head()?",
        "Las primeras filas",
        "Los nombres de archivo",
        "El promedio",
        "Los errores",
      ],
      {
        open: "¿Por qué mostrar el conteo junto a una suma?",
        expected: "Porque permite saber si el resultado viene de muchos casos o de muy pocos.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
