import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Qué es JavaScript y dónde se ejecuta": {
    opening:
      "Hasta ahora tus páginas se dejan mirar. Hoy empiezan a responder. Vas a escribir tu primera instrucción y, muy importante, tu primer error.",
    demo: [
      [
        'Consola del navegador con console.log("Hola")',
        "Abro la consola, escribo Hola y presiono Enter. No instalé nada: el navegador ya trae un motor de JavaScript.",
      ],
      [
        "index.html con script defer apuntando a app.js",
        "Ahora lo paso a un archivo. Con defer, el navegador espera a leer la página completa antes de ejecutar mi código.",
      ],
      [
        "Error provocado: consol.log",
        "Quité una letra. Leamos: ReferenceError, app.js, línea 1. Me dijo qué pasó y dónde. No es un regaño, es una dirección.",
      ],
    ],
    realCase:
      "Cuando un sitio de boletas te muestra las sillas que se van ocupando sin recargar, eso es JavaScript corriendo en tu navegador, no en el servidor del teatro.",
    closing:
      "HTML da estructura, CSS da apariencia y JavaScript da comportamiento. Guarda tu tabla de errores: la vas a consultar todo el curso.",
    mistakes: [
      ["Confundir Java con JavaScript", "Son lenguajes distintos; solo comparten parte del nombre"],
      [
        "Guardar claves en un archivo de la página",
        "Cualquiera puede leerlo; los secretos van en el servidor",
      ],
      ["Cerrar la consola al ver rojo", "Lee tipo, archivo y línea antes de tocar el código"],
    ],
    practices: [
      "Ten la consola abierta mientras programas",
      "Usa defer en tus scripts",
      "Prueba una línea antes de escribir diez",
    ],
    activity: {
      objective: "Aprender a leer mensajes de error provocándolos a propósito.",
      minutes: 25,
      resources: ["Editor de código", "Navegador con consola", "Una hoja para tu tabla de errores"],
      criteria: [
        "Los tres errores fueron provocados y corregidos",
        "Cada fila tiene mensaje, archivo, línea y solución",
        "El programa final muestra los tres datos",
      ],
      deliverable: "Archivos index.html y app.js funcionando, y la tabla.",
      feedback:
        "Si cambiaste el nombre en src y no viste error en rojo, mira la pestaña Red: aparecerá un 404 para ese archivo.",
    },
    review: [
      [
        "¿Qué hace console.log?",
        "Muestra un valor en la consola",
        "Guarda un archivo",
        "Cambia el color de la página",
        "Cierra el navegador",
      ],
      [
        "¿Quién ejecuta el JavaScript de una página?",
        "El navegador de quien la visita",
        "El editor de código",
        "El router",
        "El proveedor de internet",
      ],
      {
        open: "¿Qué diferencia hay entre HTML, CSS y JavaScript?",
        expected:
          "HTML describe el contenido, CSS su apariencia y JavaScript su comportamiento, por ejemplo responder a un clic.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Variables con let y const": {
    opening:
      'Imagina una caja con una etiqueta. La etiqueta dice "precio" y adentro hay un tres mil. Eso es una variable. Hoy decides, además, qué cajas se pueden abrir y cuáles quedan selladas.',
    demo: [
      [
        "Consola con const pasaje = 3000",
        "Declaro con const porque el precio no cambia durante el programa. Intento reasignarlo y JavaScript me detiene: Assignment to constant variable.",
      ],
      [
        "let viajes = 10 y luego viajes = 12",
        "Esta sí cambia, por eso uso let. La segunda vez no repito let: ya existe, solo le asigno.",
      ],
      [
        "Un total calculado antes del cambio",
        "Cambié los viajes, pero el total sigue igual. Se calculó en su momento; no es una fórmula de Excel que se actualiza sola.",
      ],
    ],
    realCase:
      "En la caja de una tienda, el IVA es una constante durante la venta y el total es una variable que crece con cada producto. Si alguien pudiera cambiar el IVA a mitad de la cuenta, tendríamos un problema.",
    closing:
      "const por defecto, let cuando de verdad cambia y var solo para leer código viejo. Y nombres que se entiendan sin comentario.",
    mistakes: [
      ["Usar let para todo", "Empieza con const y cambia solo si hace falta"],
      [
        "Volver a escribir let para cambiar el valor",
        "Solo la primera vez; después nombre = valor",
      ],
      ["Nombres como x, dato2 o cosa", "Nombra lo que guarda: precioPasaje"],
    ],
    practices: [
      "Un nombre debe decir qué hay en la caja",
      "Declara cerca de donde vas a usar",
      "Usa plantillas con comillas invertidas para armar frases",
    ],
    activity: {
      objective: "Decidir qué datos son constantes y cuáles variables en una situación propia.",
      minutes: 25,
      resources: ["Editor y navegador", "Precio real de un pasaje en tu ciudad"],
      criteria: [
        "Cada elección de let o const está justificada",
        "El gasto se recalcula después del cambio",
        "El comentario explica por qué el total anterior no se actualizó",
      ],
      deliverable: "Archivo ficha.js con comentarios.",
      feedback:
        "Si tu gasto no cambió, no hay error: faltó volver a hacer la cuenta. Esa es la idea más importante de la clase.",
    },
    review: [
      [
        "¿Qué es una variable?",
        "Un nombre que guarda un valor en la memoria",
        "Un archivo de la página",
        "Un tipo de botón",
        "Una función del navegador",
      ],
      [
        "¿Cuál es la diferencia entre let y const?",
        "let permite asignar otro valor; const no",
        "let es para números y const para textos",
        "const es más rápida siempre",
        "No hay diferencia",
      ],
      {
        open: "¿Qué significa declarar, inicializar y asignar?",
        expected:
          "Declarar es crear el nombre; inicializar es darle su primer valor; asignar es poner un valor, incluso después.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Tipos de datos y operadores": {
    opening:
      "¿Cuánto es tres más cuatro? Si respondiste siete, JavaScript puede contradecirte y decir treinta y cuatro. Hoy vas a entender por qué.",
    demo: [
      [
        'Consola con "3" + 4 y luego "3" * 4',
        "Con el signo más, si hay un texto, pega. Con el de multiplicar, convierte. Mismo tres, dos resultados.",
      ],
      [
        "typeof aplicado a varios valores",
        "Pregunto el tipo: string, number, boolean. Cuando algo se comporta raro, esta es la primera pregunta.",
      ],
      [
        'Number("doce") y Number("12")',
        "El primero da NaN, que significa que no pudo convertirse en número. El segundo sí sirve.",
      ],
    ],
    realCase:
      "Un formulario de pedidos sumó 2 y 3 hamburguesas y preparó 23. El dato venía del campo como texto. Una sola conversión lo evitaba.",
    closing:
      "Antes de operar, pregúntate de qué tipo es cada dato. Compara siempre con tres iguales y convierte tú, a propósito.",
    mistakes: [
      ["Sumar datos de un formulario sin convertir", "Usa Number(valor) primero"],
      ["Comparar con dos iguales", "Usa ===, que también mira el tipo"],
      ["Confundir % con porcentaje", "Es el resto de una división"],
    ],
    practices: [
      "Convierte al recibir el dato, no en medio de la cuenta",
      "Usa typeof cuando algo sorprenda",
      "Pon paréntesis en condiciones largas",
    ],
    activity: {
      objective: "Predecir resultados y explicar la regla detrás de cada sorpresa.",
      minutes: 25,
      resources: ["Papel para predecir", "Consola del navegador"],
      criteria: [
        "Las seis predicciones están escritas antes de ejecutar",
        "Cada fallo tiene su regla",
        "El programa suma bien dos precios recibidos como texto",
      ],
      deliverable: "Foto de las predicciones y archivo del programa.",
      feedback:
        'Equivocarte en "3" + 4 es normal y útil. Si fallaste en el resto, repasa la precedencia: multiplicación y resto van antes de la suma.',
    },
    review: [
      ['¿Qué tipo de dato es "25" con comillas?', "String", "Number", "Boolean", "Undefined"],
      ["¿Cuánto da 17 % 5?", "2", "3", "3.4", "85"],
      {
        open: '¿Por qué "5" + 1 da "51"?',
        expected: "Porque hay un texto y el signo + une textos en lugar de sumar.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Null, undefined, BigInt y Symbol": {
    opening:
      "Hay dos formas de no tener algo: que nadie te lo haya dicho, o que te hayan dicho que no hay. JavaScript distingue las dos, y hoy tú también.",
    demo: [
      [
        "let apellido sin valor y const mascota = null",
        "La primera muestra undefined: nadie la llenó. La segunda muestra null: alguien decidió que está vacía.",
      ],
      [
        "Dos enteros enormes comparados con Number y con BigInt",
        "Dos números distintos y JavaScript dice que son iguales. Agrego una ene al final de cada uno y ya los distingue.",
      ],
      [
        'Number("veinte") y Number.isNaN',
        "No pudo convertir. No comparo con triple igual, porque NaN no es igual ni a sí mismo; uso isNaN.",
      ],
    ],
    realCase:
      "Una aplicación de mensajería guardaba identificadores de dieciocho dígitos como números. Dos conversaciones distintas terminaron con el mismo identificador. Por eso muchos servicios los envían como texto.",
    closing:
      "undefined aparece, null se decide. BigInt para enteros gigantes. Y todo lo que viene de un formulario se convierte y se revisa.",
    summary: [
      'undefined es "nadie puso un valor"; null es "vacío a propósito".',
      "BigInt sirve para enteros que Number ya no guarda exactos.",
      'typeof dice el tipo, con una excepción famosa: null responde "object".',
    ],
    mistakes: [
      ["Usar typeof para detectar null", 'Devuelve "object"; compara con === null'],
      ["Mezclar BigInt con Number en una suma", "Convierte uno de los dos antes"],
      ["Creer que una lista vacía es falsa", "Revisa lista.length === 0"],
    ],
    practices: [
      "Usa null cuando la ausencia sea una respuesta",
      "Verifica NaN justo después de convertir",
      "Trata los identificadores largos como texto",
    ],
    activity: {
      objective: "Convertir datos de un formulario y manejar los que no son válidos.",
      minutes: 30,
      resources: ["Consola", "Tabla para escribir las predicciones"],
      criteria: [
        "Las ocho expresiones tienen predicción y resultado",
        "Explica dos sorpresas con la regla de conversión",
        "Nunca muestra NaN a la persona",
      ],
      deliverable: "Tabla de predicciones y programa corregido.",
      feedback:
        "null + 1 da 1 y undefined + 1 da NaN. Si te pareció injusto, estás entendiendo: por eso convertimos y comprobamos nosotros.",
    },
    review: [
      ["¿Qué valor tiene una variable declarada sin asignar?", "undefined", "null", "0", "NaN"],
      [
        "¿Qué escribes para que 12345678901234567890 sea un BigInt?",
        "12345678901234567890n",
        '"12345678901234567890"',
        "BigInt",
        "12345678901234567890f",
      ],
      {
        open: "Da un ejemplo en que null sea mejor que undefined.",
        expected:
          "Cuando la persona respondió que no tiene el dato, por ejemplo segundo apellido: null indica una ausencia decidida.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Operadores de asignación, lógicos y ternario": {
    opening:
      'En una caja registradora nadie dice "el nuevo total es el total anterior más este producto". Dice "súmele". Hoy tu código aprende a hablar así de corto.',
    demo: [
      [
        "total += 4500 paso a paso",
        "Lee el valor, le suma y lo guarda en el mismo lugar. Es lo mismo que escribir total dos veces.",
      ],
      [
        "Condición con paréntesis que mezcla || y &&",
        "Socio o cupón, y además más de cincuenta mil. Sin paréntesis, tendrías que recordar cuál se evalúa primero.",
      ],
      [
        "0 || 10 frente a 0 ?? 10",
        "Con las barras el cero desaparece. Con dos signos de pregunta se respeta. Ese detalle cambia inventarios.",
      ],
    ],
    realCase:
      'Una tienda en línea mostraba "quedan 10" de un producto agotado. La causa: usaron barra barra diez como valor por defecto, y cero cuenta como falso.',
    closing:
      "Atajos para actualizar, lógicos para unir reglas y ternario para escoger un valor. Si necesitas leerlo dos veces, vuelve al if.",
    summary: [
      "+= y sus parientes actualizan una variable a partir de su valor.",
      "&& exige todo, || acepta cualquiera y ! invierte.",
      "El ternario escoge entre dos valores; ?? cubre solo null y undefined.",
    ],
    mistakes: [
      ["Anidar ternarios", "Usa if y else cuando hay más de dos caminos"],
      ["Usar || con valores que pueden ser cero", "Usa ??"],
      ["Escribir = dentro de un if", "Para comparar es ==="],
    ],
    practices: [
      "Dale nombre a cada condición: aplicaDescuento",
      "Escribe contador++ en su propia línea",
      "Agrupa con paréntesis aunque no sean obligatorios",
    ],
    activity: {
      objective: "Convertir reglas de precio en condiciones con nombre.",
      minutes: 35,
      resources: ["Editor de código", "Las reglas de la taquilla"],
      criteria: [
        "Cada regla tiene una variable booleana con nombre claro",
        "El ternario elige un valor, no ejecuta acciones",
        "Las cinco pruebas incluyen la edad de 12",
      ],
      deliverable: "Archivo con el cálculo y una tabla de cinco personas.",
      feedback:
        "¿Aplicaste primero el descuento del miércoles o el de menores? Aquí da igual porque ambos multiplican. Si uno fuera una resta fija, el orden sí cambiaría el total.",
    },
    review: [
      ["`let a = 10; a *= 2;` ¿Cuánto vale a?", "20", "12", "102", "5"],
      ['¿Qué devuelve `false || "Invitado"`?', '"Invitado"', "false", "true", "undefined"],
      {
        open: "¿Cuándo prefieres un if en lugar de un ternario?",
        expected: "Cuando hay varias acciones o más de dos caminos, porque se lee mejor.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Condicionales: if, else y switch": {
    opening:
      'Todos los días tomas decisiones con "si": si llueve, llevo sombrilla. Un programa hace lo mismo, pero necesita que le cuentes también qué hacer cuando no llueve.',
    demo: [
      [
        "if con edad 17 y luego 18",
        "Con diecisiete no entra, con dieciocho sí. Probé justo el borde, porque ahí se esconden los errores.",
      ],
      [
        "Cadena else if mal ordenada",
        'Pregunté primero si la nota es mayor que tres. El cuatro con ocho cayó ahí y nunca llegó a "excelente". Invierto el orden y se arregla.',
      ],
      [
        "switch con un break borrado",
        "Quité un break y se ejecutaron dos casos. Es el error clásico de switch.",
      ],
    ],
    realCase:
      "Un peaje cobra según el tipo de vehículo. Si nadie previó la bicicleta, el programa la trata como el último caso. Por eso siempre escribimos un else o un default.",
    closing:
      "Primero lo más específico, siempre un camino para lo inesperado y pruebas en los bordes.",
    mistakes: [
      ["Ordenar de lo general a lo específico", "Pregunta primero la condición más exigente"],
      ["Olvidar break en switch", "Agrégalo en cada caso o usa return"],
      ["No contemplar datos imposibles", "Valida al comienzo, como una edad negativa"],
    ],
    practices: [
      "Escribe la tabla de casos antes del código",
      "Evita más de dos niveles de if anidados",
      "Usa switch solo para comparar un valor con opciones fijas",
    ],
    activity: {
      objective: "Traducir reglas de precio en condiciones y probar los bordes.",
      minutes: 35,
      resources: ["Editor de código", "Tabla de pruebas en papel"],
      criteria: [
        "Ningún borde falla: 4, 5, 62 y 63",
        "Los datos imposibles muestran un aviso",
        "La regla del estudiante de 70 años está decidida y justificada",
      ],
      deliverable: "Archivo del programa y tabla con ocho pruebas.",
      feedback:
        'Si 5 años sale gratis, revisa si escribiste menor o igual. "Menores de 5" no incluye el 5. En programación, esas palabras importan.',
    },
    review: [
      [
        "¿Cuándo se ejecuta el bloque else?",
        "Cuando ninguna condición anterior se cumplió",
        "Siempre",
        "Solo si hay un error",
        "Antes del if",
      ],
      [
        "En un switch, ¿para qué sirve default?",
        "Para lo que no coincide con ningún caso",
        "Para repetir",
        "Para terminar el programa",
        "Para declarar variables",
      ],
      {
        open: "¿Por qué se prueban los valores del borde?",
        expected:
          "Porque ahí se confunden menor con menor o igual y es donde más errores aparecen.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Bucles: for y while": {
    opening:
      'Escribir "no debo hablar en clase" cien veces era un castigo. Para una computadora es una línea. Hoy le enseñas a repetir y, sobre todo, a parar.',
    demo: [
      [
        "for con i de 1 a 3 y una tabla de vueltas",
        "Anoto en cada vuelta cuánto vale i. En la cuarta la condición es falsa y sale. Hacer esta tabla vale más que memorizar la sintaxis.",
      ],
      [
        "Suma que se acumula en una variable externa",
        "Suma empieza en cero, afuera. En cada vuelta crece. Si la declaro adentro, vuelve a cero cada vez.",
      ],
      [
        "while de la planta que crece",
        "Aquí no sé cuántas semanas serán. Repito mientras mida cuarenta o menos y cuento las vueltas.",
      ],
    ],
    realCase:
      "Revisar una por una las 200 boletas de una rifa para encontrar la ganadora es un bucle. Cuando la encuentras y dejas de buscar, acabas de usar una condición de parada.",
    closing:
      "for cuando sabes cuántas; while cuando depende de una condición. Antes de ejecutar, señala qué línea te acerca al final.",
    mistakes: [
      ["Usar <= cuando la lista empieza en cero", "Usa i < lista.length"],
      ["Olvidar actualizar la variable del while", "Verifica que algo cambie en cada vuelta"],
      ["Declarar el acumulador dentro del bucle", "Créalo antes"],
    ],
    practices: [
      "Haz una tabla de las tres primeras vueltas",
      "Usa nombres claros en bucles largos: semana en lugar de i",
      "Prueba primero con pocas repeticiones",
    ],
    activity: {
      objective: "Elegir el ciclo adecuado y comprobarlo a mano.",
      minutes: 35,
      resources: ["Papel para las tablas de vueltas", "Editor de código"],
      criteria: [
        "La suma de pares da 650",
        "La planta usa while y responde 10 semanas",
        "Explica cómo corregir el bucle infinito",
      ],
      deliverable: "Archivo con los tres programas y foto de las tablas.",
      feedback:
        "Con 12 cm y 3 por semana, a la semana 9 mide 39 y a la 10 mide 42. Si te dio 9, tu condición se detuvo antes de superar los 40.",
    },
    review: [
      [
        "En `for (let i = 1; i <= 4; i++)`, ¿cuál es el último valor de i dentro del bloque?",
        "4",
        "3",
        "5",
        "1",
      ],
      [
        "¿Qué parte de un for se ejecuta una sola vez?",
        "La inicialización",
        "La condición",
        "El incremento",
        "El bloque",
      ],
      {
        open: "¿Cómo sabes si un while puede quedarse infinito?",
        expected: "Si dentro del bloque nada cambia la condición, nunca terminará.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Ciclos do...while, anidados, break y continue": {
    opening:
      "El cajero automático te pide la clave y después revisa si está bien. Nunca al revés. Ese orden tiene nombre propio en programación.",
    demo: [
      [
        "do while con tres claves simuladas",
        "Primero ejecuta, luego pregunta. Aunque la primera clave fuera correcta, el bloque ya corrió una vez.",
      ],
      [
        "Lista de ventas con un dato dañado y una marca de cierre",
        "El menos uno se ignora con continue. El cero significa fin del día: break, y salimos.",
      ],
      [
        "Dos for que dibujan filas y sillas",
        "Por cada fila, el ciclo de adentro da todas sus vueltas. Dos por cuatro, ocho sillas.",
      ],
    ],
    realCase:
      "Un vigilante revisa cada piso de un edificio y, en cada piso, cada puerta. Si encuentra humo, no sigue contando puertas: sale. Ciclo anidado y break en una sola ronda.",
    closing:
      "Elige el ciclo por su orden, cuenta las vueltas antes de anidar y usa break o continue con moderación.",
    summary: [
      "do...while siempre da al menos una vuelta.",
      "break termina el ciclo; continue salta a la vuelta siguiente.",
      "En ciclos anidados, las vueltas se multiplican.",
    ],
    mistakes: [
      ["Pensar que continue termina el ciclo", "Solo salta esa vuelta; break termina"],
      ["Creer que break sale de los dos ciclos", "Solo sale del más cercano"],
      ["Usar la misma variable en ambos ciclos", "Dales nombres distintos: fila y silla"],
    ],
    practices: [
      "Calcula cuántas vueltas darás en total",
      "Ponle nombre a la condición de salida",
      "Si necesitas tres niveles, separa una función",
    ],
    activity: {
      objective: "Recorrer filas y columnas con contadores, acumuladores y excepciones.",
      minutes: 40,
      resources: ["Editor de código", "Papel cuadriculado para dibujar la sala"],
      criteria: [
        "El plano muestra las 40 sillas con su letra correcta",
        "El recaudo excluye la silla dañada",
        "El conteo de vueltas coincide con el previsto",
      ],
      deliverable: "Archivo del programa y salida de la consola.",
      feedback:
        "Con 16 preferenciales y 23 normales disponibles, el total es $447.000. Si te dio $456.000, contaste la silla dañada.",
    },
    review: [
      [
        "¿Qué ciclo revisa la condición después de ejecutar?",
        "do...while",
        "while",
        "for",
        "for...of",
      ],
      [
        "Un for de 4 vueltas contiene otro de 6. ¿Cuántas veces corre el bloque interno?",
        "24",
        "10",
        "6",
        "4",
      ],
      {
        open: "¿Cuál es la diferencia entre break y continue?",
        expected: "break termina el ciclo; continue salta a la vuelta siguiente.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Funciones y parámetros": {
    opening:
      "Una receta escrita no te alimenta: hay que cocinarla. Una función es igual. Definirla no hace nada; llamarla, sí.",
    demo: [
      [
        "Función definida sin llamar",
        "La escribí y la consola está vacía. Agrego los paréntesis, la llamo y ahí ocurre.",
      ],
      [
        "Misma función con dos juegos de argumentos",
        "Cambio los datos y no toco la receta. Los nombres de la definición son parámetros; los valores que envío son argumentos.",
      ],
      [
        "Función con console.log frente a una con return",
        "La primera muestra el resultado, pero no lo puedo guardar. La segunda me lo entrega y con él sigo calculando.",
      ],
    ],
    realCase:
      "Un mesero que calcula la propina de memoria en cada mesa se equivoca. La cuenta con función aplica la misma regla siempre, y si cambia el porcentaje se corrige en un solo lugar.",
    closing:
      "Datos por parámetros, resultado con return y una sola tarea por función. Así puedes probarla y reutilizarla.",
    mistakes: [
      ["Confundir mostrar con devolver", "Usa return si vas a usar el resultado"],
      ["Escribir código después de return", "No se ejecuta; ponlo antes"],
      ["Leer variables de afuera", "Recibe por parámetro lo que necesites"],
    ],
    practices: [
      "Nombra con un verbo: calcularPropina",
      "Una función, una tarea",
      "Prueba con un caso cuya respuesta ya conoces",
    ],
    activity: {
      objective: "Dividir un problema en funciones pequeñas que se combinan.",
      minutes: 40,
      resources: ["Editor de código", "Calculadora para comprobar"],
      criteria: [
        "Las cuatro funciones usan return",
        "Dividir entre 0 personas tiene una respuesta decidida",
        "Ninguna lee variables externas",
      ],
      deliverable: "Archivo con las funciones y el caso de la mesa de cuatro.",
      feedback:
        "Para cuatro platos de $28.000 con propina del 10 %, el total es $123.200 y cada persona paga $30.800. Si no coincide, prueba cada función por separado.",
    },
    review: [
      ["¿Qué devuelve una función que no tiene return?", "undefined", "0", "null", "Un error"],
      [
        "En `function saludar(nombre)`, ¿qué es nombre?",
        "Un parámetro",
        "Un argumento",
        "Un resultado",
        "Una constante global",
      ],
      {
        open: "¿Por qué conviene dividir un programa en funciones?",
        expected:
          "Se reutiliza código, cada parte se prueba por separado y un cambio se hace en un solo lugar.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Alcance, hoisting y formas de escribir una función": {
    opening:
      'En tu casa, "la abuela" es una sola persona. En la calle nadie sabe de quién hablas. Las variables también tienen su casa, y hoy vas a dibujarla.',
    demo: [
      [
        "Dos variables descuento, una fuera y otra dentro de un bloque",
        "Adentro vale cero punto dos; afuera sigue en cero. Son dos variables distintas que se llaman igual.",
      ],
      [
        "Función llamada antes de su línea",
        "Funciona, porque la declaración se registró antes. Hago lo mismo con una flecha en const y me da ReferenceError.",
      ],
      [
        "La misma función en tres formas",
        "Declaración, expresión y flecha. Mismo resultado. Con llaves en la flecha, no olvides return.",
      ],
    ],
    realCase:
      "En un edificio, la llave del cuarto de máquinas no se deja en la recepción. Una variable global es esa llave: cualquiera la toma y después nadie sabe quién movió algo.",
    closing:
      "Declara cerca del uso, evita lo global y escoge una forma de escribir funciones para todo el proyecto.",
    summary: [
      "Una variable solo existe en la zona donde se declaró.",
      "Las funciones declaradas se pueden llamar antes de su línea; las guardadas en const, no.",
      "Declaración, expresión y flecha son tres formas de escribir una función.",
    ],
    mistakes: [
      ["Usar una variable fuera de su bloque", "Declárala en el nivel donde la necesitas"],
      ["Abrir llaves en una flecha y olvidar return", "O quitas las llaves o escribes return"],
      ["Repetir el mismo nombre en niveles anidados", "Usa nombres distintos"],
    ],
    practices: [
      "Prefiere const y bloques pequeños",
      "Declara las funciones antes de usarlas para que se lea en orden",
      "Usa flecha en funciones cortas que pasas a otra",
    ],
    activity: {
      objective: "Dibujar las zonas de un programa y comprobarlas con errores reales.",
      minutes: 35,
      resources: ["Papel y colores", "Editor y consola"],
      criteria: [
        "El dibujo ubica cada nombre en su zona",
        "Copia y explica un ReferenceError",
        "Las funciones funcionan en las tres formas",
      ],
      deliverable: "Foto del dibujo y archivo comentado.",
      feedback:
        "Si tu dibujo y la consola no coinciden, confía en la consola y corrige el dibujo. Ese ajuste es el aprendizaje.",
    },
    review: [
      [
        "¿Dónde se puede usar una variable creada con let dentro de un if?",
        "Solo dentro de ese bloque",
        "En todo el archivo",
        "En cualquier función",
        "En otros archivos",
      ],
      [
        "¿Qué ocurre al usar una const antes de su línea de declaración?",
        "Un ReferenceError",
        "Vale undefined",
        "Vale null",
        "Funciona normal",
      ],
      {
        open: "Explica el hoisting con tus palabras.",
        expected:
          "Antes de ejecutar, JavaScript registra las declaraciones; por eso una función declarada se puede llamar antes de su línea, pero let y const no se pueden usar.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Arrays y objetos": {
    opening:
      "Una lista de mercado y una hoja de vida. Con esas dos formas se organiza casi toda la información del mundo, y también la de tus programas.",
    demo: [
      [
        "Array de frutas y su primera posición",
        "Pido la posición uno y me da la segunda fruta. Se cuenta desde cero, y a todos nos cuesta la primera semana.",
      ],
      [
        "Objeto con nombre y precio",
        "No recuerdo en qué posición estaba el precio y no hace falta: lo pido por su nombre.",
      ],
      [
        "Array de objetos con filter y map",
        "Primero me quedo con lo disponible y después saco solo los nombres. La lista original no cambió.",
      ],
    ],
    realCase:
      'La carta de un restaurante es un array de objetos: muchos platos, cada uno con nombre, precio y si está disponible. Cuando el mesero dice "ya no hay ajiaco", está cambiando una propiedad.',
    closing:
      "Array para varios elementos en orden, objeto para describir uno. Combinados forman casi cualquier dato que verás.",
    mistakes: [
      ["Pedir la última posición con length", "Es length menos uno, o at(-1)"],
      ["Escribir mal una propiedad y no notarlo", "Devuelve undefined; revisa el nombre"],
      ["Pensar que const congela la lista", "Impide reasignarla, no agregar elementos"],
    ],
    practices: [
      "Usa nombres en plural para listas: productos",
      "Mantén las mismas propiedades en todos los objetos",
      "Comprueba si find encontró algo antes de usarlo",
    ],
    activity: {
      objective: "Modelar un inventario y obtener respuestas de él.",
      minutes: 45,
      resources: ["Editor de código", "Seis productos reales con su precio"],
      criteria: [
        "Todos los objetos tienen las cuatro propiedades",
        "Buscar un producto inexistente muestra un mensaje",
        "El valor total cambia al agregar un producto",
      ],
      deliverable: "Archivo inventario.js con las salidas en comentarios.",
      feedback:
        "Si el total sale NaN, algún precio quedó escrito como texto con puntos. Guarda el número limpio y dale formato al mostrar.",
    },
    review: [
      ["¿Qué posición tiene el primer elemento de un array?", "0", "1", "-1", "Depende del tamaño"],
      [
        "¿Cómo lees el precio de `const pan = { precio: 500 }`?",
        "pan.precio",
        "pan[0]",
        "precio.pan",
        "pan->precio",
      ],
      {
        open: "¿Cuándo usas un array y cuándo un objeto?",
        expected:
          "Array para una colección ordenada; objeto para describir una cosa con propiedades que tienen nombre.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Métodos de arrays: agregar, buscar y transformar": {
    opening:
      "Sábado, siete de la mañana, panadería llena. Llega gente al final, sale gente adelante, alguien se cansa y se va. Toda esa fila cabe en cuatro métodos.",
    demo: [
      [
        "push, unshift, shift y pop sobre una fila de turnos",
        "Después de cada llamada muestro la lista. Estos cuatro sí la modifican, así que conviene mirar.",
      ],
      [
        "find que encuentra y find que no",
        "El segundo devuelve undefined. Si le pido una propiedad, el programa se cae. Primero compruebo.",
      ],
      [
        "Cadena filter, map y reduce",
        "Pagados, valor de cada uno, suma. Se lee como una receta. Pongo cada paso en su renglón.",
      ],
    ],
    realCase:
      "Un domiciliario que suma en la cabeza lo que va cobrando está haciendo un reduce: empieza en cero y va acumulando pedido por pedido.",
    closing:
      "Escoge el método por lo que necesitas recibir: una lista, un elemento, un sí o un número.",
    summary: [
      "push y pop trabajan al final; unshift y shift, al comienzo.",
      "find devuelve un elemento; filter, una lista.",
      "map y filter crean un array nuevo y no tocan el original.",
    ],
    mistakes: [
      ["Olvidar el valor inicial de reduce", "Escribe el 0 al final"],
      ["Esperar algo de forEach", "No devuelve nada; usa map"],
      ["Usar filter para buscar uno solo", "Usa find y comprueba undefined"],
    ],
    practices: [
      "Pregunta si el método cambia la original",
      "Un paso por renglón en las cadenas",
      "Guarda pasos intermedios si pasan de tres",
    ],
    activity: {
      objective: "Escoger el método que corresponde a cada pregunta sobre una lista.",
      minutes: 45,
      resources: ["Editor de código", "Datos de ocho libros"],
      criteria: [
        "Cada pregunta se resuelve con el método adecuado",
        "El caso del libro inexistente está controlado",
        "Compara una solución con for...of y argumenta",
      ],
      deliverable: "Archivo biblioteca.js con salidas.",
      feedback:
        "Si tu promedio da NaN, divides entre cero o sumas páginas escritas como texto. Prueba con una lista de dos libros.",
    },
    review: [
      ["¿Qué método agrega un elemento al comienzo?", "unshift", "push", "pop", "concatenar"],
      ["¿Qué devuelve `[2, 4].map((n) => n * 10)`?", "[20, 40]", "60", "[2, 4, 10]", "true"],
      {
        open: "¿Para qué sirve reduce? Da un ejemplo.",
        expected:
          "Para convertir una lista en un solo resultado, como sumar el total de un carrito.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Objetos por dentro: métodos, anidados y desestructuración": {
    opening:
      "La ficha de un paciente tiene datos, un contacto y hasta algo que sabe hacer: resumirse. Hoy tus objetos dejan de ser cajitas y empiezan a trabajar.",
    demo: [
      [
        "Método resumen que usa this",
        "Escribo this punto nombre. This es el objeto que está antes del punto al llamar. Cambio la edad y el resumen cambia.",
      ],
      [
        "Lectura de seguro.numero con y sin signo de pregunta",
        "Sin él, error y todo se detiene. Con él, undefined y seguimos.",
      ],
      [
        "Copia con tres puntos que modifica el original",
        "Cambié el contacto de la copia y se dañó el original. La copia era superficial. Con structuredClone ya son independientes.",
      ],
    ],
    realCase:
      "Prestas tu cuaderno en vez de sacarle fotocopia. Lo que tu amigo tache queda tachado en el tuyo. Asignar un objeto a otra variable es prestar el cuaderno.",
    closing: "Punto para leer, this para referirte a ti mismo y mucho cuidado al copiar.",
    summary: [
      "El punto lee una propiedad con nombre conocido; los corchetes, una con espacios o guardada en una variable.",
      "Desestructurar saca varias propiedades en una línea.",
      "El operador ... copia solo el primer nivel.",
    ],
    mistakes: [
      ["Usar flecha para un método con this", "Escribe metodo() { }"],
      ["Creer que = copia el objeto", "Usa { ...obj } o structuredClone"],
      ["Leer datos anidados que pueden faltar", "Usa ?."],
    ],
    practices: [
      "Desestructura solo lo que vas a usar",
      "Pon valores por defecto a lo opcional",
      "No modifiques un objeto que recibiste sin avisar",
    ],
    activity: {
      objective: "Diseñar un objeto con datos anidados, métodos y copias seguras.",
      minutes: 40,
      resources: ["Editor de código", "Datos inventados de una mascota"],
      criteria: [
        "Los métodos usan this correctamente",
        'Demuestra con código las tres formas de "copiar"',
        "La lista de mascotas sin vacunas es correcta",
      ],
      deliverable: "Archivo veterinaria.js con comentarios.",
      feedback:
        "Si tu método devuelve undefined años, seguramente lo escribiste con flecha. Cámbialo a la forma corta de método.",
    },
    review: [
      [
        "¿Qué hace `const { edad } = persona`?",
        "Crea la variable edad con ese dato",
        "Borra edad",
        "Cambia la persona",
        "Crea otra persona",
      ],
      [
        "¿Cómo lees una propiedad cuyo nombre está en la variable campo?",
        "obj[campo]",
        "obj.campo",
        "obj(campo)",
        "campo.obj",
      ],
      {
        open: "¿Por qué `const b = a` no crea una copia de un objeto?",
        expected: "Porque b guarda la referencia al mismo objeto; un cambio desde b se ve en a.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Métodos de texto y de números": {
    opening:
      "Bucaramanga, con mayúscula, con espacio al final, todo en mayúsculas. Para ti es una ciudad. Para tu programa son tres. Vamos a limpiarla.",
    demo: [
      [
        "trim y toLowerCase en cadena",
        "Quito espacios, igualo mayúsculas y ahora sí comparo. El original no cambió: guardé el resultado.",
      ],
      [
        "slice para sacar el dominio de un correo",
        "Busco dónde está la arroba y corto desde la siguiente posición.",
      ],
      [
        "0.1 + 0.2 en consola",
        "No da cero punto tres exacto. Con dinero trabajo en pesos enteros y formateo al final.",
      ],
    ],
    realCase:
      'Un sistema de votación de barrio contó "Ana", "ANA" y "ana " como tres candidatas. Una línea de limpieza habría cambiado el resultado.',
    closing: "Limpia, convierte, calcula y al final dale formato. En ese orden.",
    summary: [
      "Los métodos de texto devuelven uno nuevo; el original no cambia.",
      "Un formulario entrega texto: hay que convertirlo antes de sumar.",
      "toFixed devuelve texto, por eso se usa al mostrar.",
    ],
    mistakes: [
      ["Llamar toUpperCase sin guardar", "ciudad = ciudad.toUpperCase()"],
      ["Sumar lo que devuelve toFixed", "Es texto; formatea al final"],
      ["Quitar solo el primer punto con replace", "Usa replaceAll"],
    ],
    practices: [
      "Compara siempre textos ya limpios",
      "Guarda números sin puntos ni signo",
      "Usa Intl.NumberFormat en vez de armar el formato a mano",
    ],
    activity: {
      objective: "Convertir un registro desordenado en datos limpios y mostrables.",
      minutes: 35,
      resources: ["Editor de código", "El registro de ejemplo"],
      criteria: [
        "Los tres datos quedan limpios y con su tipo correcto",
        "El correo oculto conserva dos letras y el dominio",
        "Las cuotas redondeadas cubren el total",
      ],
      deliverable: "Archivo limpieza.js con tres registros probados.",
      feedback:
        "Tres cuotas de $416.667 suman $1.250.001: sobra un peso. En la vida real se ajusta en la última cuota. Si lo notaste, vas muy bien.",
    },
    review: [
      ["¿Qué método divide un texto y devuelve una lista?", "split", "join", "slice", "trim"],
      ["¿Qué da Math.floor(7.9)?", "7", "8", "7.9", '"7"'],
      {
        open: '¿Por qué se guarda el precio como número y no como "$ 48.500"?',
        expected:
          "Porque el texto con signo y puntos no se puede sumar ni comparar; el formato se aplica al mostrarlo.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "JSON, errores con try/catch y depuración": {
    opening:
      "Tu programa se cae. Tienes dos opciones: cambiar cosas al azar o investigar. Hoy te vuelves detective.",
    demo: [
      [
        "Objeto convertido con JSON.stringify",
        "Mira las comillas dobles. Ya no es un objeto, es texto listo para viajar.",
      ],
      [
        "JSON.parse con un texto dañado, dentro de try",
        "Sin try, todo se detiene. Con catch, doy un mensaje que la persona entiende.",
      ],
      [
        "Punto de interrupción en la pestaña Sources",
        "Pauso en esta línea y miro las variables. La suma empezó en undefined: ahí está el culpable, sin adivinar.",
      ],
    ],
    realCase:
      "Una mecánica no cambia piezas hasta que el carro prenda. Escucha, mide, supone una causa y la comprueba. Depurar es exactamente ese oficio.",
    closing:
      "Lee el mensaje completo, reduce el caso y comprueba tu hipótesis. Y nunca escondas un error en un catch vacío.",
    summary: [
      "JSON.stringify convierte a texto y JSON.parse lo devuelve a datos.",
      "try/catch atiende lo que puede fallar sin detener la página.",
      "Depurar es leer el mensaje, reducir el caso y comprobar una hipótesis.",
    ],
    mistakes: [
      ["Dejar catch vacío", "Muestra un mensaje y registra el error"],
      ["Escribir JSON con comillas simples", "Solo valen las dobles"],
      ["Cambiar tres cosas a la vez", "Una hipótesis, un cambio, una prueba"],
    ],
    practices: [
      "Copia el mensaje exacto del error",
      "Lanza errores con explicación cuando el dato es absurdo",
      "Usa console.table para listas",
    ],
    activity: {
      objective: "Encontrar fallas con el depurador y manejar errores previsibles.",
      minutes: 40,
      resources: ["Navegador con depurador", "El código de la función promedio"],
      criteria: [
        "Registra los valores de s e i en cada vuelta",
        "Identifica la inicialización y el límite del ciclo",
        "La lista vacía y el JSON dañado tienen mensajes claros",
      ],
      deliverable: "Bitácora de depuración y función corregida.",
      feedback:
        "Eran dos fallas visibles, s sin valor inicial y el menor o igual, y una escondida: dividir entre cero con la lista vacía.",
    },
    review: [
      [
        "¿Qué convierte un texto JSON en un objeto?",
        "JSON.parse",
        "JSON.stringify",
        "Object.text",
        "toString",
      ],
      [
        "¿Qué contiene el bloque try?",
        "El código que podría fallar",
        "El mensaje de error",
        "El código que siempre se ejecuta al final",
        "Las variables globales",
      ],
      {
        open: "¿Qué pasos sigues para depurar?",
        expected:
          "Reproducir, reducir el caso, suponer una causa, comprobarla, corregir y volver a probar.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Seleccionar elementos del DOM": {
    opening:
      "El navegador lee tu HTML y construye un árbol. Ese árbol se llama DOM, y hoy aprendes a subirte a cualquiera de sus ramas.",
    demo: [
      [
        "Pestaña Elements junto a la consola",
        "Escribo document punto querySelector con el id y el navegador me resalta el elemento. Encontrar es la mitad del trabajo.",
      ],
      [
        "textContent que cambia un título",
        "Lo cambio desde la consola y la página responde. Recargo y vuelve, porque el archivo no se tocó.",
      ],
      [
        "Selector mal escrito que devuelve null",
        "Olvidé el numeral. Me devuelve null y la siguiente línea falla. Reviso siempre si lo encontró.",
      ],
    ],
    realCase:
      "El marcador de un partido en una página se actualiza solo. No recargan la noticia entera: buscan ese número en el árbol y le cambian el texto.",
    closing:
      "Encontrar, comprobar y modificar. Con textContent para el texto y clases para la apariencia.",
    mistakes: [
      ["Olvidar # o . en querySelector", "Numeral para id, punto para clase"],
      ["Usar innerHTML con textos de usuarios", "Usa textContent"],
      ["Ejecutar el script antes de que exista el elemento", "Carga con defer"],
    ],
    practices: [
      "Guarda en una constante el elemento que usarás varias veces",
      "Cambia clases, no estilos sueltos",
      "Genera la página a partir de datos",
    ],
    activity: {
      objective: "Construir tarjetas a partir de una lista de datos.",
      minutes: 40,
      resources: ["Página base con los tres elementos", "Editor y navegador"],
      criteria: [
        "Las tarjetas salen del array y no del HTML",
        "El resumen cuenta bien los disponibles",
        "La clase agotado cambia la apariencia",
      ],
      deliverable: "Archivos HTML, CSS y JS.",
      feedback:
        "Si al cambiar un dato no pasa nada, busca texto escrito a mano en el HTML. Todo debe salir del array.",
    },
    review: [
      [
        "¿Qué es el DOM?",
        "La representación en árbol que el navegador hace de la página",
        "Un lenguaje de estilos",
        "Un servidor",
        "Un editor",
      ],
      [
        '¿Qué selecciona `querySelector(".activo")`?',
        "El primer elemento con la clase activo",
        "Todos los activos",
        "El id activo",
        "La etiqueta activo",
      ],
      {
        open: "¿Qué diferencia hay entre querySelector y querySelectorAll?",
        expected:
          "El primero devuelve un elemento o null; el segundo, una lista con todos los que coinciden.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Crear, cambiar y quitar elementos del DOM": {
    opening:
      "Tu archivo HTML tiene una lista vacía y, sin embargo, la pantalla muestra quince domicilios. ¿Quién los escribió? Tu programa.",
    demo: [
      [
        "createElement, textContent y append",
        "Lo creo, le pongo texto y todavía no se ve. Hasta que lo inserto con append.",
      ],
      [
        "Nombre con etiquetas insertado con textContent",
        "Un cliente se llama, supuestamente, b Hugo. Se ve tal cual. Con innerHTML se habría interpretado.",
      ],
      [
        "Borrar de la lista de datos y volver a dibujar",
        "No busco el renglón en pantalla. Quito el dato y dibujo otra vez. La pantalla es el reflejo.",
      ],
    ],
    realCase:
      "El tablero de turnos de un banco no se repinta a mano. Hay una lista de turnos; cuando atienden uno, la lista cambia y el tablero se dibuja de nuevo.",
    closing: "Los datos mandan. Cambia la lista, llama a dibujar y deja que la pantalla obedezca.",
    summary: [
      "createElement crea, append agrega y remove quita.",
      "innerHTML con texto ajeno puede ejecutar código: usa textContent.",
      "Se cambian los datos y luego se vuelve a dibujar la pantalla.",
    ],
    mistakes: [
      ["Contar elementos en pantalla para saber el total", "Usa la longitud de la lista"],
      ["Repetir elementos al dibujar de nuevo", "Vacía primero con replaceChildren"],
      ["Crear botones sin nombre accesible", "Agrega texto o aria-label"],
    ],
    practices: [
      "Una sola función dibujar",
      "Clases para el estado: comprado, agotado",
      "Avisa cambios importantes con aria-live",
    ],
    activity: {
      objective: "Mantener la pantalla sincronizada con una lista de datos.",
      minutes: 45,
      resources: ["Editor y navegador", "HTML con una lista vacía"],
      criteria: [
        "Agregar, marcar y eliminar funcionan desde los datos",
        "El producto con etiqueta se ve como texto",
        "El total y los pendientes se anuncian",
      ],
      deliverable: "Archivos del proyecto y captura con el producto de prueba.",
      feedback:
        "Si después de eliminar vuelve a aparecer, borraste el elemento de la página pero no el dato. Filtra la lista y dibuja.",
    },
    review: [
      ["¿Qué método quita un elemento de la página?", "remove()", "delete()", "clear()", "pop()"],
      [
        '¿Qué hace setAttribute("alt", "Mapa")?',
        "Cambia el atributo alt del elemento",
        "Crea una imagen",
        "Cambia el texto visible",
        "Agrega una clase",
      ],
      {
        open: '¿Qué significa "los datos mandan"?',
        expected:
          "Que la lista en memoria es la fuente de verdad: se cambia la lista y la pantalla se vuelve a dibujar a partir de ella.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Eventos: clic, teclado y envío": {
    opening:
      "Una página sin eventos es un afiche. Con ellos, escucha. Hoy tu página va a prestar atención a clics, teclas y formularios.",
    demo: [
      [
        "addEventListener con la función sin paréntesis",
        "Le paso la función, no su resultado. Si pongo paréntesis, se ejecuta de una vez y el botón queda mudo.",
      ],
      [
        "Envío de formulario con preventDefault",
        "Sin esta línea la página se recarga y pierdo todo. Con ella, decido yo qué hacer.",
      ],
      [
        "Lista con un solo escuchador en el ul",
        "En vez de escuchar cada botón, escucho la lista y pregunto dónde fue el clic. Funciona hasta con los que agregue mañana.",
      ],
    ],
    realCase:
      'En un edificio no hay un portero por apartamento. Hay uno en la entrada que pregunta "¿a dónde va?". Eso es delegación de eventos.',
    closing:
      "Escuchar, evitar lo que no quieres y responder. Y prueba todo también con el teclado.",
    mistakes: [
      ["Escribir guardar() al registrar", "Pasa solo guardar"],
      ["Escuchar el clic y no el submit", "Con submit también funciona Enter"],
      ["Usar div como botón", "button ya responde al teclado"],
    ],
    practices: [
      "Dale nombre a la función del evento",
      "Usa delegación en listas que cambian",
      "Comprueba cada acción con teclado",
    ],
    activity: {
      objective: "Responder a clics, teclado y envíos en dos componentes pequeños.",
      minutes: 45,
      resources: ["Editor y navegador", "Teclado para la prueba sin mouse"],
      criteria: [
        "El contador nunca baja de 0",
        "Borrar funciona con delegación en nombres nuevos",
        "Enter agrega sin recargar",
      ],
      deliverable: "Página con las dos piezas y nota de la prueba con teclado.",
      feedback:
        "Si solo borra los primeros nombres, registraste un evento por botón. Muévelo a la lista y usa closest para saber cuál fue.",
    },
    review: [
      [
        "¿Qué hace event.preventDefault() en un formulario?",
        "Evita que la página se recargue",
        "Borra los campos",
        "Cierra la página",
        "Envía dos veces",
      ],
      [
        "¿Qué evento ocurre cada vez que cambia el texto de un campo?",
        "input",
        "click",
        "load",
        "submit",
      ],
      {
        open: "¿Qué es la delegación de eventos?",
        expected:
          "Escuchar en un elemento padre y revisar event.target para saber en cuál hijo ocurrió; sirve para elementos creados después.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Validar un formulario": {
    opening:
      '"Error en el formulario". ¿En cuál campo? ¿Qué hago? Todos hemos sufrido ese mensaje. Hoy vas a escribir mejores.',
    demo: [
      [
        "Función validar probada en la consola",
        "Todavía no hay pantalla. Le doy datos y me devuelve un objeto con los errores. Así la compruebo en segundos.",
      ],
      [
        "Mensaje junto al campo y foco en el primero",
        "Sale el error debajo del campo, conectado con aria-describedby, y el cursor va directo ahí.",
      ],
      ["Nombre con tres espacios", "Parece lleno. Con trim queda vacío y la regla lo detecta."],
    ],
    realCase:
      'Una señora intentó cinco veces pedir una cita porque la contraseña "no era válida". Nadie le dijo que faltaba un número. Un mensaje completo valía más que cinco intentos.',
    closing:
      "Reglas en una función, mensajes que digan cómo corregir y foco en el primer error. Y el servidor vuelve a revisar.",
    mistakes: [
      ["Mostrar todos los errores en una alerta", "Ponlos junto a cada campo"],
      ["Regañar mientras la persona escribe", "Valida al salir del campo o al enviar"],
      ["Mezclar reglas y pantalla", "Una función valida y otra muestra"],
    ],
    practices: [
      "Escribe el mensaje como instrucción",
      "Conserva lo que la persona ya escribió",
      "Prueba con datos malos a propósito",
    ],
    activity: {
      objective: "Separar las reglas de la pantalla y escribir mensajes que ayuden.",
      minutes: 45,
      resources: ["Editor y navegador", "Una persona que pruebe el formulario"],
      criteria: [
        "La función pasa seis casos en consola",
        "Cada error aparece junto a su campo y se borra al corregir",
        "Registra qué mensaje no se entendió",
      ],
      deliverable: "Proyecto y tabla con los seis casos.",
      feedback:
        'Si la persona preguntó "¿y ahora qué?", ese mensaje describe el problema pero no la solución. Reescríbelo con un verbo.',
    },
    review: [
      ["¿Qué método quita espacios al comienzo y al final?", "trim", "slice", "join", "length"],
      [
        "Falta el arroba en el correo. ¿Qué aviso le sirve a la persona?",
        '"Escribe un correo con @, como ana@ejemplo.com"',
        '"Dato inválido"',
        '"Error 3"',
        '"Incorrecto"',
      ],
      {
        open: "¿Por qué validar también en el servidor?",
        expected:
          "Porque la validación de la página se puede saltar; el servidor es quien protege los datos.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Guardar datos con localStorage": {
    opening:
      "Recargas la página y tu lista desaparece. Hoy le damos memoria. Y con eso terminas tu proyecto.",
    demo: [
      [
        "Pestaña Application con localStorage",
        "Aquí están las parejas de clave y valor. Todo es texto, míralo.",
      ],
      [
        "Lista guardada sin convertir",
        'Guardé un array directo y quedó "object Object". Con JSON.stringify se conserva y con parse vuelve.',
      ],
      [
        "Texto dañado a mano y try/catch",
        "Dañé el dato a propósito. Sin protección, la página queda en blanco. Con try, empieza con una lista vacía.",
      ],
    ],
    realCase:
      "El juego que recuerda tu récord en el computador de la casa, pero no en el celular, usa localStorage: vive en ese navegador, no en tu cuenta.",
    closing:
      "Cambia los datos, guarda, dibuja. Ese patrón es el corazón de tu proyecto final. Felicitaciones por llegar aquí.",
    mistakes: [
      ["Guardar contraseñas o documentos", "Cualquier script de la página puede leerlos"],
      ["No prever que falte el dato", "Usa ?? [] después de leer"],
      ["Pensar que se sincroniza entre equipos", "Para eso se necesita un servidor"],
    ],
    practices: [
      "Usa una clave con el nombre del proyecto",
      "Centraliza guardar y leer en dos funciones",
      "sessionStorage si solo debe durar mientras la pestaña esté abierta",
    ],
    activity: {
      objective: "Completar el proyecto del curso y probarlo en casos difíciles.",
      minutes: 90,
      resources: ["Ejercicios anteriores del curso", "Editor y navegador"],
      criteria: [
        "Las cinco funciones de la lista trabajan juntas",
        "Los cuatro casos de prueba están documentados",
        "Se usa completa con teclado",
      ],
      deliverable: "Carpeta del proyecto y tabla de pruebas.",
      feedback:
        "Si alguna prueba falla, no la borres de la tabla: anota la causa y la corrección. Esa bitácora vale tanto como el proyecto.",
    },
    review: [
      [
        "¿Qué tipo de dato guarda localStorage?",
        "Solo texto",
        "Cualquier objeto",
        "Solo números",
        "Archivos",
      ],
      [
        "¿Qué diferencia hay entre localStorage y sessionStorage?",
        "El segundo se borra al cerrar la pestaña",
        "El segundo es un servidor",
        "El primero guarda contraseñas",
        "Ninguna",
      ],
      {
        open: "¿En qué orden actualizas datos, almacenamiento y pantalla?",
        expected: "Cambio la lista en memoria, la guardo y vuelvo a dibujar desde ella.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Clases: moldes para crear objetos": {
    opening:
      "Un molde de arepas no se come. Pero con uno bueno salen cien arepas iguales. Hoy vas a fabricar moldes.",
    demo: [
      [
        "class Cuenta con constructor y new",
        "Con new nace una cuenta para Olga y otra para Efraín. Mismo molde, datos propios.",
      ],
      [
        "Intento de cambiar #saldo desde afuera",
        "La almohadilla lo hace privado. El navegador no me deja. Solo puedo depositar, y depositar revisa el valor.",
      ],
      [
        "CuentaAhorro con extends y super",
        "Hereda todo y agrega el interés. Primero llamo a super; si no, error.",
      ],
    ],
    realCase:
      "En un parqueadero, cada tiquete tiene placa, hora de entrada y la misma manera de calcular el cobro. El formato del tiquete es la clase; el papel en tu mano es la instancia.",
    closing:
      "Clases cuando hay muchas instancias con reglas. Para un par de datos, un objeto simple alcanza.",
    summary: [
      "Una clase describe; cada new crea una instancia.",
      "Los campos con # solo se tocan desde adentro.",
      "extends hereda y super llama a la clase de la que se parte.",
    ],
    mistakes: [
      ["Olvidar new", "Cuenta() falla; escribe new Cuenta()"],
      ["Usar this antes de super en una hija", "Llama primero a super"],
      ["Heredar solo para reutilizar código", 'Pregunta si "es un tipo de"'],
    ],
    practices: [
      "Nombra las clases en singular y con mayúscula",
      "Protege los datos que tienen reglas",
      "Prefiere guardar un objeto adentro antes que heredar",
    ],
    activity: {
      objective: "Modelar vehículos con reglas protegidas y herencia justificada.",
      minutes: 45,
      resources: ["Editor de código", "Tarifas de un parqueadero conocido"],
      criteria: [
        "La salida anterior al ingreso lanza un error",
        "El total cobrado no se puede cambiar desde afuera",
        "Justifica por qué el parqueadero no hereda de vehículo",
      ],
      deliverable: "Archivo parqueadero.js con pruebas.",
      feedback:
        "Un parqueadero no es un vehículo: tiene vehículos. Si lo resolviste con una lista dentro de la clase, ese es el camino.",
    },
    review: [
      ["¿Qué palabra crea un objeto a partir de una clase?", "new", "class", "this", "make"],
      [
        "¿Qué método se ejecuta automáticamente al crear la instancia?",
        "constructor",
        "start",
        "main",
        "init",
      ],
      {
        open: "¿Qué diferencia hay entre clase e instancia?",
        expected:
          "La clase es el molde con datos y métodos; la instancia es un objeto concreto creado con new.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Módulos: repartir el código en archivos": {
    opening:
      "Hay un cajón en tu casa donde están las pilas, las facturas y un destornillador. Tu archivo de mil líneas es ese cajón. Vamos a ordenarlo.",
    demo: [
      [
        "export en precios.js e import en carrito.js",
        "Exporto la función y la importo con el mismo nombre entre llaves. La constante del IVA no la exporté: sigue siendo privada.",
      ],
      [
        "Error al abrir con doble clic",
        "La consola habla de origen y bloqueo. Los módulos necesitan un servidor local. Lo abro con Live Server y listo.",
      ],
      [
        "Diagrama de quién importa a quién",
        "app usa carrito, carrito usa precios. Las flechas no forman un círculo. Así debe verse.",
      ],
    ],
    realCase:
      "En una cocina de restaurante, quien hace postres no necesita saber dónde guardan el pescado. Cada estación tiene lo suyo y entrega un plato terminado: eso es exportar.",
    closing: "Un archivo, una responsabilidad. Exporta lo mínimo y sabrás siempre dónde buscar.",
    summary: [
      "export comparte e import trae.",
      'En el navegador hacen falta type="module" y un servidor local.',
      "Cada archivo se encarga de una sola cosa.",
    ],
    mistakes: [
      ["Olvidar ./ o la extensión", 'import { x } from "./precios.js"'],
      [
        "Poner llaves en una importación por defecto",
        "Las llaves son para exportaciones con nombre",
      ],
      ["Crear utilidades.js para todo", "Nombra el archivo por lo que hace"],
    ],
    practices: [
      "Separa cálculos de pantalla",
      "Usa exportaciones con nombre",
      "Evita que dos módulos se importen entre sí",
    ],
    activity: {
      objective: "Dividir un programa propio en módulos con responsabilidades claras.",
      minutes: 35,
      resources: ["Un ejercicio anterior de más de 60 líneas", "Servidor local como Live Server"],
      criteria: [
        "Hay tres módulos con responsabilidades distintas",
        "Explica los dos errores provocados",
        "El dibujo no tiene ciclos",
      ],
      deliverable: "Carpeta del proyecto y foto del diagrama.",
      feedback:
        "Si un módulo necesita importar a todos los demás, tiene demasiado trabajo. Pasa una parte a otro archivo.",
    },
    review: [
      [
        "¿Qué atributo necesita script para usar import?",
        'type="module"',
        'defer="no"',
        'src="module"',
        'import="true"',
      ],
      [
        "¿Cuántas exportaciones por defecto permite un módulo?",
        "Una",
        "Dos",
        "Ninguna",
        "Las que quieras",
      ],
      {
        open: "¿Qué ventaja tiene separar un programa en módulos?",
        expected:
          "Cada archivo tiene una responsabilidad, se encuentra y prueba más fácil y lo no exportado queda protegido.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Promesas, async/await y fetch": {
    opening:
      "Pides un jugo y te entregan una ficha que vibra. No te quedas congelado frente a la licuadora. JavaScript trabaja igual, y hoy cierras el curso entendiéndolo.",
    demo: [
      [
        "Tres console.log con salida 1, 2, 3",
        "Pedí los datos en el paso uno y el paso dos salió antes que la respuesta. La página nunca se detuvo.",
      ],
      [
        "fetch a una dirección inexistente",
        "No cayó en catch. Fetch considera que sí hubo respuesta. Tengo que mirar respuesta punto ok.",
      ],
      ["Dos pedidos con Promise.all", "En fila tardan la suma; juntos, lo que tarde el más lento."],
    ],
    realCase:
      'Cuando abres el clima con mala señal y ves "Cargando" y luego "Reintentar", alguien pensó en los tres finales: llega, no llega o llega vacío.',
    closing:
      "async y await para leerlo en orden, ok para comprobar y mensajes para cada final. Con esto ya puedes conversar con cualquier API.",
    summary: [
      "Una promesa está pendiente, cumplida o rechazada.",
      "await espera el resultado sin congelar la página.",
      "fetch no falla por un 404: por eso se revisa respuesta.ok.",
    ],
    mistakes: [
      ["Olvidar await", "Verás Promise { pending } en lugar de los datos"],
      ["Creer que un 404 entra en catch", "Comprueba respuesta.ok"],
      ["Escribir la clave de una API en el navegador", "Pídela desde tu servidor"],
    ],
    practices: [
      "Muestra siempre cargando, vacío y error",
      "Lanza juntos los pedidos independientes",
      "Respeta los límites de la API",
    ],
    activity: {
      objective: "Consumir una API pública y atender cada posible respuesta.",
      minutes: 50,
      resources: ["Documentación de rickandmortyapi.com", "Navegador con la pestaña Red"],
      criteria: [
        "Los tres mensajes se pueden provocar y ver",
        "El 404 tiene una explicación para la persona",
        "Mide y compara el tiempo con Promise.all",
      ],
      deliverable: "Página funcionando y registro de tiempos.",
      feedback:
        "Simula mala conexión desde la pestaña Red. Si tu página queda en blanco, falta el estado de carga.",
    },
    review: [
      [
        "¿Qué palabra espera el resultado de una promesa?",
        "await",
        "wait",
        "then() antes de fetch",
        "pause",
      ],
      [
        "¿Qué estados puede tener una promesa?",
        "Pendiente, cumplida o rechazada",
        "Abierta o cerrada",
        "Verde o roja",
        "Nueva o vieja",
      ],
      {
        open: "¿Por qué JavaScript no se detiene mientras espera a un servidor?",
        expected:
          "Porque la operación es asíncrona: entrega una promesa y sigue atendiendo la página hasta que llegue la respuesta.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
