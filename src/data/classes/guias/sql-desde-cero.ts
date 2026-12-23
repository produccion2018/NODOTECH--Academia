import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Tablas, filas, columnas y claves": {
    opening:
      "Tienes una hoja con ventas y el nombre de Ana está escrito de cuatro formas. ¿Es una clienta o son cuatro? Hoy aprendes a escribir cada dato una sola vez.",
    demo: [
      [
        "Hoja con datos repetidos junto a tres tablas",
        "Encierro lo que se repite: cliente, ciudad, teléfono. Lo saco a su propia tabla y en ventas dejo solo el número de cliente.",
      ],
      [
        "Flecha desde ventas hacia clientes",
        "El 3 de la venta apunta al cliente 3. Cambio el teléfono una vez y todas sus ventas quedan al día.",
      ],
    ],
    realCase:
      "En el colegio, tu acudiente aparece en una ficha y tus notas en otra. Si cambia de celular, nadie reescribe tus notas.",
    closing:
      "Una tabla por tema, una clave que identifica cada fila y una foránea que las une. La clave va del lado de los muchos.",
    mistakes: [
      ["Usar el nombre como clave", "Los nombres se repiten y cambian; usa un id"],
      ["Guardar varios teléfonos en una celda", "Cada valor en su fila, en otra tabla"],
      ["Poner la foránea en el lado de uno", "Va donde están los muchos"],
    ],
    practices: [
      "Nombra tablas en plural y columnas en singular",
      "Escribe tres filas de ejemplo antes de aprobar un diseño",
      "Pregunta por cada columna: ¿de quién es este dato?",
    ],
    activity: {
      objective: "Diseñar tablas sin datos repetidos y con relaciones claras.",
      minutes: 50,
      resources: ["Papel o una hoja de cálculo"],
      criteria: [
        "Cada tabla tiene clave primaria",
        "Cada foránea de las filas de ejemplo existe",
        "Un cambio de teléfono toca una sola celda",
      ],
      deliverable: "Dibujo de las tablas con ejemplos y tus dos respuestas.",
      feedback:
        'Para el libro no devuelto, una fecha de devolución vacía lo dice todo. Si creaste una columna "devuelto" además de la fecha, pregúntate qué pasa si se contradicen.',
    },
    review: [
      [
        "¿Qué representa una fila de la tabla clientes?",
        "Un cliente",
        "Una característica de todos",
        "La tabla completa",
        "Una relación",
      ],
      [
        "¿Qué es una clave foránea?",
        "Una columna que guarda la clave de una fila de otra tabla",
        "Una contraseña",
        "La primera columna siempre",
        "Un número al azar",
      ],
      {
        open: "¿Por qué un correo no es ideal como clave primaria?",
        expected: "Porque puede cambiar y obligaría a modificar todas las tablas que lo usan.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Preparar el entorno y cargar datos de práctica": {
    opening:
      "Un ingeniero aprende de motores con las manos en un motor. Hoy tendrás el tuyo: una tienda pequeña, en un archivo, que puedes dañar y volver a crear las veces que quieras.",
    demo: [
      [
        "DB Browser con el script pegado",
        "Ejecuto, confirmo los cambios y cuento: seis clientes, siete productos, diez ventas. Si no coincide, algo falló arriba.",
      ],
      [
        "Producto con precio cero",
        "Lo intento guardar y la base se niega. No soy yo revisando: es una regla que vive con los datos.",
      ],
    ],
    realCase:
      'La planilla de una finca acepta "menos tres gallinas" sin pestañear. Una tabla con CHECK pregunta: ¿cómo así que menos tres?',
    closing:
      "Primero las tablas que no dependen de nadie, luego las demás. Comprueba cantidades, confirma los cambios y guarda una copia.",
    mistakes: [
      ["Cerrar sin confirmar los cambios", 'En DB Browser oprime "Write Changes"'],
      ["Ejecutar el script dos veces", "Crea la base desde cero o borra las tablas primero"],
      ["Escribir texto entre comillas dobles", "En SQL el texto va entre comillas simples"],
    ],
    practices: [
      "Guarda el script en un archivo .sql",
      "Escribe fechas como año-mes-día",
      "Haz pruebas en una copia",
    ],
    activity: {
      objective: "Crear la base de práctica y comprobar que sus reglas funcionan.",
      minutes: 45,
      resources: ["DB Browser for SQLite", "Script de la clase"],
      criteria: [
        "Las tres cantidades coinciden",
        "Anotaste el mensaje de cada regla",
        "El original sigue intacto después de dañar la copia",
      ],
      deliverable: "Archivo tienda.db original, copia y tabla con los tres mensajes.",
      feedback:
        "Si la venta del cliente 999 sí entró, las claves foráneas estaban apagadas. SQLite las pide activar en cada conexión.",
    },
    review: [
      [
        "¿Qué orden crea una tabla nueva?",
        "CREATE TABLE",
        "NEW TABLE",
        "INSERT TABLE",
        "MAKE TABLE",
      ],
      [
        "¿Qué garantiza NOT NULL?",
        "Que la columna siempre tenga un valor",
        "Que el valor sea único",
        "Que sea un número",
        "Que no se pueda borrar",
      ],
      {
        open: "¿Para qué sirve que las reglas vivan en la base y no solo en el programa?",
        expected: "Para que se cumplan sin importar desde dónde lleguen los datos.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "SELECT y WHERE": {
    opening:
      "La dueña de la tienda te pregunta quiénes compran en Santa Marta. Puedes leer la lista con el dedo o escribir una frase. Con seis clientes da igual. Con seis mil, no.",
    demo: [
      [
        "SELECT con dos columnas y un WHERE",
        "Lo leo en voz alta: tráeme nombre y ciudad, de clientes, donde la ciudad sea Cartagena. Casi es español.",
      ],
      [
        "Correo igual a NULL",
        "Cero filas, aunque hay clientes sin correo. Lo desconocido no es igual a nada. Escribo IS NULL y aparecen.",
      ],
    ],
    realCase:
      "En una droguería preguntas por un jarabe, para niños, por menos de veinte mil. Tres condiciones, una respuesta. Ya sabías filtrar; hoy lo escribes.",
    closing:
      "SELECT escoge columnas, WHERE escoge filas y IS NULL encuentra lo que falta. Predice antes de ejecutar.",
    mistakes: [
      ["Mezclar AND y OR sin paréntesis", "Agrupa: (a OR b) AND c"],
      ['Escribir ciudad = "Cali" OR "Cúcuta"', "Repite la columna o usa IN"],
      ["Usar SELECT * en todo", "Pide solo las columnas que vas a usar"],
    ],
    practices: [
      "Escribe primero la pregunta en español",
      "Cuenta las filas y pregúntate si tiene sentido",
      "Una condición por línea",
    ],
    activity: {
      objective: "Traducir preguntas a consultas y predecir cuántas filas devuelven.",
      minutes: 50,
      resources: ["tienda.db", "Hoja para tus predicciones"],
      criteria: [
        "Las diez consultas responden la pregunta",
        "Cada una tiene predicción y resultado",
        "Usas IS NOT NULL para los correos",
      ],
      deliverable: "Archivo .sql con diez consultas y tabla de predicciones.",
      feedback:
        "Vuelve sobre las predicciones fallidas. Casi siempre hay un límite incluido, una mayúscula o un NULL detrás.",
    },
    review: [
      ["¿Qué parte de la consulta escoge las filas?", "WHERE", "SELECT", "FROM", "AS"],
      [
        "¿Cómo encuentras los clientes sin correo?",
        "WHERE correo IS NULL",
        "WHERE correo = 0",
        "WHERE NOT correo",
        'WHERE correo = "vacío"',
      ],
      {
        open: "¿Qué significa el símbolo % dentro de LIKE?",
        expected: "Cualquier cantidad de caracteres, incluso ninguno.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "ORDER BY y LIMIT": {
    opening:
      '"Dame los tres productos más caros." Escribes LIMIT 3 y entregas orgulloso. Pero la base te dio tres cualesquiera. Faltó decirle en qué orden.',
    demo: [
      [
        "LIMIT 3 sin ORDER BY",
        "Salen tres productos sin criterio. Agrego el orden descendente por precio y ahora sí respondo la pregunta.",
      ],
      [
        "Empate en el tercer lugar",
        "Hay dos ventas con las mismas unidades y LIMIT corta una. La muestro o lo digo; ocultarlo sería injusto.",
      ],
    ],
    realCase:
      "En una carrera barrial, dos corredores llegan juntos al tercer puesto. Alguien tiene que decidir qué hacer. La base no decide: corta donde le dijiste.",
    closing:
      "Primero ordenar, luego cortar. Desempata con otra columna y revisa si el corte dejó por fuera a alguien igual.",
    mistakes: [
      ["Suponer que las filas vienen ordenadas", "Sin ORDER BY no hay promesa de orden"],
      ["Creer que DESC aplica a todas las columnas", "Va escrito en cada una"],
      ["Calcular mal el salto de página", "OFFSET es (página − 1) × tamaño"],
    ],
    practices: [
      "Agrega el id como último desempate",
      "Menciona los empates en tu informe",
      "Usa DISTINCT para ver qué valores existen",
    ],
    activity: {
      objective: "Construir rankings y páginas correctas, y detectar empates.",
      minutes: 45,
      resources: ["tienda.db y una copia"],
      criteria: [
        "Cada ranking tiene ORDER BY explícito",
        "Respondes si hay empate en el tercer lugar",
        "La segunda página no repite productos de la primera",
      ],
      deliverable: "Archivo .sql y la explicación sobre dónde aparece Ñito.",
      feedback:
        "Ñito queda al final porque SQLite compara códigos de letras, no el abecedario español. Otras bases permiten elegir el idioma del orden.",
    },
    review: [
      [
        "¿Qué hace ORDER BY precio DESC?",
        "Ordena de mayor a menor precio",
        "Borra los precios altos",
        "Muestra solo el mayor",
        "Ordena de menor a mayor",
      ],
      [
        "¿Para qué sirve DISTINCT?",
        "Para mostrar cada valor una sola vez",
        "Para ordenar",
        "Para contar filas",
        "Para unir tablas",
      ],
      {
        open: "¿Por qué se necesita ORDER BY al usar LIMIT?",
        expected: "Porque sin un orden definido, las filas que quedan pueden ser cualquiera.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Funciones de agregación y GROUP BY": {
    opening:
      "Nadie quiere leer diez mil ventas. Quieren saber cuánto se vendió, dónde y si subió. Hoy conviertes montones de filas en una respuesta de una línea.",
    demo: [
      [
        "Ventas separadas en montones por ciudad",
        "GROUP BY hace los montones y COUNT cuenta cada uno. Una fila por montón, no por venta.",
      ],
      [
        "HAVING después de agrupar",
        "WHERE descarta ventas antes de armar los montones. HAVING descarta montones completos. Los uso juntos y muestro el orden.",
      ],
    ],
    realCase:
      "Al cerrar la caja separas billetes por denominación y cuentas cada fajo. Después descartas las monedas que no vale la pena consignar. Eso fue GROUP BY y HAVING.",
    closing:
      "Agregar resume, agrupar divide, WHERE filtra filas y HAVING filtra grupos. Comprueba que las partes sumen el total.",
    mistakes: [
      ["Mostrar una columna que no está agrupada", "Agrégala al GROUP BY o resúmela"],
      ["Escribir WHERE COUNT(*) > 2", "Las condiciones sobre grupos van en HAVING"],
      [
        "Promediar creyendo que NULL cuenta como cero",
        "AVG lo ignora; decide si eso es lo que quieres",
      ],
    ],
    practices: [
      "Dale nombre a cada cálculo con AS",
      "Verifica contra el total general",
      "Acompaña el promedio con la cantidad de datos",
    ],
    activity: {
      objective: "Responder preguntas de negocio con resúmenes comprobados.",
      minutes: 60,
      resources: ["tienda.db"],
      criteria: [
        "Cinco preguntas con consulta y frase",
        "Las unidades por mes suman el total",
        "Explicas para qué sirve ese control",
      ],
      deliverable: "Archivo .sql con conclusiones y el control de sumas.",
      feedback:
        '"Cartagena tiene 3 clientes" es un dato. "Cartagena concentra la mitad de los clientes" es una conclusión. Revisa cuáles escribiste.',
    },
    review: [
      ["¿Qué función suma los valores de una columna?", "SUM", "COUNT", "TOTAL ALL", "MAX"],
      [
        "¿Cuántas filas devuelve GROUP BY ciudad si hay cuatro ciudades?",
        "Cuatro",
        "Una",
        "Tantas como clientes",
        "Depende de LIMIT",
      ],
      {
        open: "¿Cuál es la diferencia entre WHERE y HAVING?",
        expected: "WHERE filtra filas antes de agrupar; HAVING filtra los grupos ya formados.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "JOIN entre tablas": {
    opening:
      "Tu informe dice que el cliente 3 compró el producto 5. Correcto e inútil. Hoy los números se convierten en nombres.",
    demo: [
      [
        "Ventas y clientes unidos con ON",
        "Sigo con el dedo el 3 hasta la fila de Luis. ON es ese dedo: dice qué columna busca a cuál.",
      ],
      [
        "LEFT JOIN con huecos",
        "Aparece un cliente con columnas vacías. No es un error: es alguien que nunca ha comprado. Eso también es información.",
      ],
    ],
    realCase:
      "En una boda cruzas la lista de invitados con la de confirmados. INNER te da quienes vienen. LEFT te muestra a quién hay que llamar.",
    closing:
      "ON dice cómo se conectan. INNER trae parejas, LEFT conserva a los solitarios, y si salen filas de más, revisa la condición.",
    mistakes: [
      ["Olvidar la condición ON", "Cada fila se combina con todas; escribe cómo se relacionan"],
      [
        "Filtrar la tabla derecha en WHERE tras un LEFT JOIN",
        "Pon esa condición en ON o perderás a los solitarios",
      ],
      ["Usar COUNT(*) para contar compras", "Cuenta una columna de ventas: COUNT(v.id)"],
    ],
    practices: [
      "Pon alias cortos y califica cada columna",
      "Compara el número de filas antes y después de unir",
      "Une una tabla a la vez y revisa",
    ],
    activity: {
      objective: "Combinar tablas en un informe y comprobar que no sobren ni falten filas.",
      minutes: 70,
      resources: ["tienda.db y una copia"],
      criteria: [
        "El informe muestra nombres, no números",
        "Aparecen los clientes sin compras con total 0",
        "Categorías y ciudades suman lo mismo",
      ],
      deliverable: "Archivo .sql, conclusiones y el resultado del control.",
      feedback:
        "Si las dos sumas difieren, busca una venta que se perdió en un INNER JOIN o una que se multiplicó.",
    },
    review: [
      [
        "¿Qué tipo de unión trae solo las filas con pareja?",
        "INNER JOIN",
        "LEFT JOIN",
        "ORDER BY",
        "UNION ALL",
      ],
      [
        "¿Qué valor aparece cuando una fila no tiene pareja en un LEFT JOIN?",
        "NULL",
        "0",
        "Un error",
        "El valor anterior",
      ],
      {
        open: "¿Para qué se usan alias como v y c?",
        expected: "Para escribir menos y dejar claro de qué tabla viene cada columna.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "INSERT, UPDATE y DELETE con cuidado": {
    opening:
      "Imagina que vas a cambiar el precio de un producto. Olvidas una línea y los cambias todos. En menos de un segundo. Hoy aprendes el método para que no seas tú.",
    demo: [
      [
        "SELECT antes del UPDATE",
        "Escribo la condición y miro qué filas trae. Tres, las que esperaba. Solo entonces cambio SELECT por UPDATE.",
      ],
      [
        "DELETE sin WHERE dentro de una transacción",
        "En mi copia, borro todo a propósito. Cuento: cero filas. Escribo ROLLBACK y vuelven. Respiro.",
      ],
    ],
    realCase:
      "Antes de talar, un guardabosques marca los árboles con pintura y los cuenta. La motosierra viene después. Tu SELECT es la pintura.",
    closing:
      "Mira primero, cambia después, comprueba y confirma. Con transacción y copia, un error es una anécdota.",
    mistakes: [
      ["Ejecutar UPDATE sin WHERE", "Prueba antes la condición con SELECT"],
      ["Borrar clientes con historia", "Usa una columna activo para desactivar"],
      ["Hacer COMMIT por costumbre", "Cuenta las filas cambiadas antes de confirmar"],
    ],
    practices: [
      "Compara cuántas filas esperabas y cuántas cambiaron",
      "Nombra las columnas en cada INSERT",
      "Haz copia antes de cambios grandes",
    ],
    activity: {
      objective: "Modificar datos con un método que permita detectar y revertir errores.",
      minutes: 60,
      resources: ["Una copia de tienda.db"],
      criteria: [
        "Cada cambio tiene su antes y su después",
        "Explicas por qué no se pudo borrar a Ana",
        "Recuperaste los datos tras el DELETE sin WHERE",
      ],
      deliverable: "Archivo .sql con los cambios y la reflexión final.",
      feedback:
        "Fíjate en el número de filas afectadas que informa el programa. Es la alarma más barata que existe.",
    },
    review: [
      ["¿Qué instrucción modifica filas existentes?", "UPDATE", "INSERT", "SELECT", "ALTER"],
      [
        "¿Qué hace COMMIT?",
        "Confirma los cambios de la transacción",
        "Los deshace",
        "Los muestra",
        "Crea una copia",
      ],
      {
        open: "¿Qué ventaja tiene desactivar en vez de borrar?",
        expected: "Se conserva la historia y se puede reactivar sin perder relaciones.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Buenas prácticas y errores frecuentes": {
    opening:
      "Tu consulta corrió sin errores y dio 250 mil. El total real es 254.700. ¿Dónde están los otros 4.700? Que corra no significa que esté bien.",
    demo: [
      [
        "Una consulta de quince líneas convertida en pasos con WITH",
        "Le pongo nombre a cada paso y lo ejecuto por separado. El error aparece en el segundo.",
      ],
      [
        "Texto con OR pegado a una consulta, en mi copia",
        "Unido al texto, cambia la pregunta. Como parámetro, es solo un nombre raro que nadie tiene.",
      ],
    ],
    realCase:
      "Un panadero prueba la masa antes de hornear trescientos panes. Tú prueba con un cliente que conozcas antes de sacar el informe del año.",
    closing:
      "Legible, por pasos, comprobada y con parámetros. Desconfía de los números redondos y de los que confirman lo que querías oír.",
    mistakes: [
      ["Entregar sin contrastar con otro cálculo", "Compara contra un total conocido"],
      ["Unir texto del usuario a la consulta", "Usa parámetros siempre"],
      [
        "Crear índices en todas las columnas",
        "Crea los que usan tus búsquedas; cada uno cuesta al escribir",
      ],
    ],
    practices: [
      "Una cláusula por línea y palabras clave en mayúscula",
      "Comenta el porqué, no el qué",
      "Prueba a mano con un caso pequeño",
    ],
    activity: {
      objective: "Entregar un informe de negocio con diez consultas comprobadas.",
      minutes: 180,
      resources: ["tienda.db", "Las preguntas de la dueña de la tienda"],
      criteria: [
        "Cumple las cantidades de JOIN, GROUP BY, HAVING y WITH",
        "Cada consulta dice cómo se comprobó",
        "Señala una limitación de los datos",
      ],
      deliverable: "Informe con las diez preguntas, consultas, resultados y conclusiones.",
      feedback:
        "Con diez ventas no puedes hablar de tendencias. Si tu informe lo reconoce, demuestra más oficio que uno lleno de certezas.",
    },
    review: [
      [
        "¿Qué es la inyección SQL?",
        "Que un texto recibido se ejecute como parte de la consulta",
        "Una forma rápida de insertar",
        "Un tipo de índice",
        "Un respaldo",
      ],
      [
        "¿Qué costo tiene un índice?",
        "Ocupa espacio y hace un poco más lenta cada escritura",
        "Ninguno",
        "Borra filas repetidas",
        "Impide usar JOIN",
      ],
      {
        open: "¿Cómo compruebas una consulta que resume datos?",
        expected: "Comparando con un total conocido o calculando a mano un caso pequeño.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
