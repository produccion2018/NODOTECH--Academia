import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Libro, hojas, celdas y rangos": {
    opening:
      '"45 mil", "45.000 pesos" y "$45". Para ti son lo mismo. Para Excel son tres textos que no se pueden sumar. Empecemos por hablarle en su idioma.',
    demo: [
      [
        "Hoja con títulos en la primera fila y un dato por celda",
        "Fecha, concepto, categoría, valor. Nada de filas vacías ni celdas combinadas. Se ve simple y por eso funciona.",
      ],
      [
        "Ctrl y las flechas",
        "Salto al último registro sin tocar el ratón. Con Shift selecciono la columna entera. Dos segundos en vez de veinte.",
      ],
    ],
    realCase:
      "En una droguería, cada caja está en su casilla y cada casilla tiene nombre. Si guardas dos remedios en una, algún día sale el equivocado.",
    closing:
      "Columna con letra, fila con número, una tabla continua y un dato por celda. Con ese orden, todo lo que sigue sale fácil.",
    mistakes: [
      ['Escribir "$45.000 pesos" en la celda', "Escribe 45000 y deja que el formato haga lo demás"],
      ["Una hoja por cada mes", "Una sola tabla con columna de fecha"],
      ["Dejar filas en blanco para separar", "Cortan la tabla; usa filtros"],
    ],
    practices: [
      "Títulos cortos y únicos",
      "Escribe las categorías siempre igual",
      "Guarda el archivo desde el primer minuto",
    ],
    activity: {
      objective: "Crear una tabla de gastos ordenada, lista para calcular.",
      minutes: 45,
      resources: ["Excel o una hoja compatible", "Tus gastos, reales o inventados"],
      criteria: [
        "Hay 25 registros sin filas vacías",
        "Valor contiene solo números",
        "Máximo seis categorías escritas igual",
      ],
      deliverable: "El archivo control-gastos.xlsx.",
      feedback:
        "Mira la columna Valor: si todo quedó alineado a la derecha, Excel los reconoce como números. Lo que se fue a la izquierda es texto.",
    },
    review: [
      ["¿Cómo se llama la celda de la columna C y la fila 5?", "C5", "5C", "C:5", "CC5"],
      [
        "¿Dónde van los títulos de una tabla?",
        "En la primera fila, uno por columna",
        "En celdas combinadas",
        "En otra hoja",
        "Al final",
      ],
      {
        open: "¿Qué es un rango en Excel?",
        expected: "Un grupo de celdas, que se nombra con la primera y la última, como B2:B10.",
      },
    ],
    reviewMode: "practica",
  },
  "Formato de números, fechas y tablas": {
    opening:
      "Escribes una fecha y aparece 46027. ¿Se dañó Excel? No. Te acaba de mostrar cómo guarda los días por dentro. Hoy le quitamos el disfraz.",
    demo: [
      [
        "La misma celda con tres formatos",
        "0,08; ocho por ciento; número general. Cambia la ropa, no la persona. El valor guardado es el mismo.",
      ],
      [
        "Ctrl T sobre los datos",
        "Se convierte en tabla. Escribo una fila debajo y toma el formato, las listas y las fórmulas. Ya no hay que arrastrar nada.",
      ],
    ],
    realCase:
      "Un billete arrugado y uno planchado valen igual. El formato plancha el billete; no le cambia el valor.",
    closing:
      'Una cosa es el valor y otra cómo se ve. Fechas de verdad, tabla con nombre y listas para que nadie escriba "comda".',
    mistakes: [
      ["Creer que dar formato convierte texto en número", "Convierte el dato primero"],
      ['Escribir la fecha como "3 de abril"', "Usa 3/4/2027 y elige el formato"],
      ["Dejar la tabla con nombre Tabla1", "Ponle uno que diga qué contiene"],
    ],
    practices: [
      "Desconfía de los números a la izquierda",
      "Usa fechas con el mes en letras",
      "Prueba la lista con una fila nueva",
    ],
    activity: {
      objective: "Convertir los datos en una tabla con formatos y listas confiables.",
      minutes: 45,
      resources: ["control-gastos.xlsx"],
      criteria: [
        "La tabla se llama Gastos",
        "Las filas nuevas heredan formato y listas",
        "Explicas por qué se puede restar una fecha",
      ],
      deliverable: "Archivo actualizado y explicación de la columna temporal.",
      feedback:
        "Restar fechas funciona porque son números de días. Si te salió una fecha rara en vez de un número, cambia el formato a general.",
    },
    review: [
      ["¿Qué atajo convierte un rango en tabla?", "Ctrl + T", "Ctrl + Z", "Ctrl + B", "Alt + F4"],
      [
        "¿Hacia dónde se alinean los números por defecto?",
        "A la derecha",
        "A la izquierda",
        "Al centro",
        "Arriba",
      ],
      {
        open: "¿Por qué usar una lista desplegable en Categoría?",
        expected: "Para que todos escriban lo mismo y los totales por categoría no se dividan.",
      },
    ],
    reviewMode: "practica",
  },
  "Ordenar y filtrar": {
    opening:
      "Tu tabla tiene 800 filas y te preguntan por los domicilios de marzo que pasaron de cincuenta mil. Puedes bajar con el dedo en la pantalla. O puedes usar tres clics.",
    demo: [
      [
        "SUMA y SUBTOTALES juntas",
        "Filtro por comida. Una sigue igual y la otra cambia. SUMA cuenta también lo escondido; SUBTOTALES, solo lo que ves.",
      ],
      [
        "Una columna ordenada sola, en una copia",
        "El almuerzo ahora vale lo que valía el arriendo. Ningún mensaje de error. Por eso lo hago aquí y no en el original.",
      ],
    ],
    realCase:
      "En la biblioteca puedes ordenar los libros por autor sin arrancarles las tapas. Ordenar una sola columna es arrancar las tapas y volverlas a pegar al azar.",
    closing:
      "Ordenar mueve filas completas, filtrar esconde y no borra. Mira los números de fila en azul antes de asustarte.",
    mistakes: [
      ["Creer que filtrar borró datos", "Quita el filtro y vuelven"],
      ["Sumar con SUMA lo filtrado", "Usa SUBTOTALES con 109"],
      ["Ordenar con el rango incompleto", "Trabaja siempre dentro de una tabla"],
    ],
    practices: [
      "Quita los filtros antes de entregar",
      "Anota qué filtro usaste para cada respuesta",
      "Haz pruebas en una copia",
    ],
    activity: {
      objective: "Responder preguntas con filtros y órdenes, sin dañar la tabla.",
      minutes: 40,
      resources: ["Tu tabla Gastos y una copia"],
      criteria: [
        "Cuatro respuestas con su filtro anotado",
        "Explicas la diferencia entre las dos sumas",
        "Describes el daño en la copia",
      ],
      deliverable: "Respuestas y las dos fórmulas con tu explicación.",
      feedback:
        'Si alguien repite tus filtros y obtiene otra cifra, revisa los rangos de fecha: "el mes pasado" debe tener día inicial y final.',
    },
    review: [
      [
        "¿Qué hace un filtro?",
        "Muestra solo las filas que cumplen la condición",
        "Borra las demás",
        "Suma la columna",
        "Cambia los datos",
      ],
      ["¿Qué función calcula solo sobre las filas visibles?", "SUBTOTALES", "SUMA", "MAX", "HOY"],
      {
        open: "¿Por qué no se debe ordenar una columna aislada?",
        expected:
          "Porque sus valores dejan de corresponder con el resto de la fila y los datos quedan mezclados.",
      },
    ],
    reviewMode: "practica",
  },
  "Operaciones y referencias relativas y absolutas": {
    opening:
      "Escribiste la fórmula, la arrastraste y las últimas diez filas dan cero. No hay error, solo ceros. El culpable es un signo pesos que no pusiste.",
    demo: [
      [
        "Fórmula que se corre al copiar",
        "Le pido a Excel que me la muestre. En la tercera fila ya no mira el IVA, mira una celda vacía. Pongo los signos y se queda quieta.",
      ],
      [
        "Tabla de multiplicar con una sola fórmula",
        "Fijo la columna de un lado y la fila del otro. Copio cien celdas de un tirón.",
      ],
    ],
    realCase:
      '"La casa de al lado" cambia según dónde estés parado. "Calle 10 número 5" siempre es la misma. Relativa y absoluta son eso.',
    closing:
      "Lo que debe moverse va sin signo; lo que debe quedarse, con signo. Y los porcentajes en su propia celda, con nombre.",
    mistakes: [
      ["Escribir 19% dentro de la fórmula", "Ponlo en una celda y fíjala"],
      ["Fijar todo por si acaso", "Decide qué debe moverse y qué no"],
      ["Tapar #¡DIV/0! sin entenderlo", "Revisa la celda vacía o con cero"],
    ],
    practices: [
      "Escribe una vez y arrastra",
      "Prueba la última fila, no solo la primera",
      "Usa F4 para poner los signos",
    ],
    activity: {
      objective: "Construir una cotización con fórmulas que se copien sin dañarse.",
      minutes: 55,
      resources: ["Excel", "Ocho productos con precio"],
      criteria: [
        "Cada fórmula se escribió una sola vez",
        "Cambiar el descuento actualiza todo",
        "La tabla de multiplicar usa una sola fórmula",
      ],
      deliverable: "Archivo y explicación de la fórmula de la tabla.",
      feedback:
        "Tu explicación está completa si dice qué se mueve al bajar y qué se mueve al ir a la derecha. Son dos preguntas distintas.",
    },
    review: [
      [
        "¿Qué hace el signo $ en $F$1?",
        "Fija la columna y la fila al copiar",
        "Convierte en pesos",
        "Multiplica por cien",
        "Protege con clave",
      ],
      ["¿Con qué signo empieza toda fórmula?", "=", "+ siempre", "#", "@"],
      {
        open: "¿Qué es una referencia mixta?",
        expected: "La que fija solo la columna o solo la fila, como $A2 o B$1.",
      },
    ],
    reviewMode: "practica",
  },
  "SUMA, PROMEDIO, CONTAR y SI": {
    opening:
      'Llegó fin de mes. ¿Te pasaste en comida? Puedes sentirlo en el bolsillo o ver la palabra "Excedido" aparecer sola en tu hoja.',
    demo: [
      [
        "SUMAR.SI por partes",
        "Dónde busco, qué busco, qué sumo. Lo digo así, en voz alta, mientras escribo. Aparece el total de transporte.",
      ],
      [
        "SI con presupuesto",
        "Si el gasto es mayor que el tope, Excedido; si no, Dentro. Cambio el tope y la palabra cambia sola.",
      ],
    ],
    realCase:
      "El portero de un parque mira la estatura: si mide más de 1,20, pasa; si no, espera. Una condición, dos caminos. Eso es SI.",
    closing:
      "Resumir, contar, sumar con condición y decidir. Y siempre un control: las partes deben dar el total.",
    mistakes: [
      ["Escribir el criterio sin comillas", 'Es ">50000", entre comillas'],
      ["Dejar vacío un día con cero ventas", "Vacío no entra al promedio; escribe 0 si fue cero"],
      ["Presentar solo el promedio", "Mira también la mediana y el máximo"],
    ],
    practices: [
      "Compara el total por categorías con el general",
      "Escribe el presupuesto en una celda",
      "Usa nombres de tabla en las fórmulas",
    ],
    activity: {
      objective: "Crear un resumen que se actualice solo y se compruebe a sí mismo.",
      minutes: 55,
      resources: ["Tu tabla Gastos"],
      criteria: [
        "Cada categoría tiene total, conteo y estado",
        "La suma coincide con el total",
        "Hay dos conclusiones escritas",
      ],
      deliverable: "Hoja Resumen y las dos conclusiones.",
      feedback:
        "Si el control no cuadra, no fuerces el número. Busca la categoría mal escrita: siempre está ahí, con una tilde de más o de menos.",
    },
    review: [
      [
        "¿Qué función suma solo lo que cumple un criterio?",
        "SUMAR.SI",
        "SUMA",
        "CONTAR",
        "PROMEDIO",
      ],
      [
        "¿Cuántas partes tiene la función SI?",
        "Tres: condición, valor si se cumple y valor si no",
        "Una",
        "Dos",
        "Cinco",
      ],
      {
        open: "¿Cuándo la mediana describe mejor que el promedio?",
        expected: "Cuando hay valores muy altos o muy bajos que jalan el promedio.",
      },
    ],
    reviewMode: "practica",
  },
  "BUSCARX para cruzar datos": {
    opening:
      "Copiaste cuarenta precios a mano de una hoja a otra. Dos quedaron mal. ¿Cuáles? Ni idea. Hoy dejas que Excel los traiga y te diga cuando no encuentra alguno.",
    demo: [
      [
        "Factura con solo el código",
        "Escribo A03 y aparecen nombre y precio. Le dije qué buscar, dónde buscar y qué traer. Tres cosas, en ese orden.",
      ],
      [
        "Código con un espacio invisible",
        "Se ve igual y no lo encuentra. Mido el largo: tiene un carácter de más. Lo limpio y aparece.",
      ],
    ],
    realCase:
      'En el guardarropa entregas la ficha 27 y te traen tu chaqueta. Si dices "veintisiete y pico", nadie te trae nada. La búsqueda es así de literal.',
    closing:
      "Qué, dónde y qué devuelvo. Un mensaje cuando no hay coincidencia, nunca un cero que parezca precio.",
    mistakes: [
      ["Mostrar 0 cuando no se encuentra", 'Escribe "No existe" para que se note'],
      ["Ignorar códigos repetidos", "Trae el primero; revisa duplicados antes"],
      ["Rangos de distinto tamaño", "El de buscar y el de traer deben tener las mismas filas"],
    ],
    practices: [
      "Busca por código, no por nombre",
      "Limpia espacios antes de cruzar",
      "Congela los precios de las facturas emitidas",
    ],
    activity: {
      objective: "Construir una factura que se complete sola y avise cuando falta un código.",
      minutes: 55,
      resources: ["Excel con BUSCARX, o INDICE y COINCIDIR"],
      criteria: [
        "Nombre y precio aparecen con el código",
        "El código inexistente muestra un mensaje",
        "Propones cómo conservar precios viejos",
      ],
      deliverable: "Archivo con Catálogo y Factura, y tu propuesta.",
      feedback:
        'Guardar el precio en la factura al emitirla resuelve el problema del pasado. Si tu propuesta fue "no cambiar precios", la tienda no te va a hacer caso.',
    },
    review: [
      [
        "¿Qué es lo primero que se le da a BUSCARX?",
        "El valor que se busca",
        "La columna de precios",
        "El mensaje de error",
        "El color",
      ],
      [
        "¿Qué función quita espacios de más en un texto?",
        "ESPACIOS",
        "LIMPIAR.TODO",
        "BORRAR",
        "LARGO",
      ],
      {
        open: "¿Por qué se cruza por código y no por nombre?",
        expected:
          "Porque el código es único y corto; los nombres se repiten o se escriben distinto.",
      },
    ],
    reviewMode: "practica",
  },
  "Tablas dinámicas": {
    opening:
      'Te piden ventas por mes. Las haces. "¿Y por vendedor?" Las haces. "¿Y por vendedor y mes?" Respira: hoy eso te va a tomar cinco segundos.',
    demo: [
      [
        "Campos arrastrados a filas, columnas y valores",
        "Categoría abajo, mes a la derecha, valor en el centro. Los cambio de lugar y es otra pregunta, con los mismos datos.",
      ],
      [
        "Doble clic en un total",
        "Se abre una hoja con las filas que lo forman. Ese número ya no es un misterio: son siete compras.",
      ],
    ],
    realCase:
      "Una caja de fichas de colores se puede separar por color, por forma o por tamaño. Las fichas son las mismas; cambia cómo las miras.",
    closing:
      "Arrastra, revisa si suma o cuenta, actualiza cuando cambien los datos y compara el total con la tabla.",
    mistakes: [
      ["Olvidar actualizar", "Clic derecho, Actualizar"],
      ["No notar que dice Recuento", "Hay textos o vacíos en la columna; corrígelos"],
      ["Escribir encima de la tabla dinámica", "Cambia los datos de origen"],
    ],
    practices: [
      "Crea la dinámica desde una tabla con nombre",
      "Comprueba el total general",
      "Usa doble clic para investigar lo raro",
    ],
    activity: {
      objective: "Responder tres preguntas distintas con un solo resumen.",
      minutes: 45,
      resources: ["Tu tabla Gastos"],
      criteria: [
        "Las tres respuestas tienen captura",
        "El total coincide con la tabla",
        "Explicas qué compone el valor más alto",
      ],
      deliverable: "Capturas, control y conclusión de dos líneas.",
      feedback:
        'Tu conclusión debe poder empezar con "por eso voy a…". Si no cambia nada, pregúntale otra cosa a la tabla.',
    },
    review: [
      [
        "¿Qué área de una tabla dinámica contiene el cálculo?",
        "Valores",
        "Filtros",
        "Filas",
        "Segmentación",
      ],
      [
        "¿Qué es una segmentación de datos?",
        "Botones para filtrar a la vista",
        "Un gráfico",
        "Una fórmula",
        "Una hoja oculta",
      ],
      {
        open: "¿Por qué comprobar el total de la tabla dinámica contra la original?",
        expected: "Para detectar filas por fuera del rango, textos o datos sin actualizar.",
      },
    ],
    reviewMode: "practica",
  },
  "Gráficos simples": {
    opening:
      'Pones el gráfico en la pantalla y alguien pregunta: "¿y eso qué quiere decir?". Si tienes que explicarlo, el gráfico no hizo su trabajo.',
    demo: [
      [
        "Título que concluye",
        'Cambio "Gastos por categoría" por "Comida se llevó cuatro de cada diez pesos". Ahora se entiende antes de mirar las barras.',
      ],
      [
        "Eje que empieza en noventa",
        "Una diferencia de tres parece un abismo. Lo vuelvo a cero y resulta que casi no cambió nada.",
      ],
    ],
    realCase:
      "Las señales de tránsito se entienden a ochenta por hora. Tu gráfico tiene cinco segundos. Menos adornos, más mensaje.",
    closing:
      "El tipo correcto, un título que diga algo, eje honesto y sin decoración. Con esto cierras tu primer proyecto en Excel.",
    mistakes: [
      ["Incluir la fila de total en el gráfico", "Selecciona solo las categorías"],
      ["Usar un circular con doce porciones", "Usa barras ordenadas"],
      ["Agregar efecto 3D", "Deforma las proporciones; quítalo"],
    ],
    practices: [
      "Ordena las barras de mayor a menor",
      "Escribe la fuente y el periodo",
      "Prueba con alguien durante cinco segundos",
    ],
    activity: {
      objective: "Entregar un control completo con resumen, gráficos y una decisión.",
      minutes: 120,
      resources: ["Todo tu libro de gastos o un inventario", "Una persona para la prueba"],
      criteria: [
        "Hay 40 registros y dos gráficos con título que concluye",
        "Los ejes son honestos",
        "La nota termina en una decisión",
      ],
      deliverable: "Libro de Excel completo y nota de cinco líneas.",
      feedback:
        "Compara lo que entendió tu lector con tu título. Si vio otra cosa, créele al gráfico: quizá tu título cuenta lo que querías ver.",
    },
    review: [
      [
        "¿Qué gráfico compara cantidades entre categorías?",
        "Barras",
        "Líneas",
        "Dispersión",
        "Mapa",
      ],
      [
        "¿Qué debe decir el título de un gráfico?",
        "La conclusión principal",
        '"Gráfico 1"',
        "El nombre del archivo",
        "El programa usado",
      ],
      {
        open: "¿Por qué las barras deben empezar en cero?",
        expected:
          "Porque se comparan por su largo; si el eje se corta, la diferencia parece mayor de lo que es.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
