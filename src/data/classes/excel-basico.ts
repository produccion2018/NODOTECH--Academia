import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Libro, hojas, celdas y rangos": clase({
    description:
      "Te ubicas en Excel, aprendes a nombrar cada parte y organizas una tabla que después podrás calcular sin problemas.",
    objectives: [
      "Distinguir libro, hoja, celda y rango",
      "Moverte y seleccionar con el teclado",
      "Construir una tabla con una fila por registro",
      "Usar el controlador de relleno",
    ],
    topics: [
      "Partes de la ventana",
      "Referencias de celdas y rangos",
      "Atajos de selección",
      "Tabla bien organizada",
    ],
    concepts: [
      ["Libro", "Archivo de Excel. Puede tener varias hojas."],
      ["Celda", "Cruce de una columna y una fila. Se nombra con letra y número: `B3`."],
      ["Rango", "Grupo de celdas. `B2:B10` va de B2 a B10."],
      [
        "Controlador de relleno",
        "Cuadrito en la esquina inferior derecha de la celda que copia o continúa una serie al arrastrarlo.",
      ],
    ],
    theory: `Excel es una cuadrícula en la que cada casilla tiene dirección. Las columnas llevan letras y las filas, números: \`C5\` es la columna C, fila 5. Esa dirección aparece en el cuadro de nombres, arriba a la izquierda. Al lado está la barra de fórmulas, que muestra el contenido real de la celda, no solo lo que se ve.

Si no tienes Excel instalado, puedes usar la versión web gratuita con una cuenta de Microsoft. Casi todo lo de este curso funciona también en Hojas de cálculo de Google.

## Moverse rápido

- \`Ctrl + flecha\` salta al último dato en esa dirección.
- \`Ctrl + Shift + flecha\` selecciona hasta allí.
- \`Ctrl + Inicio\` vuelve a \`A1\`.
- \`F2\` edita la celda sin borrar lo que tiene.
- \`Ctrl + Z\` deshace.

## Una tabla que sirve

El error más caro de Excel no está en las fórmulas, sino en cómo se escriben los datos. Las reglas son pocas:

- La primera fila tiene los títulos, uno por columna.
- Cada fila es un solo registro: una venta, un gasto, una persona.
- Cada columna guarda un solo tipo de dato. "3 cajas" mezcla cantidad y unidad; sepáralos.
- Sin filas vacías en medio, sin celdas combinadas y sin totales intercalados.

Una hoja con un mes por bloque y colores para distinguir se ve ordenada, pero impide filtrar o resumir. Es mejor una sola tabla larga con una columna de fecha.

## Rellenar

Escribe "lunes" y arrastra el cuadrito de la esquina: Excel continúa con martes. Con números, escribe los dos primeros de la serie, selecciona ambos y arrastra. Un doble clic en el cuadrito rellena hasta el final de la columna vecina.`,
    example: `MAL ORGANIZADO                     BIEN ORGANIZADO

ENERO                              Fecha      | Concepto | Categoría  | Valor
Mercado 120.000                    05/01/2026 | Mercado  | Comida     | 120000
Bus     45 mil                     06/01/2026 | Bus      | Transporte |  45000
(fila vacía)                       03/02/2026 | Mercado  | Comida     | 135000
FEBRERO
Mercado 135.000

"45 mil" es texto: no se puede sumar.
Con fecha y categoría puedes filtrar y resumir cualquier mes.`,
    exampleLanguage: "text",
    slidesTitle: "Libro, hojas, celdas y rangos",
    slides: [
      {
        title: "Un libro tiene hojas; una hoja tiene celdas",
        diagram: { kind: "flujo", steps: ["Libro (archivo)", "Hoja (pestaña)", "Celda (B3)"] },
      },
      {
        title: "Cada celda tiene dirección",
        diagram: {
          kind: "tabla",
          headers: ["", "A", "B", "C"],
          rows: [
            ["1", "Fecha", "Concepto", "Valor"],
            ["2", "05/01", "Mercado", "120000"],
            ["3", "06/01", "Bus", "45000"],
          ],
        },
        note: "45000 está en C3. El rango de valores es C2:C3.",
      },
      {
        title: "Lo que ves y lo que hay",
        points: [
          "La celda muestra el resultado.",
          "La barra de fórmulas muestra el contenido real.",
        ],
        note: "Si algo se ve raro, mira la barra de fórmulas.",
      },
      {
        title: "Atajos que ahorran horas",
        diagram: {
          kind: "tabla",
          headers: ["Teclas", "Acción"],
          rows: [
            ["`Ctrl + flecha`", "Ir al último dato"],
            ["`Ctrl + Shift + flecha`", "Seleccionar hasta el final"],
            ["`F2`", "Editar la celda"],
            ["`Ctrl + Z`", "Deshacer"],
          ],
        },
      },
      {
        title: "Una fila, un registro",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Difícil de usar",
              items: ["Bloques por mes", "Filas vacías", '"45 mil"', "Celdas combinadas"],
            },
            {
              title: "Listo para calcular",
              items: ["Una tabla larga", "Títulos arriba", "Un dato por celda"],
            },
          ],
        },
      },
      {
        title: "Un dato por columna",
        diagram: {
          kind: "tabla",
          headers: ["Antes", "Cantidad", "Unidad"],
          rows: [
            ["3 cajas", "3", "caja"],
            ["12 kilos", "12", "kilo"],
          ],
        },
      },
      {
        title: "Rellenar series",
        diagram: {
          kind: "flujo",
          steps: ['Escribe "lunes"', "Arrastra la esquina", "martes, miércoles, jueves…"],
        },
        note: "Con números, escribe los dos primeros para que Excel entienda el salto.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Dirección: letra de columna y número de fila.",
          "Títulos arriba, un registro por fila.",
          "Una tabla larga le gana a doce bloques bonitos.",
        ],
      },
    ],
    activity: {
      title: "Empieza tu control de gastos",
      instructions: `Crea un libro llamado \`control-gastos.xlsx\`. En una hoja "Gastos" escribe los títulos Fecha, Concepto, Categoría, Medio de pago y Valor.

- Registra al menos 25 gastos de los últimos dos meses. Pueden ser aproximados o inventados.
- Escribe los valores solo con números, sin puntos ni "$".
- Usa máximo seis categorías y escríbelas siempre igual.
- Cambia el nombre de la hoja y agrega otra llamada "Resumen", por ahora vacía.

Practica: llega al último registro y selecciona toda la columna Valor sin usar el mouse.`,
    },
    questions: [
      opcion(
        "¿Qué indica B2:B10?",
        "Las celdas de la columna B, de la fila 2 a la 10",
        ["Solo las celdas B2 y B10", "La división de B2 entre B10", "Diez columnas"],
        "Los dos puntos indican un rango continuo.",
      ),
      opcion(
        '¿Por qué "45 mil" es un problema?',
        "Porque Excel lo guarda como texto y no lo puede sumar",
        ["Porque es muy grande", "Porque falta el signo $", "Porque va en otra hoja"],
        "Escribe 45000 y dale formato de moneda después.",
      ),
      opcion(
        "Tienes gastos de todo el año. ¿Cuál es la mejor organización?",
        "Una sola tabla con una columna de fecha",
        ["Doce bloques en la misma hoja", "Doce archivos", "Un color por mes"],
        "Con la fecha puedes filtrar y resumir por mes cuando quieras.",
      ),
      opcion(
        "¿Qué hace Ctrl + Shift + flecha abajo?",
        "Selecciona hasta el último dato de la columna",
        ["Borra la columna", "Inserta una fila", "Cambia de hoja"],
        "Es la forma rápida de seleccionar una columna larga.",
      ),
      vf(
        "Combinar celdas en los títulos ayuda a filtrar mejor la tabla.",
        false,
        "Las celdas combinadas dificultan ordenar, filtrar y resumir.",
      ),
    ],
    resources: [
      ["Microsoft: centro de aprendizaje de Excel", "https://support.microsoft.com/es-es/excel"],
    ],
  }),

  "Formato de números, fechas y tablas": clase({
    description:
      "Distingues entre el valor y su apariencia, corriges fechas que no lo son y conviertes tus datos en una tabla de Excel.",
    objectives: [
      "Aplicar formatos sin cambiar el valor",
      "Reconocer números y fechas guardados como texto",
      "Crear una tabla con Ctrl + T",
      "Usar listas desplegables para evitar errores",
    ],
    topics: ["Valor y formato", "Fechas como números", "Tabla de Excel", "Validación de datos"],
    concepts: [
      [
        "Formato de celda",
        "Apariencia de un valor: moneda, porcentaje, fecha. No cambia el valor guardado.",
      ],
      ["Fecha de serie", "Número con el que Excel guarda una fecha, contado en días desde 1900."],
      ["Tabla de Excel", "Rango con nombre, filtros y formato que crece solo al agregar filas."],
      [
        "Validación de datos",
        "Regla que limita lo que se puede escribir en una celda, por ejemplo una lista.",
      ],
    ],
    theory: `Si escribes 0,15 y aplicas el formato de porcentaje, ves 15 %. El valor sigue siendo 0,15. Separar valor y apariencia evita muchos errores: no escribas "$" ni "kg" en la celda, déjaselos al formato.

Cuidado con lo contrario: si una celda muestra 3 porque quitaste los decimales, pero guarda 2,6, la suma puede no cuadrar con lo que ves.

## Texto disfrazado de número

Un número normal se alinea a la derecha; un texto, a la izquierda. Si tus "números" están a la izquierda o tienen un triángulo verde en la esquina, son texto. Suele pasar al copiar desde una página web o al mezclar separadores. En la configuración regional de Colombia, la coma separa decimales y el punto, miles. Un archivo con el formato de Estados Unidos los usa al revés.

## Las fechas son números

Excel guarda las fechas como días contados. Por eso puedes restarlas: \`=B2-A2\` da los días entre dos fechas. Si obtienes 46000 en lugar de una fecha, solo falta el formato.

03/04/2026 puede ser 3 de abril o 4 de marzo según la configuración. Para comprobarlo, aplica un formato con el nombre del mes.

## Convertir en tabla

Selecciona una celda de tus datos y presiona \`Ctrl + T\`. Ganas filtros, filas de color alterno y, sobre todo, un rango que crece solo: las fórmulas y resúmenes incluirán las filas nuevas. En la pestaña de diseño, dale un nombre, como \`Gastos\`.

## Evitar que se escriba mal

"Transporte", "transporte " y "Trasporte" son tres categorías. En Datos, Validación de datos, elige Lista y señala las opciones permitidas. Es más fácil impedir el error que corregirlo.`,
    example: `Lo que guardas | Formato        | Lo que ves
0,15           | Porcentaje     | 15 %
45000          | Moneda         | $ 45.000
46027          | Fecha corta    | 5/01/2026
46027          | dd "de" mmmm   | 05 de enero

Días entre dos fechas:
A2 = 05/01/2026    B2 = 03/02/2026    C2: =B2-A2  →  29`,
    exampleLanguage: "text",
    slidesTitle: "Formato de números, fechas y tablas",
    slides: [
      {
        title: "El valor y su ropa",
        diagram: {
          kind: "tabla",
          headers: ["Valor guardado", "Formato", "Se ve"],
          rows: [
            ["45000", "Moneda", "$ 45.000"],
            ["0,15", "Porcentaje", "15 %"],
            ["46027", "Fecha", "5/01/2026"],
          ],
        },
        note: "Cambias la ropa, no la persona.",
      },
      {
        title: "¿Número o texto?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Número", items: ["A la derecha", "Se suma"] },
            { title: "Texto", items: ["A la izquierda", "Triángulo verde", "SUMA lo ignora"] },
          ],
        },
      },
      {
        title: "Coma y punto",
        diagram: {
          kind: "tabla",
          headers: ["Región", "Escribe", "Significa"],
          rows: [
            ["Colombia", "1.250,50", "Mil doscientos cincuenta con 50"],
            ["Estados Unidos", "1,250.50", "El mismo número"],
          ],
        },
        note: "Al copiar datos de otro país, revisa los separadores.",
      },
      {
        title: "Una fecha es un número",
        code: {
          language: "text",
          source: `05/01/2026  =  46027
03/02/2026  =  46056

=B2-A2      →  29 días`,
        },
      },
      {
        title: "¿3 de abril o 4 de marzo?",
        points: [
          "03/04/2026 es ambiguo.",
          "Aplica un formato con el nombre del mes.",
          "Si no cambia, es texto.",
        ],
      },
      {
        title: "Ctrl + T",
        diagram: {
          kind: "flujo",
          steps: [
            "Clic en tus datos",
            "Ctrl + T",
            "Confirmar encabezados",
            "Ponerle nombre: Gastos",
          ],
        },
        note: "Al escribir una fila nueva, la tabla crece y las fórmulas la incluyen.",
      },
      {
        title: "Una lista evita tres versiones",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin lista", items: ["Transporte", "transporte", "Trasporte"] },
            { title: "Con lista", items: ["Transporte"] },
          ],
        },
        note: "Datos, Validación de datos, Lista.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Escribe el valor; el formato hace el resto.",
          "A la izquierda y no suma: es texto.",
          "Ctrl + T para datos que crecen.",
        ],
      },
    ],
    activity: {
      title: "Ordena tu control de gastos",
      instructions: `Con el libro de la clase anterior:

- Convierte los datos en una tabla con nombre \`Gastos\`.
- Aplica moneda sin decimales a Valor y un formato con mes en letras a Fecha.
- Crea listas desplegables para Categoría y Medio de pago.
- Agrega tres filas nuevas y confirma que toman el formato y las listas.
- Escribe a propósito un valor con "$" y texto. Describe cómo se alinea y corrígelo.

Agrega una columna temporal que calcule cuántos días han pasado desde cada gasto con \`=HOY()-[@Fecha]\` y explica por qué funciona.`,
    },
    questions: [
      opcion(
        "Escribes 0,08 y aplicas formato de porcentaje. ¿Qué valor queda guardado?",
        "0,08",
        ["8", "800", '"8 %"'],
        "El formato solo cambia la apariencia.",
      ),
      opcion(
        "SUMA da 0, aunque la columna tiene números alineados a la izquierda. ¿Qué pasa?",
        "Están guardados como texto",
        ["La columna es muy angosta", "SUMA no acepta más de diez celdas", "Falta el signo $"],
        "SUMA ignora los textos dentro de un rango. Hay que convertirlos en números.",
      ),
      opcion(
        "Una celda muestra 46027 y esperabas una fecha. ¿Qué haces?",
        "Aplicar formato de fecha",
        ["Borrarla y escribirla de nuevo", "Dividirla entre 365", "Convertirla en texto"],
        "Es la misma fecha mostrada como número de serie.",
      ),
      opcion(
        "¿Qué ventaja tiene convertir los datos en tabla?",
        "El rango crece solo al agregar filas",
        [
          "Los datos ya no se pueden modificar",
          "Se corrigen los errores de ortografía",
          "El archivo se guarda en la nube",
        ],
        "Las fórmulas, filtros y tablas dinámicas basadas en ella incluyen los registros nuevos.",
      ),
      vf(
        "Una lista desplegable ayuda a que las categorías se escriban siempre igual.",
        true,
        "Evita variantes que después separarían los totales.",
      ),
    ],
    resources: [
      [
        "Microsoft: crear y dar formato a tablas",
        "https://support.microsoft.com/es-es/office/crear-y-dar-formato-a-tablas-e81aa349-b006-4f8a-9806-5af9df0ac664",
      ],
      [
        "Microsoft: aplicar validación de datos",
        "https://support.microsoft.com/es-es/office/aplicar-validaci%C3%B3n-de-datos-a-celdas-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249",
      ],
    ],
  }),

  "Ordenar y filtrar": clase({
    description:
      "Encuentras lo que buscas en una tabla larga sin borrar nada ni separar datos que van juntos.",
    objectives: [
      "Ordenar por uno o varios criterios",
      "Filtrar por texto, número y fecha",
      "Calcular solo sobre lo visible con SUBTOTALES",
      "Evitar que una fila pierda sus datos al ordenar",
    ],
    topics: ["Orden por varios niveles", "Filtros combinados", "SUBTOTALES", "Riesgos al ordenar"],
    concepts: [
      ["Ordenar", "Cambiar la posición de las filas según una o varias columnas."],
      ["Filtrar", "Ocultar temporalmente las filas que no cumplen una condición. No se borran."],
      ["Nivel de orden", "Cada criterio de un orden múltiple. El segundo desempata al primero."],
      ["SUBTOTALES", "Función que calcula solo con las filas visibles después de filtrar."],
    ],
    theory: `Con 25 gastos encuentras todo a simple vista. Con 2.000, no. Ordenar y filtrar son las dos herramientas para mirar una tabla grande.

## Ordenar

La flecha de cada título ofrece ordenar de menor a mayor o al revés. Para varios criterios usa Datos, Ordenar, y agrega niveles: primero Categoría, después Valor de mayor a menor. Verás los gastos más altos de cada categoría.

El riesgo está en ordenar solo una columna. Si seleccionas únicamente Valor y Excel pregunta si quieres ampliar la selección, di que sí. De lo contrario, los valores se mueven y los conceptos se quedan: el mercado costaría lo del bus y no habría ningún aviso. Con una tabla de Excel esto no ocurre, porque las filas viajan completas.

Antes de reordenar una lista cuyo orden original importa, agrega una columna con números consecutivos. Así podrás volver.

## Filtrar

El filtro oculta filas, no las elimina. Los números de fila en azul y los saltos (2, 5, 9) indican que hay un filtro activo. Puedes combinar: Categoría igual a Comida y Valor mayor que 50000. Las condiciones de distintas columnas se suman: deben cumplirse todas.

Los filtros se adaptan al dato: "contiene" para textos, "mayor que" para números, "este mes" para fechas. Si no aparecen las opciones de fecha, probablemente esas fechas son texto.

## Calcular lo visible

\`SUMA\` incluye también lo que el filtro ocultó. Para sumar solo lo que ves, usa \`=SUBTOTALES(109;Gastos[Valor])\`. El 109 significa sumar ignorando filas ocultas; 101 promedia y 103 cuenta. La fila de totales de una tabla usa esta función por ti.`,
    example: `Tabla Gastos, con filtro: Categoría = Comida

Fila | Concepto | Categoría | Valor
2    | Mercado  | Comida    | 120000
4    | Mercado  | Comida    | 135000
7    | Almuerzo | Comida    |  18000

=SUMA(Gastos[Valor])             →  suma TODO, también lo oculto
=SUBTOTALES(109;Gastos[Valor])   →  273000, solo lo visible`,
    exampleLanguage: "text",
    slidesTitle: "Ordenar y filtrar",
    slides: [
      {
        title: "Ordenar mueve, filtrar oculta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Ordenar", items: ["Cambia la posición", "Todas siguen a la vista"] },
            { title: "Filtrar", items: ["Oculta filas", "No borra nada"] },
          ],
        },
      },
      {
        title: "Orden con varios niveles",
        diagram: {
          kind: "tabla",
          headers: ["Categoría", "Concepto", "Valor"],
          rows: [
            ["Comida", "Mercado", "135000"],
            ["Comida", "Almuerzo", "18000"],
            ["Transporte", "Taxi", "22000"],
            ["Transporte", "Bus", "6000"],
          ],
        },
        note: "Primero por categoría; dentro de cada una, de mayor a menor valor.",
      },
      {
        title: "El error silencioso",
        diagram: {
          kind: "tabla",
          headers: ["Concepto", "Valor real", "Valor tras ordenar solo una columna"],
          rows: [
            ["Mercado", "120000", "6000"],
            ["Bus", "6000", "120000"],
          ],
        },
        note: "Si Excel pregunta, elige ampliar la selección.",
      },
      {
        title: "Condiciones que se suman",
        diagram: {
          kind: "flujo",
          steps: ["25 gastos", "Categoría = Comida: 9", "Valor > 50000: 3"],
        },
      },
      {
        title: "Filtros según el dato",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Puedes pedir"],
          rows: [
            ["Texto", "Contiene, empieza por"],
            ["Número", "Mayor que, entre, diez mejores"],
            ["Fecha", "Este mes, trimestre, antes de"],
          ],
        },
      },
      {
        title: "¿Hay un filtro activo?",
        points: ["Números de fila en azul.", "Saltos: 2, 5, 9.", "Un embudo en el título."],
        note: 'Antes de decir "faltan datos", revisa si hay un filtro puesto.',
      },
      {
        title: "Sumar lo que ves",
        code: {
          language: "text",
          source: `=SUMA(Gastos[Valor])              todo
=SUBTOTALES(109;Gastos[Valor])    solo lo visible`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Filas completas, nunca una columna sola.",
          "Filtrar no borra.",
          "SUBTOTALES para lo visible.",
        ],
      },
    ],
    activity: {
      title: "Preguntas a tus gastos",
      instructions: `Usa tu tabla y responde, anotando los filtros o el orden que usaste:

- ¿Cuáles fueron los cinco gastos más altos?
- ¿Cuánto gastaste en Transporte el mes pasado?
- ¿Qué gastos de más de 50000 pagaste en efectivo?
- ¿Qué conceptos contienen la palabra que tú elijas?

Coloca \`SUMA\` y \`SUBTOTALES\` una al lado de la otra y explica por qué cambian de forma distinta al filtrar.

Para terminar, en una copia del archivo ordena una sola columna fuera de una tabla y describe el daño.`,
    },
    questions: [
      opcion(
        "Filtraste por Comida y SUMA sigue mostrando el total general. ¿Por qué?",
        "Porque SUMA incluye las filas ocultas",
        [
          "Porque el filtro borró los datos",
          "Porque la fórmula está dañada",
          "Porque Comida es texto",
        ],
        "Para sumar solo lo visible se usa SUBTOTALES.",
      ),
      opcion(
        "Los números de fila aparecen en azul y saltan de 3 a 8. ¿Qué significa?",
        "Hay un filtro activo",
        ["Se borraron filas", "El archivo está dañado", "Las filas están protegidas"],
        "Las filas 4 a 7 siguen ahí, pero están ocultas.",
      ),
      opcion(
        "¿Qué pasa si ordenas solo la columna Valor sin ampliar la selección?",
        "Los valores se separan de sus conceptos",
        ["Se ordena todo correctamente", "Excel borra los conceptos", "No pasa nada"],
        "Es un error peligroso, porque la tabla parece normal.",
      ),
      opcion(
        "Quieres ver, en cada categoría, primero los gastos más altos. ¿Cómo ordenas?",
        "Por Categoría y luego por Valor de mayor a menor",
        ["Solo por Valor", "Por Fecha", "Por Concepto y luego por Categoría"],
        "El primer nivel agrupa y el segundo ordena dentro de cada grupo.",
      ),
      vf(
        "Filtrar elimina las filas que no cumplen la condición.",
        false,
        "Solo las oculta. Al quitar el filtro vuelven a aparecer.",
      ),
    ],
    resources: [
      [
        "Microsoft: filtrar datos de un rango o tabla",
        "https://support.microsoft.com/es-es/office/filtrar-datos-en-un-rango-o-tabla-01832226-31b5-4568-8806-38c37dcc180e",
      ],
      [
        "Microsoft: función SUBTOTALES",
        "https://support.microsoft.com/es-es/office/subtotales-funci%C3%B3n-subtotales-7b027003-f060-4ade-9040-e478765b9939",
      ],
    ],
  }),

  "Operaciones y referencias relativas y absolutas": clase({
    description:
      "Escribes fórmulas que se pueden copiar sin que se dañen, la habilidad que separa a quien usa Excel de quien lo sufre.",
    objectives: [
      "Escribir fórmulas con operaciones y paréntesis",
      "Predecir cómo cambia una referencia al copiarla",
      "Fijar celdas con el signo $",
      "Interpretar los errores más comunes",
    ],
    topics: [
      "Operadores y orden",
      "Referencia relativa",
      "Referencia absoluta y mixta",
      "Errores frecuentes",
    ],
    concepts: [
      ["Fórmula", "Cálculo que empieza con `=` y se actualiza cuando cambian sus datos."],
      [
        "Referencia relativa",
        "Dirección que se ajusta al copiar la fórmula: `A2` pasa a ser `A3` una fila más abajo.",
      ],
      ["Referencia absoluta", "Dirección que no cambia al copiar: `$F$1`."],
      ["Referencia mixta", "Dirección con una parte fija: `$A2` fija la columna; `A$1`, la fila."],
    ],
    theory: `Toda fórmula empieza por \`=\`. Los operadores son \`+\`, \`-\`, \`*\`, \`/\` y \`^\` para potencias. Primero se resuelven las potencias, luego multiplicaciones y divisiones, y al final sumas y restas. \`=2+3*4\` da 14; \`=(2+3)*4\` da 20. Si dudas, usa paréntesis.

## Direcciones, no números

Escribe \`=B2*C2\` y no \`=3*12000\`. Con direcciones, al cambiar el precio cambia el resultado. Un número escrito dentro de una fórmula queda escondido: nadie sabrá de dónde salió ni dónde corregirlo. Pon el IVA, la meta o el descuento en una celda propia, con su nombre al lado.

## Relativa: la que se mueve

Si en D2 tienes \`=B2*C2\` y la copias a D3, Excel escribe \`=B3*C3\`. En realidad guarda la idea "multiplica las dos celdas de mi izquierda". Por eso puedes escribir una fórmula y arrastrarla mil filas.

## Absoluta: la que se queda

Ahora el descuento está en F1. Si copias \`=D2*F1\` hacia abajo, la siguiente será \`=D3*F2\`, y F2 está vacía. Necesitas anclarla: \`=D2*$F$1\`. El \`$\` significa "no te muevas". En vez de escribirlo, presiona \`F4\` con el cursor sobre la referencia; en algunos portátiles es \`Fn + F4\`. Cada pulsación alterna entre \`$F$1\`, \`F$1\`, \`$F1\` y \`F1\`.

## Cuando sale un error

- \`#¡DIV/0!\`: divides entre cero o una celda vacía.
- \`#¡VALOR!\`: hay texto donde se esperaba un número.
- \`#¡REF!\`: la fórmula apuntaba a una celda eliminada.
- \`#¿NOMBRE?\`: escribiste mal una función.
- \`#####\`: no es un error, la columna es muy angosta.`,
    example: `F1 = 10 %  (descuento)

   | A       | B        | C      | D            | E
1  | Producto| Cantidad | Precio | Subtotal     | Descuento
2  | Café    | 2        | 18000  | =B2*C2       | =D2*$F$1
3  | Panela  | 5        | 6000   | =B3*C3       | =D3*$F$1
4  | Arroz   | 10       | 4500   | =B4*C4       | =D4*$F$1

Resultados: D2 = 36000, D3 = 30000, D4 = 45000
            E2 = 3600,  E3 = 3000,  E4 = 4500

B y C avanzan de fila. $F$1 se queda quieta.`,
    exampleLanguage: "text",
    slidesTitle: "Operaciones y referencias",
    slides: [
      {
        title: "Todo empieza con =",
        diagram: {
          kind: "tabla",
          headers: ["Operación", "Escribes", "Resultado"],
          rows: [
            ["Suma y producto", "`=2+3*4`", "14"],
            ["Con paréntesis", "`=(2+3)*4`", "20"],
            ["Potencia", "`=5^2`", "25"],
          ],
        },
      },
      {
        title: "Direcciones, no números",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Frágil", items: ["`=3*12000`", "¿Qué era 12000?"] },
            { title: "Sólida", items: ["`=B2*C2`", "Cambia el dato, cambia el resultado"] },
          ],
        },
      },
      {
        title: "Relativa: se mueve contigo",
        diagram: {
          kind: "flujo",
          steps: ["D2: `=B2*C2`", "Copiar abajo", "D3: `=B3*C3`", "D4: `=B4*C4`"],
        },
      },
      {
        title: "El problema del descuento",
        diagram: {
          kind: "tabla",
          headers: ["Celda", "Sin fijar", "Resultado"],
          rows: [
            ["E2", "`=D2*F1`", "3600"],
            ["E3", "`=D3*F2`", "0"],
            ["E4", "`=D4*F3`", "0"],
          ],
        },
        note: "F2 y F3 están vacías.",
      },
      {
        title: "El ancla: $",
        code: {
          language: "text",
          source: `=D2*$F$1
=D3*$F$1
=D4*$F$1`,
        },
        note: "Presiona F4 sobre la referencia. En algunos portátiles, Fn + F4.",
      },
      {
        title: "Fijar solo una parte",
        diagram: {
          kind: "tabla",
          headers: ["Referencia", "Se mueve la columna", "Se mueve la fila"],
          rows: [
            ["`A1`", "Sí", "Sí"],
            ["`$A1`", "No", "Sí"],
            ["`A$1`", "Sí", "No"],
            ["`$A$1`", "No", "No"],
          ],
        },
      },
      {
        title: "Leer los errores",
        diagram: {
          kind: "tabla",
          headers: ["Mensaje", "Causa"],
          rows: [
            ["`#¡DIV/0!`", "División entre cero o vacío"],
            ["`#¡VALOR!`", "Texto donde va un número"],
            ["`#¡REF!`", "Celda eliminada"],
            ["`#####`", "Columna angosta"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Los datos fijos van en su propia celda.",
          "Relativa para lo que cambia, $ para lo que no.",
          "Copia y revisa la última fila, no solo la primera.",
        ],
      },
    ],
    activity: {
      title: "Cotizador con descuento e IVA",
      instructions: `Crea una hoja "Cotización" con ocho productos: nombre, cantidad y precio. En celdas aparte escribe el porcentaje de descuento y el de IVA.

- Calcula subtotal, descuento, base, IVA y total por producto. Escribe cada fórmula una sola vez y arrástrala.
- Cambia el descuento y comprueba que todo se actualiza.
- Quita un \`$\` a propósito, copia y explica qué se dañó.
- Construye una tabla de multiplicar del 1 al 10 con una sola fórmula. Pista: \`=$A2*B$1\`.

Entrega el archivo y una explicación de la fórmula de la tabla.`,
    },
    questions: [
      opcion(
        "En D2 tienes `=B2*C2` y la copias a D5. ¿Qué queda?",
        "`=B5*C5`",
        ["`=B2*C2`", "`=B2*C5`", "`=$B$5*$C$5`"],
        "Las referencias relativas avanzan tres filas, igual que la fórmula.",
      ),
      opcion(
        "¿Qué escribes para que la celda F1 no cambie al copiar?",
        "`$F$1`",
        ["`F1$`", "`(F1)`", '`"F1"`'],
        "El $ antes de la letra fija la columna, y antes del número, la fila.",
      ),
      opcion(
        "Copias `$A2` una columna a la derecha y una fila abajo. ¿Qué queda?",
        "`$A3`",
        ["`$B3`", "`$A2`", "`B2`"],
        "La columna está fija y la fila avanza.",
      ),
      opcion(
        "Aparece `#¡DIV/0!`. ¿Qué revisas?",
        "Si el divisor está vacío o es cero",
        ["El ancho de la columna", "El nombre del archivo", "El color de la celda"],
        "Dividir entre una celda vacía equivale a dividir entre cero.",
      ),
      vf(
        "Conviene poner el porcentaje de IVA en una celda aparte y no dentro de la fórmula.",
        true,
        "Si cambia, lo corriges en un lugar, y cualquiera puede ver qué valor se usó.",
      ),
    ],
    resources: [
      [
        "Microsoft: cambiar entre referencias relativas, absolutas y mixtas",
        "https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9",
      ],
    ],
  }),

  "SUMA, PROMEDIO, CONTAR y SI": clase({
    description:
      "Usas las funciones que resuelven la mayor parte del trabajo diario y haces que Excel tome decisiones simples.",
    objectives: [
      "Resumir rangos con SUMA, PROMEDIO, MIN y MAX",
      "Elegir entre CONTAR, CONTARA y CONTAR.SI",
      "Sumar por categoría con SUMAR.SI",
      "Escribir decisiones con SI",
    ],
    topics: [
      "Funciones y argumentos",
      "Contar",
      "Condiciones con CONTAR.SI y SUMAR.SI",
      "La función SI",
    ],
    concepts: [
      ["Función", "Fórmula ya preparada con nombre y paréntesis: `=SUMA(B2:B10)`."],
      [
        "Argumento de una función",
        "Cada dato que va entre los paréntesis, separado por punto y coma.",
      ],
      [
        "Criterio",
        'Condición que debe cumplir una celda para contarse o sumarse: `"Comida"`, `">50000"`.',
      ],
      ["Prueba lógica", "Comparación que da VERDADERO o FALSO, primer dato de `SI`."],
    ],
    theory: `Una función tiene nombre y argumentos: \`=SUMA(B2:B26)\`. En español los argumentos se separan con punto y coma; si tu Excel usa la configuración de Estados Unidos, con coma. Al escribir \`=SU\`, Excel sugiere nombres y muestra qué espera cada argumento.

## Resumir

\`SUMA\`, \`PROMEDIO\`, \`MIN\` y \`MAX\` reciben un rango. \`PROMEDIO\` ignora las celdas vacías, pero sí cuenta los ceros. Si un día no hubo ventas y dejas la celda vacía, el promedio sale más alto que si escribes 0. Decide cuál representa la realidad.

Un promedio también engaña cuando hay un valor extremo. Con salarios de 1, 1, 1 y 17 millones, el promedio es 5 y nadie gana eso. \`MEDIANA\` da 1.

## Contar

- \`CONTAR\` cuenta celdas con números.
- \`CONTARA\` cuenta celdas no vacías, también con texto.
- \`CONTAR.SI\` cuenta las que cumplen un criterio.

## Con condición

\`=SUMAR.SI(rango;criterio;rango_suma)\` responde "¿cuánto gasté en Comida?": busca Comida en la columna de categorías y suma los valores de esas filas. Los dos rangos deben tener el mismo tamaño. Para varias condiciones está \`SUMAR.SI.CONJUNTO\`, que empieza por el rango que se suma.

Los criterios con comparación van entre comillas: \`">50000"\`. Si el número está en una celda, se une con \`&\`: \`">"&F1\`.

## Decidir

\`=SI(prueba;si_verdadero;si_falso)\`. Por ejemplo, \`=SI(C2>B2;"Excedido";"Dentro")\`. Los textos van entre comillas. Puedes poner un \`SI\` dentro de otro, pero con más de dos niveles se vuelve difícil de leer; para varios tramos usa \`SI.CONJUNTO\` o una tabla de búsqueda.`,
    example: `Tabla Gastos (extracto)          Resumen
Categoría  | Valor               Categoría  | Gastado | Presupuesto | Estado
Comida     | 120000              Comida     | 273000  | 250000      | Excedido
Transporte |  45000              Transporte |  45000  |  80000      | Dentro
Comida     | 135000
Comida     |  18000

Gastado:  =SUMAR.SI(Gastos[Categoría];A2;Gastos[Valor])
Estado:   =SI(B2>C2;"Excedido";"Dentro")
Compras:  =CONTAR.SI(Gastos[Categoría];"Comida")   →  3
Altas:    =CONTAR.SI(Gastos[Valor];">100000")      →  2`,
    exampleLanguage: "text",
    slidesTitle: "SUMA, PROMEDIO, CONTAR y SI",
    slides: [
      {
        title: "Anatomía de una función",
        code: {
          language: "text",
          source: `=SUMAR.SI(A2:A5 ; "Comida" ; B2:B5)
 nombre    dónde    qué        qué
           busco    busco      sumo`,
        },
        note: "Si tu Excel usa coma en vez de punto y coma, es por la configuración regional.",
      },
      {
        title: "Las básicas",
        diagram: {
          kind: "tabla",
          headers: ["Función", "Responde"],
          rows: [
            ["`SUMA`", "¿Cuánto en total?"],
            ["`PROMEDIO`", "¿Cuánto en promedio?"],
            ["`MIN` y `MAX`", "¿El menor y el mayor?"],
            ["`MEDIANA`", "¿Cuál queda en el centro?"],
          ],
        },
      },
      {
        title: "El promedio puede engañar",
        diagram: {
          kind: "barras",
          items: [
            { label: "Persona 1", value: 1 },
            { label: "Persona 2", value: 1 },
            { label: "Persona 3", value: 1 },
            { label: "Persona 4", value: 17 },
          ],
          unit: "millones",
        },
        note: "Promedio: 5. Mediana: 1. ¿Cuál describe mejor al grupo?",
      },
      {
        title: "Tres formas de contar",
        diagram: {
          kind: "tabla",
          headers: ['Datos: 5, "Ana", (vacía), 8', "Resultado"],
          rows: [
            ["`CONTAR`", "2"],
            ["`CONTARA`", "3"],
            ['`CONTAR.SI(rango;">6")`', "1"],
          ],
        },
      },
      {
        title: "Sumar solo lo que cumple",
        diagram: {
          kind: "flujo",
          steps: ['Busca "Comida" en Categoría', "Toma el Valor de esas filas", "Suma: 273000"],
        },
      },
      {
        title: "Criterios",
        diagram: {
          kind: "tabla",
          headers: ["Criterio", "Significa"],
          rows: [
            ['`"Comida"`', "Igual a Comida"],
            ['`">50000"`', "Mayor que 50000"],
            ['`">"&F1`', "Mayor que el valor de F1"],
            ['`"Mer*"`', "Empieza por Mer"],
          ],
        },
      },
      {
        title: "SI: una pregunta, dos respuestas",
        code: {
          language: "text",
          source: `=SI( B2>C2 ; "Excedido" ; "Dentro" )
     prueba   si es cierto  si no`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Vacío y cero no son lo mismo en un promedio.",
          "SUMAR.SI resume por categoría.",
          "SI con dos resultados; para más tramos, otra herramienta.",
        ],
      },
    ],
    activity: {
      title: "Resumen automático de gastos",
      instructions: `En la hoja "Resumen" de tu control de gastos crea una fila por categoría con:

- Total gastado con \`SUMAR.SI\`.
- Número de compras con \`CONTAR.SI\`.
- Presupuesto, que escribes tú.
- Diferencia y estado: "Excedido" o "Dentro" con \`SI\`.

Agrega el gasto total, el promedio, la mediana y el gasto más alto. Control: la suma de las categorías debe ser igual al total de la tabla. Si no lo es, busca una categoría mal escrita.

Escribe dos conclusiones sobre tus gastos.`,
    },
    questions: [
      opcion(
        '¿Qué función cuenta cuántas veces aparece "Transporte"?',
        "CONTAR.SI",
        ["CONTAR", "SUMA", "CONTARA"],
        "CONTAR solo cuenta números y CONTARA todo lo que no esté vacío.",
      ),
      opcion(
        'En `=SUMAR.SI(A2:A10;"Comida";B2:B10)`, ¿qué se suma?',
        "Los valores de B cuya fila dice Comida en A",
        [
          "Todos los valores de A",
          "Todos los valores de B",
          "La cantidad de veces que aparece Comida",
        ],
        "El primer rango se revisa y el tercero se suma.",
      ),
      opcion(
        '¿Cuál fórmula muestra "Aprobado" si la nota de B2 es 3 o más?',
        '`=SI(B2>=3;"Aprobado";"Reprobado")`',
        [
          '`=SI(B2>3;"Aprobado";"Reprobado")`',
          '`=SI("Aprobado";B2>=3)`',
          "`=SI(B2>=3;Aprobado;Reprobado)`",
        ],
        "Con > 3 quedaría fuera el 3 exacto, y sin comillas Excel busca nombres que no existen.",
      ),
      opcion(
        "Un día sin ventas dejas la celda vacía en vez de 0. ¿Qué pasa con el promedio?",
        "Sale más alto, porque ese día no se cuenta",
        ["Sale más bajo", "No cambia", "Da error"],
        "PROMEDIO ignora las vacías, pero sí incluye los ceros.",
      ),
      vf(
        "El criterio mayor que 50000 se escribe `>50000`, sin comillas.",
        false,
        'Las comparaciones van entre comillas: ">50000".',
      ),
    ],
    resources: [
      [
        "Microsoft: función SUMAR.SI",
        "https://support.microsoft.com/es-es/office/sumar-si-funci%C3%B3n-sumar-si-169b8c99-c05c-4483-a712-1697a653039b",
      ],
      [
        "Microsoft: función SI",
        "https://support.microsoft.com/es-es/office/si-funci%C3%B3n-si-69aed7c9-4e8a-4755-a9bc-aa8bbff73be2",
      ],
    ],
  }),

  "BUSCARX para cruzar datos": clase({
    description:
      "Traes información de una tabla a otra sin copiar y pegar, y controlas qué pasa cuando no hay coincidencia.",
    objectives: [
      "Explicar para qué sirve una columna clave",
      "Escribir BUSCARX con sus tres datos principales",
      "Mostrar un mensaje cuando no se encuentra",
      "Resolver diferencias invisibles entre claves",
    ],
    topics: [
      "Clave y tabla de referencia",
      "BUSCARX",
      "Si no se encuentra",
      "BUSCARV y claves sucias",
    ],
    concepts: [
      [
        "Clave de búsqueda",
        "Valor presente en ambas tablas que permite relacionarlas, como un código.",
      ],
      [
        "BUSCARX",
        "Función que busca un valor en una columna y devuelve el dato de la misma fila en otra.",
      ],
      ["#N/D", "Error que indica que el valor buscado no existe en la columna revisada."],
      ["ESPACIOS", "Función que quita los espacios sobrantes de un texto."],
    ],
    theory: `Tienes una hoja con ventas por código y otra con el catálogo: código, nombre y precio. Copiar a mano el precio de cada venta es lento y cada cambio obliga a repetirlo. \`BUSCARX\` lo hace por ti.

## Tres datos

\`=BUSCARX(valor_buscado; dónde_buscarlo; qué_devolver)\`

Se lee: "busca este código en la columna de códigos y tráeme el precio de esa fila". La columna de búsqueda y la de resultado deben tener el mismo alto. Si vas a copiar la fórmula, fija ambos rangos con \`$\` o usa una tabla con nombre.

Por defecto busca coincidencia exacta, que es lo que casi siempre necesitas.

## Cuando no está

Si el código no existe, obtienes \`#N/D\`. No es una falla: te avisa de un dato que falta. Puedes agregar un cuarto argumento con un mensaje: \`"No está en el catálogo"\`. No lo cambies por 0 sin pensarlo; un precio de 0 se suma y el error desaparece de tu vista.

## Claves que parecen iguales

El problema más común es que "A01" y "A01 " se ven idénticos, pero el segundo tiene un espacio al final. O que en una hoja el código 105 es un número y en la otra es texto. Para los espacios usa \`ESPACIOS\`; para el tipo, convierte una de las columnas. Compara dos celdas con \`=A2=E2\`: si da FALSO, algo es distinto.

La clave tampoco debe repetirse en el catálogo: \`BUSCARX\` devuelve la primera coincidencia y no te avisa de las demás.

## Si no tienes BUSCARX

Está en Microsoft 365, en Excel 2021 y versiones posteriores, y en Hojas de cálculo de Google. En versiones anteriores se usa \`BUSCARV\`, que exige que la clave sea la primera columna y que indiques el número de columna del resultado. Escribe siempre \`FALSO\` al final para pedir coincidencia exacta.`,
    example: `Hoja Catálogo                   Hoja Ventas
   A      | B      | C             A      | B        | C (precio)
1  Código | Nombre | Precio     1  Código | Cantidad | Precio
2  A01    | Café   | 18000      2  A02    | 5        | 6000
3  A02    | Panela |  6000      3  A01    | 2        | 18000
4  A03    | Arroz  |  4500      4  A09    | 1        | No está en el catálogo

En Ventas!C2, y se copia hacia abajo:
=BUSCARX(A2;Catálogo!$A$2:$A$4;Catálogo!$C$2:$C$4;"No está en el catálogo")

Equivalente en versiones anteriores:
=BUSCARV(A2;Catálogo!$A$2:$C$4;3;FALSO)`,
    exampleLanguage: "text",
    slidesTitle: "BUSCARX para cruzar datos",
    slides: [
      {
        title: "Dos tablas, una clave",
        diagram: {
          kind: "tabla",
          headers: ["Ventas", "Catálogo"],
          rows: [
            ["A02, 5 unidades", "A02, Panela, 6000"],
            ["A01, 2 unidades", "A01, Café, 18000"],
          ],
        },
        note: "El código aparece en ambas. Esa es la clave.",
      },
      {
        title: "Tres datos",
        code: {
          language: "text",
          source: `=BUSCARX( A2 ; códigos ; precios )
          qué   dónde     qué
          busco busco     devuelvo`,
        },
      },
      {
        title: "Cómo trabaja",
        diagram: {
          kind: "flujo",
          steps: [
            "Toma A02",
            "Recorre la columna de códigos",
            "Lo encuentra en la fila 3",
            "Devuelve el precio de la fila 3: 6000",
          ],
        },
      },
      {
        title: "Fija los rangos",
        code: { language: "text", source: "=BUSCARX(A2;Catálogo!$A$2:$A$4;Catálogo!$C$2:$C$4)" },
        note: "A2 se mueve al copiar. El catálogo se queda quieto.",
      },
      {
        title: "No encontrado no es malo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "#N/D", items: ["Avisa que falta un dato"] },
            { title: "Mensaje propio", items: ['"No está en el catálogo"', "Más claro"] },
            { title: "0", items: ["Esconde el problema", "Daña los totales"] },
          ],
        },
      },
      {
        title: "Parecen iguales, no lo son",
        diagram: {
          kind: "tabla",
          headers: ["Ventas", "Catálogo", "Solución"],
          rows: [
            ['"A01 " con espacio', '"A01"', "`ESPACIOS`"],
            ["105 número", '"105" texto', "Convertir una columna"],
            ["A0l con letra ele", "A01", "Corregir el dato"],
          ],
        },
      },
      {
        title: "BUSCARX y BUSCARV",
        diagram: {
          kind: "tabla",
          headers: ["Diferencia", "BUSCARX", "BUSCARV"],
          rows: [
            ["Busca hacia la izquierda", "Sí", "No"],
            ["Exacta por defecto", "Sí", "No, hay que poner FALSO"],
            ["Si insertas una columna", "Sigue bien", "Puede dañarse"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una clave única y limpia.",
          "Qué busco, dónde, qué devuelvo.",
          "Un #N/D es una pista, no un estorbo.",
        ],
      },
    ],
    activity: {
      title: "Factura que se completa sola",
      instructions: `Crea una hoja "Catálogo" con diez productos: código, nombre, categoría y precio. En otra hoja, "Factura":

- Escribe el código y la cantidad. El nombre y el precio aparecen con \`BUSCARX\`.
- Calcula subtotal y total.
- Prueba un código inexistente y muestra un mensaje.
- Agrega un espacio invisible al final de un código del catálogo. Observa qué pasa y arréglalo.
- Cambia un precio en el catálogo y comprueba la factura.

Piensa: si cambias el precio hoy, ¿qué pasa con las facturas del mes pasado? Propón una solución.`,
    },
    questions: [
      opcion(
        "¿Qué significa #N/D en una búsqueda?",
        "El valor buscado no está en la columna revisada",
        ["El precio es cero", "Falta internet", "La fórmula tiene demasiados datos"],
        "Es una pista: el código falta en el catálogo o está escrito distinto.",
      ),
      opcion(
        "¿Cuál es el orden de los argumentos principales de BUSCARX?",
        "Qué busco, dónde lo busco, qué devuelvo",
        [
          "Dónde lo busco, qué busco, qué devuelvo",
          "Qué devuelvo, qué busco, dónde",
          "Dónde, columna, FALSO",
        ],
        "El cuarto argumento, opcional, es el mensaje si no se encuentra.",
      ),
      opcion(
        '"A01" y "A01 " se ven iguales, pero la búsqueda falla. ¿Qué usas?',
        "ESPACIOS",
        ["SUMA", "REDONDEAR", "CONTAR"],
        "Quita los espacios sobrantes que impiden la coincidencia.",
      ),
      opcion(
        "¿Por qué no conviene mostrar 0 cuando no se encuentra un precio?",
        "Porque se suma como si fuera real y esconde el error",
        ["Porque BUSCARX no lo permite", "Porque 0 es texto", "Porque hace lento el archivo"],
        "El total saldría más bajo y nadie notaría que faltaba un producto.",
      ),
      vf(
        "Si un código está repetido en el catálogo, BUSCARX avisa y muestra los dos precios.",
        false,
        "Devuelve el primero que encuentra sin avisar. Por eso la clave debe ser única.",
      ),
    ],
    resources: [
      [
        "Microsoft: función BUSCARX",
        "https://support.microsoft.com/es-es/office/buscarx-funci%C3%B3n-buscarx-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
      ],
      [
        "Microsoft: función BUSCARV",
        "https://support.microsoft.com/es-es/office/buscarv-funci%C3%B3n-buscarv-0bbc8083-26fe-4963-8ab8-93a18ad188a1",
      ],
    ],
  }),

  "Tablas dinámicas": clase({
    description:
      "Resumes miles de filas en segundos y cambias la pregunta con solo mover un campo.",
    objectives: [
      "Crear una tabla dinámica desde una tabla de Excel",
      "Decidir qué campo va en filas, columnas, valores y filtros",
      "Agrupar fechas y mostrar porcentajes",
      "Actualizar y comprobar el resumen",
    ],
    topics: [
      "Cuatro zonas",
      "Suma, recuento y promedio",
      "Agrupar fechas y mostrar porcentajes",
      "Actualizar y verificar",
    ],
    concepts: [
      [
        "Tabla dinámica",
        "Resumen interactivo que agrupa y calcula los datos de una tabla sin modificarlos.",
      ],
      ["Campo", "Cada columna de los datos originales, disponible para arrastrar al resumen."],
      ["Área de valores", "Zona donde se calcula: suma, recuento o promedio."],
      ["Segmentación", "Botones para filtrar una tabla dinámica con un clic."],
    ],
    theory: `Con \`SUMAR.SI\` hiciste un resumen por categoría. ¿Y si ahora lo quieren por mes? ¿Y por medio de pago? Tendrías que escribirlo todo otra vez. Una tabla dinámica responde esas preguntas moviendo un campo.

## Crear

Haz clic en tu tabla \`Gastos\` y elige Insertar, Tabla dinámica, en una hoja nueva. A la derecha aparece la lista de campos y cuatro zonas:

- **Filas**: lo que quieres ver hacia abajo, como Categoría.
- **Columnas**: lo que se compara a lo ancho, como el mes.
- **Valores**: lo que se calcula, casi siempre un número.
- **Filtros**: lo que limita todo el resumen.

Traduce la pregunta: en "gasto por categoría en cada mes", "gasto" es Valores, "por categoría" es Filas y "en cada mes" es Columnas.

## El cálculo correcto

Si Valores muestra "Recuento de Valor" cuando esperabas una suma, es probable que haya celdas vacías o texto en la columna. Revisa los datos y después cambia el cálculo en la configuración del campo.

Las fechas se pueden agrupar por mes, trimestre y año. Si reúnes varios años, agrupa también por año o enero de 2025 y enero de 2026 se sumarán juntos.

En "Mostrar valores como" puedes ver porcentajes del total sin escribir una fórmula.

## Tres cuidados

La tabla dinámica no se actualiza sola al cambiar los datos: usa Actualizar. Si los datos están en una tabla de Excel, las filas nuevas se incluyen al hacerlo.

Un doble clic en un número abre las filas que lo componen. Es la mejor manera de comprobar un valor raro.

Por último, compara el total general con la suma de la tabla original. Si coinciden, tu resumen no perdió nada.`,
    example: `Pregunta: ¿cuánto gasté por categoría en cada mes?

Filas: Categoría    Columnas: Fecha (por mes)    Valores: Suma de Valor

Categoría      | enero   | febrero | Total
Comida         | 138000  | 135000  | 273000
Transporte     |  45000  |  52000  |  97000
Servicios      |  90000  |  94000  | 184000
Total general  | 273000  | 281000  | 554000

Control: =SUMA(Gastos[Valor])  →  554000. Coincide.`,
    exampleLanguage: "text",
    slidesTitle: "Tablas dinámicas",
    slides: [
      {
        title: "La misma tabla, otra pregunta",
        points: ["¿Por categoría?", "¿Por mes?", "¿Por medio de pago?"],
        note: "Con fórmulas, tres trabajos. Con una tabla dinámica, mover un campo.",
      },
      {
        title: "Cuatro zonas",
        diagram: {
          kind: "tabla",
          headers: ["Zona", "Responde", "Ejemplo"],
          rows: [
            ["Filas", "¿Por qué grupo?", "Categoría"],
            ["Columnas", "¿Comparado con qué?", "Mes"],
            ["Valores", "¿Cuánto?", "Suma de Valor"],
            ["Filtros", "¿Solo de qué parte?", "Año"],
          ],
        },
      },
      {
        title: "De la frase a los campos",
        diagram: {
          kind: "flujo",
          steps: ['"Gasto": Valores', '"por categoría": Filas', '"en cada mes": Columnas'],
        },
      },
      {
        title: "El resultado",
        diagram: {
          kind: "tabla",
          headers: ["Categoría", "enero", "febrero", "Total"],
          rows: [
            ["Comida", "138.000", "135.000", "273.000"],
            ["Transporte", "45.000", "52.000", "97.000"],
            ["Servicios", "90.000", "94.000", "184.000"],
          ],
        },
      },
      {
        title: "¿Suma o recuento?",
        points: [
          '"Recuento de Valor" cuando querías suma: hay vacíos o texto.',
          "Corrige los datos primero.",
          "Luego cambia el cálculo del campo.",
        ],
      },
      {
        title: "Porcentaje del total",
        diagram: {
          kind: "barras",
          items: [
            { label: "Comida", value: 49 },
            { label: "Servicios", value: 33 },
            { label: "Transporte", value: 18 },
          ],
          unit: "%",
        },
        note: "Clic derecho en un valor, Mostrar valores como, % del total general.",
      },
      {
        title: "No se actualiza sola",
        diagram: {
          kind: "flujo",
          steps: [
            "Cambias los datos",
            "Clic derecho, Actualizar",
            "Compara el total con la tabla original",
          ],
        },
        note: "Doble clic en un número muestra las filas que lo forman.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Convierte la pregunta en zonas.",
          "Actualiza siempre antes de informar.",
          "El total debe coincidir con el original.",
        ],
      },
    ],
    activity: {
      title: "Tres preguntas, una tabla dinámica",
      instructions: `A partir de tu tabla \`Gastos\`:

- ¿Cuánto gastaste por categoría y mes?
- ¿Qué porcentaje representa cada medio de pago?
- ¿Cuál es el gasto promedio por compra en cada categoría?

Agrega una segmentación por categoría. Escribe tres gastos nuevos en la tabla, comprueba que el resumen no cambió y luego actualízalo.

Haz doble clic en el valor más alto y explica qué lo compone. Entrega una captura de cada respuesta, el control del total y una conclusión de dos líneas.`,
    },
    questions: [
      opcion(
        '"Ventas por vendedor en cada trimestre". ¿Dónde va vendedor?',
        "En Filas",
        ["En Valores", "En Filtros", "En ninguna zona"],
        "Vendedor es el grupo, trimestre va en Columnas y ventas en Valores.",
      ),
      opcion(
        "Agregaste gastos y la tabla dinámica muestra lo mismo. ¿Qué falta?",
        "Actualizarla",
        ["Crear otra", "Borrar los filtros", "Guardar como PDF"],
        "El resumen conserva una copia de los datos hasta que lo actualizas.",
      ),
      opcion(
        'En lugar de sumar, muestra "Recuento de Valor". ¿Qué causa es probable?',
        "Hay celdas vacías o con texto en la columna",
        ["Hay demasiadas filas", "Falta un gráfico", "El archivo es de solo lectura"],
        "Si la columna no es completamente numérica, Excel propone contar.",
      ),
      opcion(
        "¿Cómo ves qué registros forman un total?",
        "Con doble clic en ese número",
        ["Borrando los demás", "Ordenando la hoja original", "Imprimiendo la tabla"],
        "Excel abre una hoja con las filas que lo componen.",
      ),
      vf(
        "El total general debería coincidir con la suma de la tabla original.",
        true,
        "Es un control rápido para detectar datos que quedaron fuera.",
      ),
    ],
    resources: [
      [
        "Microsoft: crear una tabla dinámica",
        "https://support.microsoft.com/es-es/office/crear-una-tabla-din%C3%A1mica-para-analizar-datos-de-una-hoja-de-c%C3%A1lculo-a9a84538-bfe9-40a9-a8e9-f99134456576",
      ],
    ],
  }),

  "Gráficos simples": clase({
    description:
      "Conviertes tu resumen en un gráfico que se entiende en cinco segundos y completas el proyecto del curso.",
    objectives: [
      "Elegir entre columnas, barras, líneas y circular",
      "Crear un gráfico y darle un título que concluya",
      "Quitar los elementos que distraen",
      "Evitar ejes que exageran diferencias",
    ],
    topics: ["Qué gráfico usar", "Título y etiquetas", "Limpieza visual", "Eje desde cero"],
    concepts: [
      ["Gráfico de columnas", "Compara cantidades entre pocas categorías o periodos."],
      ["Gráfico de líneas", "Muestra cómo cambia algo a lo largo del tiempo."],
      ["Eje", "Línea de referencia con la escala o las categorías."],
      ["Leyenda", "Cuadro que explica qué representa cada color. Sobra si hay una sola serie."],
    ],
    theory: `Un gráfico no adorna un informe: responde una pregunta más rápido que una tabla. Si no puedes decir cuál, no lo necesitas.

## Elegir

- **Barras o columnas** para comparar categorías. Si los nombres son largos, barras horizontales. Ordénalas de mayor a menor.
- **Líneas** para el tiempo: meses, semanas, años.
- **Circular** solo para partes de un total, con tres o cuatro porciones. Comparar ángulos es difícil; con más, usa barras.

Evita los efectos 3D: las porciones de adelante parecen más grandes de lo que son.

## Crear

Selecciona los datos con sus títulos, sin incluir la fila del total, y elige Insertar y el tipo de gráfico. Si incluyes el total, aparecerá una barra gigante que aplasta al resto. Si partes de una tabla dinámica, el gráfico cambia con ella.

## Un título que dice algo

"Gastos por categoría" describe. "La comida se llevó la mitad del gasto de enero y febrero" concluye. Quien lea solo el título ya recibió la idea.

## Limpiar

Quita lo que no ayuda: la leyenda si hay una sola serie, las líneas de cuadrícula oscuras, los decimales. Si pones etiquetas con el valor sobre cada barra, puedes eliminar el eje. Usa un color para todo y otro para lo que quieres resaltar.

## El eje honesto

En barras, el eje vertical empieza en cero, porque la altura representa la cantidad. Si empieza en 90, un 95 parece el doble que un 92,5. Excel a veces elige otro mínimo por su cuenta: revísalo. En líneas se puede empezar en otro valor, siempre que se note y se explique.`,
    example: `Datos: Comida 273000, Servicios 184000, Transporte 97000

Decisiones:
1. Pregunta:   ¿en qué gasto más?
2. Tipo:       barras horizontales, de mayor a menor
3. Selección:  tres filas, sin la fila Total
4. Título:     "La comida se llevó la mitad del gasto"
5. Limpieza:   sin leyenda, sin cuadrícula, valores sobre cada barra
6. Color:      gris para todas; azul solo para Comida
7. Eje:        desde 0`,
    exampleLanguage: "text",
    slidesTitle: "Gráficos simples",
    slides: [
      {
        title: "¿Qué pregunta responde?",
        diagram: {
          kind: "flujo",
          steps: ["Pregunta", "Tipo de gráfico", "Título con la respuesta", "Limpieza"],
        },
      },
      {
        title: "Elegir el tipo",
        diagram: {
          kind: "tabla",
          headers: ["Quiero mostrar", "Uso"],
          rows: [
            ["Comparar categorías", "Barras o columnas"],
            ["Cambio en el tiempo", "Líneas"],
            ["Partes de un total, 3 o 4", "Circular"],
            ["Muchas partes", "Barras ordenadas"],
          ],
        },
      },
      {
        title: "Barras ordenadas se leen solas",
        diagram: {
          kind: "barras",
          items: [
            { label: "Comida", value: 273000 },
            { label: "Servicios", value: 184000 },
            { label: "Transporte", value: 97000 },
          ],
          unit: "pesos",
        },
        note: "De mayor a menor, sin leyenda y con el valor escrito.",
      },
      {
        title: "No incluyas el total",
        diagram: {
          kind: "barras",
          items: [
            { label: "Total", value: 554000 },
            { label: "Comida", value: 273000 },
            { label: "Servicios", value: 184000 },
            { label: "Transporte", value: 97000 },
          ],
        },
        note: "La barra del total aplasta a las demás y no se compara con ellas.",
      },
      {
        title: "El título es la conclusión",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Describe", items: ['"Gastos por categoría"'] },
            { title: "Concluye", items: ['"La comida se llevó la mitad del gasto"'] },
          ],
        },
      },
      {
        title: "Quita antes de agregar",
        points: [
          "Efecto 3D.",
          "Leyenda con una sola serie.",
          "Cuadrícula oscura.",
          "Decimales que nadie necesita.",
        ],
      },
      {
        title: "El eje empieza en cero",
        diagram: {
          kind: "tabla",
          headers: ["Eje desde", "92,5 y 95 parecen"],
          rows: [
            ["0", "Casi iguales, como son"],
            ["90", "El segundo, el doble"],
          ],
        },
        note: "Excel puede elegir otro mínimo sin avisar. Revísalo.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una pregunta, un gráfico.",
          "Título con la conclusión.",
          "Barras desde cero, ordenadas y limpias.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: control con resumen mensual",
      instructions: `Entrega tu control de gastos, o un inventario si lo prefieres, con:

- Tabla de datos con formato, listas desplegables y al menos 40 registros.
- Resumen con totales por categoría, presupuesto y estado.
- Una tabla dinámica por mes.
- Dos gráficos: uno compara categorías y otro muestra el cambio en el tiempo. Ambos con título que concluya y eje honesto.
- Una nota de cinco líneas con lo que descubriste y una decisión que tomarías.

Muéstrale cada gráfico a alguien durante cinco segundos y pregúntale qué entendió. Corrige si no coincide con tu título.`,
    },
    questions: [
      opcion(
        "Quieres mostrar cómo cambió el gasto de enero a diciembre. ¿Qué gráfico usas?",
        "Líneas",
        ["Circular", "Circular 3D", "Barras sin orden"],
        "La línea conecta los meses y muestra la tendencia.",
      ),
      opcion(
        "¿Cuál es el mejor título?",
        "Las ventas cayeron 20 % en junio",
        ["Gráfico 1", "Ventas", "Datos del año"],
        "Da la conclusión sin obligar a descubrirla.",
      ),
      opcion(
        "Una barra enorme aplasta a las demás. ¿Qué error es común?",
        "Incluir la fila del total en la selección",
        ["Usar un solo color", "Poner el título arriba", "Ordenar de mayor a menor"],
        "El total no es una categoría y no se compara con sus partes.",
      ),
      opcion(
        "Un gráfico de columnas empieza en 90. ¿Qué efecto tiene?",
        "Exagera las diferencias",
        ["Las oculta", "Ninguno", "Mejora la precisión"],
        "La altura deja de ser proporcional a la cantidad.",
      ),
      vf(
        "Un gráfico circular con doce porciones es la mejor forma de comparar doce categorías.",
        false,
        "Es muy difícil comparar tantos ángulos. Las barras ordenadas funcionan mejor.",
      ),
    ],
    resources: [
      [
        "Microsoft: crear un gráfico de principio a fin",
        "https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-de-principio-a-fin-0baf399e-dd61-4e18-8a73-b3fd5d5680c2",
      ],
    ],
  }),
};

export default content;
