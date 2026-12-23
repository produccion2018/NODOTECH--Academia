import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué es un dato y qué puede responder": clase({
    description:
      "Reconoces tipos de datos, distingues observación de conclusión y planteas preguntas que se pueden responder.",
    durationMinutes: 35,
    objectives: [
      "Diferenciar dato, información y decisión",
      "Identificar tipos de variables",
      "Evaluar la calidad de un conjunto de datos",
    ],
    topics: ["Dato e información", "Tipos de variables", "Calidad", "Preguntas"],
    concepts: [
      ["Dato", "Registro de un hecho: un valor, con su fecha, lugar y unidad."],
      ["Variable", "Característica que puede cambiar entre registros, como edad o ciudad."],
      ["Variable categórica", "La que clasifica en grupos, como barrio o tipo de pago."],
      ["Metadato", "Información que describe los datos: quién, cuándo y cómo se recogieron."],
    ],
    theory: `"38." ¿Es bueno o malo? Si es la temperatura de un bebé, preocupa. Si es la talla de un zapato, no. Un dato sin contexto es solo un número.

## El camino

Un **dato** registra: "12 panes, 7 a. m., martes". La **información** lo organiza: "los martes se venden 30 % menos". La **decisión** lo usa: hornear menos. Analizar es recorrer ese camino sin saltarse pasos.

## Tipos

- **Numéricas**: cantidad de hijos, peso, precio. Se pueden promediar.
- **Categóricas**: ciudad, forma de pago. Se cuentan.
- **Ordinales**: bajo, medio, alto. Tienen orden, pero la distancia no es exacta.
- **Fechas**: permiten ver cambios.

Un número no siempre es cantidad. El código postal, la cédula o la talla de un código no se suman: promediar cédulas da un resultado perfecto y absurdo.

## ¿Son confiables?

Revisa si están **completos**, son **exactos**, recientes, coherentes y sin duplicados. Pregunta quién los recogió y para qué: una encuesta por internet deja por fuera a quien no tiene internet.

Guarda los **metadatos** en una hoja aparte: qué significa cada columna, unidad, fuente y fecha.

## Buenas preguntas

"¿Cómo van las ventas?" es vaga. "¿Qué productos vendieron menos en noviembre que en octubre, por sede?" indica qué buscar, dónde y cuándo.

## Personas detrás

Muchas filas son personas. Recoge lo necesario, protege la identidad y pregúntate si aceptarías ese uso con tus propios datos.`,
    example: `LIBRETA DE LA PANADERÍA (ficticia)

"mar 12 panes 7am, mié 15, jue ?, vie 20 y pico"

COMO TABLA
fecha        hora    producto       cantidad   nota
2026-11-03   07:00   pan de queso        12
2026-11-04   07:00   pan de queso        15
2026-11-05   07:00   pan de queso              sin registro
2026-11-06   07:00   pan de queso        20    aproximado

QUÉ CAMBIÓ      fecha completa, unidad clara, el vacío NO se volvió cero

METADATOS       fuente: libreta de Rosa · unidad: panes vendidos entre 6 y 8 a. m.

PREGUNTA        ¿Cuántos hornear cada día para no botar más de 2?
TODAVÍA NO      con cuatro días no se puede afirmar un patrón semanal`,
    exampleLanguage: "text",
    slidesTitle: "Datos: de la libreta a la decisión",
    slides: [
      {
        title: "38",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Temperatura", items: ["Preocupa"] },
            { title: "Talla", items: ["Normal"] },
            { title: "Sin contexto", items: ["Solo un número"] },
          ],
        },
      },
      {
        title: "El camino",
        diagram: { kind: "flujo", steps: ["Dato", "Información", "Decisión", "Nuevo dato"] },
      },
      {
        title: "Tipos de variables",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ejemplo", "Puedes"],
          rows: [
            ["Numérica", "Precio", "Promediar"],
            ["Categórica", "Barrio", "Contar"],
            ["Ordinal", "Bajo, medio, alto", "Ordenar"],
            ["Fecha", "2026-11-03", "Ver cambios"],
          ],
        },
      },
      {
        title: "Números que no se suman",
        points: ["Cédula.", "Código postal.", "Número de pedido."],
      },
      {
        title: "Vacío no es cero",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Vacío", items: ["No sabemos"] },
            { title: "Cero", items: ["No se vendió nada"] },
          ],
        },
      },
      {
        title: "Afina la pregunta",
        diagram: {
          kind: "flujo",
          steps: ['"¿Cómo van las ventas?"', "¿Qué producto?", "¿Dónde?", "¿Comparado con cuándo?"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Dato con unidad y contexto.",
          "Pregunta quién lo recogió.",
          "Detrás de una fila puede haber una persona.",
        ],
      },
    ],
    activity: {
      title: "De la vida a la tabla",
      instructions: `Elige algo que puedas registrar siete días: gastos, sueño, buses, llamadas.

- Escribe la pregunta y la decisión que tomarías.
- Define columnas, tipos, unidades y qué harás con los vacíos.
- Registra al menos treinta filas.
- Redacta la hoja de metadatos.
- Señala dos problemas de calidad y qué conclusión **no** puedes sacar.

Conserva la tabla: la usarás en las próximas clases. No registres datos de otras personas sin permiso.`,
    },
    questions: [
      opcion(
        "¿Cuál variable NO tiene sentido promediar?",
        "Número de cédula",
        ["Edad", "Precio", "Minutos de espera"],
        "Es un identificador, no una cantidad.",
      ),
      opcion(
        "En una fila falta el valor de ventas. ¿Qué escribes?",
        "Lo dejas vacío y explicas el motivo",
        ["Cero", "El promedio sin aclarar", "Un número cualquiera"],
        "Cero afirmaría que no hubo ventas.",
      ),
      opcion(
        "¿Cuál pregunta se puede responder con datos?",
        "¿Qué sede vendió menos en noviembre que en octubre?",
        ["¿Somos los mejores?", "¿Va todo bien?", "¿Qué sienten las ventas?"],
        "Define medida, lugar y periodo.",
      ),
      opcion(
        "Una encuesta solo circuló por internet. ¿Qué cuidas al concluir?",
        "No generalizar a quienes no tienen acceso",
        ["Nada, internet es de todos", "Sumar las cédulas", "Borrar las respuestas largas"],
        "La forma de recoger datos define a quién representan.",
      ),
      vf(
        '"Bajo, medio, alto" tiene orden, aunque no una distancia exacta.',
        true,
        "Es una variable ordinal.",
      ),
    ],
    resources: [["Datos Abiertos Colombia", "https://www.datos.gov.co/"]],
  }),

  "Limpiar datos en Excel": clase({
    description:
      "Detectas duplicados, espacios, fechas mal leídas y categorías repetidas, y documentas cada cambio.",
    durationMinutes: 45,
    objectives: [
      "Diagnosticar problemas frecuentes",
      "Aplicar funciones de limpieza",
      "Registrar cambios sin perder el original",
    ],
    topics: ["Diagnóstico", "Texto y categorías", "Fechas y números", "Registro"],
    concepts: [
      ["Limpieza de datos", "Corrección de errores e inconsistencias antes de analizar."],
      ["Valor atípico", "Registro muy distinto de los demás, que puede ser error o realidad."],
      ["Duplicado", "Fila que representa el mismo hecho más de una vez."],
      ["Bitácora de limpieza", "Registro de qué cambiaste, por qué y cuántas filas afectó."],
    ],
    theory: `"Cartagena", "cartagena ", "Cartajena" y "CTG". Cuatro grupos en tu tabla dinámica, una sola ciudad. Antes de cualquier fórmula, hay que limpiar.

## Protege el original

Duplica el archivo y no toques la primera copia. Trabaja en columnas nuevas: si te equivocas, puedes volver.

## Diagnostica

Aplica filtros y mira la lista de valores de cada columna: los errores saltan a la vista. Cuenta vacíos. Ordena de menor a mayor para ver extremos. Un número alineado a la izquierda suele ser texto disfrazado.

## Corrige

- \`ESPACIOS()\` quita espacios sobrantes; \`NOMPROPIO()\` y \`MINUSC()\` unifican.
- **Buscar y reemplazar** arregla variantes. Mejor aún, una tabla de equivalencias con \`BUSCARX\`.
- \`VALOR()\` convierte texto en número. Cuidado: \`1.500\` puede ser mil quinientos o uno y medio según la configuración regional.
- Fechas: confirma día y mes. \`03/04\` puede ser marzo o abril.
- **Quitar duplicados**: decide antes qué columnas identifican el hecho. Dos ventas iguales el mismo día pueden ser reales.

## Los atípicos

Una venta de 9.000.000 entre otras de 90.000: ¿cero de más o cliente grande? Investiga. No borres lo que no entiendes ni lo que contradice tu idea.

## Vacíos

Deja, consulta la fuente o excluye explicándolo. Rellenar con el promedio esconde el problema.

## Anota

En la **bitácora** escribe columna, problema, acción y filas afectadas. Dentro de un mes nadie recordará por qué hay 214 filas y no 220.`,
    example: `fila  ciudad         fecha        valor        limpia
2     Cartagena      03/04/2026   90000        Cartagena  2026-04-03   90000
3     cartagena␠     2026-04-03   "85.000"     Cartagena  2026-04-03   85000
4     Cartajena      04-abr       9000000      Cartagena  2026-04-04   ¿?
5     Cartagena      03/04/2026   90000        ¿duplicado de la 2?

FÓRMULAS
  Ciudad    =BUSCARX(MINUSC(ESPACIOS(B2)); equiv[escrito]; equiv[correcto]; "REVISAR")
  Valor     =SI(ESNUMERO(D2); D2; VALOR(SUSTITUIR(D2; "."; "")))

BITÁCORA
  Columna   Problema             Acción                       Filas
  ciudad    4 formas de escribir tabla de equivalencias         31
  valor     texto con punto      convertido a número            12
  valor     9.000.000            confirmado: eran 90.000         1
  todas     posible duplicado    recibos distintos: se queda     1`,
    exampleLanguage: "text",
    slidesTitle: "Limpiar antes de calcular",
    slides: [
      {
        title: "Una ciudad, cuatro nombres",
        diagram: {
          kind: "barras",
          items: [
            { label: "Cartagena", value: 61 },
            { label: "cartagena con espacio", value: 18 },
            { label: "Cartajena", value: 9 },
            { label: "CTG", value: 4 },
          ],
          unit: "filas (ejemplo)",
        },
      },
      {
        title: "Orden seguro",
        diagram: {
          kind: "flujo",
          steps: ["Copia intacta", "Diagnóstico", "Columnas nuevas", "Comprobación", "Bitácora"],
        },
      },
      {
        title: "Funciones de limpieza",
        code: {
          language: "text",
          source: `=ESPACIOS(B2)
=NOMPROPIO(B2)
=SUSTITUIR(D2; "."; "")
=BUSCARX(B2; equiv[escrito]; equiv[correcto]; "REVISAR")`,
        },
      },
      {
        title: "Pistas de que algo anda mal",
        points: [
          "Número a la izquierda.",
          "Fecha que no ordena.",
          "Valor mil veces mayor.",
          "Categoría repetida.",
        ],
      },
      {
        title: "¿Duplicado o dos ventas?",
        diagram: {
          kind: "flujo",
          steps: ["Dos filas iguales", "¿Mismo recibo?", "Sí: quitar una", "No: conservar ambas"],
        },
      },
      {
        title: "Un atípico merece una pregunta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Error", items: ["Un cero de más"] },
            { title: "Realidad", items: ["Un pedido de colegio"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "El original no se toca.",
          "Decide qué identifica cada fila.",
          "Todo cambio queda anotado.",
        ],
      },
    ],
    activity: {
      title: "Rescata una tabla sucia",
      instructions: `Usa tu tabla de la clase anterior o un archivo de datos abiertos con al menos 200 filas.

- Escribe un diagnóstico por columna antes de corregir.
- Limpia texto, fechas y números en columnas nuevas.
- Decide sobre duplicados, vacíos y tres atípicos, con razones.
- Calcula un total antes y después y explica la diferencia.
- Completa la bitácora.

Entrega original, versión limpia y bitácora. Otra persona debe poder repetir tus pasos.`,
    },
    questions: [
      opcion(
        "¿Qué función quita los espacios sobrantes de un texto?",
        "ESPACIOS",
        ["LARGO", "CONTAR", "HOY"],
        "Elimina los del inicio y el final, y deja uno entre palabras.",
      ),
      opcion(
        "Dos filas son idénticas, pero tienen recibos diferentes. ¿Qué haces?",
        "Conservar ambas",
        ["Borrar una siempre", "Borrar ambas", "Sumarlas en una"],
        "Son dos ventas reales.",
      ),
      opcion(
        "Aparece un valor cien veces mayor que el resto. ¿Primer paso?",
        "Investigar si es error o un caso real",
        ["Borrarlo", "Cambiarlo por el promedio", "Ignorar toda la columna"],
        "Solo la fuente puede confirmarlo.",
      ),
      opcion(
        "¿Para qué sirve la bitácora?",
        "Para que se pueda explicar y repetir la limpieza",
        ["Para decorar el archivo", "Para ocultar errores", "Para que pese más"],
        "Registra acciones, razones y filas afectadas.",
      ),
      vf(
        "Se puede limpiar directamente sobre el único archivo original.",
        false,
        "Un error sería irreversible; trabaja sobre una copia.",
      ),
    ],
    resources: [
      [
        "Microsoft: diez maneras de limpiar datos",
        "https://support.microsoft.com/es-es/office/diez-formas-principales-de-limpiar-los-datos-2844b620-677c-47a7-ac3e-c2e157d1db19",
      ],
    ],
  }),

  "Power Query: limpiar una vez, repetir siempre": clase({
    description: "Grabas los pasos de limpieza, unes archivos mensuales y actualizas con un clic.",
    durationMinutes: 45,
    objectives: [
      "Importar y transformar una tabla",
      "Combinar archivos de una carpeta",
      "Diferenciar anexar y combinar consultas",
    ],
    topics: ["Pasos aplicados", "Transformaciones", "Unir archivos", "Actualizar"],
    concepts: [
      [
        "Power Query",
        "Herramienta de Excel y Power BI para conectar y transformar datos paso a paso.",
      ],
      ["Paso aplicado", "Cada transformación guardada en la consulta, en orden."],
      ["Anexar", "Poner filas de una tabla debajo de otra con las mismas columnas."],
      [
        "Anular dinamización",
        "Convertir columnas de meses en filas, con una columna de mes y otra de valor.",
      ],
    ],
    theory: `El primer lunes del mes llegan cinco archivos con los mismos errores. Los limpias dos horas. El mes siguiente, otra vez. Power Query **recuerda los pasos** y los repite.

## Cómo funciona

En la pestaña **Datos** eliges de dónde vienen: un libro, un CSV, una carpeta. Se abre un editor. Cada acción queda en **Pasos aplicados**: puedes renombrarla, corregirla o borrarla. El archivo original no cambia.

## Transformaciones útiles

- Usar la primera fila como encabezado.
- Quitar columnas y filas vacías.
- Recortar espacios, cambiar mayúsculas.
- Definir el **tipo** de cada columna. Para fechas o decimales de otro país usa "Usar configuración regional".
- **Anular dinamización**: convierte \`Ene, Feb, Mar\` en dos columnas, mes y valor. Es la transformación que más tablas rescata.

## Reunir

**Anexar** pone unas filas debajo de otras: enero, febrero, marzo. **Combinar** agrega columnas buscando una clave, como \`BUSCARX\`: ventas con la lista de productos. Con "Desde carpeta" unes todos los archivos que haya allí, incluidos los futuros.

## Actualizar

El mes siguiente guardas el archivo nuevo en la carpeta y presionas **Actualizar todo**. Si alguien cambió \`Valor\` por \`Valor total\`, la consulta fallará con un error. Es bueno: te avisa en lugar de mezclar mal.

## Buenas prácticas

Pon nombre a consultas y pasos. Revisa el conteo de filas al final. No escribas correcciones a mano en la tabla resultante: se pierden al actualizar. Algunas funciones varían entre Windows, Mac y la versión web.`,
    example: `CARPETA  ventas/   enero.csv   febrero.csv   marzo.csv

LLEGA ASÍ
producto     Ene    Feb    Mar
Café          40     35     50
Panela        12     15     11

PASOS APLICADOS
1  Origen: carpeta ventas
2  Encabezados promovidos
3  Espacios recortados en producto
4  Anulada la dinamización: Ene, Feb, Mar
5  Tipos: producto texto, valor número entero

QUEDA ASÍ
producto   mes   valor
Café       Ene      40
Café       Feb      35
Café       Mar      50
Panela     Ene      12      ... 6 filas = 2 productos x 3 meses  ✓`,
    exampleLanguage: "text",
    slidesTitle: "Una limpieza que se repite sola",
    slides: [
      {
        title: "Dos horas cada mes",
        diagram: {
          kind: "barras",
          items: [
            { label: "A mano, por mes", value: 120 },
            { label: "Preparar la consulta, una vez", value: 150 },
            { label: "Actualizar cada mes", value: 5 },
          ],
          unit: "minutos (ejemplo)",
        },
      },
      {
        title: "La receta queda guardada",
        diagram: {
          kind: "flujo",
          steps: ["Origen", "Encabezados", "Espacios", "Dinamización", "Tipos", "Cargar"],
        },
      },
      {
        title: "De ancho a largo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Difícil de analizar", items: ["Producto", "Ene", "Feb", "Mar"] },
            { title: "Listo para analizar", items: ["Producto", "Mes", "Valor"] },
          ],
        },
      },
      {
        title: "¿Anexar o combinar?",
        diagram: {
          kind: "tabla",
          headers: ["Acción", "Agrega", "Ejemplo"],
          rows: [
            ["Anexar", "Filas", "Enero y febrero"],
            ["Combinar", "Columnas", "Ventas y precios"],
          ],
        },
      },
      {
        title: "Llega abril",
        diagram: {
          kind: "flujo",
          steps: ["Guardas abril.csv en la carpeta", "Actualizar todo", "Revisas el conteo"],
        },
      },
      {
        title: "Un error que ayuda",
        points: [
          '"No se encontró la columna Valor."',
          "Alguien cambió el encabezado.",
          "Lo corriges en un solo paso.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Graba la receta, no el resultado.",
          "Datos largos para analizar.",
          "No corrijas a mano la salida.",
        ],
      },
    ],
    activity: {
      title: "Automatiza tu limpieza",
      instructions: `Toma la limpieza de la clase anterior.

- Divide el archivo en tres, simulando meses, y guárdalos en una carpeta.
- Crea una consulta que los una, limpie y defina tipos.
- Si tienes meses en columnas, anula la dinamización.
- Agrega un cuarto archivo y actualiza.
- Cambia un encabezado a propósito, lee el error y resuélvelo.

Entrega la lista de pasos con nombres claros, conteos antes y después, y el tiempo ahorrado. Si no tienes Excel de escritorio, usa Power Query dentro de Power BI Desktop.`,
    },
    questions: [
      opcion(
        "Tienes enero, febrero y marzo con las mismas columnas. ¿Cómo los reúnes?",
        "Anexando las consultas",
        ["Combinándolas por clave", "Copiando a mano cada mes", "Con un gráfico"],
        "Se agregan filas debajo de otras.",
      ),
      opcion(
        "Tu tabla tiene una columna por mes. ¿Qué transformación conviene?",
        "Anular la dinamización de esas columnas",
        ["Borrar los meses", "Sumarlas todas", "Cambiar el color"],
        "Obtienes una columna de mes y otra de valor.",
      ),
      opcion(
        "Corriges un valor directamente en la tabla de salida. ¿Qué pasa al actualizar?",
        "Se pierde el cambio",
        ["Se guarda para siempre", "Cambia el archivo original", "Se envía por correo"],
        "La salida se vuelve a construir con los pasos.",
      ),
      opcion(
        "¿Qué guarda Power Query?",
        "La secuencia de transformaciones",
        ["Una foto de la pantalla", "Tus contraseñas en la tabla", "Solo el resultado final"],
        "Por eso puede repetirlas con datos nuevos.",
      ),
      vf(
        "Power Query transforma los datos sin modificar el archivo de origen.",
        true,
        "Lee la fuente y carga el resultado aparte.",
      ),
    ],
    resources: [
      [
        "Microsoft: acerca de Power Query en Excel",
        "https://support.microsoft.com/es-es/office/acerca-de-power-query-en-excel-7104fbee-9e62-4cb9-a02e-5bfb1a6c536a",
      ],
    ],
  }),

  "Modelo y medidas en Power BI": clase({
    description:
      "Relacionas tablas en estrella y escribes medidas que responden bien con cualquier filtro.",
    durationMinutes: 50,
    objectives: [
      "Construir un modelo en estrella",
      "Diferenciar columna calculada y medida",
      "Escribir medidas básicas en DAX",
    ],
    topics: ["Modelo en estrella", "Relaciones", "Medidas", "Contexto de filtro"],
    concepts: [
      ["Tabla de hechos", "Tabla con lo que ocurre, una fila por evento, como cada venta."],
      ["Tabla de dimensión", "Tabla que describe: productos, sedes, fechas."],
      ["Medida", "Cálculo en DAX que se evalúa según los filtros del informe."],
      ["Contexto de filtro", "Conjunto de filtros activos cuando se calcula una medida."],
    ],
    theory: `Tu primer tablero salió bien con una tabla gigante. Luego agregaste metas, sedes y otro año, y los totales dejaron de cuadrar. El problema casi nunca es el gráfico; es el **modelo**.

## La estrella

En el centro, los **hechos**: una fila por venta, con fecha, producto, sede, cantidad y valor. Alrededor, las **dimensiones**: Producto, Sede, Calendario. Cada una con una clave única. La relación va de uno a muchos: un producto, muchas ventas. Los filtros viajan de la dimensión hacia los hechos.

Usa una tabla **Calendario** con todos los días, sin huecos. La necesitas para comparar periodos.

## Columna o medida

Una **columna calculada** da un valor por fila y se guarda: \`rango de edad\`. Una **medida** se calcula al momento según lo que se esté mirando: total de ventas. Regla práctica: si vas a sumar, promediar o dividir en un gráfico, medida.

## DAX inicial

\`Ventas = SUM(Ventas[valor])\` responde distinto en cada celda porque cambia el **contexto de filtro**: Bogotá, marzo, café. \`CALCULATE\` modifica ese contexto. \`DIVIDE\` evita errores al dividir por cero.

## El promedio tramposo

Si una sede vende 10 con margen de 50 % y otra 1.000 con 10 %, el margen total no es 30 %. Divide totales, no promedies porcentajes.

## Comprueba

Pon la medida en una tabla sencilla y compárala con un cálculo a mano de tres filas. Dale formato y un nombre entendible. Un tablero bonito con un total equivocado es peor que no tener tablero.`,
    example: `MODELO
  Calendario (fecha) ──1:*── Ventas ──*:1── Producto (id_producto)
                               │
                               *:1
                             Sede (id_sede)

MEDIDAS (DAX)
  Ventas          = SUM ( Ventas[valor] )
  Costo           = SUM ( Ventas[costo] )
  Margen %        = DIVIDE ( [Ventas] - [Costo], [Ventas] )
  Ventas año ant. = CALCULATE ( [Ventas], SAMEPERIODLASTYEAR ( Calendario[fecha] ) )
  Variación %     = DIVIDE ( [Ventas] - [Ventas año ant.], [Ventas año ant.] )

COMPROBACIÓN A MANO
  Sede     Ventas   Costo   Margen
  Norte        10       5     50 %
  Sur       1.000     900     10 %
  Total     1.010     905   10,4 %     (no 30 %)`,
    exampleLanguage: "text",
    slidesTitle: "Power BI por dentro",
    slides: [
      {
        title: "El problema casi nunca es el gráfico",
        diagram: {
          kind: "flujo",
          steps: ["Tabla gigante", "Metas repetidas", "Totales inflados", "Desconfianza"],
        },
      },
      {
        title: "Una estrella",
        diagram: {
          kind: "tabla",
          headers: ["Tabla", "Una fila es"],
          rows: [
            ["Ventas (hechos)", "Una venta"],
            ["Producto", "Un producto"],
            ["Sede", "Una sede"],
            ["Calendario", "Un día"],
          ],
        },
      },
      {
        title: "¿Columna o medida?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Columna", items: ["Un valor por fila", "Se guarda", "Rango de edad"] },
            { title: "Medida", items: ["Cambia con el filtro", "Total de ventas"] },
          ],
        },
      },
      {
        title: "Primeras medidas",
        code: {
          language: "text",
          source: `Ventas = SUM ( Ventas[valor] )
Margen % =
DIVIDE ( [Ventas] - [Costo], [Ventas] )`,
        },
      },
      {
        title: "El mismo cálculo, otra respuesta",
        diagram: {
          kind: "flujo",
          steps: [
            "Ventas",
            "Filtro: Bogotá",
            "Filtro: marzo",
            "Filtro: café",
            "Un número distinto",
          ],
        },
      },
      {
        title: "No promedies porcentajes",
        diagram: {
          kind: "barras",
          items: [
            { label: "Norte", value: 50 },
            { label: "Sur", value: 10 },
            { label: "Total correcto", value: 10.4 },
          ],
          unit: "% de margen",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Hechos al centro, dimensiones alrededor.",
          "Para sumar o dividir, medida.",
          "Comprueba a mano antes de publicar.",
        ],
      },
    ],
    activity: {
      title: "Reconstruye tu tablero",
      instructions: `Toma el tablero de la clase anterior.

- Separa hechos y al menos dos dimensiones, y crea una tabla Calendario.
- Relaciona y verifica el sentido uno a muchos.
- Escribe cinco medidas: total, conteo, promedio por venta, porcentaje y comparación con el periodo anterior.
- Comprueba dos con una tabla pequeña y calculadora.
- Encuentra un caso donde promediar porcentajes engañe.

Entrega imagen del modelo, medidas y comprobaciones.`,
    },
    questions: [
      opcion(
        "¿Qué contiene una tabla de hechos?",
        "Una fila por cada evento, como una venta",
        ["La lista de colores", "Solo los nombres de sedes", "Los gráficos"],
        "Registra lo que ocurre y se conecta con dimensiones.",
      ),
      opcion(
        "Necesitas el margen total de cuatro sedes. ¿Qué haces?",
        "Dividir el margen total entre las ventas totales",
        ["Promediar los cuatro porcentajes", "Tomar el mayor", "Sumar los porcentajes"],
        "Cada sede pesa según sus ventas.",
      ),
      opcion(
        "¿Cuál es una medida?",
        "Total de ventas que cambia con el filtro",
        ["El nombre del producto", "La fecha de cada fila", "El identificador de la sede"],
        "Se evalúa en el contexto de cada visual.",
      ),
      opcion(
        "¿Para qué usar DIVIDE en lugar de `/`?",
        "Maneja la división por cero",
        ["Es más colorido", "Ordena la tabla", "Crea relaciones"],
        "Devuelve vacío u otro valor en vez de un error.",
      ),
      vf(
        "Una tabla de calendario debe incluir todos los días, aunque no haya ventas.",
        true,
        "Los huecos dañan las comparaciones entre periodos.",
      ),
    ],
    resources: [
      [
        "Microsoft: esquema de estrella en Power BI",
        "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema",
      ],
    ],
  }),

  "Diseñar un dashboard que se use": clase({
    description:
      "Diseñas un tablero a partir de decisiones, con jerarquía, contexto y pocas visualizaciones.",
    durationMinutes: 45,
    objectives: [
      "Definir usuario, frecuencia y decisión",
      "Ordenar la información por importancia",
      "Evaluar el tablero con personas",
    ],
    topics: ["Decisiones", "Jerarquía", "Contexto", "Prueba"],
    concepts: [
      ["Dashboard", "Pantalla que reúne indicadores para seguir una situación y actuar."],
      ["Tablero operativo", "El que se revisa a diario para resolver lo inmediato."],
      ["Tablero estratégico", "El que se revisa cada mes para ver el rumbo."],
      ["Umbral", "Valor a partir del cual hay que actuar."],
    ],
    theory: `Muchos tableros mueren jóvenes. El día de la presentación todos aplauden; un mes después nadie entra. Tenían veinte gráficos y ninguna respuesta a "¿y hoy qué hago?".

## Antes de abrir Power BI

Pregunta a quien lo usará: ¿qué decides?, ¿cada cuánto?, ¿qué te haría actuar? Una jefa de bodega necesita saber **ahora** qué producto se agota. La gerencia, si el **trimestre** va bien. Son dos tableros.

## Lo primero, primero

Leemos desde arriba a la izquierda. Pon allí el indicador principal, grande. Después la explicación: evolución y desglose. El detalle, al final o en otra página. Entre cinco y siete visuales suelen bastar.

## Un número solo no dice nada

"Ventas: 48 millones." ¿Es bueno? Agrega **contexto**: meta, periodo anterior, tendencia. Define **umbrales** con quien decide y muestra la acción: "menos de 3 días de inventario: pedir hoy".

Usa color solo para señalar. Si todo es rojo, nada lo es. Acompáñalo con texto o icono para quien no distingue colores.

## Confianza

Muestra la fecha de actualización, la fuente y cómo se calcula cada indicador. Un número que cambia sin explicación mata la confianza. Aplica permisos: no todos deben ver salarios o datos personales.

## Pruébalo

Da una tarea a tres usuarios: "¿Qué sede necesita ayuda?". Si tardan más de unos segundos en encontrarla, cambia el orden. Vuelve al mes y elimina lo que nadie mira. Quitar también es diseñar.`,
    example: `TABLERO: inventario diario de una droguería (ficticia)
Usuaria: Paula, bodega. Cada mañana, 5 minutos. Decide qué pedir.

┌───────────────────────────────────────────────┐
│ 4 productos se agotan antes de 3 días          │  ← lo primero
├───────────────────────┬───────────────────────┤
│ Producto   días  pedir │ Días de inventario,   │
│ Suero        1    60   │ últimas 4 semanas     │
│ Alcohol      2    40   │ (línea y mínimo de 3) │
│ Gasas        2    25   │                       │
│ Jabón        2    30   │                       │
├───────────────────────┴───────────────────────┤
│ Actualizado hoy 6:10 a. m. · Fuente: caja      │
│ Días = existencias / venta diaria de 14 días   │
└───────────────────────────────────────────────┘

PRUEBA   "¿Qué pides primero?"   v1: 48 s, 1 de 3 acertó  ·  v2: 5 s, 3 de 3`,
    exampleLanguage: "text",
    slidesTitle: "Un tablero para decidir",
    slides: [
      {
        title: "Aplausos el lunes, olvido en un mes",
        diagram: { kind: "flujo", steps: ["20 gráficos", "Ninguna decisión", "Nadie entra"] },
      },
      {
        title: "Tres preguntas antes de diseñar",
        points: ["¿Qué decides?", "¿Cada cuánto?", "¿Qué te haría actuar?"],
      },
      {
        title: "Dos personas, dos tableros",
        diagram: {
          kind: "tabla",
          headers: ["Aspecto", "Bodega", "Gerencia"],
          rows: [
            ["Frecuencia", "Diaria", "Mensual"],
            ["Pregunta", "¿Qué se agota?", "¿Vamos bien?"],
            ["Detalle", "Producto", "Tendencia"],
          ],
        },
      },
      {
        title: "Orden de lectura",
        diagram: {
          kind: "flujo",
          steps: ["Indicador principal", "Por qué cambió", "Dónde", "Detalle"],
        },
      },
      {
        title: "Dale contexto al número",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solo", items: ["48 millones"] },
            {
              title: "Con contexto",
              items: ["48 de 60 millones", "9 % menos que en octubre", "Quedan 6 días"],
            },
          ],
        },
      },
      {
        title: "Menos es más rápido",
        diagram: {
          kind: "barras",
          items: [
            { label: "Versión 1, 14 visuales", value: 48 },
            { label: "Versión 2, 3 visuales", value: 5 },
          ],
          unit: "segundos para responder (ejemplo)",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Diseña desde la decisión.",
          "Meta y tendencia junto al número.",
          "Prueba, y quita lo que no se usa.",
        ],
      },
    ],
    activity: {
      title: "Tablero para alguien real",
      instructions: `Entrevista a una persona que tome una decisión repetida.

- Escribe usuario, frecuencia, decisión y umbral.
- Dibuja dos versiones en papel antes de abrir la herramienta.
- Construye la mejor con máximo siete visuales, fuente y fecha.
- Prueba con tres personas una tarea cronometrada.
- Corrige y repite.

Entrega bocetos, tablero, tiempos y qué eliminaste. Usa datos ficticios si los reales son confidenciales.`,
    },
    questions: [
      opcion(
        "¿Qué defines primero al diseñar un tablero?",
        "La decisión que ayudará a tomar",
        ["Los colores", "El número de gráficos", "El fondo"],
        "Todo lo demás depende de esa decisión.",
      ),
      opcion(
        'Un tablero muestra "Ventas: 48 millones". ¿Qué falta?',
        "Una meta o comparación",
        ["Un logo más grande", "Tres dimensiones", "Más decimales"],
        "Sin contexto no se sabe si hay que actuar.",
      ),
      opcion(
        "¿Dónde va el indicador más importante?",
        "Arriba a la izquierda y destacado",
        ["Al final de la página", "En una pestaña oculta", "En el pie de página"],
        "Es donde suele comenzar la lectura.",
      ),
      opcion(
        "Nadie ha mirado cuatro gráficos en dos meses. ¿Qué haces?",
        "Quitarlos o preguntar si hacen falta",
        ["Agregar cuatro más", "Ponerlos en rojo", "Hacerlos girar"],
        "Simplificar acelera las decisiones.",
      ),
      vf(
        "Un solo tablero sirve igual para la bodega y para la gerencia.",
        false,
        "Tienen preguntas, ritmos y detalles diferentes.",
      ),
    ],
    resources: [
      [
        "Microsoft: sugerencias para diseñar un panel en Power BI",
        "https://learn.microsoft.com/es-es/power-bi/create-reports/service-dashboards-design-tips",
      ],
    ],
  }),

  "Analizar sin engañarse": clase({
    description:
      "Comparas grupos con justicia, reconoces azar y sesgos, y evitas confundir relación con causa.",
    durationMinutes: 50,
    objectives: [
      "Elegir medidas de resumen adecuadas",
      "Detectar comparaciones injustas",
      "Diferenciar correlación y causa",
    ],
    topics: ["Media y mediana", "Comparaciones", "Correlación", "Sesgos"],
    concepts: [
      ["Mediana", "Valor del centro cuando ordenas los datos."],
      ["Correlación", "Relación en la que dos variables cambian juntas."],
      ["Variable de confusión", "Factor que influye en ambas y crea una relación engañosa."],
      ["Sesgo de confirmación", "Tendencia a buscar solo lo que apoya nuestra idea."],
    ],
    theory: `En una oficina hay nueve personas que ganan 2 millones y una que gana 40. El promedio es 5,8 millones. Nadie gana eso. No es mentira, pero engaña.

## Resumir bien

Usa la **mediana** cuando haya extremos: ingresos, precios de vivienda, tiempos de espera. Muestra también cuánto varían los datos. Dos buses que tardan 30 minutos en promedio son distintos si uno tarda entre 28 y 32 y el otro entre 10 y 70.

## Comparar con justicia

"La sede Norte tiene más quejas." ¿También tiene cinco veces más clientes? Usa **tasas**: quejas por cada mil. Compara periodos iguales: diciembre contra diciembre, no contra enero.

A veces el total cambia al separar grupos. Un método puede ganar en cada grupo y perder en el conjunto porque atendió más casos difíciles. Se llama **paradoja de Simpson**: desagrega antes de concluir.

## Juntos no es causa

Venden más helado y hay más ahogados. El helado no ahoga: hace calor. Antes de hablar de causa pregunta si existe una **variable de confusión**, si es al revés o si es casualidad. Para acercarte a la causa necesitas un experimento o un diseño muy cuidadoso.

## Pocos datos, mucho ruido

Con diez clientes, una sola persona mueve el resultado 10 %. Di siempre cuántos casos tienes.

## Tu propia mente

Escribe la pregunta y el criterio **antes** de mirar. Si pruebas veinte cortes, alguno saldrá llamativo por azar. Busca a alguien que intente demostrar que estás equivocado.`,
    example: `¿QUÉ TÉCNICO RESUELVE MEJOR?   (datos ficticios)

                 Casos fáciles        Casos difíciles       TOTAL
  Alba            19 de 20  (95 %)     48 de 80  (60 %)     67 de 100  (67 %)
  Beto            72 de 80  (90 %)     10 de 20  (50 %)     82 de 100  (82 %)

  Mirando el total      gana Beto
  Mirando cada grupo    Alba gana en fáciles Y en difíciles

  ¿Por qué?   Alba recibió 80 casos difíciles; Beto, 20.
  Conclusión  comparar por tipo de caso. El total castiga a quien toma lo difícil.

MEDIA Y MEDIANA
  9 personas x 2 millones + 1 x 40 millones
  Media    58 / 10 = 5,8 millones
  Mediana  2 millones`,
    exampleLanguage: "text",
    slidesTitle: "Las trampas del análisis",
    slides: [
      {
        title: "Un promedio que nadie gana",
        diagram: {
          kind: "barras",
          items: [
            { label: "Mediana", value: 2 },
            { label: "Media", value: 5.8 },
            { label: "Salario mayor", value: 40 },
          ],
          unit: "millones (ejemplo)",
        },
      },
      {
        title: "Más quejas o más clientes",
        diagram: {
          kind: "tabla",
          headers: ["Sede", "Quejas", "Clientes", "Por cada 1.000"],
          rows: [
            ["Norte", "50", "10.000", "5"],
            ["Sur", "20", "2.000", "10"],
          ],
        },
      },
      {
        title: "La paradoja",
        diagram: {
          kind: "tabla",
          headers: ["Técnico", "Fáciles", "Difíciles", "Total"],
          rows: [
            ["Alba", "95 %", "60 %", "67 %"],
            ["Beto", "90 %", "50 %", "82 %"],
          ],
        },
        note: "Alba atendió 80 casos difíciles; Beto, 20.",
      },
      {
        title: "Helados y ahogados",
        diagram: { kind: "flujo", steps: ["Hace calor", "Más helados", "Y más gente en el agua"] },
        note: "El calor influye en ambos.",
      },
      {
        title: 'Antes de decir "porque"',
        points: [
          "¿Hay un tercer factor?",
          "¿Será al revés?",
          "¿Pudo ser casualidad?",
          "¿Cuántos casos tengo?",
        ],
      },
      {
        title: "Cuídate de ti",
        diagram: {
          kind: "flujo",
          steps: [
            "Escribe el criterio",
            "Mira los datos",
            "Busca lo que te contradice",
            "Concluye",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Mediana si hay extremos.",
          "Tasas para comparar grupos.",
          "Relación no es causa.",
        ],
      },
    ],
    activity: {
      title: "Detective de conclusiones",
      instructions: `Reúne cuatro titulares con cifras de prensa, publicidad o tu trabajo.

- Para cada uno pregunta: ¿cuántos casos?, ¿comparado con qué?, ¿tasa o total?, ¿causa o relación?
- Reescribe la frase con honestidad.
- Con un conjunto de datos propio, calcula media y mediana y explica cuál usarías.
- Compara dos grupos con totales y con tasas.
- Pide a alguien que critique tu conclusión y responde.

Entrega los titulares corregidos y la crítica que más te hizo cambiar.`,
    },
    questions: [
      opcion(
        "Los precios de vivienda incluyen dos mansiones. ¿Qué medida resume mejor lo típico?",
        "La mediana",
        ["La media", "El máximo", "La suma"],
        "Los extremos casi no la afectan.",
      ),
      opcion(
        "La sede A tiene 30 fallas en 6.000 pedidos y la B, 20 en 2.000. ¿Cuál falla más en proporción?",
        "La B",
        ["La A", "Son iguales", "Falta el color"],
        "A tiene 5 por cada mil; B, 10 por cada mil.",
      ),
      opcion(
        "Los colegios con más computadores tienen mejores notas. ¿Qué puedes afirmar?",
        "Que están relacionados; la causa no está probada",
        [
          "Que el computador causa las notas",
          "Que las notas causan computadores",
          "Que no hay relación",
        ],
        "Los ingresos u otros factores podrían influir en ambos.",
      ),
      opcion(
        "Pruebas veinte comparaciones y una sale llamativa. ¿Qué cuidas?",
        "Que puede ser azar y conviene comprobarla con datos nuevos",
        ["Publicarla enseguida", "Ocultar las otras diecinueve", "Cambiar la pregunta"],
        "Con muchos intentos, algo resalta por casualidad.",
      ),
      vf(
        "Un grupo puede ganar en cada categoría y perder en el total.",
        true,
        "Es la paradoja de Simpson y depende del tamaño de cada grupo.",
      ),
    ],
    resources: [
      [
        "Khan Academy: estadística y probabilidad",
        "https://es.khanacademy.org/math/statistics-probability",
      ],
    ],
  }),

  "Del análisis a la recomendación": clase({
    description:
      "Conviertes hallazgos en una recomendación con evidencia, incertidumbre y próximos pasos, y cierras la carrera con tu proyecto.",
    durationMinutes: 45,
    objectives: [
      "Escribir un informe que empiece por la conclusión",
      "Comunicar límites sin perder claridad",
      "Presentar el proyecto final",
    ],
    topics: ["Informe de análisis", "Incertidumbre", "Objeciones", "Proyecto final"],
    concepts: [
      ["Hallazgo", "Lo que muestran los datos, sin interpretar de más."],
      ["Recomendación", "Acción concreta que propones a partir de los hallazgos."],
      ["Supuesto", "Algo que das por cierto y que, si cambia, cambia la conclusión."],
      ["Análisis reproducible", "Trabajo que otra persona puede repetir y obtener lo mismo."],
    ],
    theory: `"Se observa una variación negativa del 12 % en el segmento." Silencio en la sala. "Perdimos 40 clientes porque el envío tarda ocho días. Propongo probar otra ruta en marzo." Ahora hay conversación.

## Empieza por el final

Quien decide quiere saber: ¿qué pasa?, ¿por qué crees eso?, ¿qué hago? Pon la **recomendación** primero y la evidencia después. El recorrido de tu análisis, con sus callejones sin salida, va en un anexo.

## El informe, sección por sección

Un informe de análisis cabe en pocas páginas si cada parte responde una sola pregunta:

- **Título y fecha**: ¿de qué trata y hasta qué día llegan los datos? "Clientes perdidos en Soacha, agosto a enero".
- **Resumen**: ¿qué debo saber si leo solo cinco líneas?
- **Pregunta y datos**: ¿qué se quería averiguar, con qué fuente, cuántos registros y qué se excluyó?
- **Hallazgos**: ¿qué se encontró? Uno por párrafo, con un gráfico o una tabla que lo muestre.
- **Límites**: ¿qué no se puede afirmar?
- **Recomendación y siguiente paso**: ¿quién hace qué y cuándo se revisa?
- **Anexo**: consultas, limpieza y tablas completas.

Escribe el resumen al final, aunque vaya al comienzo. Pon a cada gráfico un título que diga la conclusión, no "Gráfico 3". Si el informe se repite cada mes, conserva el mismo orden: quien lo lee encontrará el cambio y no tendrá que buscarlo.

## Separa

- **Hallazgo**: "El 60 % de quienes se fueron esperó más de una semana".
- **Interpretación**: "la demora parece influir".
- **Recomendación**: "probar la ruta B en Soacha durante marzo".

Mezclarlos hace pasar una opinión por un hecho.

## Di qué tan seguro estás

"Es bastante probable, con datos de seis meses. No sabemos qué pasó con quienes compraron en tienda." La incertidumbre explicada **aumenta** la confianza. Señala el supuesto que más cambiaría la conclusión.

## Anticipa

¿Cuánto cuesta?, ¿y si no funciona?, ¿por qué no hacer nada? Lleva una respuesta breve a cada una. Propón una prueba pequeña con fecha y criterio: es más fácil aprobar un mes que un cambio total.

## Que se pueda repetir

Entrega archivo original, pasos de limpieza, consultas, medidas y fecha. Si alguien no llega al mismo número, tu análisis todavía no termina.

## Con ética

No escondas el dato que incomoda. No señales a personas identificables. Y pregúntate quién puede salir perjudicado por la recomendación y si tuvo voz.`,
    example: `UNA PÁGINA PARA DECIDIR   (tienda en línea ficticia)

RECOMENDACIÓN
  Probar la ruta B en Soacha del 1 al 31 de marzo. Costo adicional: $600.000.

POR QUÉ
  1  En seis meses se fueron 40 clientes frecuentes de Soacha.
  2  24 de 40 (60 %) esperaron más de 7 días su último pedido.
     Entre quienes siguen comprando, 18 de 120 (15 %).
  3  La ruta B entregó en 3 días en 28 de 30 pedidos de ensayo.

QUÉ TAN SEGURO
  Relación clara; causa no demostrada. No sabemos si también subieron precios rivales.

SI FUNCIONA    menos de 5 clientes perdidos en marzo y abril → ampliar
SI NO          volver a la ruta A y entrevistar a 10 personas

ANEXO          datos, limpieza, consultas SQL y medidas · actualizado 12/02/2027`,
    exampleLanguage: "text",
    slidesTitle: "Que tu análisis cambie algo",
    slides: [
      {
        title: "Dos maneras de decirlo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Se olvida", items: ['"Variación negativa del 12 %"'] },
            {
              title: "Se decide",
              items: ['"Perdimos 40 clientes por la demora. Probemos otra ruta"'],
            },
          ],
        },
      },
      {
        title: "Empieza por el final",
        diagram: {
          kind: "flujo",
          steps: ["Qué propongo", "Por qué", "Qué tan seguro", "Cómo lo probamos"],
        },
      },
      {
        title: "Las partes del informe",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Pregunta que responde"],
          rows: [
            ["Resumen", "¿Qué debo saber en cinco líneas?"],
            ["Pregunta y datos", "¿Qué se buscaba y con qué fuente?"],
            ["Hallazgos", "¿Qué se encontró?"],
            ["Límites", "¿Qué no se puede afirmar?"],
            ["Recomendación", "¿Quién hace qué y cuándo?"],
            ["Anexo", "¿Cómo se puede repetir?"],
          ],
        },
        note: "El resumen se lee primero y se escribe al final.",
      },
      {
        title: "No los mezcles",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Frase"],
          rows: [
            ["Hallazgo", "60 % esperó más de 7 días"],
            ["Interpretación", "La demora parece influir"],
            ["Recomendación", "Probar la ruta B en marzo"],
          ],
        },
      },
      {
        title: "La evidencia en una imagen",
        diagram: {
          kind: "barras",
          items: [
            { label: "Se fueron", value: 60 },
            { label: "Se quedaron", value: 15 },
          ],
          unit: "% que esperó más de 7 días (ejemplo)",
        },
      },
      {
        title: "Tres preguntas que llegarán",
        points: ["¿Cuánto cuesta?", "¿Y si no funciona?", "¿Qué pasa si no hacemos nada?"],
      },
      {
        title: "Que otro llegue al mismo número",
        diagram: {
          kind: "flujo",
          steps: ["Original", "Limpieza", "Consultas", "Medidas", "Resultado"],
        },
      },
      {
        title: "Tu proyecto final",
        points: [
          "Una pregunta que le importe a alguien.",
          "Datos limpios y documentados.",
          "Una recomendación que se pueda probar.",
        ],
      },
    ],
    activity: {
      title: "Proyecto final de la carrera",
      instructions: `Responde una pregunta de una organización o un tema público de tu ciudad.

- Consigue datos con permiso o abiertos y documenta la limpieza.
- Haz al menos tres consultas SQL y un modelo con cinco medidas.
- Construye un tablero probado con tres personas.
- Escribe la página para decidir con hallazgos, interpretación, límites y prueba propuesta.
- Presenta en diez minutos y responde preguntas sin leer.

Entrega una carpeta que otra persona pueda repetir. Protege identidades y señala un resultado que contradijo lo que esperabas.`,
    },
    questions: [
      opcion(
        "¿Qué va primero en un informe para quien decide?",
        "La recomendación",
        ["La historia de la base de datos", "Todas las tablas", "La lista de fórmulas"],
        "La evidencia y el método la respaldan después.",
      ),
      opcion(
        '"El 60 % esperó más de 7 días" es…',
        "Un hallazgo",
        ["Una recomendación", "Un supuesto", "Una opinión"],
        "Describe lo que muestran los datos.",
      ),
      opcion(
        "¿Cómo comunicas que no estás totalmente seguro?",
        "Explicando qué falta saber y cuánto cambiaría la conclusión",
        ["Ocultándolo", "Con más decimales", "No presentando nada"],
        "Permite decidir conociendo el riesgo.",
      ),
      opcion(
        "¿Qué hace más fácil aprobar una propuesta incierta?",
        "Una prueba corta con costo y criterio",
        ["Un cambio total inmediato", "Más jerga", "Un gráfico en 3D"],
        "Limita el riesgo y permite aprender.",
      ),
      vf(
        "Si otra persona no obtiene tu resultado con los mismos datos, falta documentar o corregir.",
        true,
        "Un análisis confiable se puede repetir.",
      ),
    ],
    resources: [["Storytelling with Data (en inglés)", "https://www.storytellingwithdata.com/"]],
  }),
  "Variables y tipos de datos": clase({
    description: "Clasificas cada columna de una tabla y sabes qué cálculo y qué gráfico admite.",
    durationMinutes: 35,
    objectives: [
      "Distinguir datos cualitativos y cuantitativos",
      "Reconocer escalas de medida",
      "Escribir un diccionario de datos",
    ],
    topics: [
      "Qué es una variable",
      "Cualitativas y cuantitativas",
      "Escalas",
      "Diccionario de datos",
    ],
    concepts: [
      ["Variable", "Característica que cambia de un caso a otro, como la edad o el barrio."],
      ["Dato cualitativo", "Dato que describe una categoría."],
      ["Dato cuantitativo", "Dato que expresa una cantidad con la que tiene sentido operar."],
      ["Diccionario de datos", "Documento que explica qué significa cada columna y sus valores."],
    ],
    theory: `Un informe decía: "código postal promedio: 130.482". El cálculo está bien hecho y no significa nada. Que algo se escriba con números no lo convierte en cantidad.

## Dos grandes familias

**Cualitativas**: categorías.

- *Nominal*: sin orden. Barrio, medio de pago, código postal, cédula.
- *Ordinal*: con orden, pero sin distancia exacta. "Malo, regular, bueno".

**Cuantitativas**: cantidades.

- *Discreta*: se cuenta. Hijos, pedidos.
- *Continua*: se mide. Peso, tiempo, temperatura.

Las **fechas** son un caso aparte: tienen orden, permiten calcular duraciones y se agrupan por mes o día de la semana.

## La prueba

Pregunta: ¿tiene sentido sumarlo o promediarlo? Con el teléfono, no. Con los pesos vendidos, sí. En una encuesta de 1 a 5 muchas personas promedian; se puede mostrar, pero acompaña con cuántas respuestas hubo en cada opción, porque un 3 puede ser "todos regular" o "la mitad feliz y la mitad furiosa".

## Qué permite cada una

Con categorías: contar, porcentajes y moda; gráfico de barras. Con cantidades: suma, promedio, mediana, mínimo y máximo; histograma o líneas en el tiempo.

## Escríbelo

Un **diccionario de datos** dice nombre de la columna, significado, tipo, unidad, valores permitidos y qué significa vacío. "Tiempo: 45", ¿minutos o segundos? Seis meses después, ni tú lo recordarás. Hazlo al comenzar, no al final.`,
    example: `DICCIONARIO · domicilios.xlsx (datos inventados)

 Columna        Qué es                     Tipo              Unidad / valores       Vacío significa
 id_pedido      Identificador              Nominal (texto)   P-0001…                No permitido
 fecha          Momento del pedido         Fecha y hora      Hora de Colombia       No permitido
 barrio         Barrio de entrega          Nominal           Lista de 24            Recogió en tienda
 satisfaccion   Opinión al recibir         Ordinal           1 malo … 5 excelente   No respondió
 productos      Unidades del pedido        Discreta          1 en adelante          No permitido
 minutos        Desde pedido a entrega     Continua          minutos                No entregado

¿SE PUEDE?
 Promedio de minutos       Sí
 Promedio de id_pedido     No, es un nombre escrito con números
 Satisfacción vacía = 0    No: "no respondió" no es "pésimo"`,
    exampleLanguage: "text",
    slidesTitle: "¿Se puede promediar un barrio?",
    slides: [
      {
        title: "El código postal promedio",
        points: [
          "El cálculo salió bien.",
          "El resultado no significa nada.",
          "Un número puede ser solo un nombre.",
        ],
      },
      {
        title: "El árbol de tipos",
        diagram: {
          kind: "tabla",
          headers: ["Familia", "Tipo", "Ejemplo"],
          rows: [
            ["Cualitativa", "Nominal", "Barrio"],
            ["Cualitativa", "Ordinal", "Malo, regular, bueno"],
            ["Cuantitativa", "Discreta", "Pedidos"],
            ["Cuantitativa", "Continua", "Minutos"],
          ],
        },
      },
      {
        title: "Una pregunta para decidir",
        diagram: {
          kind: "flujo",
          steps: ["¿Tiene sentido promediarlo?", "Sí: cantidad", "No: categoría"],
        },
      },
      {
        title: "Qué puedo hacer",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Con categorías", items: ["Contar", "Porcentaje", "Barras"] },
            { title: "Con cantidades", items: ["Promedio", "Mediana", "Histograma"] },
          ],
        },
      },
      {
        title: "Dos cursos con promedio 3",
        diagram: {
          kind: "tabla",
          headers: ["Opinión", "Curso A", "Curso B"],
          rows: [
            ["1", "0", "10"],
            ["3", "20", "0"],
            ["5", "0", "10"],
          ],
        },
        note: "Mismo promedio, historias opuestas.",
      },
      {
        title: "Vacío no es cero",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "0", items: ["Se midió y dio cero"] },
            { title: "Vacío", items: ["No se sabe o no aplica"] },
          ],
        },
      },
      {
        title: "Tu punto de partida",
        points: ["Clasifica cada columna.", "Anota unidad y vacíos.", "Después calcula."],
      },
    ],
    activity: {
      title: "Diccionario de una tabla real",
      instructions: `Descarga una tabla pequeña de datos abiertos o usa un registro de tu casa o trabajo sin datos personales.

- Haz el diccionario de al menos ocho columnas.
- Escribe dos cálculos con sentido y dos sin sentido, y explica por qué.
- Encuentra una columna cuyo vacío sea ambiguo y propón una regla.
- Pide a otra persona que interprete tres columnas solo con tu diccionario.`,
    },
    questions: [
      opcion(
        "¿Qué tipo de variable es el número de cédula?",
        "Cualitativa nominal",
        ["Cuantitativa continua", "Cuantitativa discreta", "Ordinal"],
        "Identifica a alguien; no expresa cantidad.",
      ),
      opcion(
        '"Primaria, bachillerato, técnico" es una variable…',
        "Ordinal",
        ["Continua", "Discreta", "Sin tipo"],
        "Tiene un orden, pero no una distancia exacta.",
      ),
      opcion(
        "¿Cuál se mide y puede tener decimales?",
        "El tiempo de entrega",
        ["La cantidad de hijos", "El medio de pago", "El barrio"],
        "Es una variable continua.",
      ),
      opcion(
        "Una celda de satisfacción está vacía. ¿Qué haces?",
        'La dejo como "no respondió" y lo informo',
        ["La cambio por 0", "La cambio por 5", "Borro la columna"],
        "Poner cero bajaría el promedio con una opinión que no existe.",
      ),
      vf(
        "Dos grupos pueden tener el mismo promedio y opiniones muy distintas.",
        true,
        "Por eso conviene mirar también la distribución.",
      ),
    ],
    resources: [["Datos abiertos de Colombia", "https://www.datos.gov.co/"]],
  }),

  "Archivos CSV sin sorpresas": clase({
    description: "Abres, revisas y exportas un CSV sin dañar tildes, ceros ni fechas.",
    durationMinutes: 30,
    objectives: [
      "Explicar la estructura de un CSV",
      "Importarlo con el formato correcto",
      "Detectar daños antes de analizar",
    ],
    topics: ["Estructura", "Separador y codificación", "Importar en Excel", "Verificación"],
    concepts: [
      [
        "CSV",
        "Archivo de texto donde cada renglón es un registro y un separador divide las columnas.",
      ],
      ["Separador", "Signo que divide los datos, usualmente coma o punto y coma."],
      ["UTF-8", "Codificación que representa tildes, eñes y otros símbolos."],
      ["Delimitador de texto", "Comillas que protegen un dato que contiene el separador."],
    ],
    theory: `Haces doble clic en \`clientes.csv\`. "Muñoz" aparece como "MuÃ±oz", el teléfono perdió su cero y el código \`3-4\` se volvió 3 de abril. El archivo estaba bien. Lo dañó la forma de abrirlo.

## Qué hay adentro

Un **CSV** es texto. Ábrelo con un editor: verás un renglón por registro. No guarda colores, fórmulas, anchos ni varias hojas. Por eso casi todos los programas lo entienden.

## Tres decisiones

- **Separador**: coma en unos, punto y coma en otros. Donde la coma es decimal, como en Colombia, es frecuente el punto y coma.
- **Codificación**: elige **UTF-8** para conservar tildes.
- **Comillas**: si un dato contiene el separador, va entre comillas: \`"Calle 5, casa 2"\`.

## Importar en vez de abrir

En Excel usa **Datos** y la opción para obtener datos desde texto o CSV. Verás una vista previa para escoger codificación, separador y tipo de cada columna. Declara como **texto** cédulas, teléfonos y códigos: no los vas a sumar y sus ceros importan. Revisa el orden de las fechas: \`03/04/2026\` puede ser marzo o abril.

## Comprobar

Antes de analizar:

- ¿Coincide el número de registros con el original?
- ¿Hay la misma cantidad de columnas en cada renglón?
- ¿El total de una columna numérica es igual?
- ¿Se ven bien las tildes?

Conserva el archivo original sin tocar y trabaja en una copia. Guarda tu trabajo como libro de Excel: si guardas en CSV, pierdes fórmulas y las demás hojas.

Y piensa antes de enviarlo: un CSV no tiene contraseña.`,
    example: `clientes.csv (inventado, UTF-8, separador punto y coma)

codigo;nombre;telefono;direccion;ultima_compra;total
007;Íngrid Muñoz;0300000000;"Calle 5; casa 2";2026-04-03;48500,50
012;Óscar Peña;0311111111;Carrera 9;2026-04-11;120000

AL ABRIR CON DOBLE CLIC          AL IMPORTAR
codigo 7                         codigo 007  (tipo texto)
Ã“scar PeÃ±a                     Óscar Peña  (UTF-8)
"Calle 5" | "casa 2"             Calle 5; casa 2  (comillas respetadas)

CONTROL
Registros: 2 en el original, 2 importados
Suma de total: 168.500,50 en ambos`,
    exampleLanguage: "text",
    slidesTitle: "Texto simple, problemas conocidos",
    slides: [
      {
        title: "El archivo estaba bien",
        diagram: {
          kind: "flujo",
          steps: ["Doble clic", "El programa adivina", "Tildes, ceros y fechas dañadas"],
        },
      },
      {
        title: "Un CSV por dentro",
        code: {
          language: "text",
          source: `codigo;nombre;total
007;Íngrid Muñoz;48500,50`,
        },
      },
      {
        title: "Coma o punto y coma",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Coma separa", items: ["007,Ana,48500.50"] },
            { title: "Punto y coma separa", items: ["007;Ana;48500,50"] },
          ],
        },
      },
      {
        title: '"MuÃ±oz"',
        diagram: {
          kind: "flujo",
          steps: [
            "Guardado en UTF-8",
            "Leído con otra codificación",
            "Símbolos raros",
            "Vuelve a importar con UTF-8",
          ],
        },
      },
      {
        title: "¿Texto o número?",
        diagram: {
          kind: "tabla",
          headers: ["Columna", "Tipo al importar"],
          rows: [
            ["Cédula", "Texto"],
            ["Código 007", "Texto"],
            ["Total", "Número"],
            ["Fecha", "Fecha con orden conocido"],
          ],
        },
      },
      {
        title: "Lo que pierde un CSV",
        points: ["Fórmulas.", "Colores y anchos.", "Las demás hojas."],
      },
      {
        title: "Control de llegada",
        points: [
          "Mismo número de registros.",
          "Misma suma.",
          "Tildes correctas.",
          "Original guardado.",
        ],
      },
    ],
    activity: {
      title: "Rescate de un archivo dañado",
      instructions: `Crea en un editor de texto un CSV de diez registros con tildes, un código que empiece en cero, una dirección con coma y fechas.

- Ábrelo con doble clic y documenta cada daño.
- Impórtalo eligiendo codificación, separador y tipos.
- Haz el control de cuatro puntos y muestra los resultados.
- Exporta otra vez y compara los dos archivos en el editor.`,
    },
    questions: [
      opcion(
        "¿Qué codificación conserva tildes y eñes de forma más compatible?",
        "UTF-8",
        ["PDF", "ZIP", "COP"],
        "Es la opción recomendada para intercambiar textos.",
      ),
      opcion(
        "Una dirección contiene el separador. ¿Cómo se protege?",
        "Con comillas alrededor del dato",
        ["Con un color", "Borrando la dirección", "Con un espacio al final"],
        "Las comillas indican que todo es un solo dato.",
      ),
      opcion(
        "¿Con qué tipo importas el código 007?",
        "Texto",
        ["Número", "Fecha", "Moneda"],
        "Como número perdería los ceros.",
      ),
      opcion(
        "Guardaste como CSV un libro con fórmulas y tres hojas. ¿Qué se conserva?",
        "Solo los valores de una hoja",
        ["Todo", "Las fórmulas", "Los colores"],
        "Es texto simple sin formato ni varias hojas.",
      ),
      vf(
        "Si la cantidad de registros importados es menor, se puede continuar sin revisar.",
        false,
        "Faltan datos y cualquier total sería incorrecto.",
      ),
    ],
    resources: [
      [
        "Microsoft: importar o exportar archivos de texto o CSV",
        "https://support.microsoft.com/es-es/office/importar-o-exportar-archivos-de-texto-txt-o-csv-5250ac4c-663c-47ce-937b-339e391393ba",
      ],
    ],
  }),

  "Python para datos: primeros pasos": clase({
    description:
      "Escribes tus primeras líneas de Python para calcular, repetir y resumir una lista de ventas.",
    durationMinutes: 45,
    objectives: [
      "Usar variables, listas y diccionarios",
      "Recorrer datos con un ciclo",
      "Decidir cuándo conviene Python",
    ],
    topics: [
      "Por qué Python",
      "Variables, listas y diccionarios",
      "Ciclos y condiciones",
      "Funciones",
    ],
    concepts: [
      ["Python", "Lenguaje de programación muy usado para analizar datos."],
      ["Diccionario (Python)", "Colección de parejas clave y valor, útil para agrupar."],
      ["Sangría", "Espacios al inicio de una línea que indican a qué bloque pertenece."],
      ["Cuaderno", "Documento que mezcla código, resultados y texto; por ejemplo, Google Colab."],
    ],
    theory: `Cada lunes copias doce archivos en una hoja, corriges las mismas tildes y sacas el mismo total. Lo haces bien, hasta el lunes en que olvidas uno. **Python** convierte esa rutina en instrucciones que se repiten igual.

## ¿Reemplaza a Excel?

No. Para explorar cien filas, la hoja es más rápida. Python conviene si la tarea se repite, hay muchos archivos, los pasos deben quedar escritos o los datos no caben cómodos en una hoja.

## Empezar sin instalar

Un **cuaderno** como Google Colab funciona en el navegador: escribes en una celda, la ejecutas y ves el resultado debajo. No subas datos personales.

## Lo básico

- **Variable**: \`total = 0\`. Sin \`let\` ni punto y coma.
- **Lista**: \`ventas = [12000, 30000]\`. La primera posición es 0.
- **Diccionario**: \`{"barrio": "Centro", "valor": 12000}\`.
- **Condición**: \`if valor > 20000:\`.
- **Ciclo**: \`for v in ventas:\`.

Los dos puntos abren un bloque y la **sangría** lo define: cuatro espacios. Si no están alineados, aparece \`IndentationError\`.

## Agrupar

El truco que usarás siempre: un diccionario que acumula por categoría. \`totales.get(barrio, 0)\` significa "lo que lleva ese barrio o cero si es nuevo".

## Funciones

\`def\` guarda un cálculo con nombre. Así lo pruebas una vez con datos cuya respuesta conoces y lo usas muchas.

## Leer el error

Empieza por la última línea: \`KeyError: 'barrio'\` dice que esa clave no existe. Suele ser una tilde o una mayúscula.`,
    example: `ventas = [
    {"barrio": "Centro", "valor": 12000},
    {"barrio": "Manga", "valor": 30000},
    {"barrio": "Centro", "valor": 8000},
    {"barrio": "Manga", "valor": None},  # dato faltante
]


def resumir(filas):
    """Devuelve el total por barrio y cuántas filas no tenían valor."""
    totales = {}
    sin_valor = 0
    for fila in filas:
        if fila["valor"] is None:
            sin_valor += 1
            continue
        barrio = fila["barrio"]
        totales[barrio] = totales.get(barrio, 0) + fila["valor"]
    return totales, sin_valor


totales, sin_valor = resumir(ventas)
for barrio, total in sorted(totales.items()):
    print(f"{barrio}: \${total:,}")
print("Filas sin valor:", sin_valor)
# Centro: $20,000
# Manga: $30,000
# Filas sin valor: 1`,
    exampleLanguage: "python",
    slidesTitle: "Cuando la hoja de cálculo se queda corta",
    slides: [
      {
        title: "El lunes de los doce archivos",
        diagram: {
          kind: "flujo",
          steps: ["Copiar", "Corregir", "Sumar", "Repetir", "Olvidar uno"],
        },
      },
      {
        title: "¿Hoja o Python?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Hoja de cálculo", items: ["Pocas filas", "Explorar", "Una sola vez"] },
            { title: "Python", items: ["Muchos archivos", "Se repite", "Pasos escritos"] },
          ],
        },
      },
      {
        title: "Tres formas de guardar",
        code: {
          language: "python",
          source: `total = 0
ventas = [12000, 30000]
fila = {"barrio": "Centro", "valor": 12000}`,
        },
      },
      {
        title: "La sangría manda",
        code: {
          language: "python",
          source: `for v in ventas:
    if v > 20000:
        print("Venta grande:", v)
print("Fin")`,
        },
      },
      {
        title: "Acumular por categoría",
        diagram: {
          kind: "flujo",
          steps: ["Centro 12.000", "Centro: 12.000", "Centro 8.000", "Centro: 20.000"],
        },
      },
      {
        title: "Lee el error desde el final",
        diagram: {
          kind: "tabla",
          headers: ["Mensaje", "Pista"],
          rows: [
            ["IndentationError", "Espacios desalineados"],
            ["KeyError: 'barrio'", "Esa clave no existe"],
            ["TypeError", "Mezclaste texto y número"],
          ],
        },
      },
      {
        title: "Antes de confiar en tu resumen",
        points: [
          "Pruébalo con tres filas y suma a mano.",
          "Cuenta lo que dejaste por fuera.",
          "Escribe qué hace cada función.",
        ],
      },
    ],
    activity: {
      title: "Un resumen que se repite solo",
      instructions: `Escribe en un cuaderno una lista de quince registros propios: gastos, entrenamientos o cosechas. Incluye dos datos faltantes.

- Calcula total y cantidad por categoría con un diccionario.
- Encuentra el registro mayor sin usar una función ya hecha y luego con \`max\`.
- Convierte el cálculo en función y pruébala con tres filas de resultado conocido.
- Provoca un \`KeyError\`, explícalo y corrígelo.`,
    },
    questions: [
      opcion(
        "¿Qué define en Python qué líneas pertenecen a un ciclo?",
        "La sangría",
        ["Las llaves", "El color", "Los paréntesis"],
        "Los espacios al inicio forman el bloque.",
      ),
      opcion("`[5, 9, 2][1]` devuelve…", "9", ["5", "2", "1"], "Las posiciones comienzan en cero."),
      opcion(
        '¿Qué hace `totales.get("Centro", 0)`?',
        "Entrega el valor de Centro o 0 si no existe",
        ["Borra Centro", "Suma cero filas", "Ordena los barrios"],
        "Permite acumular sin fallar la primera vez.",
      ),
      opcion(
        "¿En qué caso conviene Python antes que una hoja?",
        "Una limpieza igual cada semana en muchos archivos",
        ["Sumar cinco números una vez", "Escribir una carta", "Dibujar un logo"],
        "Los pasos quedan escritos y se repiten igual.",
      ),
      vf(
        "Es buena práctica informar cuántas filas se dejaron por fuera del cálculo.",
        true,
        "Quien lee el resultado debe conocer lo que falta.",
      ),
    ],
    resources: [
      ["Tutorial oficial de Python en español", "https://docs.python.org/es/3/tutorial/index.html"],
    ],
  }),

  "Pandas: tablas con código": clase({
    description:
      "Cargas un archivo, revisas su calidad, lo limpias y lo resumes con pandas, dejando cada paso escrito.",
    durationMinutes: 50,
    objectives: [
      "Cargar y revisar una tabla",
      "Filtrar, limpiar y crear columnas",
      "Agrupar y exportar resultados",
    ],
    topics: ["DataFrame", "Revisar", "Limpiar y filtrar", "Agrupar"],
    concepts: [
      ["Pandas", "Biblioteca de Python para trabajar con tablas."],
      ["DataFrame", "Tabla de pandas con filas, columnas y tipos."],
      ["Valor faltante", "Dato ausente que pandas suele mostrar como NaN o NaT."],
      ["groupby", "Operación que separa por categoría, calcula y reúne el resultado."],
    ],
    theory: `En una hoja alguien borra una fila, ordena mal una columna y guarda. Nadie sabe qué pasó. Con **pandas**, el archivo original queda intacto y cada cambio es una línea que otra persona puede leer, discutir y repetir.

## Cargar

\`import pandas as pd\` y \`df = pd.read_csv("ventas.csv")\`. Lo que obtienes es un **DataFrame**. Indica separador, decimal y tipos cuando haga falta: \`sep=";"\`, \`decimal=","\`, \`dtype={"codigo": "string"}\`.

## Mirar antes de tocar

- \`df.head()\`: primeras filas.
- \`df.info()\`: columnas, tipos y cuántos datos no están vacíos.
- \`df.isna().sum()\`: faltantes por columna.
- \`df.duplicated().sum()\`: filas repetidas.

## Limpiar

\`df["barrio"].str.strip().str.title()\` unifica textos. \`pd.to_numeric(..., errors="coerce")\` convierte y deja como faltante lo que no se pudo: **cuenta** cuántos fueron. No rellenes faltantes por costumbre; decide según lo que significan.

## Filtrar y crear

\`df[df["valor"] > 20000]\` conserva las filas que cumplen. Con dos condiciones, paréntesis y \`&\`. Una columna nueva: \`df["total"] = df["precio"] * df["cantidad"]\`, sin ciclos.

## Resumir

\`groupby("barrio")["total"].agg(["sum", "count"])\` equivale al GROUP BY de SQL y a la tabla dinámica de Excel. Es la misma idea con tres vestidos. Muestra también el conteo: un promedio de dos ventas no pesa igual que uno de doscientas.

## Entregar

\`to_csv("resumen.csv", index=False)\`. Reinicia el cuaderno y ejecútalo completo: si falla, faltaba un paso que solo vivía en tu memoria.`,
    example: `from io import StringIO

import pandas as pd

archivo = StringIO(
    """codigo;barrio;precio;cantidad
007; centro ;12000;2
008;Manga;30000;1
008;Manga;30000;1
009;CENTRO;sin dato;3
"""
)  # en tu proyecto: pd.read_csv("ventas.csv", ...)

df = pd.read_csv(archivo, sep=";", dtype={"codigo": "string"})
print("Filas:", len(df), "Repetidas:", df.duplicated().sum())  # 4 y 1

df = df.drop_duplicates()
df["barrio"] = df["barrio"].str.strip().str.title()
df["precio"] = pd.to_numeric(df["precio"], errors="coerce")
print("Precios que no se pudieron leer:", df["precio"].isna().sum())  # 1

df["total"] = df["precio"] * df["cantidad"]
resumen = df.groupby("barrio")["total"].agg(["sum", "count"])
print(resumen)
#             sum  count
# barrio
# Centro  24000.0      1
# Manga   30000.0      1`,
    exampleLanguage: "python",
    slidesTitle: "Una hoja de cálculo que deja huella",
    slides: [
      {
        title: "¿Quién cambió esta celda?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Hoja editada a mano", items: ["Nadie sabe"] },
            { title: "Pandas", items: ["Original intacto", "Cada cambio es una línea"] },
          ],
        },
      },
      {
        title: "Cuatro miradas antes de tocar",
        diagram: {
          kind: "tabla",
          headers: ["Instrucción", "Responde"],
          rows: [
            ["df.head()", "¿Cómo se ve?"],
            ["df.info()", "¿Qué tipos hay?"],
            ["df.isna().sum()", "¿Qué falta?"],
            ["df.duplicated().sum()", "¿Qué se repite?"],
          ],
        },
      },
      {
        title: '" centro ", "CENTRO" y "Centro"',
        diagram: { kind: "flujo", steps: ["strip", "title", '"Centro"', "Un solo grupo"] },
      },
      {
        title: "Filtrar con dos condiciones",
        code: {
          language: "python",
          source: 'grandes = df[(df["total"] > 20000) & (df["barrio"] == "Manga")]',
        },
      },
      {
        title: "La misma idea, tres vestidos",
        diagram: {
          kind: "tabla",
          headers: ["Herramienta", "Se llama"],
          rows: [
            ["Excel", "Tabla dinámica"],
            ["SQL", "GROUP BY"],
            ["Pandas", "groupby"],
          ],
        },
      },
      {
        title: "Un promedio de dos ventas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Manga", items: ["Promedio 30.000", "2 ventas"] },
            { title: "Centro", items: ["Promedio 24.000", "200 ventas"] },
          ],
        },
        note: "Datos inventados. Muestra siempre el conteo.",
      },
      {
        title: "Prueba final",
        points: [
          "Reinicia el cuaderno.",
          "Ejecuta todo en orden.",
          "Compara el total con la fuente.",
        ],
      },
    ],
    activity: {
      title: "Informe reproducible",
      instructions: `Usa un CSV de datos abiertos con al menos 200 filas y sin datos personales.

- Escribe lo que encontraste en las cuatro miradas antes de limpiar.
- Limpia textos, tipos y repetidos; anota cuántas filas afectó cada paso.
- Responde una pregunta con \`groupby\` y muestra suma y conteo.
- Comprueba un grupo a mano o con Excel.
- Exporta el resumen y ejecuta el cuaderno desde cero.`,
    },
    questions: [
      opcion(
        "¿Qué instrucción muestra cuántos datos faltan por columna?",
        "df.isna().sum()",
        ["df.head()", "df.groupby()", "df.to_csv()"],
        "Cuenta los valores ausentes.",
      ),
      opcion(
        '¿Qué hace `errors="coerce"` al convertir a número?',
        "Deja como faltante lo que no se puede convertir",
        ["Borra la tabla", "Convierte todo en cero", "Detiene el programa"],
        "Después debes contar cuántos quedaron así.",
      ),
      opcion(
        "¿A qué se parece `groupby` en Excel?",
        "A una tabla dinámica",
        ["A un comentario", "A combinar celdas", "A la vista previa de impresión"],
        "Resume por categoría.",
      ),
      opcion(
        "Filtras con dos condiciones que deben cumplirse. ¿Cómo las unes en pandas?",
        "Con & y paréntesis",
        ["Con una coma", "Con punto y coma", "Con =="],
        "Cada condición va entre paréntesis.",
      ),
      vf(
        "Todos los faltantes deben llenarse con cero.",
        false,
        "Cero es un valor; faltante significa que no se conoce.",
      ),
    ],
    resources: [
      ["Pandas en 10 minutos (en inglés)", "https://pandas.pydata.org/docs/user_guide/10min.html"],
    ],
  }),
};

export default content;
