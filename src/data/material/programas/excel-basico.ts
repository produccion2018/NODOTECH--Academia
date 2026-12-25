import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "cuentas",
    hello:
      "Si llevas cuentas, inventarios o listas, en tres semanas vas a dejar de sumarlas a mano.",
    hook: [
      "¿Cuánto gastaste en transporte el mes pasado?",
      "Si responder te toma más de un minuto, tus datos están guardados pero no ordenados. Ese es el problema que resuelve este curso.",
    ],
    firstWeek: [
      "Reúne recibos o movimientos de un mes, tal como estén",
      "Decide qué vas a controlar: gastos de la casa o inventario de un negocio",
      "Abre un libro nuevo y guárdalo con un nombre que encuentres después",
      "Escribe diez movimientos reales, uno por fila",
    ],
    ai: "Un asistente puede explicarte una fórmula o por qué aparece `#N/D`. Escríbela tú y comprueba un caso con calculadora: una fórmula equivocada no avisa.",
    doubts: [
      ["¿Sirve Google Sheets?", "Sí. Casi todo funciona igual; las diferencias se avisan"],
      [
        "¿Mi Excel es viejo, importa?",
        "Solo en BUSCARX, que no existe en versiones antiguas. La clase muestra la alternativa",
      ],
      ["¿Hay que saber matemáticas?", "Las cuentas las hace la hoja; tú decides qué sumar"],
    ],
    closing:
      "Usa datos tuyos desde el primer día. Aprendes más con veinte gastos reales que con una tabla perfecta de otra persona.",
  },
  intro: {
    photo: "calculadora",
    lead: "Una hoja de cálculo guarda datos en filas y columnas, y recalcula sola cuando algo cambia.",
    ideas: [
      [
        "Una fila, un hecho",
        {
          kind: "tabla",
          headers: ["Fecha", "Categoría", "Detalle", "Valor"],
          rows: [
            ["03/02", "Transporte", "Bus", "3.200"],
            ["03/02", "Mercado", "Verduras", "28.500"],
            ["05/02", "Transporte", "Taxi", "12.000"],
          ],
        },
        "Valores de ejemplo. Con esta forma se puede filtrar, sumar y resumir sin tocar los datos.",
      ],
      [
        "De los datos a la decisión",
        { kind: "flujo", steps: ["Registrar", "Ordenar", "Calcular", "Resumir", "Decidir"] },
      ],
    ],
    tools: [
      ["Excel o Google Sheets", "La hoja donde trabajas todo el curso"],
      ["Tus recibos o existencias", "Datos reales para tu proyecto"],
      ["Calculadora", "Comprobar un caso a mano"],
    ],
    closing:
      "Tu primera tarea no es una fórmula: es decidir las columnas. Escríbelas en papel y pregúntate qué querrás saber dentro de un mes.",
  },
  project: {
    brief:
      "Vas a dejar funcionando un control de gastos o de inventario que puedas seguir usando cuando termine el curso. Al agregar un movimiento nuevo, los totales, el resumen del mes y el gráfico se actualizan sin que arregles nada.",
    requirements: [
      "Al menos cuarenta movimientos en una tabla con un dato por columna",
      "Categorías elegidas de una lista, no escritas a mano",
      "Totales por categoría con funciones",
      "Un cruce con BUSCARX, o su alternativa, hacia una hoja de categorías o productos",
      "Tabla dinámica con el resumen mensual",
      "Un gráfico con título que diga la conclusión",
    ],
    deliverables: [
      "El libro de Excel o el enlace a la hoja, sin datos privados",
      "Dos capturas: antes y después de agregar un movimiento",
      "Tres frases: qué descubriste y qué harás distinto",
    ],
    criteria: [
      "El total coincide con una suma hecha por separado",
      "Al agregar una fila, nada se rompe",
      "No hay números escritos dentro de las fórmulas",
      "Otra persona entiende dónde cargar un dato",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Control con totales que cuadran",
      objective: "Tener datos limpios y fórmulas confiables antes de resumir.",
      steps: [
        "Completa al menos veinte movimientos reales, o cambiados para cuidar tu privacidad.",
        "Calcula el total general y el de cada categoría con funciones.",
        "Trae un dato desde otra hoja, por ejemplo el límite mensual de cada categoría.",
        "Suma aparte una categoría a mano y compárala.",
      ],
      deliverable: "Libro con datos, totales por categoría y la comprobación",
      criteria: [
        "Las categorías están escritas siempre igual",
        "Los totales por categoría suman el general",
        "Las referencias fijas llevan `$` donde hace falta",
      ],
      feedback:
        "Si los totales por categoría no suman el general, hay una categoría mal escrita o con un espacio de más: filtra la columna y búscala.",
      days: 14,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "calendario",
      lead: "Dejas la información en una forma que la hoja puede entender.",
      why: [
        "El desorden se paga después",
        "«Transporte», «transporte » y «bus» son tres categorías distintas para la hoja. Un minuto de orden al escribir evita una hora al final del mes.",
      ],
      ideas: [
        [
          "Se ve igual, no es igual",
          {
            kind: "tabla",
            headers: ["Lo que ves", "Lo que puede ser"],
            rows: [
              ["12.500", "Un número, o un texto que no suma"],
              ["05/02", "5 de febrero, o 2 de mayo"],
              ["$ 3.200", "Un número con formato, o texto con signo"],
            ],
          },
          "Pista: por defecto, los números quedan a la derecha y los textos a la izquierda.",
        ],
        [
          "Lo que rompe una tabla",
          [
            "Celdas combinadas en medio de los datos",
            "Filas vacías para separar meses",
            "Dos datos en la misma celda",
            "Totales escritos entre los movimientos",
          ],
        ],
      ],
      before: [
        "Tienes el programa instalado o una cuenta para usarlo en línea",
        "Juntaste tus primeros movimientos",
      ],
      project: "Creas la tabla de tu control, con sus columnas y sus primeros movimientos.",
      check: [
        "¿Cómo sabes si una fecha se guardó como fecha?",
        "¿Por qué no conviene una hoja por cada mes?",
        "¿Qué pasa si ordenas una sola columna y no toda la tabla?",
      ],
      guide: {
        title: "Tu tabla de movimientos",
        objective: "construir la base de tu control con datos ordenados.",
        minutes: 60,
        steps: [
          "Escribe los encabezados: fecha, categoría, detalle y valor. Agrega uno propio si lo vas a usar.",
          "Convierte el rango en tabla y carga veinte movimientos.",
          "Crea una lista desplegable para la categoría.",
          "Ordena por valor y mira el mayor y el menor: ¿son creíbles?",
          "Filtra una categoría y comprueba que no falte ninguna fila.",
        ],
        deliverable: "Libro con la tabla y sus veinte movimientos",
        criteria: [
          "Un dato por celda",
          "Fechas y valores se reconocen como tales",
          "La categoría se elige de una lista",
        ],
        feedback:
          "Si una fecha no se ordena bien, está guardada como texto: vuelve a escribirla o usa «Texto en columnas».",
      },
    },
    "modulo-2": {
      photo: "calculadora",
      lead: "Escribes una fórmula una vez y la hoja la repite sin equivocarse.",
      why: [
        "El signo que evita el desastre",
        "Un `$` olvidado puede cambiar el total de doscientas filas sin mostrar ningún error. Entender las referencias vale más que saber cincuenta funciones.",
      ],
      ideas: [
        [
          "Qué cambia al copiar hacia abajo",
          {
            kind: "tabla",
            headers: ["Fórmula", "Una fila más abajo"],
            rows: [
              ["`=B2*C2`", "`=B3*C3`"],
              ["`=B2*$F$1`", "`=B3*$F$1`"],
              ["`=B2*F1`", "`=B3*F2`, y F2 está vacía"],
            ],
          },
          "La primera sigue a la fila; la segunda mantiene fijo el valor de F1.",
        ],
        [
          "La función según la pregunta",
          {
            kind: "tabla",
            headers: ["Pregunta", "Función"],
            rows: [
              ["¿Cuánto gasté en mercado?", "`SUMAR.SI`"],
              ["¿Cuántas compras hice?", "`CONTARA`"],
              ["¿Me pasé del límite?", "`SI`"],
              ["¿Cuál es el límite de esta categoría?", "`BUSCARX`"],
            ],
          },
        ],
      ],
      before: ["Tu tabla tiene al menos veinte filas limpias", "Reconoces qué celda es B7"],
      project: "Agregas totales y límites a tu control. Con eso haces la preentrega.",
      check: [
        "¿Cuándo pones `$` antes de la letra y cuándo antes del número?",
        "¿Qué diferencia hay entre `CONTAR` y `CONTARA`?",
        "¿Qué debería mostrar tu fórmula si no encuentra la categoría?",
      ],
      guide: {
        title: "Totales y alertas",
        objective: "calcular cuánto llevas por categoría y saber si te pasaste.",
        minutes: 80,
        steps: [
          "Crea una hoja `Categorias` con el nombre de cada una y su límite mensual.",
          "Calcula el gasto de cada categoría con `SUMAR.SI`.",
          "Trae el límite con `BUSCARX` y muestra «Sin límite» si no existe.",
          "Con `SI`, escribe «Te pasaste» o «Vas bien». Decide qué ocurre si es exactamente igual.",
          "Agrega un movimiento y mira qué celdas cambian solas.",
        ],
        deliverable: "Libro con la hoja de categorías y sus alertas",
        criteria: [
          "Los límites están en celdas y no dentro de la fórmula",
          "El caso igual al límite está decidido",
          "Una categoría inexistente no muestra `#N/D`",
        ],
        feedback:
          "Si `SUMAR.SI` da cero, compara la categoría letra por letra: un espacio al final basta para que no coincida.",
      },
    },
    "modulo-3": {
      photo: "pizarra",
      lead: "Conviertes una lista larga en una respuesta corta que cualquiera entiende.",
      why: [
        "Nadie decide mirando cuatrocientas filas",
        "Un resumen bien hecho muestra en cinco líneas lo que la tabla escondía: en qué mes se fue el dinero y en qué.",
      ],
      ideas: [
        [
          "Armar una tabla dinámica",
          {
            kind: "flujo",
            steps: [
              "¿Qué quiero comparar?",
              "Eso va en filas",
              "¿Por período? En columnas",
              "El valor, en valores",
              "Actualizar",
            ],
          },
          "Si agregas datos, hay que actualizarla: no siempre lo hace sola.",
        ],
        [
          "Un gráfico con intención",
          {
            kind: "comparacion",
            columns: [
              {
                title: "«Gastos por mes»",
                items: ["Dice qué es", "Quien lo ve debe buscar la idea"],
              },
              {
                title: "«En marzo se duplicó el transporte»",
                items: ["Dice qué pasó", "El gráfico lo demuestra"],
              },
            ],
          },
        ],
      ],
      before: [
        "Tus totales cuadran y corregiste la preentrega",
        "Tienes movimientos de más de un mes",
      ],
      project: "Resumes el mes, haces el gráfico y escribes lo que descubriste.",
      check: [
        "¿Por qué tu tabla dinámica no muestra el último gasto?",
        "¿Barras o líneas para comparar categorías?",
        "¿Qué decisión concreta tomarías con tu resumen?",
      ],
      guide: {
        title: "Tu resumen del mes",
        objective: "llegar a una conclusión que puedas usar.",
        minutes: 70,
        steps: [
          "Crea una tabla dinámica con categorías en filas y meses en columnas.",
          "Compara su total con el de tu tabla original. Deben ser iguales.",
          "Haz un gráfico de barras con las categorías ordenadas de mayor a menor.",
          "Escribe el título como una frase que diga lo que encontraste.",
          "Agrega tres movimientos, actualiza y revisa que todo siga bien.",
        ],
        deliverable: "Libro terminado, con capturas antes y después",
        criteria: [
          "Los totales coinciden",
          "El título del gráfico es una conclusión",
          "Se actualiza con datos nuevos",
        ],
        feedback:
          "Si los datos nuevos no aparecen, el origen de la tabla dinámica es un rango fijo: apúntala a la tabla con nombre.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Excel básico",
      questions: [
        opcion(
          "Escribes 4.500 y queda pegado a la izquierda. Al sumar, no cuenta. ¿Por qué?",
          "Se guardó como texto",
          ["La columna es angosta", "Falta el signo de pesos", "Hay un filtro activo"],
          "Un texto con apariencia de número no entra en la suma.",
        ),
        opcion(
          "Para registrar gastos de todo el año, lo más útil es",
          "una sola tabla con la fecha en una columna",
          ["una hoja por mes", "un archivo por semana", "una columna por cada día"],
          "Con una tabla se filtra y resume por cualquier período.",
        ),
        opcion(
          "En D2 está `=C2*$H$1`. Al copiarla a D5 queda",
          "`=C5*$H$1`",
          ["`=C5*$H$4`", "`=C2*$H$1`", "`=F2*$H$1`"],
          "C2 avanza tres filas y $H$1 se queda fija.",
        ),
        opcion(
          "Quieres sumar solo los gastos de «Mercado». Usas",
          "`SUMAR.SI`",
          ["`SUMA`", "`CONTAR.SI`", "`PROMEDIO`"],
          "`SUMAR.SI` suma los valores cuya fila cumple la condición.",
        ),
        opcion(
          '`=SI(B2>100; "Alto"; "Bajo")` con B2 igual a 100 muestra',
          "Bajo",
          ["Alto", "Un error", "Nada"],
          "100 no es mayor que 100. Para incluirlo se usa `>=`.",
        ),
        vf(
          "`CONTAR` cuenta también las celdas que tienen palabras.",
          false,
          "`CONTAR` solo cuenta números; `CONTARA` cuenta celdas no vacías.",
        ),
        opcion(
          "`BUSCARX` devuelve `#N/D` para «Trasporte». ¿Qué revisas primero?",
          "Que esté escrito igual que en la lista",
          ["El color de la celda", "La versión del sistema operativo", "El ancho de la columna"],
          "Falta una ene: no hay coincidencia exacta.",
        ),
        opcion(
          "Agregaste diez ventas y la tabla dinámica sigue igual. Falta",
          "actualizarla",
          ["borrar los filtros de la hoja", "guardar el archivo", "cambiar el formato de número"],
          "Trabaja con una copia de los datos hasta que se actualiza.",
        ),
        opcion(
          "Para comparar el gasto de ocho categorías, el gráfico más claro es",
          "barras ordenadas",
          ["torta de ocho porciones", "líneas", "barras en 3D"],
          "Las longitudes sobre una misma base se comparan mejor que los ángulos.",
        ),
        opcion(
          "Ordenas solo la columna de valores y no el resto. El resultado es",
          "cada valor queda junto a un detalle que no es el suyo",
          ["nada, la hoja lo corrige", "se ordenan todas", "se borran los duplicados"],
          "Se mezclan los datos sin aviso. Conviene trabajar con una tabla.",
        ),
      ],
    },
  },
});
