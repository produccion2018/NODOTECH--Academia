import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "archivo",
    hello: "Vas a dejar de buscar en hojas interminables y a preguntarle directamente a los datos.",
    hook: [
      "Una pregunta bien hecha se responde en segundos",
      "«¿Qué clientes no compran desde marzo?» puede llevar una tarde en una hoja de cálculo. En SQL son cinco líneas, y mañana las vuelves a ejecutar.",
    ],
    firstWeek: [
      "Mira el diagrama de la base de ventas y reconoce sus tablas",
      "Escribe tres preguntas que un negocio querría responder",
      "Prepara el entorno de práctica con la segunda clase",
      "Ejecuta tu primera consulta y cuenta las filas que devuelve",
    ],
    ai: "Un asistente traduce preguntas a SQL con facilidad, y también cuenta dos veces una venta sin avisar. Primero escribe tu consulta; luego, si quieres, compárala con la suya y averigua por qué difieren.",
    doubts: [
      [
        "¿Puedo dañar algo practicando?",
        "No. Trabajas en una base de práctica que se puede volver a cargar",
      ],
      ["¿Sirve si uso Excel?", "Mucho: filtrar, ordenar y agrupar ya te resultan conocidos"],
      ["¿SQL es igual en todas partes?", "Lo central sí. Cambian detalles, como las fechas"],
    ],
    closing:
      "Todo parte de entender cómo está ordenada la información. Por eso la primera clase no tiene consultas: tiene tablas, claves y una venta seguida de punta a punta.",
  },
  intro: {
    photo: "servidores",
    lead: "SQL es el lenguaje para consultar bases de datos: describes qué quieres y la base decide cómo conseguirlo.",
    ideas: [
      [
        "Una consulta se lee como una frase",
        {
          kind: "tabla",
          headers: ["Parte", "Significa"],
          rows: [
            ["`SELECT nombre, ciudad`", "Muéstrame estas columnas"],
            ["`FROM clientes`", "de esta tabla"],
            ["`WHERE ciudad = 'Cartagena'`", "solo si cumplen esto"],
            ["`ORDER BY nombre`", "en este orden"],
          ],
        },
      ],
      [
        "Por qué no una sola tabla gigante",
        {
          kind: "comparacion",
          columns: [
            {
              title: "Todo junto",
              items: [
                "El teléfono del cliente se repite en cada venta",
                "Al cambiarlo hay que corregir cien filas",
              ],
            },
            {
              title: "Tablas relacionadas",
              items: ["El teléfono está una vez", "Cada venta apunta a su cliente"],
            },
          ],
        },
      ],
    ],
    tools: [
      ["Base de datos de práctica", "Una tienda con clientes, productos y ventas inventados"],
      ["Editor de consultas", "Escribir, ejecutar y ver el resultado"],
      ["Documento de texto", "Guardar cada consulta con la pregunta que responde"],
    ],
    closing:
      "Abre un documento y titúlalo con el nombre de tu informe. Cada vez que escribas una consulta útil, guárdala ahí con su pregunta: al final tendrás medio proyecto hecho.",
  },
  project: {
    brief:
      "La dueña de una tienda tiene dos años de ventas en una base y ninguna respuesta. Vas a entregarle un informe con diez preguntas de negocio, la consulta que responde cada una y qué debería hacer con el resultado. La tienda y sus datos son de práctica.",
    requirements: [
      "Diez preguntas distintas, escritas como las haría la dueña",
      "Al menos tres consultas con `JOIN` y tres con `GROUP BY`",
      "Una que use `LEFT JOIN` para encontrar ausencias",
      "Una comprobación por consulta: cómo sabes que el resultado es correcto",
      "Ninguna consulta con `SELECT *` en la versión final",
    ],
    deliverables: [
      "Archivo .sql con las diez consultas comentadas",
      "Informe con pregunta, resultado y recomendación de cada una",
      "Lista de datos dudosos que encontraste",
    ],
    criteria: [
      "Los totales coinciden con la comprobación",
      "No hay ventas contadas dos veces",
      "Las recomendaciones salen del resultado y no de una suposición",
      "Puedes modificar una consulta cuando cambia la pregunta",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Las primeras cinco preguntas",
      objective: "Responder con una sola tabla y aprender a comprobar antes de confiar.",
      steps: [
        "Escribe diez preguntas y ordénalas de la más útil a la menos útil para la dueña.",
        "Elige cinco que se respondan con una tabla y escribe sus consultas.",
        "Comprueba cada resultado por otro camino: contando filas, sumando un caso a mano o revisando un cliente.",
        "Anota qué filas te parecieron raras, como precios en cero o fechas futuras.",
      ],
      deliverable: "Cinco consultas comentadas con su comprobación y la lista de diez preguntas",
      criteria: [
        "La pregunta se entiende sin ver el código",
        "Cada resultado tiene su comprobación",
        "Los datos dudosos se señalan y no se borran",
      ],
      feedback:
        "Revisa si la consulta responde exactamente la pregunta: «clientes que compraron» no es lo mismo que «compras». Corrige eso antes de pasar a unir tablas.",
      days: 18,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "archivo",
      lead: "Conoces la tienda por dentro: qué tablas tiene, qué identifica a cada fila y cómo se conectan.",
      why: [
        "Quien no conoce sus tablas consulta a ciegas",
        "Antes de contar ventas hay que saber qué es una fila: ¿una factura completa o un producto dentro de ella? La respuesta cambia todos los totales.",
      ],
      ideas: [
        [
          "Una venta repartida en tablas",
          {
            kind: "flujo",
            steps: [
              "Cliente 12",
              "Venta 340 (cliente 12)",
              "Detalle: 2 cafés, 1 pan",
              "Productos: precio de cada uno",
            ],
          },
        ],
        [
          "Dos tipos de clave",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Clave primaria",
                items: ["Identifica una fila", "No se repite ni queda vacía"],
              },
              {
                title: "Clave foránea",
                items: ["Apunta a otra tabla", "Se repite: un cliente tiene muchas ventas"],
              },
            ],
          },
        ],
      ],
      before: [
        "Usas una hoja de cálculo con filas y columnas",
        "Puedes instalar o abrir el entorno que indica la clase",
      ],
      project:
        "Haces el mapa de la base: sin él no sabrías qué tabla responde cada pregunta del informe.",
      check: [
        "¿Por qué el nombre de una persona no sirve como clave primaria?",
        "¿Qué representa una fila de la tabla de detalle?",
        "¿Qué pasaría si una venta apunta a un cliente que no existe?",
      ],
      guide: {
        title: "El mapa de la tienda",
        objective: "documentar la base antes de consultarla.",
        minutes: 60,
        steps: [
          "Abre cada tabla y mira diez filas. Escribe en una frase qué representa una fila.",
          "Dibuja las tablas como cajas, marca la clave primaria y une las foráneas con flechas.",
          "Cuenta cuántas filas tiene cada una con `COUNT(*)`.",
          "Sigue a mano una venta: quién compró, qué y cuánto pagó. Anota por qué tablas pasaste.",
        ],
        deliverable: "Dibujo de la base y el recorrido de una venta",
        criteria: [
          "Cada tabla tiene su frase",
          "Las flechas salen de la clave foránea",
          "El total de la venta es correcto",
        ],
        feedback:
          "Si el total no cuadra, revisa si multiplicaste cantidad por precio en cada producto antes de sumar.",
      },
    },
    "modulo-2": {
      photo: "cuentas",
      lead: "Eliges columnas, filtras filas y resumes miles de registros en una línea.",
      why: [
        "Contar mal es peor que no contar",
        "Un total equivocado se ve igual de seguro que uno correcto. Por eso aquí cada consulta va con su comprobación.",
      ],
      ideas: [
        [
          "El orden en que piensa la base",
          {
            kind: "flujo",
            steps: ["`FROM`", "`WHERE`", "`GROUP BY`", "`HAVING`", "`SELECT`", "`ORDER BY`"],
          },
          "Por eso `WHERE` no puede usar un total: todavía no se ha calculado.",
        ],
        [
          "Agrupar es hacer montones",
          {
            kind: "tabla",
            headers: ["Pregunta", "Montones por", "Cuenta"],
            rows: [
              ["Ventas por mes", "mes", "`COUNT(*)`"],
              ["Ingreso por ciudad", "ciudad", "`SUM(total)`"],
              ["Compra promedio", "ninguno", "`AVG(total)`"],
            ],
          },
        ],
      ],
      before: ["Tienes el mapa de la base a la vista", "Sabes qué es una fila en cada tabla"],
      project: "Respondes las primeras cinco preguntas del informe y las entregas para revisión.",
      check: [
        "¿Qué diferencia hay entre `WHERE` y `HAVING`?",
        "¿Cómo buscas filas sin teléfono?",
        "¿Por qué `LIMIT` sin `ORDER BY` da resultados que no significan nada?",
      ],
      guide: {
        title: "Preguntar y comprobar",
        objective: "practicar filtros y agrupaciones con preguntas de tu informe.",
        minutes: 90,
        steps: [
          "Escribe una consulta para los productos de menos de 10.000 pesos, del más caro al más barato.",
          "Busca clientes sin correo. Prueba con `= NULL` y con `IS NULL` y explica la diferencia.",
          "Cuenta ventas por mes y quédate con los meses de más de 20.",
          "Comprueba el mes mayor filtrando solo ese mes y contando sus filas.",
          "Reescribe una consulta con nombres de columna que la dueña entienda usando `AS`.",
        ],
        deliverable: "Archivo con cinco consultas y la comprobación de la tercera",
        criteria: [
          "`WHERE` y `HAVING` están en su lugar",
          "La comprobación usa otro camino",
          "Los encabezados son legibles",
        ],
        feedback:
          "Si la base se queja de una columna que no está agrupada, decide: o va en `GROUP BY` o se resume con una función.",
      },
    },
    "modulo-3": {
      photo: "fibra",
      lead: "Unes tablas, modificas datos con red de seguridad y dejas consultas que otros entienden.",
      why: [
        "Las buenas respuestas cruzan información",
        "Qué producto prefiere cada ciudad no está en ninguna tabla. Aparece cuando unes tres.",
      ],
      ideas: [
        [
          "Quién se queda en la unión",
          {
            kind: "comparacion",
            columns: [
              {
                title: "`INNER JOIN`",
                items: ["Solo los que coinciden", "Clientes que compraron"],
              },
              {
                title: "`LEFT JOIN`",
                items: ["Todos los de la izquierda", "También los que nunca compraron"],
              },
            ],
          },
        ],
        [
          "Borrar con cinturón de seguridad",
          {
            kind: "flujo",
            steps: [
              "`SELECT` con el mismo `WHERE`",
              "¿Son las filas correctas?",
              "`BEGIN`",
              "`DELETE`",
              "Revisa",
              "`COMMIT` o `ROLLBACK`",
            ],
          },
          "Un `DELETE` sin `WHERE` vacía la tabla completa.",
        ],
      ],
      before: [
        "Corregiste las cinco primeras consultas",
        "Distingues contar compras de contar clientes",
      ],
      project: "Escribes las cinco preguntas que cruzan tablas y armas el informe final.",
      check: [
        "¿Por qué un total puede inflarse después de un `JOIN`?",
        "¿Cómo encuentras productos que nunca se vendieron?",
        "¿Qué haces antes de ejecutar un `UPDATE`?",
      ],
      guide: {
        title: "Cruzar sin duplicar",
        objective: "unir tablas y demostrar que el total sigue siendo cierto.",
        minutes: 110,
        steps: [
          "Suma el total de ventas con una sola tabla y anótalo: será tu referencia.",
          "Une ventas con detalle y vuelve a sumar ese mismo total. Explica por qué creció.",
          "Corrige la consulta sumando cantidad por precio del detalle y compárala con la referencia.",
          "Busca clientes sin compras con `LEFT JOIN` e `IS NULL`.",
          "En una transacción, cambia un precio, revisa el resultado y deshaz el cambio.",
        ],
        deliverable: "Consultas comentadas y tu explicación del total inflado",
        criteria: [
          "Muestra el total errado y el corregido",
          "Encuentra a los clientes sin compras",
          "El cambio quedó deshecho",
        ],
        feedback:
          "Si el `LEFT JOIN` no muestra ausencias, mira tu `WHERE`: una condición sobre la tabla derecha las elimina. Pásala al `ON`.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: SQL desde cero",
      questions: [
        opcion(
          "En la tabla de ventas aparece varias veces `cliente_id = 7`. Eso significa que",
          "ese cliente hizo varias compras",
          ["hay un error de datos", "la clave primaria se repitió", "el cliente está duplicado"],
          "Una clave foránea puede repetirse; la primaria no.",
        ),
        opcion(
          "Quieres los clientes de Cartagena o Turbaco. ¿Cuál condición es correcta?",
          "`ciudad IN ('Cartagena', 'Turbaco')`",
          [
            "`ciudad = 'Cartagena' AND ciudad = 'Turbaco'`",
            "`ciudad = 'Cartagena', 'Turbaco'`",
            "`ciudad LIKE 'Cartagena Turbaco'`",
          ],
          "Una fila no puede tener dos ciudades a la vez, por eso `AND` no devuelve nada.",
        ),
        opcion(
          "¿Cómo se buscan productos sin descripción cargada?",
          "`WHERE descripcion IS NULL`",
          ["`WHERE descripcion = NULL`", "`WHERE descripcion = 0`", "`WHERE NOT descripcion`"],
          "Nada es igual a `NULL`; se pregunta con `IS NULL`.",
        ),
        opcion(
          "Los cinco productos más caros se obtienen con",
          "`ORDER BY precio DESC LIMIT 5`",
          ["`LIMIT 5`", "`ORDER BY precio LIMIT 5`", "`WHERE precio = MAX(5)`"],
          "Sin `DESC` saldrían los más baratos.",
        ),
        opcion(
          "Se necesitan ciudades con más de 50 ventas. La condición va en",
          "`HAVING COUNT(*) > 50`",
          ["`WHERE COUNT(*) > 50`", "`ORDER BY COUNT(*) > 50`", "`SELECT COUNT(*) > 50`"],
          "`WHERE` actúa antes de agrupar, cuando el conteo no existe.",
        ),
        vf(
          "`COUNT(telefono)` y `COUNT(*)` pueden dar números distintos sobre la misma tabla.",
          true,
          "`COUNT(columna)` no cuenta los valores nulos.",
        ),
        opcion(
          "Al unir ventas con su detalle, el ingreso total se triplica. ¿Qué pasó?",
          "Cada venta se repite por cada producto y se sumó su total varias veces",
          ["El `JOIN` perdió filas", "Faltó `ORDER BY`", "Los precios están en otra moneda"],
          "Se suma el importe del detalle, o se calcula el total antes de unir.",
        ),
        opcion(
          "Para listar todos los productos, incluso los que nunca se vendieron, se parte de productos y se usa",
          "`LEFT JOIN` con el detalle",
          ["`INNER JOIN` con el detalle", "`GROUP BY` sin unión", "`WHERE vendido = 0`"],
          "La unión izquierda conserva productos sin coincidencia.",
        ),
        opcion(
          "Vas a ejecutar `UPDATE productos SET precio = 5000`. ¿Qué falta con más urgencia?",
          "Un `WHERE`",
          ["Un `LIMIT`", "Un `JOIN`", "Un alias"],
          "Sin condición, todos los productos quedarían al mismo precio.",
        ),
        opcion(
          "¿Qué permite deshacer un borrado que acabas de hacer dentro de una transacción abierta?",
          "`ROLLBACK`",
          ["`COMMIT`", "`REVERT`", "`SELECT`"],
          "Después de `COMMIT` ya no se puede deshacer así.",
        ),
      ],
    },
  },
});
