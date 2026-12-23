import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Tablas, filas, columnas y claves": clase({
    description:
      "Entiendes cómo se organiza una base de datos relacional y por qué repartir la información en varias tablas evita errores.",
    objectives: [
      "Identificar tablas, filas, columnas y tipos de datos",
      "Explicar la función de una clave primaria y una foránea",
      "Detectar datos repetidos que deberían estar en otra tabla",
      "Dibujar un modelo sencillo con relaciones",
    ],
    topics: [
      "Hoja de cálculo y base de datos",
      "Tablas, filas y columnas",
      "Clave primaria y clave foránea",
      "Relaciones uno a muchos",
    ],
    concepts: [
      ["Base de datos relacional", "Conjunto de tablas conectadas entre sí por valores en común."],
      ["Fila (registro)", "Un elemento concreto de la tabla: un cliente, una venta."],
      [
        "Clave primaria",
        "Columna cuyo valor identifica a cada fila. No se repite y no queda vacía.",
      ],
      ["Clave foránea", "Columna que guarda la clave primaria de otra tabla para relacionarlas."],
    ],
    theory: `Una hoja de cálculo funciona bien para una lista personal. Los problemas empiezan cuando varias personas escriben a la vez o cuando el mismo dato aparece en cientos de filas. Si anotas el nombre y la ciudad del cliente en cada venta, un cliente con cien compras tiene su ciudad escrita cien veces. El día que se mude, tendrás que corregirlas todas, y con una que olvides la información se contradice.

## La idea relacional

Cada cosa va en su propia tabla: una para clientes, otra para productos, otra para ventas. La ciudad de Ana se guarda una sola vez, en su fila de clientes. La venta no repite sus datos, solo indica a qué cliente pertenece.

Una tabla tiene columnas, que definen qué se guarda y de qué tipo (texto, número entero, decimal, fecha), y filas, que son los registros. A diferencia de una hoja, todas las filas tienen las mismas columnas y no hay un orden garantizado.

## Claves

¿Cómo distingues a dos personas llamadas Ana? Con una clave primaria, normalmente un número \`id\`. No uses el nombre ni el teléfono: se repiten o cambian.

En la tabla de ventas, la columna \`cliente_id\` contiene el \`id\` del cliente. Es una clave foránea. La base puede impedir que registres una venta para el cliente 999 si no existe.

## Relación uno a muchos

Un cliente tiene muchas ventas; cada venta es de un cliente. La clave foránea va siempre en el lado de "muchos". Reconocer esta relación es la mitad del diseño de una base de datos.

SQL es el lenguaje para preguntarle a esas tablas. Lo entienden, con pequeñas diferencias, SQLite, PostgreSQL, MySQL y SQL Server.`,
    example: `clientes                         productos
id | nombre | ciudad             id | nombre   | precio
1  | Ana    | Cartagena          1  | Café     | 18000
2  | Luis   | Barranquilla       2  | Panela   |  6000

ventas
id | cliente_id | producto_id | cantidad | fecha
1  | 1          | 1           | 2        | 2026-11-03
2  | 1          | 2           | 5        | 2026-11-10

Lectura de la venta 2: el cliente 1 (Ana) compró 5 unidades
del producto 2 (Panela). Si Ana se muda, cambias una sola celda.`,
    exampleLanguage: "text",
    slidesTitle: "Tablas, filas, columnas y claves",
    slides: [
      {
        title: "El problema de repetir",
        diagram: {
          kind: "tabla",
          headers: ["venta", "cliente", "ciudad"],
          rows: [
            ["1", "Ana", "Cartagena"],
            ["2", "Ana", "Cartagena"],
            ["3", "Ana", "Turbaco"],
          ],
        },
        note: "¿Dónde vive Ana? La tabla se contradice.",
      },
      {
        title: "Cada cosa en su tabla",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "clientes", items: ["id", "nombre", "ciudad"] },
            { title: "productos", items: ["id", "nombre", "precio"] },
            { title: "ventas", items: ["id", "cliente_id", "producto_id", "cantidad", "fecha"] },
          ],
        },
      },
      {
        title: "Partes de una tabla",
        points: ["Columna: qué dato se guarda y de qué tipo.", "Fila: un registro completo."],
        diagram: {
          kind: "tabla",
          headers: ["id", "nombre", "ciudad"],
          rows: [
            ["1", "Ana", "Cartagena"],
            ["2", "Luis", "Barranquilla"],
          ],
        },
      },
      {
        title: "Clave primaria",
        points: ["Identifica a una fila.", "No se repite ni queda vacía."],
        note: "El nombre no sirve: puede haber dos Ana. El teléfono tampoco: cambia.",
      },
      {
        title: "Clave foránea",
        diagram: {
          kind: "flujo",
          steps: ["ventas.cliente_id = 1", "clientes.id = 1", "Ana, Cartagena"],
        },
        note: "La venta apunta al cliente en lugar de copiar sus datos.",
      },
      {
        title: "Uno a muchos",
        points: ["Un cliente, muchas ventas.", 'La clave foránea va en el lado de "muchos".'],
        code: {
          language: "text",
          source: `clientes          ventas
┌────┐  1    N  ┌────────────┐
│ id │──────────│ cliente_id │
└────┘          └────────────┘`,
        },
      },
      {
        title: "¿Hoja o base de datos?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Hoja de cálculo",
              items: ["Lista pequeña", "Una persona", "Cálculos rápidos"],
            },
            {
              title: "Base de datos",
              items: ["Datos relacionados", "Varias personas", "Reglas que se cumplen"],
            },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un dato se guarda una sola vez.",
          "La primaria identifica; la foránea relaciona.",
          "SQL hace las preguntas.",
        ],
      },
    ],
    activity: {
      title: "Diseña la base de una biblioteca",
      instructions: `En papel o en una hoja, diseña las tablas para una biblioteca de barrio que presta libros.

- Define tablas para lectores, libros y préstamos. Escribe sus columnas y el tipo de cada una.
- Marca la clave primaria de cada tabla y las foráneas de préstamos.
- Dibuja las relaciones con "1" y "N".
- Escribe tres filas de ejemplo por tabla y comprueba que cada foránea exista.

Responde: si un lector cambia de teléfono, ¿cuántas celdas modificas? ¿Cómo registrarías que un libro aún no se ha devuelto?`,
    },
    questions: [
      opcion(
        "¿Cuál es la mejor clave primaria para clientes?",
        "Un número id único",
        ["El nombre", "La ciudad", "El teléfono"],
        "Los demás pueden repetirse o cambiar con el tiempo.",
      ),
      opcion(
        "Un curso tiene muchos estudiantes inscritos y cada inscripción es de un curso. ¿Dónde va la clave foránea?",
        "En inscripciones, como curso_id",
        ["En cursos, como inscripcion_id", "En ambas, con el nombre del curso", "En ninguna"],
        'Va en el lado de "muchos".',
      ),
      opcion(
        "¿Qué problema evita guardar la ciudad solo en la tabla de clientes?",
        "Que haya valores contradictorios para la misma persona",
        [
          "Que la base tenga más de una tabla",
          "Que existan claves",
          "Que se puedan hacer consultas",
        ],
        "Un dato guardado una sola vez no puede contradecirse.",
      ),
      vf(
        "En una tabla, las filas tienen siempre un orden garantizado.",
        false,
        "Si necesitas un orden, debes pedirlo en la consulta.",
      ),
      opcion(
        "¿Qué representa `ventas.producto_id = 2`?",
        "Que la venta corresponde al producto cuyo id es 2",
        ["Que se vendieron 2 productos", "Que el precio es 2", "Que es la segunda venta"],
        "Es una clave foránea que apunta a la tabla de productos.",
      ),
    ],
    resources: [
      ["SQLite: claves foráneas (en inglés)", "https://www.sqlite.org/foreignkeys.html"],
      [
        "PostgreSQL: conceptos (en inglés)",
        "https://www.postgresql.org/docs/current/tutorial-concepts.html",
      ],
    ],
  }),

  "Preparar el entorno y cargar datos de práctica": clase({
    description:
      "Instalas una herramienta gratuita, creas la base de la tienda y cargas los datos que usarás en todo el curso.",
    objectives: [
      "Instalar DB Browser for SQLite y crear una base",
      "Crear tablas con CREATE TABLE",
      "Cargar datos con INSERT",
      "Comprobar que los datos quedaron completos",
    ],
    topics: [
      "SQLite y DB Browser",
      "CREATE TABLE y tipos",
      "Reglas NOT NULL, CHECK y REFERENCES",
      "Carga y comprobación",
    ],
    concepts: [
      [
        "SQLite",
        "Motor de base de datos que guarda todo en un solo archivo, sin instalar un servidor.",
      ],
      ["Script SQL", "Archivo de texto con varias sentencias que se ejecutan en orden."],
      ["NOT NULL", "Regla que impide dejar una columna sin valor."],
      ["CHECK", "Regla que exige una condición, por ejemplo que la cantidad sea mayor que cero."],
    ],
    theory: `Para aprender SQL necesitas dónde ejecutarlo. Usaremos SQLite con DB Browser for SQLite, un programa gratuito para Windows, macOS y Linux. La base completa es un solo archivo: puedes copiarla, borrarla y volver a empezar sin miedo.

## Crear la base

Abre el programa, elige crear una base de datos nueva y guárdala como \`tienda.db\`. Si aparece una ventana para diseñar una tabla, ciérrala: lo haremos con código. En la pestaña para ejecutar SQL pega el script del ejemplo, ejecútalo y guarda los cambios. En este programa, las modificaciones quedan pendientes hasta que las confirmas con el botón de guardar cambios.

## Leer CREATE TABLE

Cada línea define una columna: nombre, tipo y reglas. \`INTEGER PRIMARY KEY\` es el identificador. \`NOT NULL\` obliga a escribir un valor. \`CHECK (precio > 0)\` rechaza precios absurdos. \`REFERENCES clientes(id)\` declara la clave foránea.

Estas reglas trabajan por ti: es mejor que la base rechace una cantidad de −3 hoy a descubrirla en un informe dentro de un mes. SQLite solo comprueba las claves foráneas si se activa \`PRAGMA foreign_keys = ON\`; otros motores lo hacen siempre.

El precio va en pesos enteros, y la fecha como texto en formato año-mes-día: así, el orden alfabético coincide con el orden de las fechas.

## Insertar

\`INSERT INTO tabla (columnas) VALUES (...), (...)\` agrega varias filas. Los textos llevan comillas simples; los números, no. El orden importa: primero clientes y productos, después ventas, que los necesita.

## Comprobar

Nunca supongas que todo entró. Cuenta: deben quedar 6 clientes, 6 productos y 10 ventas. Fíjate en Elena: está registrada, pero todavía no ha comprado. Más adelante será importante.`,
    example: `PRAGMA foreign_keys = ON;

CREATE TABLE clientes (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  ciudad TEXT NOT NULL,
  correo TEXT
);

CREATE TABLE productos (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  precio INTEGER NOT NULL CHECK (precio > 0)
);

CREATE TABLE ventas (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  producto_id INTEGER NOT NULL REFERENCES productos(id),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  fecha TEXT NOT NULL
);

INSERT INTO clientes (id, nombre, ciudad, correo) VALUES
  (1, 'Ana', 'Cartagena', 'ana@ejemplo.com'),
  (2, 'Luis', 'Barranquilla', NULL),
  (3, 'Marta', 'Cartagena', 'marta@ejemplo.com'),
  (4, 'Iván', 'Santa Marta', 'ivan@ejemplo.com'),
  (5, 'Sofía', 'Cartagena', NULL),
  (6, 'Elena', 'Barranquilla', 'elena@ejemplo.com');

INSERT INTO productos (id, nombre, categoria, precio) VALUES
  (1, 'Café', 'Bebidas', 18000),
  (2, 'Panela', 'Despensa', 6000),
  (3, 'Arroz', 'Despensa', 4500),
  (4, 'Chocolate', 'Bebidas', 9500),
  (5, 'Jabón', 'Aseo', 3200),
  (6, 'Aceite', 'Despensa', 14000);

INSERT INTO ventas (id, cliente_id, producto_id, cantidad, fecha) VALUES
  (1, 1, 1, 2, '2026-11-03'),
  (2, 1, 2, 5, '2026-11-10'),
  (3, 2, 3, 10, '2026-11-10'),
  (4, 3, 1, 1, '2026-11-15'),
  (5, 4, 6, 2, '2026-11-20'),
  (6, 5, 5, 6, '2026-11-28'),
  (7, 1, 4, 3, '2026-12-02'),
  (8, 3, 3, 4, '2026-12-05'),
  (9, 2, 1, 1, '2026-12-05'),
  (10, 5, 6, 1, '2026-12-11');`,
    exampleLanguage: "sql",
    slidesTitle: "Preparar el entorno y cargar datos",
    slides: [
      {
        title: "Una base en un solo archivo",
        points: [
          "SQLite no necesita servidor.",
          "DB Browser for SQLite permite verla y consultarla.",
          "¿La dañaste? Borras el archivo y vuelves a crearla.",
        ],
      },
      {
        title: "Del script a la base",
        diagram: {
          kind: "flujo",
          steps: [
            "Crear tienda.db",
            "Pegar el script",
            "Ejecutar",
            "Guardar cambios",
            "Contar filas",
          ],
        },
      },
      {
        title: "Leer CREATE TABLE",
        code: {
          language: "sql",
          source: `CREATE TABLE productos (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  precio INTEGER NOT NULL CHECK (precio > 0)
);`,
        },
        note: "Cada línea: nombre, tipo y reglas.",
      },
      {
        title: "Reglas que te cuidan",
        diagram: {
          kind: "tabla",
          headers: ["Regla", "Rechaza"],
          rows: [
            ["`NOT NULL`", "Un cliente sin nombre"],
            ["`CHECK (cantidad > 0)`", "Una venta de -3 unidades"],
            ["`REFERENCES clientes(id)`", "Una venta del cliente 999"],
          ],
        },
      },
      {
        title: "Agregar filas",
        points: ["Texto con comillas simples.", "Números sin comillas ni puntos de miles."],
        code: {
          language: "sql",
          source: `INSERT INTO productos (id, nombre, categoria, precio)
VALUES (7, 'Sal', 'Despensa', 2100);`,
        },
      },
      {
        title: "Fechas que se ordenan bien",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Año-mes-día", items: ["2026-11-03", "2026-12-02", "Orden correcto"] },
            {
              title: "Día/mes/año",
              items: ["02/12/2026", "03/11/2026", "Como texto, diciembre queda antes"],
            },
          ],
        },
      },
      {
        title: "Comprueba la carga",
        code: {
          language: "sql",
          source: `SELECT COUNT(*) FROM clientes;  -- 6
SELECT COUNT(*) FROM productos; -- 6
SELECT COUNT(*) FROM ventas;    -- 10`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Primero las tablas independientes, luego las que dependen.",
          "Las reglas evitan datos imposibles.",
          "Después de cargar, cuenta.",
        ],
      },
    ],
    activity: {
      title: "Tu tienda lista para consultar",
      instructions: `Crea \`tienda.db\` con el script del ejemplo y comprueba las tres cantidades.

Ahora prueba las reglas. Ejecuta por separado y anota qué responde la base:

- Un producto con precio 0.
- Un cliente sin nombre.
- Una venta del cliente 999, con \`PRAGMA foreign_keys = ON\`.

Agrega dos productos y un cliente tuyos. Después haz una copia del archivo \`tienda.db\`, bórrale una tabla a la copia y confirma que el original está intacto. Explica para qué sirve esa copia. Conserva el original sin tus cambios para las siguientes clases.`,
    },
    questions: [
      opcion(
        "¿Por qué se insertan los clientes antes que las ventas?",
        "Porque cada venta apunta a un cliente que ya debe existir",
        ["Porque son menos", "Por orden alfabético", "Porque SQL solo permite ese orden"],
        "La clave foránea exige que el cliente exista.",
      ),
      opcion(
        "¿Qué hace `CHECK (cantidad > 0)`?",
        "Rechaza filas con cantidad cero o negativa",
        [
          "Convierte los negativos en positivos",
          "Muestra solo cantidades mayores que cero",
          "Suma las cantidades",
        ],
        "Es una regla de la tabla que se comprueba al insertar o modificar.",
      ),
      opcion(
        "¿Cómo se escribe el texto Café en una sentencia SQL?",
        "`'Café'`",
        ['`"Café"`', "`Café`", "`(Café)`"],
        "Los textos van entre comillas simples. Las dobles se reservan para nombres de columnas o tablas.",
      ),
      opcion(
        "¿Por qué guardar la fecha como 2026-12-02?",
        "Porque el orden del texto coincide con el de las fechas",
        [
          "Porque ocupa menos espacio",
          "Porque es el formato de Colombia",
          "Porque SQL no acepta números",
        ],
        "Va de lo más grande a lo más pequeño: año, mes y día.",
      ),
      vf(
        "En DB Browser for SQLite los cambios quedan guardados en el archivo aunque no los confirmes.",
        false,
        "Hay que guardar los cambios; de lo contrario se pueden perder al cerrar.",
      ),
    ],
    resources: [
      ["DB Browser for SQLite: descarga", "https://sqlitebrowser.org/dl/"],
      ["SQLite: CREATE TABLE (en inglés)", "https://www.sqlite.org/lang_createtable.html"],
    ],
  }),

  "SELECT y WHERE": clase({
    description:
      "Haces tus primeras preguntas a la base: qué columnas quieres ver y qué filas te interesan.",
    objectives: [
      "Elegir columnas y ponerles un alias",
      "Filtrar con comparaciones, AND y OR",
      "Buscar con IN, BETWEEN y LIKE",
      "Encontrar valores ausentes con IS NULL",
    ],
    topics: [
      "SELECT, FROM y alias",
      "WHERE y comparaciones",
      "AND, OR y paréntesis",
      "IN, BETWEEN, LIKE e IS NULL",
    ],
    concepts: [
      ["SELECT", "Parte de la consulta que indica qué columnas o cálculos quieres ver."],
      ["WHERE", "Condición que decide qué filas entran en el resultado."],
      ["Alias", "Nombre temporal para una columna o tabla, con `AS`."],
      ["NULL", "Ausencia de valor. No es cero ni un texto vacío."],
    ],
    theory: `Una consulta se lee casi como una frase: "selecciona el nombre y el precio de los productos donde la categoría sea Despensa".

## Columnas

\`SELECT * FROM productos\` trae todo. Sirve para mirar una tabla, pero en un trabajo real nombra las columnas: el resultado es más claro y no se rompe si alguien agrega una.

También puedes calcular: \`precio * 1.1 AS precio_nuevo\`. El alias pone nombre al resultado. Consultar no cambia los datos guardados.

## Filas

\`WHERE\` se evalúa fila por fila: si la condición es verdadera, la fila entra. Los operadores son \`=\`, \`<>\` (distinto), \`<\`, \`<=\`, \`>\` y \`>=\`. Para igualar se usa un solo \`=\`.

\`AND\` exige ambas condiciones y \`OR\` acepta cualquiera. Cuando los mezcles, usa paréntesis. \`AND\` se resuelve primero, y \`categoria = 'Bebidas' OR categoria = 'Aseo' AND precio < 5000\` no significa lo que parece: trae todas las bebidas, sin importar el precio.

## Atajos

- \`IN ('Bebidas', 'Aseo')\` equivale a varios \`OR\`.
- \`BETWEEN 5000 AND 15000\` incluye los dos extremos.
- \`LIKE 'A%'\` busca textos que empiezan por A; \`%\` representa cualquier cantidad de caracteres.

En SQLite, \`=\` distingue mayúsculas y \`LIKE\` no, para letras sin tilde. En PostgreSQL, \`LIKE\` sí las distingue. Es una de las diferencias entre motores.

## Lo que no está

Para encontrar clientes sin correo podrías escribir \`correo = NULL\`, y no obtendrás nada. \`NULL\` significa "desconocido", y comparar algo con lo desconocido nunca da verdadero. Lo correcto es \`correo IS NULL\` o \`correo IS NOT NULL\`.`,
    example: `-- Productos de despensa que cuestan 5.000 o más
SELECT nombre, precio
FROM productos
WHERE categoria = 'Despensa'
  AND precio >= 5000;
-- Panela  6000
-- Aceite 14000

-- Clientes sin correo registrado
SELECT nombre, ciudad
FROM clientes
WHERE correo IS NULL;
-- Luis   Barranquilla
-- Sofía  Cartagena`,
    exampleLanguage: "sql",
    slidesTitle: "SELECT y WHERE",
    slides: [
      {
        title: "Una consulta es una frase",
        code: {
          language: "sql",
          source: `SELECT nombre, precio
FROM productos
WHERE categoria = 'Despensa';`,
        },
        note: "Muestra nombre y precio, de productos, donde la categoría sea Despensa.",
      },
      {
        title: "Dos recortes",
        diagram: {
          kind: "flujo",
          steps: ["Tabla completa", "WHERE elige filas", "SELECT elige columnas", "Resultado"],
        },
      },
      {
        title: "Calcular y nombrar",
        code: {
          language: "sql",
          source: `SELECT nombre,
       precio * 1.1 AS precio_nuevo
FROM productos;`,
        },
        note: "Solo cambia lo que ves. La tabla queda igual.",
      },
      {
        title: "Comparar",
        diagram: {
          kind: "tabla",
          headers: ["Operador", "Significa"],
          rows: [
            ["`=`", "Igual (uno solo)"],
            ["`<>`", "Distinto"],
            ["`>=` y `<=`", "Incluye el límite"],
            ["`BETWEEN 5000 AND 15000`", "Incluye ambos extremos"],
          ],
        },
      },
      {
        title: "Usa paréntesis",
        code: {
          language: "sql",
          source: `-- Trae TODAS las bebidas, incluso las caras
WHERE categoria = 'Bebidas' OR categoria = 'Aseo' AND precio < 5000

-- Bebidas o aseo, siempre por menos de 5000
WHERE (categoria = 'Bebidas' OR categoria = 'Aseo') AND precio < 5000`,
        },
      },
      {
        title: "Atajos útiles",
        code: {
          language: "sql",
          source: `WHERE ciudad IN ('Cartagena', 'Santa Marta')
WHERE nombre LIKE 'A%'   -- empieza por A
WHERE nombre LIKE '%o%'  -- contiene una o`,
        },
      },
      {
        title: 'NULL es "no se sabe"',
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No funciona", items: ["`correo = NULL`", "Nunca es verdadero"] },
            { title: "Correcto", items: ["`correo IS NULL`", "`correo IS NOT NULL`"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "SELECT elige columnas; WHERE elige filas.",
          "Paréntesis al mezclar AND y OR.",
          "IS NULL para lo que falta.",
        ],
      },
    ],
    activity: {
      title: "Diez preguntas a la tienda",
      instructions: `Escribe una consulta para cada pregunta y anota cuántas filas devuelve.

- Productos que cuestan más de 10000.
- Clientes de Cartagena.
- Clientes que no viven en Cartagena.
- Productos de Bebidas o Aseo por menos de 10000.
- Productos entre 4500 y 9500.
- Nombres que empiezan por "A", en clientes y en productos.
- Clientes con correo.
- Ventas de diciembre de 2026.
- Ventas de 5 unidades o más.
- Productos con su precio aumentado en 8 %.

Antes de ejecutar cada una, predice el resultado mirando los datos.`,
    },
    questions: [
      opcion(
        "¿Qué hace `WHERE correo = NULL`?",
        "No devuelve filas, porque la comparación nunca es verdadera",
        ["Devuelve los clientes sin correo", "Borra los correos", "Devuelve todos los clientes"],
        "Se usa IS NULL para buscar valores ausentes.",
      ),
      opcion(
        "`precio BETWEEN 4500 AND 9500` ¿incluye un producto de 9500?",
        "Sí, incluye ambos extremos",
        ["No, excluye los dos", "Solo incluye el 4500", "Depende del nombre"],
        "Equivale a precio >= 4500 AND precio <= 9500.",
      ),
      opcion(
        "¿Cuál encuentra clientes de Cartagena o Santa Marta?",
        "`WHERE ciudad IN ('Cartagena', 'Santa Marta')`",
        [
          "`WHERE ciudad = 'Cartagena' AND ciudad = 'Santa Marta'`",
          "`WHERE ciudad BETWEEN Cartagena`",
          "`WHERE ciudad LIKE 'Cartagena, Santa Marta'`",
        ],
        "Una ciudad no puede ser dos a la vez, así que AND no devolvería nada.",
      ),
      opcion(
        "¿Qué busca `nombre LIKE '%a'`?",
        "Nombres que terminan en a",
        ["Nombres que empiezan por a", "Nombres con exactamente una a", 'El nombre "%a"'],
        "% representa cualquier texto antes de la a final.",
      ),
      vf(
        "Escribir `precio * 1.1` en un SELECT aumenta los precios guardados.",
        false,
        "SELECT solo muestra un cálculo. Para modificar datos existe UPDATE.",
      ),
    ],
    resources: [
      ["SQLite: SELECT (en inglés)", "https://www.sqlite.org/lang_select.html"],
      [
        "PostgreSQL: consultar una tabla (en inglés)",
        "https://www.postgresql.org/docs/current/tutorial-select.html",
      ],
    ],
  }),

  "ORDER BY y LIMIT": clase({
    description:
      'Ordenas los resultados y te quedas con los primeros para responder preguntas del tipo "los tres más…".',
    objectives: [
      "Ordenar por una o varias columnas",
      "Obtener los primeros resultados con LIMIT",
      "Resolver empates de forma predecible",
      "Paginar con OFFSET y conocer su límite",
    ],
    topics: ["ASC y DESC", "Orden por varias columnas", "LIMIT y empates", "OFFSET y DISTINCT"],
    concepts: [
      ["ORDER BY", "Parte de la consulta que define el orden del resultado."],
      ["LIMIT", "Cantidad máxima de filas que se devuelven."],
      ["DISTINCT", "Elimina filas repetidas del resultado."],
      ["Desempate", "Columna adicional que fija el orden cuando la primera tiene valores iguales."],
    ],
    theory: `Las tablas no guardan un orden. Puede que hoy las filas salgan por \`id\` y mañana no. Si el orden importa, pídelo con \`ORDER BY\`.

## Ascendente y descendente

Por defecto es ascendente (\`ASC\`): de menor a mayor, de la A a la Z, de la fecha más antigua a la más reciente. \`DESC\` lo invierte. Puedes ordenar por un alias o por una columna que no muestras.

Con varias columnas, la primera manda y las demás desempatan: \`ORDER BY ciudad, nombre\` agrupa por ciudad y, dentro de cada una, ordena por nombre. Cada columna tiene su propia dirección: en \`ORDER BY categoria, precio DESC\`, el \`DESC\` solo afecta a \`precio\`.

## Los primeros

\`LIMIT 3\` devuelve tres filas. Sin \`ORDER BY\` son tres cualesquiera, no las tres más caras. Van siempre juntos y en este orden: \`SELECT\`, \`FROM\`, \`WHERE\`, \`ORDER BY\`, \`LIMIT\`.

## Empates

Si piden la venta más reciente y dos comparten la fecha, \`LIMIT 1\` muestra una sola y tú no sabrás que había otra. Agrega un desempate, como \`ORDER BY fecha DESC, id DESC\`, para que el resultado sea siempre el mismo. Y al informar, menciona que existe el empate.

## Páginas

\`LIMIT 10 OFFSET 20\` salta 20 filas y trae las 10 siguientes: la página 3. En tablas muy grandes los saltos altos se vuelven lentos, porque la base recorre lo que descarta.

## Sin repetir

\`SELECT DISTINCT ciudad FROM clientes\` muestra cada ciudad una sola vez. \`DISTINCT\` considera la combinación completa de columnas que pides.

Las tildes y la eñe pueden ordenarse de forma inesperada según la configuración del motor. En SQLite, por defecto, "Ñame" aparece después de la Z.`,
    example: `-- Los tres productos más caros
SELECT nombre, precio
FROM productos
ORDER BY precio DESC
LIMIT 3;
-- Café      18000
-- Aceite    14000
-- Chocolate  9500

-- Las dos ventas más recientes, con desempate
SELECT id, fecha, cantidad
FROM ventas
ORDER BY fecha DESC, id DESC
LIMIT 2;
-- 10  2026-12-11  1
--  9  2026-12-05  1`,
    exampleLanguage: "sql",
    slidesTitle: "ORDER BY y LIMIT",
    slides: [
      {
        title: "Una tabla no tiene orden",
        points: ["Hoy sale por id; mañana, quién sabe.", "Si te importa el orden, pídelo."],
      },
      {
        title: "Subir o bajar",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "ASC", "DESC"],
          rows: [
            ["Número", "Menor a mayor", "Mayor a menor"],
            ["Texto", "A a Z", "Z a A"],
            ["Fecha", "Más antigua primero", "Más reciente primero"],
          ],
        },
      },
      {
        title: "Dos columnas",
        code: {
          language: "sql",
          source: `SELECT categoria, nombre, precio
FROM productos
ORDER BY categoria, precio DESC;`,
        },
        note: "Primero agrupa por categoría. Dentro de cada una, del más caro al más barato.",
      },
      {
        title: "Los tres más caros",
        code: {
          language: "sql",
          source: `SELECT nombre, precio
FROM productos
ORDER BY precio DESC
LIMIT 3;`,
        },
        note: "Sin ORDER BY serían tres productos cualesquiera.",
      },
      {
        title: "El orden de escribir",
        diagram: { kind: "flujo", steps: ["SELECT", "FROM", "WHERE", "ORDER BY", "LIMIT"] },
      },
      {
        title: "Cuidado con los empates",
        points: [
          "`ORDER BY fecha DESC LIMIT 1` podría ocultar una.",
          "Agrega `id DESC` para decidir siempre igual.",
        ],
        diagram: {
          kind: "tabla",
          headers: ["id", "fecha"],
          rows: [
            ["8", "2026-12-05"],
            ["9", "2026-12-05"],
          ],
        },
      },
      {
        title: "Sin repetir",
        code: {
          language: "sql",
          source: `SELECT DISTINCT ciudad
FROM clientes
ORDER BY ciudad;
-- Barranquilla
-- Cartagena
-- Santa Marta`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "ORDER BY siempre que el orden importe.",
          'LIMIT sin orden no significa "los mejores".',
          "Desempata y menciona los empates.",
        ],
      },
    ],
    activity: {
      title: "Rankings de la tienda",
      instructions: `Responde con una consulta cada pregunta.

- Los dos productos más baratos.
- Los clientes ordenados por ciudad y luego por nombre.
- La primera venta registrada.
- Las tres ventas con más unidades. ¿Hay empate en el tercer lugar?
- El producto de Despensa más caro.
- Las categorías sin repetir, en orden alfabético.
- La segunda página de productos, si muestras cuatro por página ordenados por nombre.

En la última, agrega un cliente llamado "Ñito" a una copia de la base y ordena los clientes por nombre. Describe dónde aparece y por qué importa.`,
    },
    questions: [
      opcion(
        "¿Qué devuelve `SELECT nombre FROM productos LIMIT 3`?",
        "Tres productos sin un orden garantizado",
        ["Los tres más caros", "Los tres más baratos", "Los tres primeros por orden alfabético"],
        "Sin ORDER BY no hay criterio para decir cuáles van primero.",
      ),
      opcion(
        "En `ORDER BY ciudad, nombre DESC`, ¿a qué se aplica DESC?",
        "Solo a nombre",
        ["A las dos columnas", "Solo a ciudad", "A ninguna"],
        "Cada columna tiene su dirección; ciudad queda ascendente por defecto.",
      ),
      opcion(
        "¿Qué orden de escritura es válido?",
        "WHERE, ORDER BY, LIMIT",
        ["LIMIT, WHERE, ORDER BY", "ORDER BY, WHERE, LIMIT", "ORDER BY, LIMIT, WHERE"],
        "Primero se filtra, después se ordena y por último se recorta.",
      ),
      opcion(
        "Muestras 10 productos por página. ¿Qué trae la página 3?",
        "`LIMIT 10 OFFSET 20`",
        ["`LIMIT 10 OFFSET 3`", "`LIMIT 30`", "`LIMIT 3 OFFSET 10`"],
        "Se saltan las 20 filas de las dos primeras páginas.",
      ),
      vf(
        "Agregar id al ORDER BY hace que los empates salgan siempre en el mismo orden.",
        true,
        "id no se repite, así que siempre desempata.",
      ),
    ],
    resources: [
      ["SQLite: ORDER BY y LIMIT (en inglés)", "https://www.sqlite.org/lang_select.html#orderby"],
    ],
  }),

  "Funciones de agregación y GROUP BY": clase({
    description:
      "Pasas de ver filas a responder preguntas de negocio: cuántos, cuánto en total, cuál es el promedio por grupo.",
    objectives: [
      "Resumir con COUNT, SUM, AVG, MIN y MAX",
      "Agrupar resultados con GROUP BY",
      "Diferenciar WHERE de HAVING",
      "Explicar cómo tratan estas funciones los valores NULL",
    ],
    topics: ["Funciones de agregación", "GROUP BY", "WHERE y HAVING", "COUNT(*) y COUNT(columna)"],
    concepts: [
      ["Función de agregación", "Función que recibe muchas filas y devuelve un solo valor."],
      [
        "GROUP BY",
        "Forma grupos con las filas que comparten un valor y calcula un resultado por grupo.",
      ],
      ["HAVING", "Filtro que se aplica a los grupos, después de calcularlos."],
      ["AVG", "Función que calcula el promedio, sin contar los valores NULL."],
    ],
    theory: `Nadie quiere leer diez mil ventas. Quieren saber cuánto se vendió, en qué mes y qué producto funciona mejor. Para eso se resumen filas.

## Un número para toda la tabla

\`COUNT(*)\` cuenta filas, \`SUM\` suma, \`AVG\` promedia, y \`MIN\` y \`MAX\` dan los extremos. \`SELECT COUNT(*), AVG(precio) FROM productos\` devuelve una única fila.

## Un número por grupo

\`GROUP BY categoria\` reparte las filas en montones, uno por categoría, y calcula en cada uno. La regla: toda columna que aparezca en el \`SELECT\` debe estar en el \`GROUP BY\` o dentro de una función. Si pides \`nombre\` agrupando por categoría, ¿cuál de los tres nombres de Despensa debería mostrar? PostgreSQL da un error. SQLite escoge uno cualquiera sin avisar, lo que es peor, porque parece correcto.

## WHERE y HAVING

\`WHERE\` filtra filas antes de agrupar. \`HAVING\` filtra grupos después. "Categorías con más de un producto" usa \`HAVING COUNT(*) > 1\`, porque la cantidad no existe hasta agrupar. "Contar solo los productos de más de 5000" usa \`WHERE\`.

El recorrido real es: \`FROM\`, \`WHERE\`, \`GROUP BY\`, \`HAVING\`, \`SELECT\`, \`ORDER BY\`, \`LIMIT\`. Tenerlo presente explica la mayoría de los errores.

## Lo que NULL cambia

\`COUNT(*)\` cuenta todas las filas; \`COUNT(correo)\` solo las que tienen correo. \`AVG\` también ignora los \`NULL\`: el promedio de 10, 20 y \`NULL\` es 15, no 10. Decide si eso es lo que quieres antes de informar el número.

Y recuerda que un promedio puede esconder extremos. Acompáñalo de la cantidad: un promedio de 2 ventas dice muy poco.`,
    example: `-- Productos y precio promedio por categoría
SELECT categoria,
       COUNT(*) AS productos,
       ROUND(AVG(precio)) AS precio_promedio
FROM productos
GROUP BY categoria
ORDER BY precio_promedio DESC;
-- Bebidas   2  13750
-- Despensa  3   8167
-- Aseo      1   3200

-- Productos con más de 5 unidades vendidas en total
SELECT producto_id, SUM(cantidad) AS unidades
FROM ventas
GROUP BY producto_id
HAVING SUM(cantidad) > 5
ORDER BY unidades DESC;
-- 3  14
-- 5   6`,
    exampleLanguage: "sql",
    slidesTitle: "Agregación y GROUP BY",
    slides: [
      {
        title: "De muchas filas a un número",
        diagram: {
          kind: "tabla",
          headers: ["Función", "Responde"],
          rows: [
            ["`COUNT(*)`", "¿Cuántas filas?"],
            ["`SUM(cantidad)`", "¿Cuánto en total?"],
            ["`AVG(precio)`", "¿Cuál es el promedio?"],
            ["`MIN` y `MAX`", "¿Cuáles son los extremos?"],
          ],
        },
      },
      {
        title: "Agrupar es hacer montones",
        diagram: {
          kind: "flujo",
          steps: [
            "6 productos",
            "Bebidas: 2, Despensa: 3, Aseo: 1",
            "Un cálculo por montón",
            "3 filas",
          ],
        },
      },
      {
        title: "GROUP BY",
        code: {
          language: "sql",
          source: `SELECT categoria, COUNT(*) AS productos
FROM productos
GROUP BY categoria;`,
        },
      },
      {
        title: "Unidades vendidas por producto",
        diagram: {
          kind: "barras",
          items: [
            { label: "Arroz", value: 14 },
            { label: "Jabón", value: 6 },
            { label: "Panela", value: 5 },
            { label: "Café", value: 4 },
            { label: "Chocolate", value: 3 },
            { label: "Aceite", value: 3 },
          ],
          unit: "unidades",
        },
        note: "Es el resultado de SUM(cantidad) agrupado por producto.",
      },
      {
        title: "Una columna que no encaja",
        code: {
          language: "sql",
          source: `SELECT categoria, nombre, COUNT(*)
FROM productos
GROUP BY categoria; -- ¿cuál nombre?`,
        },
        note: "PostgreSQL lo rechaza. SQLite muestra uno cualquiera: cuidado.",
      },
      {
        title: "WHERE antes, HAVING después",
        diagram: {
          kind: "flujo",
          steps: [
            "FROM",
            "WHERE filtra filas",
            "GROUP BY",
            "HAVING filtra grupos",
            "SELECT",
            "ORDER BY",
          ],
        },
      },
      {
        title: "COUNT y los vacíos",
        code: {
          language: "sql",
          source: `SELECT COUNT(*)      AS clientes,   -- 6
       COUNT(correo) AS con_correo  -- 4
FROM clientes;`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una función por pregunta, GROUP BY para cada grupo.",
          "WHERE para filas, HAVING para grupos.",
          "Informa el promedio junto con la cantidad.",
        ],
      },
    ],
    activity: {
      title: "Resumen del mes",
      instructions: `Responde con consultas y escribe una frase con la conclusión de cada una.

- ¿Cuántos clientes hay por ciudad?
- ¿Cuántas ventas hizo cada cliente? Usa \`cliente_id\`.
- ¿Cuántas unidades se vendieron en noviembre y cuántas en diciembre? Pista: \`substr(fecha, 1, 7)\` devuelve el año y el mes.
- ¿Qué categorías tienen un precio promedio mayor de 5000?
- ¿Qué porcentaje de clientes tiene correo?

Comprueba la suma: el total de unidades por mes debe ser igual al total de la tabla. Explica por qué ese control es útil.`,
    },
    questions: [
      opcion(
        "¿Qué diferencia hay entre `COUNT(*)` y `COUNT(correo)`?",
        "La primera cuenta todas las filas; la segunda, solo las que tienen correo",
        ["Ninguna", "La segunda cuenta los correos repetidos", "La primera es más lenta"],
        "Las funciones aplicadas a una columna ignoran los NULL.",
      ),
      opcion(
        "Quieres las ciudades con más de 2 clientes. ¿Qué usas?",
        "`HAVING COUNT(*) > 2`",
        ["`WHERE COUNT(*) > 2`", "`ORDER BY 2`", "`LIMIT 2`"],
        "La cantidad existe solo después de agrupar.",
      ),
      opcion(
        "Una columna tiene los valores 10, 20 y NULL. ¿Cuánto da AVG?",
        "15",
        ["10", "NULL", "30"],
        "AVG ignora el NULL y divide entre 2.",
      ),
      opcion(
        "`SELECT ciudad, nombre, COUNT(*) FROM clientes GROUP BY ciudad`. ¿Cuál es el problema?",
        "nombre no está agrupado ni dentro de una función",
        ["Falta un WHERE", "COUNT no admite asterisco", "ciudad no puede agruparse"],
        "En cada ciudad puede haber varios nombres y no se dijo cuál mostrar.",
      ),
      vf(
        "WHERE se aplica antes de formar los grupos.",
        true,
        "Primero se descartan filas y con las que quedan se agrupa.",
      ),
    ],
    resources: [
      ["SQLite: funciones de agregación (en inglés)", "https://www.sqlite.org/lang_aggfunc.html"],
      [
        "PostgreSQL: funciones de agregación (en inglés)",
        "https://www.postgresql.org/docs/current/tutorial-agg.html",
      ],
    ],
  }),

  "JOIN entre tablas": clase({
    description:
      "Reúnes información repartida en varias tablas, y también encuentras lo que no tiene pareja.",
    objectives: [
      "Unir dos y tres tablas por sus claves",
      "Diferenciar INNER JOIN de LEFT JOIN",
      "Encontrar registros sin correspondencia",
      "Reconocer una unión que multiplica filas",
    ],
    topics: ["INNER JOIN y ON", "Alias de tablas", "LEFT JOIN", "Errores al unir"],
    concepts: [
      ["JOIN", "Operación que combina filas de dos tablas cuando cumplen una condición."],
      ["INNER JOIN", "Unión que conserva solo las filas con pareja en ambas tablas."],
      [
        "LEFT JOIN",
        "Unión que conserva todas las filas de la tabla izquierda, aunque no tengan pareja.",
      ],
      [
        "Producto cartesiano",
        "Combinación de todas las filas con todas, resultado típico de olvidar la condición.",
      ],
    ],
    theory: `La tabla de ventas dice que el cliente 1 compró el producto 1. Correcto para la base e inútil para un informe. \`JOIN\` recupera los nombres.

## INNER JOIN

\`FROM ventas v JOIN clientes c ON c.id = v.cliente_id\` toma cada venta y busca el cliente cuyo \`id\` coincide. Las letras \`v\` y \`c\` son alias que acortan la escritura. Son necesarios cuando dos tablas tienen columnas con el mismo nombre: \`nombre\` a secas sería ambiguo, porque existe en clientes y en productos.

Para sumar una tercera tabla, agregas otro \`JOIN\` con su propia condición. Escribe uno, ejecútalo, comprueba y después agrega el siguiente.

## LEFT JOIN

\`INNER JOIN\` descarta lo que no tiene pareja. Elena no ha comprado, así que no aparece. Si la pregunta es "¿cuánto compró cada cliente?", esconderla sería un error. \`LEFT JOIN\` conserva a todos los de la izquierda y rellena con \`NULL\` lo que falta.

Esos \`NULL\` sirven para encontrar ausencias: los clientes sin compras son los que, después del \`LEFT JOIN\`, tienen \`v.id IS NULL\`.

Dos trampas. Al contar, usa \`COUNT(v.id)\` y no \`COUNT(*)\`: la fila de Elena existe y se contaría como una compra. Y si pones una condición sobre la tabla derecha en \`WHERE\`, como \`v.cantidad > 1\`, eliminas las filas con \`NULL\` y el \`LEFT JOIN\` pierde su efecto; esa condición va en el \`ON\`.

## Filas de más

Si el resultado tiene más filas de lo esperado, revisa la condición. Sin \`ON\`, cada venta se combina con cada cliente: 10 ventas por 6 clientes dan 60 filas. Antes de sumar dinero, compara siempre la cantidad de filas con la de la tabla original.`,
    example: `-- Ventas con nombres y total de cada una
SELECT v.fecha,
       c.nombre AS cliente,
       p.nombre AS producto,
       v.cantidad * p.precio AS total
FROM ventas v
JOIN clientes c ON c.id = v.cliente_id
JOIN productos p ON p.id = v.producto_id
ORDER BY total DESC
LIMIT 3;
-- 2026-11-10  Luis   Arroz   45000
-- 2026-11-03  Ana    Café    36000
-- 2026-11-10  Ana    Panela  30000

-- Compras de cada cliente, incluida quien no ha comprado
SELECT c.nombre, COUNT(v.id) AS compras
FROM clientes c
LEFT JOIN ventas v ON v.cliente_id = c.id
GROUP BY c.id, c.nombre
ORDER BY compras DESC, c.nombre;
-- Ana 3, Luis 2, Marta 2, Sofía 2, Iván 1, Elena 0`,
    exampleLanguage: "sql",
    slidesTitle: "JOIN entre tablas",
    slides: [
      {
        title: "De números a nombres",
        diagram: {
          kind: "tabla",
          headers: ["cliente_id", "producto_id", "cantidad"],
          rows: [["1", "1", "2"]],
        },
        note: "¿Quién es 1? ¿Qué producto es 1? JOIN lo responde.",
      },
      {
        title: "Buscar la pareja",
        diagram: {
          kind: "flujo",
          steps: ["ventas.cliente_id = 1", "ON c.id = v.cliente_id", "clientes.id = 1: Ana"],
        },
      },
      {
        title: "INNER JOIN",
        code: {
          language: "sql",
          source: `SELECT v.fecha, c.nombre, v.cantidad
FROM ventas v
JOIN clientes c ON c.id = v.cliente_id;`,
        },
        note: "v y c son alias. Evitan ambigüedad y acortan la consulta.",
      },
      {
        title: "Tres tablas, dos uniones",
        points: ["Agrega una, ejecuta, comprueba.", "Después agrega la siguiente."],
        code: {
          language: "sql",
          source: `FROM ventas v
JOIN clientes c  ON c.id = v.cliente_id
JOIN productos p ON p.id = v.producto_id`,
        },
      },
      {
        title: "¿Qué pasa con Elena?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "INNER JOIN", items: ["Solo quienes compraron", "Elena desaparece"] },
            { title: "LEFT JOIN", items: ["Todos los clientes", "Elena aparece con NULL"] },
          ],
        },
      },
      {
        title: "Encontrar lo que falta",
        code: {
          language: "sql",
          source: `SELECT c.nombre
FROM clientes c
LEFT JOIN ventas v ON v.cliente_id = c.id
WHERE v.id IS NULL;
-- Elena`,
        },
      },
      {
        title: "Señales de una unión mal hecha",
        diagram: {
          kind: "tabla",
          headers: ["Síntoma", "Causa probable"],
          rows: [
            ["60 filas en vez de 10", "Falta la condición ON"],
            ["Elena tiene 1 compra", "Usaste COUNT(*) en vez de COUNT(v.id)"],
            ["LEFT JOIN no muestra a Elena", "Condición de ventas en WHERE"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "INNER: solo parejas. LEFT: todos los de la izquierda.",
          "La condición une clave foránea con primaria.",
          "Compara la cantidad de filas antes de sumar.",
        ],
      },
    ],
    activity: {
      title: "Informe con nombres",
      instructions: `Responde con una consulta y una frase de conclusión.

- Lista de ventas con fecha, cliente, ciudad, producto y total.
- Ingresos por categoría, de mayor a menor.
- Ingresos por ciudad.
- Clientes que no han comprado.
- Productos que nunca se vendieron. Agrega antes a una copia de la base un producto nuevo para comprobarlo.
- Total gastado por cada cliente, con 0 para quien no compró. Pista: \`COALESCE(SUM(...), 0)\`.

Control: los ingresos por categoría y por ciudad deben sumar lo mismo. Si no, encuentra el error antes de entregar.`,
    },
    questions: [
      opcion(
        "Quieres todos los clientes, hayan comprado o no. ¿Qué usas?",
        "clientes LEFT JOIN ventas",
        ["clientes INNER JOIN ventas", "ventas LEFT JOIN clientes", "Solo la tabla ventas"],
        "LEFT JOIN conserva todas las filas de la tabla izquierda.",
      ),
      opcion(
        "Unes ventas (10 filas) con clientes (6) y obtienes 60 filas. ¿Qué pasó?",
        "Falta la condición que relaciona las tablas",
        ["Hay ventas nuevas", "Los clientes están duplicados", "Es el resultado correcto"],
        "Cada venta se combinó con cada cliente: 10 x 6 = 60.",
      ),
      opcion(
        "Con LEFT JOIN, ¿qué cuenta bien las compras de quien no compró?",
        "`COUNT(v.id)`",
        ["`COUNT(*)`", "`COUNT(c.id)`", "`SUM(c.id)`"],
        "v.id es NULL para esa persona y no se cuenta, así que da 0.",
      ),
      opcion(
        "¿Cuál condición une ventas y productos correctamente?",
        "`ON p.id = v.producto_id`",
        ["`ON p.id = v.id`", "`ON p.nombre = v.cantidad`", "`ON v.cliente_id = p.id`"],
        "Se relaciona la clave foránea producto_id con la clave primaria de productos.",
      ),
      vf(
        "Si dos tablas tienen una columna nombre, puedes escribir solo nombre y la base adivina cuál quieres.",
        false,
        "Es ambiguo y produce un error. Se indica la tabla con su alias, como c.nombre.",
      ),
    ],
    resources: [
      [
        "PostgreSQL: uniones entre tablas (en inglés)",
        "https://www.postgresql.org/docs/current/tutorial-join.html",
      ],
    ],
  }),

  "INSERT, UPDATE y DELETE con cuidado": clase({
    description:
      "Modificas datos con un método que evita el accidente más famoso de SQL: olvidar el WHERE.",
    objectives: [
      "Insertar, modificar y borrar filas concretas",
      "Comprobar con SELECT antes de modificar",
      "Usar transacciones para poder deshacer",
      "Decidir entre borrar y desactivar",
    ],
    topics: [
      "INSERT, UPDATE y DELETE",
      "Primero SELECT",
      "BEGIN, COMMIT y ROLLBACK",
      "Borrado lógico",
    ],
    concepts: [
      ["Transacción", "Grupo de cambios que se confirman todos o no se confirma ninguno."],
      ["COMMIT", "Orden que confirma los cambios de una transacción."],
      ["ROLLBACK", "Orden que descarta los cambios de una transacción no confirmada."],
      ["Borrado lógico", "Marcar una fila como inactiva en lugar de eliminarla."],
    ],
    theory: `Consultar no hace daño. Modificar sí, y SQL no pregunta "¿estás seguro?".

## Las tres órdenes

\`INSERT INTO clientes (nombre, ciudad) VALUES ('Rosa', 'Turbaco')\` agrega. Nombra siempre las columnas: así la sentencia sigue funcionando si la tabla cambia. En SQLite, si omites el \`id\`, se genera solo.

\`UPDATE productos SET precio = 6500 WHERE id = 2\` modifica. \`DELETE FROM ventas WHERE id = 10\` borra.

Sin \`WHERE\`, \`UPDATE\` cambia **todas** las filas y \`DELETE\` vacía la tabla. No hay papelera.

## El método seguro

Primero escribe un \`SELECT\` con la misma condición y mira qué filas devuelve. ¿Son las que quieres? ¿La cantidad es la esperada? Solo entonces cambia \`SELECT *\` por la orden, dejando el \`WHERE\` intacto. Usa la clave primaria siempre que puedas: \`WHERE nombre = 'Ana'\` puede afectar a varias.

## Transacciones

Con \`BEGIN\` abres un paréntesis. Haces los cambios, compruebas con \`SELECT\` y decides: \`COMMIT\` confirma, \`ROLLBACK\` deja todo como estaba. También sirven para operaciones que deben ocurrir juntas. Si registras una venta y descuentas el inventario, no puede quedar hecha solo una mitad.

DB Browser for SQLite ya trabaja dentro de una transacción cuando modificas, y por eso ofrece los botones para guardar o revertir cambios. Si escribes \`BEGIN\` ahí, puede avisar que ya hay una abierta.

## ¿Borrar de verdad?

Si borras a un cliente con ventas, la clave foránea lo impide: quedarían ventas sin dueño. Muchas veces conviene agregar una columna \`activo\` y ponerla en 0. Conservas el historial y puedes revertirlo. La excepción son los datos personales que alguien pide eliminar: ahí hay obligaciones legales que cumplir.`,
    example: `-- 1. Mirar qué se va a cambiar
SELECT id, nombre, precio FROM productos WHERE id = 2;
-- 2  Panela  6000

-- 2. Cambiar dentro de una transacción
BEGIN;
UPDATE productos SET precio = 6500 WHERE id = 2;

-- 3. Comprobar antes de confirmar
SELECT id, nombre, precio FROM productos WHERE id = 2;
-- 2  Panela  6500

-- 4. Decidir
ROLLBACK;  -- vuelve a 6000 (usa COMMIT para conservarlo)`,
    exampleLanguage: "sql",
    slidesTitle: "INSERT, UPDATE y DELETE con cuidado",
    slides: [
      {
        title: "Tres órdenes que cambian datos",
        diagram: {
          kind: "tabla",
          headers: ["Orden", "Qué hace"],
          rows: [
            ["`INSERT`", "Agrega filas"],
            ["`UPDATE`", "Modifica filas"],
            ["`DELETE`", "Elimina filas"],
          ],
        },
        note: 'Ninguna pregunta "¿estás seguro?".',
      },
      {
        title: "El accidente más famoso",
        code: {
          language: "sql",
          source: `UPDATE productos SET precio = 6500;
-- Todos los productos cuestan 6500

DELETE FROM ventas;
-- La tabla quedó vacía`,
        },
        note: "Faltó el WHERE.",
      },
      {
        title: "Primero mira, después cambia",
        diagram: {
          kind: "flujo",
          steps: [
            "SELECT con el WHERE",
            "¿Son las filas correctas?",
            "Cambia SELECT por UPDATE",
            "Comprueba otra vez",
          ],
        },
      },
      {
        title: "Señala una sola fila",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Riesgoso", items: ["`WHERE nombre = 'Ana'`", "Puede haber varias"] },
            { title: "Preciso", items: ["`WHERE id = 1`", "Exactamente una"] },
          ],
        },
      },
      {
        title: "Una transacción es un paréntesis",
        diagram: {
          kind: "flujo",
          steps: ["BEGIN", "Cambios", "SELECT para comprobar", "COMMIT o ROLLBACK"],
        },
      },
      {
        title: "Todo o nada",
        code: {
          language: "sql",
          source: `BEGIN;
INSERT INTO ventas (cliente_id, producto_id, cantidad, fecha)
VALUES (6, 1, 1, '2026-12-20');
UPDATE inventario SET unidades = unidades - 1
WHERE producto_id = 1;
COMMIT;`,
        },
        note: "inventario es una tabla de ejemplo. Si falla el segundo paso, el primero tampoco debe quedar.",
      },
      {
        title: "Borrar o desactivar",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Desactivar",
              items: ["`UPDATE clientes SET activo = 0`", "Conserva el historial", "Reversible"],
            },
            {
              title: "Borrar",
              items: ["`DELETE`", "Definitivo", "Necesario si alguien pide eliminar sus datos"],
            },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Nunca UPDATE o DELETE sin pensar en el WHERE.",
          "SELECT antes y después.",
          "Copia de seguridad antes de cambios grandes.",
        ],
      },
    ],
    activity: {
      title: "Cambios con red de seguridad",
      instructions: `Trabaja sobre una copia de \`tienda.db\`. Para cada cambio, entrega el \`SELECT\` previo, la orden y el \`SELECT\` posterior.

- Registra a un cliente nuevo y una compra suya.
- Sube 5 % los precios de Despensa, redondeados con \`ROUND\`.
- Completa el correo de Luis.
- Intenta borrar a Ana y explica el mensaje, con las claves foráneas activadas.
- Agrega una columna \`activo\` con \`ALTER TABLE clientes ADD COLUMN activo INTEGER NOT NULL DEFAULT 1\` y desactiva a Iván.

Por último, ejecuta a propósito un \`DELETE\` sin \`WHERE\` y recupera los datos revirtiendo los cambios. Escribe qué habría pasado si ya los hubieras guardado.`,
    },
    questions: [
      opcion(
        "¿Qué hace `UPDATE productos SET precio = 0`?",
        "Pone en 0 el precio de todos los productos, si la tabla lo permite",
        ["Da un error porque falta WHERE", "Cambia solo el primer producto", "No hace nada"],
        "Sin WHERE afecta a todas las filas. En nuestra tienda, la regla CHECK lo impediría.",
      ),
      opcion(
        "Antes de un DELETE, ¿qué paso reduce más el riesgo?",
        "Ejecutar un SELECT con el mismo WHERE",
        ["Escribirlo en mayúsculas", "Cerrar el programa", "Agregar LIMIT al nombre"],
        "Muestra exactamente qué filas se borrarían.",
      ),
      opcion(
        "Hiciste cambios dentro de una transacción y están mal. ¿Qué ejecutas?",
        "ROLLBACK",
        ["COMMIT", "BEGIN", "SELECT"],
        "Descarta los cambios que no se han confirmado.",
      ),
      opcion(
        "La base no te deja borrar un cliente que tiene ventas. ¿Por qué?",
        "Por la clave foránea: las ventas quedarían sin cliente",
        [
          "Porque DELETE solo funciona con productos",
          "Porque el cliente está conectado",
          "Porque falta un ORDER BY",
        ],
        "Protege la relación entre las tablas. Una alternativa es desactivarlo.",
      ),
      vf(
        "Después de COMMIT, ROLLBACK recupera los datos anteriores.",
        false,
        "COMMIT confirma de forma definitiva. Solo una copia de seguridad permitiría volver atrás.",
      ),
    ],
    resources: [
      ["SQLite: UPDATE (en inglés)", "https://www.sqlite.org/lang_update.html"],
      ["SQLite: transacciones (en inglés)", "https://www.sqlite.org/lang_transaction.html"],
    ],
  }),

  "Buenas prácticas y errores frecuentes": clase({
    description:
      "Escribes consultas que otras personas entienden, detectas resultados sospechosos y conoces la inyección SQL.",
    objectives: [
      "Escribir consultas legibles por pasos",
      "Dividir una consulta con WITH",
      "Validar un resultado antes de informarlo",
      "Explicar qué es la inyección SQL y cómo se evita",
    ],
    topics: [
      "Estilo y comentarios",
      "Consultas por pasos con WITH",
      "Validación de resultados",
      "Índices e inyección SQL",
    ],
    concepts: [
      [
        "CTE (WITH)",
        "Resultado temporal con nombre que se usa dentro de una consulta para dividirla en pasos.",
      ],
      [
        "Índice",
        "Estructura que acelera las búsquedas por una columna, a cambio de espacio y escrituras algo más lentas.",
      ],
      [
        "Inyección SQL",
        "Ataque en el que un texto escrito por una persona altera la consulta que ejecuta el programa.",
      ],
      [
        "Consulta parametrizada",
        "Consulta que envía los datos separados del código SQL, de modo que no se interpretan como órdenes.",
      ],
    ],
    theory: `Una consulta se escribe una vez y se lee muchas. La próxima persona que la lea probablemente serás tú, sin recordar nada.

## Legible

Pon cada parte en su línea, las palabras de SQL en mayúsculas y alias con sentido. Un comentario \`--\` debe explicar el porqué: "se excluyen las pruebas internas". Nombra las columnas en lugar de usar \`*\`.

## Por pasos

\`WITH\` te permite ponerle nombre a un resultado intermedio. Primero calculas el total de cada venta; después lo agrupas por mes. Puedes ejecutar y comprobar cada paso por separado, algo muy difícil con consultas anidadas.

## Desconfía del resultado

Que no haya error no significa que esté bien. Antes de informar un número:

- Compara la cantidad de filas con lo que esperabas.
- Calcula un caso a mano.
- Comprueba que las partes sumen el total.
- Pregunta qué pasa con los \`NULL\`.

## Velocidad

Si una consulta tarda, la causa habitual es que la base recorre toda la tabla. Un índice en la columna que filtras o unes la ayuda a llegar directo. No crees uno por columna: cada índice ocupa espacio y hace un poco más lentas las escrituras.

## Seguridad

Imagina un programa que arma la consulta pegando lo que alguien escribe. Si en el campo pone \`' OR '1'='1\`, la condición se vuelve siempre verdadera y el programa entrega todos los registros. Es la inyección SQL, y lleva décadas causando filtraciones.

La solución no es borrar comillas a mano. Es usar consultas parametrizadas: el programa envía \`WHERE correo = ?\` y el valor aparte. La base lo trata siempre como dato, nunca como código.`,
    example: `-- Ingresos por mes, en dos pasos que se pueden comprobar
WITH totales AS (
  SELECT substr(v.fecha, 1, 7) AS mes,
         v.cantidad * p.precio AS total
  FROM ventas v
  JOIN productos p ON p.id = v.producto_id
)
SELECT mes,
       COUNT(*) AS ventas,
       SUM(total) AS ingresos
FROM totales
GROUP BY mes
ORDER BY mes;
-- 2026-11  6  176200
-- 2026-12  4   78500

-- Control: 176200 + 78500 = 254700, igual al total general`,
    exampleLanguage: "sql",
    slidesTitle: "Buenas prácticas y errores frecuentes",
    slides: [
      {
        title: "Escribe para quien lee",
        code: {
          language: "sql",
          source: `-- Difícil
select * from ventas v,productos p where v.producto_id=p.id and p.categoria='Aseo'

-- Claro
SELECT v.fecha, p.nombre, v.cantidad
FROM ventas v
JOIN productos p ON p.id = v.producto_id
WHERE p.categoria = 'Aseo';`,
        },
      },
      {
        title: "Un paso, un nombre",
        code: {
          language: "sql",
          source: `WITH totales AS (
  SELECT v.cliente_id, v.cantidad * p.precio AS total
  FROM ventas v
  JOIN productos p ON p.id = v.producto_id
)
SELECT cliente_id, SUM(total) AS gastado
FROM totales
GROUP BY cliente_id;`,
        },
        note: "Ejecuta primero lo que está dentro del paréntesis y comprueba.",
      },
      {
        title: "Sin error no es lo mismo que correcto",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Cuántas filas esperaba?",
            "Calculo un caso a mano",
            "¿Las partes suman el total?",
            "¿Y los NULL?",
          ],
        },
      },
      {
        title: "Errores que verás muchas veces",
        diagram: {
          kind: "tabla",
          headers: ["Error", "Pista"],
          rows: [
            ["no such column", "Nombre mal escrito o falta el alias"],
            ["ambiguous column name", "Dos tablas tienen esa columna"],
            ['near "FROM": syntax error', "Suele sobrar una coma antes de FROM"],
            ["Cero filas", "Comparación con NULL o mayúsculas"],
          ],
        },
      },
      {
        title: "Índices",
        code: {
          language: "sql",
          source: "CREATE INDEX idx_ventas_cliente ON ventas (cliente_id);",
        },
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin índice", items: ["Recorre toda la tabla"] },
            {
              title: "Con índice",
              items: ["Va directo", "Ocupa espacio", "Escribir cuesta un poco más"],
            },
          ],
        },
      },
      {
        title: "Inyección SQL",
        code: {
          language: "sql",
          source: `-- La persona escribe:  ' OR '1'='1
SELECT * FROM clientes
WHERE correo = '' OR '1'='1';
-- Siempre verdadero: entrega todos los clientes`,
        },
      },
      {
        title: "La defensa: separar datos y código",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Peligroso", items: ["Pegar el texto dentro de la consulta"] },
            { title: "Seguro", items: ["`WHERE correo = ?`", "El valor viaja aparte"] },
          ],
        },
        note: "Se llama consulta parametrizada. Existe en todos los lenguajes.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Clara, por pasos y comprobada.",
          "Un número sin control no se informa.",
          "Nunca pegues texto de una persona dentro de SQL.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: diez preguntas de negocio",
      instructions: `Entrega un informe sobre la tienda con diez consultas. Debe incluir al menos: tres con \`JOIN\`, una con \`LEFT JOIN\`, tres con \`GROUP BY\`, una con \`HAVING\` y dos con \`WITH\`.

Para cada una escribe:

- La pregunta, como la haría la dueña del negocio.
- La consulta, con formato y un comentario si hace falta.
- El resultado y una conclusión de una frase.
- Cómo comprobaste que es correcto.

Cierra con dos recomendaciones para la tienda y una limitación de los datos: ¿qué no puedes afirmar con solo diez ventas?`,
    },
    questions: [
      opcion(
        "¿Qué ventaja principal da WITH?",
        "Dividir la consulta en pasos con nombre que se pueden comprobar",
        ["Hace que todo sea más rápido", "Permite borrar tablas", "Evita usar JOIN"],
        "Su mayor aporte es la claridad. La velocidad depende de cada motor.",
      ),
      opcion(
        "¿Cómo se previene la inyección SQL?",
        "Con consultas parametrizadas",
        [
          "Escribiendo SQL en mayúsculas",
          "Creando más índices",
          "Ocultando el nombre de las tablas",
        ],
        "El valor viaja separado y nunca se interpreta como parte de la consulta.",
      ),
      opcion(
        "Los ingresos por mes suman 250000 y el total general es 254700. ¿Qué haces?",
        "Buscar la diferencia antes de informar",
        ["Informar el mayor", "Informar el promedio de los dos", "Redondear"],
        "Si las partes no suman el total, alguna consulta deja filas fuera o las repite.",
      ),
      opcion(
        "¿Cuándo ayuda un índice?",
        "Cuando se filtra o une a menudo por esa columna en una tabla grande",
        [
          "En todas las columnas, siempre",
          "Solo en tablas vacías",
          "Cuando la consulta usa SELECT *",
        ],
        "Tiene un costo de espacio y de escritura, así que se crea donde aporta.",
      ),
      vf(
        "Si una consulta no da error, su resultado es correcto.",
        false,
        "Puede tener una condición equivocada o una unión que repite filas y aun así ejecutarse.",
      ),
    ],
    resources: [
      [
        "OWASP: prevención de inyección SQL (en inglés)",
        "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      ],
      ["SQLite: WITH (en inglés)", "https://www.sqlite.org/lang_with.html"],
    ],
  }),
};

export default content;
