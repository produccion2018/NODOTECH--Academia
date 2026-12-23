import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué pregunta responde un gráfico": clase({
    description:
      "Aprendes a convertir un pedido vago en una pregunta precisa, el paso que decide si un gráfico sirve o solo decora.",
    objectives: [
      "Transformar un tema en una pregunta que se pueda medir",
      "Identificar quién va a leer y qué decide con el gráfico",
      "Distinguir gráficos para explorar y para explicar",
    ],
    topics: ["Tema y pregunta", "Lector y decisión", "Explorar y explicar", "Tabla o gráfico"],
    concepts: [
      [
        "Visualización de datos",
        "Representar datos con posición, tamaño y color para ver patrones que en una tabla cuesta encontrar.",
      ],
      ["Pregunta medible", "Pregunta que nombra qué se mide, en qué grupo y en qué periodo."],
      ["Gráfico exploratorio", "El que haces para ti, rápido, mientras buscas qué pasa."],
      ["Gráfico explicativo", "El que haces para otra persona, con un mensaje definido."],
    ],
    theory: `"Hazme un gráfico de ventas" no es una pregunta. ¿De cuáles ventas? ¿Comparadas con qué? ¿Para decidir qué? Si empiezas a dibujar sin responder eso, el resultado será correcto e inútil.

## Del tema a la pregunta

Una pregunta medible tiene tres piezas: qué se mide, cómo se separa y en qué periodo. "Ventas" se vuelve "¿qué producto perdió más ventas entre mayo y junio?". Ahora sabes qué datos necesitas y qué debe verse en primer lugar.

Las preguntas suelen caer en cinco familias:

- **Comparar**: ¿cuál es mayor?
- **Evolución**: ¿cómo cambió con el tiempo?
- **Composición**: ¿qué parte del total es cada uno?
- **Relación**: ¿cuando sube uno, sube el otro?
- **Distribución**: ¿los valores están juntos o dispersos?

## Quién lee y qué decide

La dueña de una cafetería que debe decidir qué deja de vender no necesita lo mismo que su contador. Antes de dibujar completa esta frase: "Después de ver esto, ___ va a decidir ___". Si no puedes, falta conversar con quien lo pidió.

## Explorar no es explicar

Mientras investigas, harás veinte gráficos feos. Está bien: buscas algo. Cuando lo encuentres, harás uno para mostrarlo. El error común es entregar los veinte y dejar que el lector haga tu trabajo.

## A veces no va gráfico

Un solo número se escribe grande. Si el lector necesita valores exactos para consultarlos uno por uno, dale una tabla. El gráfico gana cuando importa la forma: quién va primero, qué sube, qué se sale de lo normal.`,
    example: `Pedido:     "Hazme un gráfico de ventas de la cafetería"

Preguntas que hiciste:
  ¿Quién lo va a ver?      Marcela, la dueña
  ¿Qué debe decidir?       Qué producto sacar del menú
  ¿Qué periodo importa?    Enero a junio

Pregunta final:
  ¿Qué productos vendieron menos unidades entre enero y junio?

Familia:    comparar
Datos:      producto, unidades, mes
No hace falta: vendedor, medio de pago, hora`,
    exampleLanguage: "text",
    slidesTitle: "Primero la pregunta, después el gráfico",
    slides: [
      {
        title: '"Hazme un gráfico de ventas"',
        points: ["¿Cuáles ventas?", "¿Comparadas con qué?", "¿Para decidir qué?"],
        note: "Sin esas respuestas, el gráfico será correcto e inútil.",
      },
      {
        title: "De tema a pregunta",
        diagram: {
          kind: "flujo",
          steps: [
            "Tema: ventas",
            "Qué mido: unidades",
            "Cómo separo: producto",
            "Cuándo: enero a junio",
          ],
        },
        note: "¿Qué productos vendieron menos unidades entre enero y junio?",
      },
      {
        title: "Cinco familias de preguntas",
        diagram: {
          kind: "tabla",
          headers: ["Familia", "Ejemplo"],
          rows: [
            ["Comparar", "¿Qué sede vende más?"],
            ["Evolución", "¿Cómo cambió este año?"],
            ["Composición", "¿Qué parte es domicilio?"],
            ["Relación", "¿Llueve y se vende menos?"],
            ["Distribución", "¿Cuánto gasta cada cliente?"],
          ],
        },
      },
      {
        title: "Completa la frase",
        points: ['"Después de ver esto, ___ va a decidir ___."'],
        note: "Si no puedes completarla, habla con quien pidió el gráfico.",
      },
      {
        title: "Dos trabajos distintos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Explorar", items: ["Para ti", "Muchos y rápidos", "Buscas algo"] },
            {
              title: "Explicar",
              items: ["Para otra persona", "Uno y claro", "Muestras lo que encontraste"],
            },
          ],
        },
      },
      {
        title: "¿Gráfico, tabla o número?",
        diagram: {
          kind: "tabla",
          headers: ["Necesidad", "Formato"],
          rows: [
            ["Un solo dato", "Número grande"],
            ["Valores exactos para consultar", "Tabla"],
            ["Ver un patrón", "Gráfico"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pregunta antes de herramienta.",
          "Un lector y una decisión.",
          "Explora mucho, entrega poco.",
        ],
      },
    ],
    activity: {
      title: "Tres pedidos vagos",
      instructions: `Convierte cada pedido en una pregunta medible: "algo sobre los domicilios", "cómo vamos con los estudiantes" y "un gráfico del transporte en Cartagena".

Para cada uno escribe:

- Quién lo leería y qué decidiría.
- La pregunta, con medida, separación y periodo.
- La familia a la que pertenece.
- Las columnas de datos que necesitas y una que dejarías fuera.
- Si conviene gráfico, tabla o número, y por qué.

Luego elige el tema de tu tablero final. Debe tener datos que puedas conseguir o registrar: gastos, un negocio pequeño, tu entrenamiento o datos abiertos.`,
    },
    questions: [
      opcion(
        "¿Cuál es una pregunta medible?",
        "¿Cuántos domicilios hizo cada sede en noviembre?",
        ["Los domicilios", "¿Nos va bien?", "Un gráfico bonito de sedes"],
        "Nombra la medida, la separación y el periodo.",
      ),
      opcion(
        '"¿Qué parte de las ventas viene de domicilios?" es una pregunta de…',
        "Composición",
        ["Evolución", "Relación", "Distribución"],
        "Pregunta por una parte dentro de un total.",
      ),
      opcion(
        "Marcela necesita consultar el precio exacto de 40 productos. ¿Qué le das?",
        "Una tabla",
        ["Un gráfico circular", "Un gráfico de líneas", "Un solo número"],
        "Va a buscar valores exactos, no a ver un patrón.",
      ),
      opcion(
        "Hiciste veinte gráficos explorando. ¿Qué entregas?",
        "El que responde la pregunta, preparado para el lector",
        ["Los veinte", "El más colorido", "Ninguno, solo los datos"],
        "Explorar es tu trabajo. Al lector le das la respuesta.",
      ),
      vf(
        "Antes de saber quién leerá el gráfico conviene escoger la herramienta.",
        false,
        "El lector y su decisión definen la pregunta. La herramienta viene después.",
      ),
    ],
    resources: [
      [
        "Datos Abiertos Colombia: conjuntos de datos públicos para practicar",
        "https://www.datos.gov.co",
      ],
    ],
  }),

  "Barras, líneas, dispersión y cuándo usar cada uno": clase({
    description:
      "Relacionas cada familia de preguntas con el gráfico que mejor la responde y sabes por qué otros fallan.",
    objectives: [
      "Escoger barras, líneas, dispersión o histograma según la pregunta",
      "Explicar por qué comparamos mejor posiciones que ángulos",
      "Leer una relación sin confundirla con causa",
    ],
    topics: ["Barras y líneas", "Dispersión e histograma", "Percepción", "Correlación y causa"],
    concepts: [
      ["Gráfico de dispersión", "Cada punto es un caso ubicado según dos medidas numéricas."],
      ["Histograma", "Barras que cuentan cuántos valores caen en cada intervalo."],
      ["Correlación", "Dos medidas que cambian juntas. No indica cuál causa a cuál."],
      ["Valor atípico", "Dato muy alejado del resto, que merece revisión."],
    ],
    theory: `El ojo compara muy bien posiciones y longitudes que comparten una misma base. Compara mal ángulos, áreas e intensidades de color. De ahí sale casi todo lo que sigue.

## Barras

Comparan categorías por su longitud. Ordénalas por valor, salvo que la categoría tenga un orden propio, como edades o días de la semana. Usa barras horizontales si los nombres son largos. Funcionan incluso con quince categorías, algo imposible en un circular.

## Líneas

Unen puntos en el tiempo. La línea sugiere continuidad: entre marzo y abril hay un camino. Por eso no se usan para categorías sin orden; unir Cali con Pasto no significa nada. Hasta cuatro líneas se distinguen bien. Con más, resalta una y deja las demás en gris, o haz gráficos pequeños repetidos.

## Dispersión

Responde "¿se relacionan estas dos medidas?". Si los puntos forman una nube que sube, cuando una aumenta la otra también tiende a hacerlo. También deja ver los casos raros.

Cuidado con la conclusión. En una ciudad costera, la venta de helados y los rescates en la playa suben juntos. El helado no causa rescates: el calor aumenta ambos. Una dispersión muestra que algo merece investigarse, no por qué ocurre.

## Histograma

Muestra cómo se reparten los valores de una sola medida. El promedio de tiempo de entrega puede ser 35 minutos aunque casi nadie espere 35: quizá la mitad espera 20 y la otra 50. Solo el histograma lo revela.

## El circular

Úsalo para una idea simple: "casi la mitad". Dos a cuatro partes que sumen 100 %. Para comparar 23 % con 26 %, usa barras.`,
    example: `Pregunta                                         Gráfico        Por qué
¿Qué sede vende más?                             Barras         Compara categorías
¿Cómo cambió la venta este año?                  Líneas         Es tiempo
¿Los pedidos lejanos tardan más?                 Dispersión     Dos medidas por pedido
¿Cuánto espera normalmente un cliente?           Histograma     Reparto de una medida
¿Qué parte de los pedidos es a domicilio?        Circular o     Dos partes de un total
                                                 un número`,
    exampleLanguage: "text",
    slidesTitle: "Elegir el tipo de gráfico",
    slides: [
      {
        title: "Qué compara bien el ojo",
        diagram: {
          kind: "tabla",
          headers: ["Muy bien", "Regular", "Mal"],
          rows: [
            ["Posición", "Ángulo", "Volumen 3D"],
            ["Longitud", "Área", "Tono de color"],
          ],
        },
        note: "Barras, líneas y puntos usan posición y longitud.",
      },
      {
        title: "Barras: ¿cuál es mayor?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Bogotá", value: 420 },
            { label: "Medellín", value: 365 },
            { label: "Cartagena", value: 290 },
            { label: "Pasto", value: 118 },
          ],
          unit: "pedidos",
        },
        note: "Ordenadas de mayor a menor.",
      },
      {
        title: "Líneas: ¿cómo cambió?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Meses", "Semanas", "Años"] },
            { title: "No", items: ["Ciudades", "Productos", "Nombres"] },
          ],
        },
        note: 'La línea dice "entre un punto y otro hay un camino".',
      },
      {
        title: "Dispersión: ¿se relacionan?",
        diagram: {
          kind: "tabla",
          headers: ["Pedido", "Distancia (km)", "Tiempo (min)"],
          rows: [
            ["1", "1", "18"],
            ["2", "3", "27"],
            ["3", "5", "41"],
            ["4", "2", "65"],
          ],
        },
        note: "El pedido 4 se sale del patrón. Ese punto es una pregunta nueva.",
      },
      {
        title: "Juntos no es por culpa de",
        diagram: {
          kind: "flujo",
          steps: ["Calor", "Más helados vendidos", "Más gente en la playa", "Más rescates"],
        },
        note: "Helados y rescates suben juntos, pero ninguno causa el otro.",
      },
      {
        title: "El promedio esconde la forma",
        diagram: {
          kind: "barras",
          items: [
            { label: "10-19 min", value: 12 },
            { label: "20-29 min", value: 38 },
            { label: "30-39 min", value: 6 },
            { label: "40-49 min", value: 9 },
            { label: "50-59 min", value: 35 },
          ],
          unit: "pedidos",
        },
        note: "El promedio ronda 37 minutos, y casi nadie espera eso.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Categorías: barras.",
          "Tiempo: líneas.",
          "Dos medidas: dispersión.",
          "Reparto de una medida: histograma.",
        ],
      },
    ],
    activity: {
      title: "Seis preguntas, seis gráficos",
      instructions: `Elige el tipo y justifica en una frase:

- ¿En qué barrios hay más estudiantes inscritos? Hay 14 barrios.
- ¿Cómo varió el precio del aguacate en doce meses?
- ¿Quienes ven más horas de clase obtienen mejor nota?
- ¿Qué edad tienen los inscritos?
- ¿Qué porcentaje terminó el curso?
- ¿Cómo evolucionaron las ventas de nueve sedes?

Dibuja a mano dos de ellos, con ejes y datos inventados. En el de horas y notas escribe una explicación distinta de "ver más clases sube la nota". Compara después con lo que elegirías para tu proyecto.`,
    },
    questions: [
      opcion(
        "¿Qué gráfico muestra si la distancia y el tiempo de entrega se relacionan?",
        "Dispersión",
        ["Circular", "Barras apiladas", "Histograma"],
        "Cada pedido es un punto con dos medidas.",
      ),
      opcion(
        "¿Por qué no se unen ciudades con una línea?",
        "Porque sugiere un cambio continuo que no existe",
        [
          "Porque las líneas ocupan más espacio",
          "Porque solo se permiten cinco ciudades",
          "Porque las ciudades son números",
        ],
        "La línea se reserva para secuencias, sobre todo el tiempo.",
      ),
      opcion(
        "La nota y las horas de estudio suben juntas. ¿Qué puedes afirmar?",
        "Que están relacionadas y vale la pena investigar por qué",
        [
          "Que estudiar más causa la nota, sin duda",
          "Que no hay relación",
          "Que la nota causa las horas",
        ],
        "Otro factor, como el tiempo libre o el interés, puede influir en ambas.",
      ),
      opcion(
        "Quieres ver cómo se reparten las edades de 300 personas. ¿Qué usas?",
        "Histograma",
        ["Líneas", "Circular con 60 porciones", "Una tabla de 300 filas"],
        "Agrupa las edades por intervalos y muestra dónde se concentran.",
      ),
      vf(
        "Con ocho líneas en un gráfico conviene resaltar una y dejar las demás en gris.",
        true,
        "Así se conserva el contexto sin obligar a seguir ocho colores.",
      ),
    ],
    resources: [
      ["From Data to Viz: guía para elegir gráficos (en inglés)", "https://www.data-to-viz.com"],
      [
        "The Data Visualisation Catalogue: tipos de gráficos en español",
        "https://datavizcatalogue.com/ES/",
      ],
    ],
  }),

  "Ejes, escalas y comparaciones justas": clase({
    description:
      "Detectas gráficos que engañan, a veces sin querer, y construyes comparaciones honestas.",
    objectives: [
      "Decidir cuándo el eje debe empezar en cero",
      "Comparar tamaños distintos con tasas y porcentajes",
      "Diferenciar porcentaje de puntos porcentuales",
      "Reconocer recortes de periodo convenientes",
    ],
    topics: ["Eje truncado", "Tasas", "Porcentajes y puntos", "Periodos comparables"],
    concepts: [
      ["Eje truncado", "Eje que no empieza en cero. En barras exagera las diferencias."],
      ["Tasa", "Cantidad dividida por el tamaño del grupo: casos por cada mil habitantes."],
      ["Punto porcentual", "Diferencia entre dos porcentajes. De 10 % a 15 % hay 5 puntos."],
      ["Línea base", "Valor contra el que comparas: el año anterior, la meta o el promedio."],
    ],
    theory: `Un gráfico puede usar datos ciertos y aun así dejar una idea falsa. Casi siempre es por la escala o por lo que se compara.

## El eje

En barras, la longitud es el dato, así que el eje empieza en cero. Si va de 90 a 100, un 96 parece tres veces un 92. En líneas importa la pendiente y puedes acercarte al rango de los datos, por ejemplo para ver la temperatura del cuerpo. Eso sí, indica la escala con claridad.

Evita los gráficos con dos ejes verticales. Cambiando cualquiera de las dos escalas puedes hacer que las líneas se crucen donde quieras. Dos gráficos, uno encima del otro, dicen lo mismo sin truco.

## Tamaños distintos

"Bogotá tiene más accidentes que Sincelejo" solo dice que Bogotá es más grande. Divide por la población, los vehículos o los pedidos, según la pregunta. Una sede con 30 reclamos en 3.000 pedidos (1 %) funciona mejor que otra con 12 en 400 (3 %).

Desconfía de las tasas con pocos casos: "50 % de insatisfechos" puede ser una de dos personas. Muestra siempre cuántos son.

## Porcentajes

Si la deserción pasa de 10 % a 15 %, subió 5 puntos porcentuales y también creció 50 %. Las dos frases son correctas y suenan muy distinto. Di cuál usas y muestra los valores de partida y llegada.

## Periodos

Comparar diciembre con enero en una tienda siempre dará una "caída". Compara enero con enero del año anterior. Un mes sin terminar tampoco se compara con uno completo. Y si eliges empezar justo en el punto más bajo, cualquier serie parece un éxito. Muestra un periodo suficiente para que el lector vea el contexto.`,
    example: `Sede    | Pedidos | Reclamos | Reclamos por cada 100 pedidos
Centro  | 3.000   | 30       | 1
Norte   |   400   | 12       | 3

Por cantidad: Centro parece la peor (30 contra 12).
Por tasa:     Norte falla tres veces más.

Deserción: 10 % → 15 %
  +5 puntos porcentuales
  +50 % respecto al valor inicial   (15 − 10) ÷ 10`,
    exampleLanguage: "text",
    slidesTitle: "Comparaciones justas",
    slides: [
      {
        title: "Datos ciertos, idea falsa",
        points: ["La escala.", "Lo que se compara.", "El periodo que se elige."],
      },
      {
        title: "La misma diferencia, dos ejes",
        diagram: {
          kind: "tabla",
          headers: ["Valores 92 y 96", "Largo de las barras", "Parece"],
          rows: [
            ["Eje de 0 a 100", "92 y 96", "Casi iguales"],
            ["Eje de 90 a 100", "2 y 6", "El triple"],
          ],
        },
        note: "En barras, siempre desde cero.",
      },
      {
        title: "¿Qué sede falla más?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Por cantidad", items: ["Centro: 30 reclamos", "Norte: 12 reclamos"] },
            { title: "Por cada 100 pedidos", items: ["Centro: 1", "Norte: 3"] },
          ],
        },
        note: "Centro atiende 3.000 pedidos y Norte, 400.",
      },
      {
        title: "Cuidado con los grupos pequeños",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "Detrás hay"],
          rows: [
            ["50 % insatisfechos", "1 de 2 personas"],
            ["12 % insatisfechos", "120 de 1.000"],
          ],
        },
        note: "Escribe siempre cuántos casos son.",
      },
      {
        title: "¿Subió 5 o subió 50?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Antes", value: 10 },
            { label: "Después", value: 15 },
          ],
          unit: "%",
        },
        note: "5 puntos porcentuales. También, 50 % más que antes. Di cuál usas.",
      },
      {
        title: "Periodos que se pueden comparar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Engañoso", items: ["Diciembre y enero", "Mes completo y mes a medias"] },
            { title: "Justo", items: ["Enero y enero anterior", "Mismos días de cada mes"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Barras desde cero.",
          "Grupos distintos: tasa y número de casos.",
          "Misma temporada, mismo largo.",
        ],
      },
    ],
    activity: {
      title: "Detective de gráficos",
      instructions: `Busca en noticias o redes dos gráficos dudosos. Para cada uno:

- Pega la imagen y la fuente.
- Señala el problema: eje, tamaño, porcentaje o periodo.
- Explica qué idea deja y cuál sería justa.
- Rehazlo con los mismos datos, si los muestra, o describe cómo.

Después calcula: la sede A tuvo 45 devoluciones en 1.500 ventas y la B, 20 en 400. ¿Cuál tiene más devoluciones por cada 100 ventas? Escribe un título honesto para ese gráfico.`,
    },
    questions: [
      opcion(
        "La sede A tiene 45 devoluciones en 1.500 ventas; la B, 20 en 400. ¿Cuál es peor en proporción?",
        "La B, con 5 por cada 100",
        ["La A, con 45", "Son iguales", "La A, con 5 por cada 100"],
        "A tiene 3 por cada 100 y B, 5.",
      ),
      opcion(
        "La aprobación pasó de 40 % a 50 %. ¿Qué afirmación es correcta?",
        "Subió 10 puntos porcentuales",
        ["Subió 10 %", "Se duplicó", "Subió 50 %"],
        "En términos relativos, el aumento fue de 25 %, porque 10 es la cuarta parte de 40.",
      ),
      opcion(
        "¿En qué gráfico es obligatorio empezar en cero?",
        "Barras",
        ["Dispersión", "Líneas de temperatura", "Mapa"],
        "La longitud de la barra representa la cantidad.",
      ),
      opcion(
        'Un título dice "50 % de clientes insatisfechos". ¿Qué dato falta primero?',
        "Cuántos clientes respondieron",
        ["El color de la marca", "El nombre del gerente", "La hora de la encuesta"],
        "Con dos respuestas, 50 % es una sola persona.",
      ),
      vf(
        "Comparar las ventas de diciembre con las de enero muestra bien si una tienda empeora.",
        false,
        "Diciembre es temporada alta. Es más justo comparar enero con el enero anterior.",
      ),
    ],
    resources: [
      [
        "Our World in Data: gráficos con fuentes y datos descargables (en inglés)",
        "https://ourworldindata.org",
      ],
    ],
  }),

  "Color con propósito y accesible": clase({
    description:
      "Usas el color para dirigir la mirada y te aseguras de que todas las personas puedan leer tu gráfico.",
    objectives: [
      "Elegir entre paleta de categorías, secuencial y divergente",
      "Resaltar un dato con gris y un solo color",
      "Comprobar contraste y lectura sin color",
    ],
    topics: ["Tres tipos de paleta", "Resaltar", "Daltonismo", "Contraste"],
    concepts: [
      ["Paleta secuencial", "Un tono de claro a oscuro para valores de menor a mayor."],
      [
        "Paleta divergente",
        "Dos tonos que se alejan de un centro con significado, como cero o la meta.",
      ],
      ["Paleta categórica", "Colores distintos para grupos sin orden."],
      ["Contraste", "Diferencia de luminosidad entre un elemento y su fondo."],
    ],
    theory: `El color es lo primero que el ojo registra y lo primero que se desperdicia. Si todas las barras tienen un color distinto, ninguna destaca y el lector busca un significado que no existe.

## Empieza en gris

Haz el gráfico completo en gris. Luego pregúntate qué debe ver primero el lector y colorea solo eso. Ese ejercicio mejora casi cualquier gráfico.

## Tres paletas

- **Categórica**: grupos sin orden, como sedes. Hasta cinco o seis colores.
- **Secuencial**: de poco a mucho, con un tono de claro a oscuro. Sirve para mapas y tablas de calor.
- **Divergente**: hay un centro con sentido, como ganancia y pérdida. Dos tonos opuestos y un neutro en medio.

El arcoíris confunde: el amarillo brilla más que el azul aunque represente menos.

Mantén el mismo color para la misma cosa en todo el tablero. Si Cartagena es azul en un gráfico, no puede ser naranja en el siguiente. Y ten presentes las asociaciones: rojo suele leerse como alerta.

## Que lo pueda leer cualquiera

Cerca de 1 de cada 12 hombres y 1 de cada 200 mujeres tienen alguna forma de daltonismo; la más común dificulta separar rojo y verde. El semáforo rojo/verde es, entonces, una mala única señal. Alternativas: azul y naranja, y además una etiqueta, un ícono o una posición.

Las pautas de accesibilidad web piden un contraste de al menos 4,5 a 1 para texto normal y 3 a 1 para elementos gráficos necesarios. El gris claro sobre blanco no lo cumple.

La prueba más barata: mira tu gráfico en escala de grises. Si se pierde la información, dependías solo del color.`,
    example: `Antes:  8 barras, 8 colores, leyenda con 8 entradas.
        El lector va y viene entre leyenda y barras.

Después: 7 barras gris #8A94A6
         1 barra azul  #1D5FD1   (Cartagena)
         Nombre junto a cada barra, sin leyenda.
         Título: "Cartagena fue la única sede que creció"

Meta cumplida / no cumplida:
         azul con ✓ "Cumple"   naranja con ! "Falta"`,
    exampleLanguage: "text",
    slidesTitle: "Color con propósito",
    slides: [
      {
        title: "Ocho colores, cero mensajes",
        points: ["Si todo destaca, nada destaca.", "El lector busca un significado que no existe."],
      },
      {
        title: "Empieza en gris",
        diagram: {
          kind: "flujo",
          steps: [
            "Todo en gris",
            "¿Qué debe verse primero?",
            "Un color para eso",
            "Título que lo explique",
          ],
        },
      },
      {
        title: "Tres paletas",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Para", "Ejemplo"],
          rows: [
            ["Categórica", "Grupos sin orden", "Sedes"],
            ["Secuencial", "De poco a mucho", "Densidad por barrio"],
            ["Divergente", "Dos lados de un centro", "Ganancia y pérdida"],
          ],
        },
      },
      {
        title: "Un color, un significado",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Confuso", items: ["Cartagena azul aquí", "Cartagena naranja allá"] },
            { title: "Claro", items: ["Cartagena siempre azul"] },
          ],
        },
      },
      {
        title: "Rojo y verde no bastan",
        points: [
          "1 de cada 12 hombres tiene alguna forma de daltonismo.",
          "Usa azul y naranja.",
          "Agrega texto, ícono o posición.",
        ],
      },
      {
        title: "Contraste mínimo",
        diagram: {
          kind: "tabla",
          headers: ["Elemento", "Relación"],
          rows: [
            ["Texto normal", "4,5 a 1"],
            ["Texto grande", "3 a 1"],
            ["Líneas y barras necesarias", "3 a 1"],
          ],
        },
      },
      {
        title: "La prueba del gris",
        diagram: {
          kind: "flujo",
          steps: [
            "Captura el gráfico",
            "Pásalo a escala de grises",
            "¿Se entiende?",
            "Si no, agrega etiquetas",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Color para dirigir, no para decorar.",
          "El tipo de dato define la paleta.",
          "Nunca dependas solo del color.",
        ],
      },
    ],
    activity: {
      title: "De arcoíris a mensaje",
      instructions: `Haz un gráfico de barras con ocho categorías y un color por barra. Después crea una segunda versión:

- Siete grises y una resaltada.
- Etiquetas directas en vez de leyenda.
- Un título que explique por qué resaltaste esa.

Comprueba el contraste con un verificador en línea y anota los valores. Pasa ambas versiones a escala de grises y compara.

Define la paleta de tu tablero: un color principal, uno de alerta, dos grises y el significado de cada uno.`,
    },
    questions: [
      opcion(
        "Vas a pintar un mapa según la cantidad de habitantes. ¿Qué paleta usas?",
        "Secuencial",
        ["Categórica", "Arcoíris", "Un color al azar por municipio"],
        "La cantidad va de poco a mucho; un tono de claro a oscuro lo expresa.",
      ),
      opcion(
        "¿Cuándo sirve una paleta divergente?",
        "Cuando hay un centro con significado, como cero",
        ["Cuando hay cinco ciudades", "Siempre que haya dos barras", "Cuando el fondo es negro"],
        "Los tonos opuestos muestran los dos lados de ese centro.",
      ),
      opcion(
        "¿Cómo haces accesible un indicador verde o rojo?",
        "Agregando texto o un ícono, además del color",
        ["Usando un rojo más intenso", "Agrandando el gráfico", "Poniendo un fondo amarillo"],
        "Así funciona también para quien no distingue esos tonos.",
      ),
      opcion(
        "¿Cuál es el contraste mínimo recomendado para texto normal?",
        "4,5 a 1",
        ["1 a 1", "2 a 1", "10 a 1"],
        "Es el nivel AA de las pautas WCAG.",
      ),
      vf(
        "Un gráfico que se entiende en escala de grises no depende solo del color.",
        true,
        "Es una prueba rápida para detectar problemas de lectura.",
      ),
    ],
    resources: [
      ["ColorBrewer: paletas para mapas y gráficos", "https://colorbrewer2.org"],
      [
        "WebAIM: verificador de contraste (en inglés)",
        "https://webaim.org/resources/contrastchecker/",
      ],
    ],
  }),

  "Títulos y etiquetas que explican": clase({
    description:
      "Escribes el texto de tus gráficos para que alguien los entienda sin que estés al lado.",
    objectives: [
      "Redactar títulos que comuniquen la conclusión",
      "Reemplazar leyendas por etiquetas directas",
      "Anotar el hecho que explica un cambio",
      "Incluir unidad, periodo y fuente",
    ],
    topics: ["Título y subtítulo", "Etiquetas directas", "Anotaciones", "Unidad y fuente"],
    concepts: [
      ["Título de conclusión", "Frase que dice qué muestra el gráfico, no solo de qué trata."],
      ["Etiqueta directa", "Nombre o valor escrito junto al elemento, sin pasar por una leyenda."],
      ["Anotación", "Texto corto en un punto del gráfico que explica qué ocurrió."],
      ["Fuente", "Origen de los datos y su fecha. Permite confiar y comprobar."],
    ],
    theory: `Los gráficos viajan solos: alguien los captura y los manda por WhatsApp. Lo que no esté escrito en la imagen se pierde.

## El título concluye

"Ventas por mes" obliga al lector a descubrir la noticia. "Las ventas cayeron 30 % en junio, tras el cierre de la vía" se la da. Una prueba: si el título seguiría sirviendo con datos completamente distintos, no dice nada.

El subtítulo guarda lo técnico: "Unidades vendidas por mes, sede Centro, enero a junio de 2026". Con eso el título puede ser una frase natural.

La conclusión debe caber en los datos. Si no sabes por qué cayeron las ventas, escribe que cayeron y no inventes la causa.

## Etiquetas cerca del dato

Una leyenda obliga a ir y volver. Escribe el nombre al final de cada línea, con su mismo color. En barras, pon el valor en la punta y elimina el eje. No escribas las dos cosas.

Los números también se editan: "1,2 millones" se lee mejor que "1.203.482". Y evita el texto en vertical; si los nombres no caben, gira el gráfico, no el lector.

## Anotar

Una línea que baja despierta una pregunta: ¿qué pasó ahí? Si lo sabes, escríbelo en el punto: "Cierre de la vía, 4 al 19 de junio". Una o dos anotaciones bastan.

## Datos de identidad

Al pie incluye la fuente, la fecha de corte y cualquier detalle que cambie la lectura: "No incluye domicilios" o "Junio hasta el día 20". Un "n = 48" le dice al lector sobre cuántos casos estás hablando.`,
    example: `ANTES
  Título:  Ventas
  Eje:     unidades
  Leyenda: ■ Serie1

DESPUÉS
  Título:     Las ventas cayeron 30 % en junio y volvieron en julio
  Subtítulo:  Unidades por mes, sede Centro, enero a julio de 2026
  En junio:   "Cierre de la vía, 4 al 19 de junio"
  Etiquetas:  500 en mayo · 350 en junio · 490 en julio
  Pie:        Fuente: registro de caja, corte al 31 de julio.
              No incluye domicilios.`,
    exampleLanguage: "text",
    slidesTitle: "Títulos y etiquetas que explican",
    slides: [
      {
        title: "Tu gráfico va a viajar sin ti",
        diagram: {
          kind: "flujo",
          steps: ["Informe", "Captura", "Chat", "Alguien que no estuvo en la reunión"],
        },
        note: "Lo que no está en la imagen se pierde.",
      },
      {
        title: "El título da la noticia",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Tema", items: ['"Ventas por mes"'] },
            { title: "Conclusión", items: ['"Las ventas cayeron 30 % en junio"'] },
          ],
        },
        note: "Si el título sirve para cualquier dato, no dice nada.",
      },
      {
        title: "Reparte el trabajo",
        diagram: {
          kind: "tabla",
          headers: ["Elemento", "Qué dice"],
          rows: [
            ["Título", "La conclusión"],
            ["Subtítulo", "Qué se mide, dónde y cuándo"],
            ["Anotación", "Qué pasó en ese punto"],
            ["Pie", "Fuente y límites"],
          ],
        },
      },
      {
        title: "Sin ida y vuelta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Leyenda", items: ["Mirar color", "Buscar nombre", "Volver"] },
            { title: "Etiqueta directa", items: ["El nombre está junto a la línea"] },
          ],
        },
      },
      {
        title: "Números que se leen",
        diagram: {
          kind: "tabla",
          headers: ["En lugar de", "Escribe"],
          rows: [
            ["1.203.482", "1,2 millones"],
            ["33,3333 %", "33 %"],
            ["0,5 de los clientes", "La mitad de los clientes"],
          ],
        },
      },
      {
        title: 'Responde "¿qué pasó ahí?"',
        diagram: {
          kind: "barras",
          items: [
            { label: "Mayo", value: 500 },
            { label: "Junio, cierre de la vía", value: 350 },
            { label: "Julio", value: 490 },
          ],
          unit: "unidades",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Título con conclusión que los datos sostienen.",
          "Etiquetas junto al dato.",
          "Fuente, periodo y límites al pie.",
        ],
      },
    ],
    activity: {
      title: "Reescribe tres gráficos",
      instructions: `Toma tres gráficos hechos en clases anteriores, o de una noticia, y escribe para cada uno:

- Un título que concluya, de máximo doce palabras.
- Un subtítulo con medida, lugar y periodo.
- Una anotación en el punto más importante.
- El pie con fuente, fecha de corte y un límite de los datos.

Cambia al menos una leyenda por etiquetas directas.

Prueba: envía uno a alguien, sin explicación, y pídele que te diga qué entendió. Anota su respuesta y la corrección que hiciste.`,
    },
    questions: [
      opcion(
        "¿Qué título comunica una conclusión?",
        "Los domicilios se duplicaron entre enero y junio",
        ["Domicilios", "Gráfico de domicilios por mes", "Datos de domicilios 2026"],
        "Los demás servirían para cualquier dato.",
      ),
      opcion(
        "Sabes que las ventas cayeron, pero no por qué. ¿Qué escribes?",
        "Que cayeron, cuánto y en qué periodo",
        ["La causa que parezca más lógica", "Nada", "Que fue culpa de la competencia"],
        "El título solo debe afirmar lo que los datos permiten.",
      ),
      opcion(
        "¿Qué ventaja tiene etiquetar directamente cada línea?",
        "Evita ir y volver a la leyenda",
        ["Permite usar más colores", "Hace el archivo más liviano", "Oculta los valores"],
        "El nombre aparece donde el lector ya está mirando.",
      ),
      opcion(
        '¿Dónde va "Junio incluye datos hasta el día 20"?',
        "Al pie, y mejor también junto a junio",
        ["En ninguna parte", "En el título principal", "En el nombre del archivo"],
        "Es un límite que cambia la lectura, así que debe estar visible.",
      ),
      vf(
        "Mostrar 1.203.482 siempre es mejor que 1,2 millones, porque es más exacto.",
        false,
        "En un gráfico interesa captar la magnitud. El valor exacto puede ir en una tabla.",
      ),
    ],
    resources: [
      [
        "Datawrapper Academy: guías sobre textos y gráficos (en inglés)",
        "https://academy.datawrapper.de",
      ],
    ],
  }),

  "Indicadores clave": clase({
    description: "Escoges pocas medidas que ayuden a decidir y las defines sin ambigüedad.",
    objectives: [
      "Diferenciar métrica e indicador",
      "Definir fórmula, fuente, frecuencia y meta",
      "Equilibrar indicadores para evitar efectos indeseados",
    ],
    topics: [
      "Métrica e indicador",
      "Ficha del indicador",
      "Meta y comparación",
      "Efectos secundarios",
    ],
    concepts: [
      ["Métrica", "Cualquier cosa que se mide: visitas, pedidos, horas."],
      ["Indicador clave (KPI)", "Métrica elegida porque muestra si avanzas hacia un objetivo."],
      ["Meta", "Valor y fecha que quieres alcanzar."],
      ["Indicador de equilibrio", "Medida que vigila que mejorar una cosa no dañe otra."],
    ],
    theory: `Se pueden medir cientos de cosas. Un indicador clave se distingue por una prueba: si cambia, alguien hace algo diferente. Si el número sube o baja y nadie actúa, es solo un dato curioso.

## Del objetivo al indicador

Empieza por el objetivo: "que más estudiantes terminen el curso". De ahí sale el indicador: porcentaje de inscritos que completan todas las clases. "Visitas a la página" es fácil de medir y se ve bien, pero no dice si terminan. A esos números que solo suben se les llama métricas de vanidad.

## Definir sin ambigüedad

"Estudiantes activos" puede significar cualquier cosa. Cada indicador necesita una ficha:

- **Fórmula**: completaron ÷ inscritos × 100.
- **Qué cuenta**: completar es ver todas las clases y aprobar la evaluación final.
- **Fuente** y **frecuencia**: registro del campus, cada lunes.
- **Responsable** y **meta**: Laura, 60 % en junio.

Si dos personas calculan con la ficha y obtienen resultados distintos, la ficha está incompleta.

## Un número solo no dice nada

"58 %" ¿es bueno? Necesita comparación: la meta, el mes anterior o el mismo mes del año pasado. En el tablero, cada indicador lleva su valor, su referencia y la dirección del cambio. No supongas que subir es bueno: en reclamos, subir es malo.

## Cuidado con lo que premias

Si solo mides rapidez de entrega, los repartidores correrán riesgos y los pedidos llegarán volteados. Acompaña cada indicador con uno de equilibrio: tiempo de entrega y pedidos en buen estado.

Tres indicadores bien elegidos dirigen mejor que quince. Quince reparten la atención hasta que nadie mira ninguno.`,
    example: `Objetivo:     que más estudiantes terminen el curso

FICHA
  Nombre:       Tasa de finalización
  Fórmula:      completaron ÷ inscritos × 100
  Completar es: ver todas las clases y aprobar la evaluación final
  Fuente:       registro del campus
  Frecuencia:   cada lunes
  Meta:         60 % al 30 de junio
  Equilibrio:   nota promedio de la evaluación final

Hoy: 87 de 150 inscritos  →  58 %
Hace un mes: 52 %   →  subió 6 puntos; faltan 2 para la meta`,
    exampleLanguage: "text",
    slidesTitle: "Indicadores clave",
    slides: [
      {
        title: "¿Y si cambia, qué haces?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Dato curioso", items: ["Sube o baja", "Nadie hace nada"] },
            { title: "Indicador clave", items: ["Sube o baja", "Alguien actúa"] },
          ],
        },
      },
      {
        title: "Del objetivo al número",
        diagram: {
          kind: "flujo",
          steps: [
            "Objetivo: que más estudiantes terminen",
            "Pregunta: ¿qué parte termina?",
            "Indicador: tasa de finalización",
          ],
        },
      },
      {
        title: "Vanidad o utilidad",
        diagram: {
          kind: "tabla",
          headers: ["Se ve bien", "Ayuda a decidir"],
          rows: [
            ["Visitas totales", "Inscritos por cada 100 visitas"],
            ["Seguidores", "Mensajes de personas interesadas"],
            ["Cursos publicados", "Porcentaje que termina"],
          ],
        },
      },
      {
        title: "La ficha",
        diagram: {
          kind: "tabla",
          headers: ["Campo", "Tasa de finalización"],
          rows: [
            ["Fórmula", "completaron ÷ inscritos × 100"],
            ["Fuente", "Registro del campus"],
            ["Frecuencia", "Cada lunes"],
            ["Meta", "60 % al 30 de junio"],
          ],
        },
        note: "Dos personas deben llegar al mismo resultado.",
      },
      {
        title: "Un número necesita compañía",
        diagram: {
          kind: "barras",
          items: [
            { label: "Hace un mes", value: 52 },
            { label: "Hoy", value: 58 },
            { label: "Meta", value: 60 },
          ],
          unit: "%",
        },
      },
      {
        title: "Lo que mides, cambia",
        diagram: {
          kind: "flujo",
          steps: ["Solo premias rapidez", "Todos corren", "Pedidos dañados", "Más reclamos"],
        },
        note: "Añade un indicador de equilibrio: pedidos en buen estado.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pocos, atados a un objetivo.",
          "Con ficha, meta y comparación.",
          "Con equilibrio para no romper otra cosa.",
        ],
      },
    ],
    activity: {
      title: "Los tres indicadores de tu tablero",
      instructions: `Define los indicadores de tu proyecto y comprueba que otra persona los entienda.

- Escribe el objetivo en una frase.
- Propón al menos ocho métricas y elige tres con esta pregunta: si cambia, ¿quién hace qué?
- Completa la ficha de cada una: nombre, fórmula, qué cuenta y qué no, fuente, frecuencia, meta y punto de comparación.
- Agrega un indicador de equilibrio para el más importante.
- Entrega la ficha y diez registros a otra persona y pídele que calcule un indicador.
- Si no obtiene lo mismo que tú, corrige la definición y explica qué faltaba.`,
    },
    questions: [
      opcion(
        "¿Qué distingue a un indicador clave?",
        "Si cambia, alguien toma una decisión",
        ["Es difícil de calcular", "Siempre sube", "Tiene muchos decimales"],
        "Está ligado a un objetivo y provoca acción.",
      ),
      opcion(
        "87 de 150 inscritos completaron. ¿Cuál es la tasa de finalización?",
        "58 %",
        ["87 %", "63 %", "42 %"],
        "87 ÷ 150 × 100 = 58.",
      ),
      opcion(
        'Dos personas calculan "estudiantes activos" y obtienen números distintos. ¿Qué falta?',
        "Definir con precisión qué significa activo",
        ["Un gráfico mejor", "Más estudiantes", "Un color para cada persona"],
        "La ficha debe decir qué cuenta, en qué periodo y de qué fuente.",
      ),
      opcion(
        "Mides solo la rapidez de atención telefónica. ¿Qué indicador de equilibrio agregas?",
        "Porcentaje de casos resueltos en la primera llamada",
        ["Número de teléfonos", "Color del logo", "Llamadas por minuto"],
        "Evita que se cuelgue rápido sin resolver el problema.",
      ),
      vf(
        "Una flecha hacia arriba siempre debe mostrarse como algo positivo.",
        false,
        "En reclamos, gastos o deserción, subir es una mala noticia.",
      ),
    ],
    resources: [
      [
        "Microsoft: indicadores visuales de KPI en Power BI",
        "https://learn.microsoft.com/es-es/power-bi/visuals/power-bi-visualization-kpi",
      ],
    ],
  }),

  "Un tablero en Power BI desde cero": clase({
    description: "Cargas datos, los limpias y armas una página con tarjetas, gráficos y un filtro.",
    objectives: [
      "Importar y limpiar una tabla en Power BI Desktop",
      "Crear medidas sencillas con DAX",
      "Organizar una página según la importancia",
      "Verificar los resultados contra la fuente",
    ],
    topics: ["Importar y transformar", "Medidas", "Diseño de página", "Verificación"],
    concepts: [
      [
        "Power BI Desktop",
        "Programa gratuito de Microsoft para Windows con el que se crean informes.",
      ],
      [
        "Power Query",
        "Parte de Power BI donde limpias los datos con pasos que se repiten al actualizar.",
      ],
      ["Medida", "Cálculo que se recalcula según los filtros aplicados."],
      ["Segmentador", "Control en la página para filtrar por mes, sede o categoría."],
    ],
    theory: `Power BI Desktop es gratuito y funciona en Windows. Si usas Mac, Linux o un celular, puedes hacer el mismo ejercicio en Looker Studio, de Google, desde el navegador. Lo importante es el proceso, que es igual en ambos.

## 1. Traer y limpiar

Elige Obtener datos, Excel, y selecciona tu tabla. En vez de Cargar, presiona **Transformar datos**. En Power Query revisa que la fecha sea fecha y el valor, número. Quita filas vacías y columnas que no usarás. Cada cambio queda como un paso que se repite solo al actualizar, y tu archivo original no se modifica.

## 2. Medir

Una medida se escribe una vez y responde según el contexto: total general en una tarjeta, total por mes en un gráfico. El lenguaje se llama DAX. Con \`SUM\`, \`COUNTROWS\` y \`DIVIDE\` puedes llegar lejos. \`DIVIDE\` evita el error cuando el divisor es cero.

## 3. Organizar la página

Quien lee en español empieza arriba a la izquierda. Pon ahí lo más importante:

- Arriba, tres tarjetas con los indicadores.
- En el centro, el gráfico principal, que explica el indicador más importante.
- Debajo, uno o dos gráficos de detalle.
- Un segmentador de mes en un lugar visible.

Alinea los elementos y deja espacio. Si algo no ayuda a responder la pregunta, sácalo.

## 4. Verificar

Antes de mostrarlo, compara el total con el de Excel. Filtra un mes y súmalo aparte. Haz clic en una barra: Power BI filtra el resto de la página, y conviene comprobar que ese comportamiento tenga sentido.

Atención al compartir: "Publicar en la web" hace el informe visible para cualquiera en internet. Nunca lo uses con datos personales o de un negocio.`,
    example: `Tabla Ventas: Fecha, Producto, Sede, Unidades, Valor

Medidas (DAX):
Total ventas   = SUM(Ventas[Valor])
Pedidos        = COUNTROWS(Ventas)
Venta promedio = DIVIDE([Total ventas], [Pedidos])

Página:
+---------------+---------------+---------------+
| Total ventas  | Pedidos       | Venta promedio|
+---------------+---------------+---------------+
| Ventas por mes (líneas)                  Mes ▾ |
+-----------------------+-----------------------+
| Por producto (barras) | Por sede (barras)     |
+-----------------------+-----------------------+`,
    exampleLanguage: "text",
    slidesTitle: "Tu primer tablero en Power BI",
    slides: [
      {
        title: "Cuatro pasos",
        diagram: { kind: "flujo", steps: ["Traer y limpiar", "Medir", "Organizar", "Verificar"] },
      },
      {
        title: "Transformar antes de cargar",
        points: [
          "La fecha es fecha; el valor, número.",
          "Sin filas vacías.",
          "Sin columnas que no usarás.",
        ],
        note: "Los pasos se repiten al actualizar. Tu Excel no cambia.",
      },
      {
        title: "Tus primeras medidas",
        code: {
          language: "text",
          source: `Total ventas   = SUM(Ventas[Valor])
Pedidos        = COUNTROWS(Ventas)
Venta promedio = DIVIDE([Total ventas], [Pedidos])`,
        },
      },
      {
        title: "Una medida, varios contextos",
        diagram: {
          kind: "tabla",
          headers: ["Dónde la pones", "Qué responde"],
          rows: [
            ["Tarjeta", "Total general"],
            ["Gráfico por mes", "Total de cada mes"],
            ["Con filtro Sede Norte", "Total de Norte"],
          ],
        },
      },
      {
        title: "La página",
        diagram: {
          kind: "tabla",
          headers: ["Lugar", "Contenido"],
          rows: [
            ["Arriba", "Tres indicadores"],
            ["Centro", "Gráfico principal"],
            ["Abajo", "Detalle por producto y sede"],
            ["Esquina visible", "Segmentador de mes"],
          ],
        },
      },
      {
        title: "Verifica antes de mostrar",
        points: [
          "Total igual al de Excel.",
          "Un mes comprobado a mano.",
          "Los filtros afectan lo que deben.",
        ],
      },
      {
        title: "Compartir con cuidado",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Seguro para practicar",
              items: ["Archivo propio", "Datos inventados", "Exportar a PDF"],
            },
            {
              title: "Peligro",
              items: ['"Publicar en la web" con datos reales', "Nombres, cédulas o teléfonos"],
            },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Limpiar primero.",
          "Medidas simples y comprobadas.",
          "Lo importante, arriba a la izquierda.",
        ],
      },
    ],
    activity: {
      title: "Construye tu página",
      instructions: `Con los datos de tu proyecto, al menos 60 filas, crea en Power BI Desktop o Looker Studio:

- Limpieza de tipos y columnas. Anota cada paso.
- Tres medidas de tus fichas de indicadores.
- Tres tarjetas, un gráfico principal, uno de detalle y un segmentador.
- Títulos de conclusión y la paleta que definiste.

Verifica el total general y un mes contra tu hoja de cálculo, y pega ambos valores. Si usas datos de personas reales, cambia los nombres por códigos antes de importarlos.`,
    },
    questions: [
      opcion(
        "¿Para qué se usa Power Query?",
        "Para limpiar y preparar los datos antes de analizarlos",
        ["Para imprimir el tablero", "Para crear usuarios", "Para elegir colores"],
        "Sus pasos quedan guardados y se repiten al actualizar.",
      ),
      opcion(
        "¿Qué hace `DIVIDE([Total ventas], [Pedidos])`?",
        "Calcula el promedio por pedido y evita el error si no hay pedidos",
        ["Cuenta los pedidos", "Separa la tabla en dos", "Suma ambas medidas"],
        "Si el divisor es cero, devuelve vacío en vez de un error.",
      ),
      opcion(
        "¿Dónde conviene ubicar los indicadores más importantes?",
        "Arriba, desde la izquierda",
        ["En la segunda página", "Abajo a la derecha", "Ocultos tras un botón"],
        "Es donde empieza la lectura en español.",
      ),
      opcion(
        "Tu tablero muestra un total distinto al de Excel. ¿Qué haces?",
        "Reviso filtros, tipos de datos y filas perdidas antes de mostrarlo",
        ["Lo publico y aviso después", "Cambio el número de la tarjeta a mano", "Quito la tarjeta"],
        "Una diferencia suele indicar texto en la columna de valor o un filtro activo.",
      ),
      vf(
        '"Publicar en la web" solo deja ver el informe a las personas de tu equipo.',
        false,
        "Lo hace público para cualquiera en internet. No es para datos personales ni internos.",
      ),
    ],
    resources: [
      [
        "Microsoft: descargar Power BI Desktop",
        "https://www.microsoft.com/es-co/power-platform/products/power-bi/desktop",
      ],
      [
        "Microsoft Learn: introducción a Power BI Desktop",
        "https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-getting-started",
      ],
    ],
  }),

  "Contar la historia de los datos": clase({
    description:
      "Conviertes tu tablero en una recomendación clara y presentas el proyecto final del curso.",
    objectives: [
      "Ordenar un mensaje en contexto, hallazgo y acción",
      "Separar hechos, interpretaciones y dudas",
      "Presentar un tablero en tres minutos",
    ],
    topics: ["Estructura del mensaje", "Hecho e interpretación", "Presentar", "Límites"],
    concepts: [
      ["Hallazgo", "Hecho en los datos que cambia lo que se sabía o se pensaba hacer."],
      ["Llamado a la acción", "Decisión concreta que propones, con responsable y fecha."],
      ["Limitación", "Lo que los datos no permiten saber."],
      ["Resumen ejecutivo", "Dos o tres frases con la conclusión, antes de los detalles."],
    ],
    theory: `El tablero muestra; tú explicas. Dos personas pueden mirar el mismo gráfico y salir con ideas opuestas si nadie dice qué importa.

## Tres partes

- **Contexto**: qué se esperaba y por qué importa. Una o dos frases.
- **Hallazgo**: qué pasó, con la cifra principal y su comparación.
- **Acción**: qué propones, quién y cuándo.

En el trabajo, muchas veces conviene empezar por el final. "Propongo quitar el sándwich del menú; vendió 40 unidades en seis meses y ocupa la mitad de la vitrina". Si la reunión termina a los dos minutos, lo importante ya se dijo.

## Hecho, interpretación y duda

"Junio vendió 30 % menos" es un hecho. "Fue por el cierre de la vía" es una interpretación, probable si las sedes sin cierre no cayeron. "No sabemos si los clientes volverán" es una duda. Decirlas por separado no te hace ver débil: permite confiar en lo demás.

## Lo que no encaja

Si un dato contradice tu propuesta, muéstralo tú. Alguien lo encontrará, y es mejor explicar por qué tu recomendación se sostiene a pesar de él. Elegir solo lo que te conviene es engañar con datos ciertos.

## Presentar en tres minutos

- Di la conclusión antes de mostrar el gráfico.
- Explica cómo leerlo: "cada barra es un producto".
- Señala un solo punto y calla unos segundos.
- Cierra con la decisión que necesitas.

No leas todos los números en voz alta; la gente ya los ve. Prepara las tres preguntas que más temes, casi siempre "¿de dónde sale el dato?", "¿comparado con qué?" y "¿cuánto cuesta?".

## Después

Escribe cuándo se revisará si la decisión funcionó, con el mismo indicador. Así termina una historia y empieza la siguiente.`,
    example: `RESUMEN
Propongo quitar el sándwich del menú desde agosto.

CONTEXTO   La vitrina está llena y no cabe el producto nuevo.
HALLAZGO   Vendió 40 unidades en seis meses. El siguiente que
           menos vende llegó a 310.
ACCIÓN     Marcela lo retira el 1 de agosto y usa el espacio
           para la arepa de huevo durante dos meses.

NO SABEMOS Si quien lo compra también lleva café.
REVISIÓN   1 de octubre: comparar las ventas totales de vitrina.`,
    exampleLanguage: "text",
    slidesTitle: "Contar la historia de los datos",
    slides: [
      {
        title: "El tablero muestra, tú explicas",
        points: [
          "El mismo gráfico, dos personas, dos conclusiones.",
          "Tu trabajo es decir qué importa.",
        ],
      },
      {
        title: "Tres partes",
        diagram: {
          kind: "flujo",
          steps: ["Contexto: qué esperábamos", "Hallazgo: qué pasó", "Acción: qué propongo"],
        },
      },
      {
        title: "Empieza por el final",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Lento", items: ["Datos", "Método", "Diez gráficos", "Conclusión"] },
            { title: "Directo", items: ["Conclusión", "Prueba", "Detalles si los piden"] },
          ],
        },
      },
      {
        title: "La prueba en un gráfico",
        diagram: {
          kind: "barras",
          items: [
            { label: "Café", value: 2400 },
            { label: "Empanada", value: 1650 },
            { label: "Jugo", value: 310 },
            { label: "Sándwich", value: 40 },
          ],
          unit: "unidades en seis meses",
        },
        note: "Propuesta: retirar el sándwich y probar la arepa de huevo.",
      },
      {
        title: "Tres tipos de frase",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ejemplo"],
          rows: [
            ["Hecho", "Junio vendió 30 % menos"],
            ["Interpretación", "Pudo ser el cierre de la vía"],
            ["Duda", "No sabemos si volverán"],
          ],
        },
      },
      {
        title: "Muestra lo que no encaja",
        points: [
          "Alguien lo va a encontrar.",
          "Explica por qué la propuesta se sostiene.",
          "Ocultarlo es engañar con datos ciertos.",
        ],
      },
      {
        title: "Tres minutos",
        diagram: {
          kind: "flujo",
          steps: ["Conclusión", "Cómo se lee", "Un punto, una pausa", "La decisión que necesitas"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Contexto, hallazgo, acción.",
          "Hechos separados de interpretaciones.",
          "Fecha para comprobar si funcionó.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: tablero y presentación",
      instructions: `Entrega tu tablero de una página con tres indicadores y una conclusión escrita. Debe incluir:

- Título general que concluya, subtítulo con periodo y fuente al pie.
- Tres indicadores con meta o comparación.
- Un gráfico principal y uno de detalle, con ejes honestos y color con propósito.
- Un cuadro con hallazgo, acción propuesta y límite de los datos.

Graba una presentación de máximo tres minutos. Adjunta la ficha de los indicadores, la verificación contra la fuente y las tres preguntas difíciles con tus respuestas.`,
    },
    questions: [
      opcion(
        "¿Cuál es el orden de una historia de datos?",
        "Contexto, hallazgo y acción",
        ["Acción, colores y fuente", "Tabla, gráfico y saludo", "Método, método y método"],
        "También puedes adelantar la conclusión y luego recorrer las tres partes.",
      ),
      opcion(
        '"La caída se debió al cierre de la vía". ¿Qué tipo de frase es si no lo has comprobado?',
        "Una interpretación",
        ["Un hecho", "Una meta", "Una medida"],
        "Hay que presentarla como posible explicación y decir qué la apoya.",
      ),
      opcion(
        "Encuentras un dato que contradice tu propuesta. ¿Qué haces?",
        "Lo muestro y explico cómo lo tuve en cuenta",
        [
          "Lo quito del tablero",
          "Cambio la escala para que no se note",
          "Espero que nadie pregunte",
        ],
        "La honestidad con lo que no encaja da credibilidad al resto.",
      ),
      opcion(
        "¿Cuál es un buen llamado a la acción?",
        "Marcela retira el sándwich el 1 de agosto y revisamos en octubre",
        ["Deberíamos mejorar", "Hay que analizar más", "Las ventas son importantes"],
        "Dice quién, qué, cuándo y cómo se comprobará.",
      ),
      vf(
        "Al presentar conviene leer en voz alta todos los números del tablero.",
        false,
        "Señala el punto importante. El público puede leer los demás.",
      ),
    ],
    resources: [
      ["Datos Abiertos Colombia: historias y usos de datos públicos", "https://www.datos.gov.co"],
    ],
  }),
};

export default content;
