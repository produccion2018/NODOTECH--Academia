import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "cuentas",
    hello:
      "Aprenderás a recibir una tabla desordenada y devolver una respuesta que alguien pueda usar para decidir, contando también lo que no sabes.",
    hook: [
      "¿Por qué bajaron las ventas en marzo?",
      "Todo el mundo tiene una opinión. Tú vas a tener la tabla, los pasos y la honestidad de decir hasta dónde llega la evidencia.",
    ],
    firstWeek: [
      "Busca una pregunta de tu entorno que se responda con registros",
      "Pregunta quién tiene los datos y si puedes usarlos",
      "Mira la primera clase y clasifica diez datos de tu vida diaria",
      "Crea una carpeta con tres subcarpetas: original, trabajo y resultados",
    ],
    ai: "Un asistente puede explicarte una fórmula o un error. No le entregues bases con datos de personas, y no aceptes una conclusión que no puedas reproducir con tus propios pasos.",
    doubts: [
      [
        "¿Hay que ser bueno en matemáticas?",
        "Alcanza con porcentajes, promedios y ganas de comprobar",
      ],
      [
        "¿Necesito Windows?",
        "Para Power BI Desktop, sí. En las clases hay alternativa para seguir sin él",
      ],
      ["¿De dónde saco datos?", "De registros propios autorizados o de portales de datos abiertos"],
    ],
    closing: "La carpeta «original» no se toca nunca. Esa costumbre te va a salvar más de una vez.",
  },
  intro: {
    photo: "archivo",
    lead: "Una carrera sobre preguntas. Las herramientas cambian; la forma de responder con cuidado, no tanto.",
    ideas: [
      [
        "El camino de una respuesta",
        {
          kind: "flujo",
          steps: [
            "Pregunta",
            "Fuente",
            "Limpieza",
            "Consulta",
            "Gráfico",
            "Conclusión",
            "Decisión",
          ],
        },
      ],
      [
        "¿Con qué herramienta?",
        {
          kind: "tabla",
          headers: ["Situación", "Herramienta"],
          rows: [
            ["Mil filas y una duda rápida", "Excel"],
            ["Varias tablas relacionadas", "SQL"],
            ["Repetir lo mismo cada mes", "Python"],
            ["Que otros miren y filtren", "Power BI"],
          ],
        },
      ],
    ],
    tools: [
      ["Excel o Google Sheets", "Limpiar, calcular y explorar"],
      ["Un gestor SQL", "Consultar y cruzar tablas"],
      ["Python con pandas", "Automatizar pasos repetidos"],
      ["Power BI", "Tableros interactivos"],
      ["Bitácora", "Anotar cada decisión sobre los datos"],
    ],
    closing:
      "La bitácora parece burocracia hasta que alguien pregunta «¿y por qué quitaste esas filas?». Empiézala hoy.",
  },
  project: {
    brief:
      "Respondes una pregunta de tu entorno de principio a fin. Consigues la fuente, documentas la limpieza, consultas con SQL, analizas con Excel o Python, construyes un tablero y lo presentas a quien puede decidir. Otra persona debe llegar a tu mismo resultado siguiendo tus pasos.",
    requirements: [
      "Pregunta concreta, con la decisión que ayudará a tomar",
      "Fuente autorizada o abierta, con enlace y fecha",
      "Original intacto y diccionario de variables",
      "Bitácora con cada cambio y cuántas filas afectó",
      "Cinco consultas SQL, una de ellas con unión de tablas",
      "Análisis en Excel o Python que se pueda volver a ejecutar",
      "Tablero con tres a cinco indicadores definidos",
      "Datos personales eliminados o anonimizados",
    ],
    deliverables: [
      "Carpeta con original, trabajo, consultas y resultados",
      "Bitácora y diccionario",
      "Tablero",
      "Presentación de diez minutos con recomendación y límites",
    ],
    criteria: [
      "Alguien repite los pasos y obtiene el mismo número",
      "Cada gráfico responde una parte de la pregunta",
      "Se dice qué no se puede concluir",
      "La recomendación es realizable para quien decide",
    ],
  },
  milestones: [
    {
      after: "m6",
      title: "Pregunta, fuente y datos limpios",
      objective: "Tener una base confiable antes de analizar.",
      steps: [
        "Escribe la pregunta y la decisión que depende de ella.",
        "Describe la fuente: quién la recogió, cuándo, para qué y con qué permiso.",
        "Limpia sobre una copia y registra cada cambio con filas afectadas.",
        "Escribe el diccionario: qué significa cada columna y qué valores admite.",
      ],
      deliverable: "Original, copia limpia, bitácora y diccionario",
      criteria: [
        "El original no cambió",
        "Las filas de inicio menos las quitadas dan las finales",
        "No hay datos que identifiquen personas",
      ],
      feedback:
        "Cuenta las filas en cada paso. Si no cuadran, detente: sumar totales sobre una base que perdió registros solo produce gráficos bonitos y falsos.",
      days: 120,
    },
    {
      after: "m9",
      title: "Consultas y primer hallazgo",
      objective: "Responder partes de la pregunta con dos herramientas que coincidan.",
      steps: [
        "Carga los datos en tablas relacionadas.",
        "Escribe cinco consultas y explica qué responde cada una.",
        "Repite dos resultados con Excel o Python y compáralos.",
        "Redacta un hallazgo provisional y dos explicaciones posibles.",
      ],
      deliverable: "Consultas comentadas, comprobación y hallazgo provisional",
      criteria: [
        "Los dos métodos coinciden o se explica la diferencia",
        "La unión no duplicó filas",
        "Hay más de una explicación",
      ],
      feedback:
        "Si el total creció al unir tablas, hay claves repetidas. Cuenta filas antes y después de cada unión y corrige eso primero.",
      days: 200,
    },
    {
      after: "m12",
      title: "Tablero en prueba",
      objective: "Comprobar que el tablero responde a la persona que decidirá.",
      steps: [
        "Entrega el tablero con sus indicadores definidos por escrito.",
        "Siéntate con quien decide y pídele que responda tres preguntas usándolo, sin ayuda.",
        "Anota dónde duda y qué interpreta mal.",
        "Corrige y muestra el antes y el después.",
      ],
      deliverable: "Tablero, notas de la sesión y versión corregida",
      criteria: [
        "La persona respondió al menos dos preguntas",
        "Cada indicador tiene fórmula y fecha",
        "Los cambios vienen de lo observado",
      ],
      feedback:
        "Cuando alguien interpreta al revés un gráfico, el gráfico está mal. Cambia título, orden o tipo antes de escribir una nota explicativa.",
      days: 260,
    },
  ],
  modules: {
    m1: {
      photo: "archivo",
      lead: "Distingues tipos de datos y conviertes una curiosidad en una pregunta que se pueda contestar.",
      why: [
        "Una mala pregunta produce tres semanas de trabajo inútil",
        "«Analiza las ventas» no tiene final. «¿Qué día conviene abrir más tarde?» sí.",
      ],
      ideas: [
        [
          "De la queja a la pregunta",
          {
            kind: "tabla",
            headers: ["Lo que dicen", "Lo que se puede responder"],
            rows: [
              ["«No viene nadie»", "¿Cuántas personas entran por hora y día?"],
              ["«La gente se queja mucho»", "¿Qué motivo aparece más y desde cuándo?"],
              ["«Estamos creciendo»", "¿Cuánto cambió frente al mismo mes del año pasado?"],
            ],
          },
        ],
        [
          "El tipo decide qué puedes hacer",
          {
            kind: "comparacion",
            columns: [
              { title: "Se cuenta", items: ["Barrio", "Motivo", "Sí o no"] },
              { title: "Se promedia", items: ["Edad", "Minutos", "Pesos"] },
            ],
          },
          "Un código postal lleva números, pero no se promedia.",
        ],
      ],
      before: ["Sabes ordenar carpetas y archivos", "Tienes al menos dos dudas sobre tu entorno"],
      project: "Eliges la pregunta de tu proyecto y averiguas si existen los datos.",
      check: [
        "¿Qué decisión cambia con la respuesta?",
        "¿Qué representa cada fila?",
        "¿Quién quedó fuera de esos registros?",
      ],
      guide: {
        title: "Tres preguntas a prueba",
        objective: "elegir una pregunta que tenga datos y utilidad.",
        minutes: 75,
        steps: [
          "Escribe tres preguntas sobre tu trabajo, barrio o estudio.",
          "Para cada una anota quién decide algo con la respuesta.",
          "Busca una fuente posible y revisa permiso, fecha y qué representa cada fila.",
          "Señala qué personas o casos faltarían en esos datos.",
          "Elige una y explica por qué dejaste las otras.",
        ],
        deliverable: "Ficha de las tres preguntas y la elegida",
        criteria: [
          "La elegida tiene fuente accesible",
          "Se nombra a quien decide",
          "Se reconoce quién falta",
        ],
        feedback:
          "Si no encuentras datos, reduce la pregunta: un solo barrio, un solo mes, un solo producto. O recógelos tú con un registro sencillo.",
      },
    },
    m2: {
      photo: "teclado",
      lead: "Usas Excel como mesa de trabajo: tablas ordenadas, fórmulas que se copian y referencias que no se rompen.",
      why: [
        "La forma de la hoja decide lo que vendrá",
        "Títulos combinados, colores con significado y totales en medio impiden casi todo análisis. Una fila por caso lo permite.",
      ],
      ideas: [
        [
          "Para leer y para analizar",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Hoja para leer",
                items: ["Un bloque por mes", "Celdas combinadas", "Totales entre filas"],
              },
              {
                title: "Tabla para analizar",
                items: [
                  "Una fila por registro",
                  "Una columna por variable",
                  "Totales en otra hoja",
                ],
              },
            ],
          },
        ],
        [
          "El signo que sostiene la fórmula",
          {
            kind: "tabla",
            headers: ["Escribes", "Al copiar hacia abajo"],
            rows: [
              ["`=B2*C2`", "Cambian las dos"],
              ["`=B2*$F$1`", "F1 queda fija"],
              ["`=B$2`", "Se fija la fila"],
            ],
          },
        ],
      ],
      before: ["Sabes qué representa cada fila", "Tienes tu carpeta «original» protegida"],
      project: "Pasas tu fuente a una tabla con una fila por registro.",
      check: [
        "¿Hay alguna celda que guarde dos datos?",
        "¿Qué pasa con tu fórmula al copiarla?",
        "¿Dónde están los supuestos?",
      ],
      guide: {
        title: "Desarmar un informe",
        objective: "convertir una hoja hecha para imprimir en una tabla analizable.",
        minutes: 90,
        steps: [
          "Consigue o crea un informe con meses en bloques y celdas combinadas.",
          "Decide qué será una fila y cuáles las columnas.",
          "Construye la tabla sin borrar el informe.",
          "Comprueba que los totales por mes coincidan con los originales.",
          "Agrega una hoja de supuestos con valores fijos y úsalos en las fórmulas.",
        ],
        deliverable: "Informe, tabla y comprobación de totales",
        criteria: [
          "Los totales cuadran",
          "No hay celdas combinadas en la tabla",
          "Los supuestos están aparte",
        ],
        feedback: "Si un total no cuadra, busca filas de subtotal que se colaron como registros.",
      },
    },
    m3: {
      photo: "calculadora",
      lead: "Lees y encadenas fórmulas de varias funciones, y descubres rápido cuál de sus partes falla.",
      why: [
        "Una fórmula larga es un párrafo",
        "Se entiende si se lee por dentro, parte por parte. Quien aprende a desarmarla deja de temerle a la hoja que heredó de otro.",
      ],
      ideas: [
        [
          "Desde adentro hacia afuera",
          {
            kind: "flujo",
            steps: [
              "`ESPACIOS(A2)`",
              "limpia el texto",
              "`MAYUSC(…)`",
              "lo unifica",
              '`SI(…="";"FALTA";…)`',
              "marca el vacío",
            ],
          },
        ],
        [
          "Cuando una celda se queja",
          {
            kind: "tabla",
            headers: ["Error", "Busca"],
            rows: [
              ["#¡DIV/0!", "Un divisor vacío o en cero"],
              ["#N/D", "Un valor que no se encontró"],
              ["#¡VALOR!", "Texto donde iba un número"],
              ["#¡REF!", "Una celda borrada"],
            ],
          },
        ],
      ],
      before: ["Usas referencias fijas y relativas", "Tu tabla tiene una fila por registro"],
      project: "Agregas columnas calculadas que preparan las respuestas de tu pregunta.",
      check: [
        "¿Puedes explicar tu fórmula más larga en una frase?",
        "¿Qué error estás ocultando con `SI.ERROR`?",
        "¿Convendría dividirla en dos columnas?",
      ],
      guide: {
        title: "Autopsia de una fórmula",
        objective: "entender, simplificar y probar una fórmula ajena.",
        minutes: 60,
        steps: [
          "Consigue una fórmula con al menos tres funciones anidadas, de una hoja tuya o de una clase.",
          "Escríbela separando cada función en una línea.",
          "Divide el cálculo en columnas auxiliares.",
          "Prueba un caso normal, uno vacío y uno con texto.",
          "Decide qué versión dejarías y justifica.",
        ],
        deliverable: "Fórmula explicada y tabla de pruebas",
        criteria: [
          "Cada parte tiene su explicación",
          "Se probó el caso vacío",
          "La decisión considera a quien la leerá después",
        ],
        feedback:
          "Si no logras seguirla, usa «Evaluar fórmula» y avanza paso por paso: verás el valor exacto donde se tuerce.",
      },
    },
    m4: {
      photo: "cuentas",
      lead: "Resumes, clasificas y cruzas tablas con las funciones que se usan todos los días.",
      why: [
        "Buscar a mano entre dos listas",
        "Es el trabajo invisible de muchas oficinas. Una función de búsqueda bien puesta lo hace en segundos, y una mal puesta se equivoca en silencio.",
      ],
      ideas: [
        [
          "Elegir la función por la pregunta",
          {
            kind: "tabla",
            headers: ["Pregunta", "Función"],
            rows: [
              ["¿Cuántos casos cumplen?", "`CONTAR.SI.CONJUNTO`"],
              ["¿Cuánto suman?", "`SUMAR.SI.CONJUNTO`"],
              ["¿Qué nombre tiene este código?", "`BUSCARX` o `BUSCARV`"],
              ["¿Pasa o no pasa?", "`SI`"],
            ],
          },
        ],
        [
          "La búsqueda aproximada engaña",
          {
            kind: "comparacion",
            columns: [
              { title: "Exacta", items: ["Si no está, avisa"] },
              { title: "Aproximada", items: ["Devuelve el más cercano", "Parece correcto"] },
            ],
          },
          "En `BUSCARV` el último argumento decide: `FALSO` es exacta.",
        ],
      ],
      before: ["Desarmas una fórmula anidada", "Tienes una tabla de códigos o categorías"],
      project: "Cruzas tus datos con una segunda tabla: tarifas, zonas o categorías.",
      check: [
        "¿Cuántos códigos no encontraron pareja?",
        "¿Hay claves repetidas en la segunda tabla?",
        "¿El promedio esconde un valor extremo?",
      ],
      guide: {
        title: "Dos listas, una respuesta",
        objective: "cruzar tablas y contar lo que no coincide.",
        minutes: 75,
        steps: [
          "Prepara una tabla de ventas y otra de productos, con dos códigos que no existan y uno con espacio al final.",
          "Trae el nombre y la categoría con búsqueda exacta.",
          "Cuenta y explica los que no encontraron pareja.",
          "Resume por categoría con funciones condicionales.",
          "Comprueba que la suma de categorías más los «sin pareja» sea el total.",
        ],
        deliverable: "Archivo con el cruce y la comprobación",
        criteria: [
          "Los faltantes se cuentan y no se ocultan",
          "El total cuadra",
          "Se encontró el espacio sobrante",
        ],
        feedback:
          "Si un código «que sí existe» no aparece, compara su largo con `LARGO`: el espacio invisible se delata ahí.",
      },
    },
    m5: {
      photo: "pizarra",
      lead: "Haces preguntas a miles de filas arrastrando campos y eliges el gráfico que las cuenta.",
      why: [
        "Diez preguntas en diez minutos",
        "Una tabla dinámica permite equivocarse barato: mueves un campo, miras, vuelves atrás. Es la mejor forma de conocer unos datos.",
      ],
      ideas: [
        [
          "Un cruce, tres lecturas",
          {
            kind: "tabla",
            headers: ["Muestras", "Responde"],
            rows: [
              ["Suma", "¿Dónde se vende más?"],
              ["% de la fila", "¿Cómo se reparte cada tienda?"],
              ["Promedio", "¿Cuánto gasta cada cliente?"],
            ],
          },
        ],
        [
          "Tres trampas",
          [
            "Olvidar actualizar después de cambiar los datos",
            "Contar filas cuando querías contar personas",
            "Comparar meses con distinto número de días",
          ],
        ],
      ],
      before: ["Tus categorías están unificadas", "Sabes qué cuenta cada fila"],
      project: "Exploras tu base y anotas tres pistas para tu pregunta.",
      check: [
        "¿Suma o promedio?",
        "¿Se actualizó tras el último cambio?",
        "¿Qué cruce no sirvió y qué te enseñó?",
      ],
      guide: {
        title: "Diez cruces y tres pistas",
        objective: "explorar sin perderse y quedarte con lo importante.",
        minutes: 75,
        steps: [
          "Escribe cinco preguntas antes de crear la tabla.",
          "Haz diez cruces y anota en una línea qué viste en cada uno.",
          "Elige los tres que ayudan a tu pregunta.",
          "Crea un gráfico para cada uno con título que diga el hallazgo.",
          "Comprueba un valor filtrando la tabla original a mano.",
        ],
        deliverable: "Notas de los diez cruces y tres gráficos",
        criteria: [
          "Se conservaron los cruces inútiles en las notas",
          "Un valor se comprobó a mano",
          "Los títulos afirman algo",
        ],
        feedback:
          "Si los diez cruces dicen lo mismo, te falta una variable de tiempo o de lugar. Busca si puedes agregarla.",
      },
    },
    m6: {
      photo: "biblioteca",
      lead: "Corriges errores, vacíos y duplicados dejando rastro de cada decisión.",
      why: [
        "Limpiar es decidir, y decidir cambia el resultado",
        "Quitar una fila con edad de 180 parece obvio. ¿Y una compra veinte veces mayor que el resto? Puede ser un error o tu mejor cliente.",
      ],
      ideas: [
        [
          "¿Qué hago con un vacío?",
          {
            kind: "tabla",
            headers: ["Causa", "Decisión posible"],
            rows: [
              ["No aplica", "Escribir «no aplica»"],
              ["No se preguntó", "Dejar vacío y decir cuántos"],
              ["Es cero y nadie lo escribió", "Confirmar antes de poner 0"],
              ["No se sabe", "No inventar"],
            ],
          },
        ],
        [
          "Una línea de bitácora",
          {
            kind: "flujo",
            steps: [
              "Problema: 14 duplicados",
              "Regla: mismo pedido y hora",
              "Acción: conservar el primero",
              "Antes: 2.310",
              "Después: 2.296",
            ],
          },
        ],
      ],
      before: ["Exploraste la base y viste rarezas", "Conservas el original"],
      project: "Terminas la limpieza y presentas la primera preentrega.",
      check: [
        "¿Cuántas filas quitaste y por qué regla?",
        "¿El valor extremo es error o caso real?",
        "¿Alguien podría repetir tus pasos?",
      ],
      guide: {
        title: "Limpieza con testigos",
        objective: "limpiar una base de modo que otro llegue al mismo resultado.",
        minutes: 150,
        steps: [
          "Cuenta filas, vacíos y duplicados antes de empezar.",
          "Escribe reglas para fechas, categorías, extremos y vacíos.",
          "Aplícalas en una copia y anota cuántas filas cambió cada una.",
          "Entrega original y reglas a otra persona para que las aplique.",
          "Comparen los totales y corrige la regla que se entendió distinto.",
        ],
        deliverable: "Bitácora, copia limpia y comparación",
        criteria: [
          "Las cuentas cuadran",
          "Los extremos tienen explicación",
          "La segunda persona llegó al mismo número o la regla se corrigió",
        ],
        feedback:
          "Si difieren por pocas filas, mira los casos límite: mayúsculas, horas sin zona, espacios. Ahí se esconden las reglas incompletas.",
      },
    },
    m7: {
      photo: "terminal",
      lead: "Le preguntas a una base con SQL y dejas escrita la pregunta para repetirla cuando quieras.",
      why: [
        "Una consulta es una receta",
        "En una hoja, lo que hiciste con el ratón se olvida. En SQL queda escrito y cualquiera puede revisarlo.",
      ],
      ideas: [
        [
          "Una consulta en voz alta",
          {
            kind: "flujo",
            steps: [
              "`SELECT` barrio, total",
              "`FROM` pedidos",
              "`WHERE` mayo",
              "`GROUP BY` barrio",
              "`ORDER BY` total",
            ],
          },
        ],
        [
          "¿Filtro antes o después de agrupar?",
          {
            kind: "comparacion",
            columns: [
              { title: "`WHERE`", items: ["Quita filas antes", "Pedidos de mayo"] },
              {
                title: "`HAVING`",
                items: ["Quita grupos después", "Barrios con más de 50 pedidos"],
              },
            ],
          },
        ],
      ],
      before: ["Tu base está limpia", "Resumes con tablas dinámicas"],
      project: "Escribes las primeras consultas de tu pregunta y haces el parcial de la etapa.",
      check: [
        "¿Tu consulta cuenta filas o personas?",
        "¿Qué hace SQL con los vacíos al promediar?",
        "¿El resultado coincide con tu tabla dinámica?",
      ],
      guide: {
        title: "La misma pregunta, dos caminos",
        objective: "comprobar SQL contra Excel.",
        minutes: 100,
        steps: [
          "Carga tu base limpia en una tabla SQL.",
          "Escribe cinco preguntas, de sencilla a difícil.",
          "Respóndelas con consultas comentadas.",
          "Repite tres con una tabla dinámica.",
          "Explica cualquier diferencia, por pequeña que sea.",
        ],
        deliverable: "Archivo de consultas y tabla de comparación",
        criteria: [
          "Cada consulta dice qué responde",
          "Las diferencias están explicadas",
          "Se usó `GROUP BY` y un filtro de grupo",
        ],
        feedback:
          "Las diferencias suelen venir de vacíos, mayúsculas o fechas cargadas como texto. Revisa los tipos de columna primero.",
      },
    },
    m8: {
      photo: "servidores",
      lead: "Organizas información en tablas relacionadas y las unes sin inflar los resultados.",
      why: [
        "Todo en una tabla gigante",
        "El teléfono del cliente repetido en cuatrocientas filas, tres de ellas distintas. ¿Cuál es el bueno? Las relaciones evitan esa pregunta.",
      ],
      ideas: [
        [
          "¿Qué unión necesito?",
          {
            kind: "comparacion",
            columns: [
              { title: "`INNER JOIN`", items: ["Solo lo que coincide", "Clientes que compraron"] },
              {
                title: "`LEFT JOIN`",
                items: ["Todo lo de la izquierda", "Incluye a los que no compraron"],
              },
            ],
          },
        ],
        [
          "La unión que multiplica",
          {
            kind: "tabla",
            headers: ["Momento", "Filas", "Suma"],
            rows: [
              ["Pedidos", "100", "$5 millones"],
              ["Unida con pagos", "130", "$6,4 millones"],
              ["Correcto: resumir pagos primero", "100", "$5 millones"],
            ],
          },
          "Cifras inventadas. Treinta pedidos tenían dos pagos.",
        ],
      ],
      before: ["Agrupas y filtras en SQL", "Tienes al menos dos tablas del mismo tema"],
      project: "Diseñas las tablas de tu proyecto y escribes la consulta que las une.",
      check: [
        "¿Cuántas filas había antes y después de unir?",
        "¿Qué casos quedaron sin pareja?",
        "¿Qué columna identifica cada fila sin repetirse?",
      ],
      guide: {
        title: "Contar antes y después",
        objective: "unir tablas con la seguridad de no duplicar.",
        minutes: 100,
        steps: [
          "Dibuja tus tablas con claves y relaciones.",
          "Cuenta filas y totales de cada una por separado.",
          "Únelas con `LEFT JOIN` y vuelve a contar.",
          "Provoca una duplicación agregando dos pagos a un pedido y observa el total.",
          "Corrígela resumiendo antes de unir.",
        ],
        deliverable: "Diagrama, consultas y tabla de conteos",
        criteria: [
          "Hay conteo antes y después",
          "La duplicación se explica",
          "Los casos sin pareja están identificados",
        ],
        feedback:
          "Nunca arregles una duplicación con `DISTINCT` sin saber de dónde viene: puede esconder el problema y dejar la suma mal.",
      },
    },
    m9: {
      photo: "teclas",
      lead: "Escribes en Python los pasos que ya sabes hacer a mano, para que se repitan solos.",
      why: [
        "El mismo archivo, cada primer lunes",
        "Si haces lo mismo doce veces al año, vale la pena escribirlo una. Y el programa no se salta un paso por cansancio.",
      ],
      ideas: [
        [
          "Lo que ya sabes, en pandas",
          {
            kind: "tabla",
            headers: ["En Excel", "En pandas"],
            rows: [
              ["Filtrar", '`df[df["mes"] == 5]`'],
              ["Tabla dinámica", '`df.groupby("barrio")["total"].sum()`'],
              ["Buscar en otra tabla", '`df.merge(zonas, on="codigo")`'],
              ["Quitar duplicados", "`df.drop_duplicates()`"],
            ],
          },
        ],
        [
          "Primero mirar",
          {
            kind: "flujo",
            steps: [
              "`df.shape`",
              "`df.head()`",
              "`df.info()`",
              "`df.isna().sum()`",
              "Ahora sí, calcular",
            ],
          },
        ],
      ],
      before: ["Tienes reglas de limpieza escritas", "Tus consultas SQL están comprobadas"],
      project: "Automatizas tu limpieza y un resumen. Es la segunda preentrega.",
      check: [
        "¿Qué pasa si el archivo del mes que viene trae otra columna?",
        "¿Tu programa toca el original?",
        "¿Cuántas filas entran y cuántas salen?",
      ],
      guide: {
        title: "La limpieza que se repite",
        objective: "convertir tu bitácora en un programa.",
        minutes: 150,
        steps: [
          "Lee el archivo original y muestra tamaño, tipos y vacíos.",
          "Escribe una instrucción por cada regla de tu bitácora, con un comentario.",
          "Imprime cuántas filas quedan tras cada paso.",
          "Guarda el resultado con otro nombre y compáralo con tu limpieza manual.",
          "Prueba con un archivo al que le falte una columna y haz que avise con claridad.",
        ],
        deliverable: "Programa o cuaderno y comparación",
        criteria: [
          "Coincide con la limpieza manual",
          "El original queda intacto",
          "El aviso de error se entiende",
        ],
        feedback:
          "Si no coincide, compara los conteos paso por paso: el primero distinto te dice qué regla se interpretó de otra forma.",
      },
    },
    m10: {
      photo: "lapices",
      lead: "Eliges y limpias gráficos hasta que la respuesta salte a la vista, sin exagerarla.",
      why: [
        "Un gráfico puede mentir con números verdaderos",
        "Un eje cortado, un orden caprichoso, tres dimensiones. Tú decides qué se nota primero, y eso es una responsabilidad.",
      ],
      ideas: [
        [
          "El gráfico sale de la pregunta",
          {
            kind: "tabla",
            headers: ["Pregunta", "Gráfico"],
            rows: [
              ["¿Quién más?", "Barras ordenadas"],
              ["¿Cómo cambió?", "Línea"],
              ["¿Se mueven juntas?", "Puntos"],
              ["¿Cuánto del total?", "Una barra dividida"],
            ],
          },
        ],
        [
          "Ventas por día, ordenadas",
          {
            kind: "barras",
            items: [
              { label: "Sábado", value: 84 },
              { label: "Viernes", value: 71 },
              { label: "Domingo", value: 45 },
              { label: "Martes", value: 22 },
            ],
            unit: " pedidos",
          },
          "Datos inventados. Con el eje en cero, la diferencia se ve en su tamaño real.",
        ],
      ],
      before: ["Tus resultados coinciden por dos métodos", "Tienes un hallazgo provisional"],
      project: "Diseñas los gráficos que contarán tu respuesta.",
      check: [
        "¿Qué se ve en los primeros tres segundos?",
        "¿El eje empieza donde debe?",
        "¿Se entiende sin distinguir colores?",
      ],
      guide: {
        title: "Quitar para que se vea",
        objective: "mejorar un gráfico propio en cuatro versiones.",
        minutes: 90,
        steps: [
          "Crea el gráfico con las opciones de fábrica.",
          "Versión 2: elige el tipo correcto y ordena.",
          "Versión 3: quita rejillas, leyendas y decimales innecesarios.",
          "Versión 4: escribe el hallazgo como título y resalta un solo dato.",
          "Muestra la primera y la última a dos personas y pregunta qué entienden.",
        ],
        deliverable: "Las cuatro versiones y las respuestas",
        criteria: [
          "Los datos no cambiaron",
          "El título afirma algo comprobable",
          "Se citan fuente y fecha",
        ],
        feedback:
          "Si ambos entendieron otra cosa, prueba a decir el hallazgo en voz alta y pregúntate qué gráfico dibujarías en una servilleta.",
      },
    },
    m11: {
      photo: "monitor",
      lead: "Conectas tus tablas a Power BI, las relacionas y dejas que otros exploren.",
      why: [
        "De enviar un archivo a compartir una respuesta",
        "Quien decide quiere filtrar su tienda y su mes. Con un buen modelo lo hace sin llamarte y sin dañar nada.",
      ],
      ideas: [
        [
          "Tabla de hechos y tablas que explican",
          {
            kind: "flujo",
            steps: ["Ventas", "se une a Productos", "se une a Tiendas", "se une a Calendario"],
          },
        ],
        [
          "Columna o medida",
          {
            kind: "comparacion",
            columns: [
              { title: "Columna calculada", items: ["Un valor por fila", "Total de cada venta"] },
              {
                title: "Medida",
                items: ["Se recalcula según el filtro", "Venta promedio de lo que se ve"],
              },
            ],
          },
        ],
      ],
      before: ["Uniste tablas sin duplicar", "Sabes qué gráficos necesitas"],
      project: "Construyes el modelo de datos y las primeras páginas de tu tablero.",
      check: [
        "¿Las relaciones van de uno a muchos?",
        "¿Tu total coincide con SQL?",
        "¿Qué verá alguien que no tiene Windows?",
      ],
      guide: {
        title: "Un modelo que cuadre",
        objective: "cargar, relacionar y comprobar datos en Power BI.",
        minutes: 120,
        needs: ["Power BI Desktop en Windows; sin él, usa la alternativa indicada en la clase"],
        steps: [
          "Carga tus tablas y corrige tipos en el editor de consultas.",
          "Crea una tabla de calendario y establece las relaciones.",
          "Escribe tres medidas: total, cantidad y promedio.",
          "Compara cada una con tu consulta SQL.",
          "Agrega dos filtros y prueba una combinación sin datos.",
        ],
        deliverable: "Archivo del tablero y tabla de comprobación",
        criteria: [
          "Las medidas coinciden con SQL",
          "Las fechas usan el calendario",
          "Los campos sin datos se entienden",
        ],
        feedback:
          "Si una medida da lo mismo en todas las categorías, falta la relación o está del lado equivocado.",
      },
    },
    m12: {
      photo: "pantalla",
      lead: "Ordenas un tablero para que la persona encuentre su respuesta sin instrucciones.",
      why: [
        "Doce gráficos no son un tablero",
        "Son una bodega. Un tablero tiene un lector, una pregunta principal y un orden para mirarlo.",
      ],
      ideas: [
        [
          "El recorrido de la mirada",
          {
            kind: "flujo",
            steps: [
              "Arriba: ¿cómo vamos?",
              "Centro: ¿dónde está el cambio?",
              "Abajo: detalle",
              "Al lado: filtros",
            ],
          },
        ],
        [
          "Quién lo mira cambia todo",
          {
            kind: "tabla",
            headers: ["Lector", "Necesita"],
            rows: [
              ["Gerencia", "Tres números y su tendencia"],
              ["Encargado de tienda", "Su tienda, hoy"],
              ["Analista", "Detalle y descarga"],
            ],
          },
        ],
      ],
      before: ["Las medidas están comprobadas", "Sabes quién decidirá"],
      project: "Terminas el tablero y lo pruebas con su lector. Es la tercera preentrega.",
      check: [
        "¿Qué gráfico quitarías si solo pudieras dejar tres?",
        "¿Se ve la fecha de actualización?",
        "¿Funciona en la pantalla donde lo mirarán?",
      ],
      guide: {
        title: "Tres preguntas sin ayuda",
        objective: "probar un tablero con quien lo va a usar.",
        minutes: 100,
        steps: [
          "Dibuja el tablero en papel antes de moverlo en la herramienta.",
          "Constrúyelo con cinco elementos como máximo.",
          "Pide a la persona que responda tres preguntas en voz alta.",
          "Anota tiempo, dudas y respuestas equivocadas.",
          "Corrige y repite con una pregunta nueva.",
        ],
        deliverable: "Dibujo, tablero y registro de la prueba",
        criteria: [
          "Se guardó silencio durante la prueba",
          "Cada cambio responde a una duda",
          "Se ve la fecha de los datos",
        ],
        feedback:
          "Si preguntó «¿esto es bueno o malo?», agrega una comparación: meta, mes anterior o promedio.",
      },
    },
    m13: {
      photo: "plano",
      lead: "Defines indicadores sin ambigüedad y prevés cómo podrían torcer la conducta.",
      why: [
        "Lo que se mide, se persigue",
        "Si premias llamadas cortas, colgarán rápido. Un indicador mal pensado empeora justo lo que quería mejorar.",
      ],
      ideas: [
        [
          "La ficha de un indicador",
          {
            kind: "tabla",
            headers: ["Campo", "Ejemplo"],
            rows: [
              ["Nombre", "Entregas a tiempo"],
              ["Fórmula", "Entregas antes de la hora prometida ÷ total"],
              ["Qué no cuenta", "Pedidos cancelados"],
              ["Frecuencia", "Semanal"],
              ["Decisión", "Si baja de 90 %, revisar rutas"],
            ],
          },
        ],
        [
          "Pares que se vigilan",
          {
            kind: "comparacion",
            columns: [
              { title: "Empuja", items: ["Rapidez de atención"] },
              { title: "Equilibra", items: ["Casos que vuelven a abrirse"] },
            ],
          },
        ],
      ],
      before: ["Tu tablero fue probado", "Escuchaste qué necesita quien decide"],
      project: "Escribes las fichas de tus indicadores y agregas uno que equilibre.",
      check: [
        "¿Dos personas calcularían lo mismo con tu ficha?",
        "¿Cómo se podría hacer trampa?",
        "¿Qué se decide cuando cambia?",
      ],
      guide: {
        title: "Fichas a prueba de discusiones",
        objective: "definir indicadores que se calculen siempre igual.",
        minutes: 75,
        steps: [
          "Elige tres indicadores de tu proyecto.",
          "Completa la ficha de cada uno, con lo que no cuenta.",
          "Entrega una ficha y veinte filas a otra persona para que lo calcule.",
          "Compara y aclara lo que se interpretó distinto.",
          "Escribe cómo alguien podría mejorar el número sin mejorar la realidad.",
        ],
        deliverable: "Tres fichas y resultado de la comprobación",
        criteria: [
          "Los dos cálculos coinciden al final",
          "Las exclusiones están escritas",
          "Hay un indicador que equilibra",
        ],
        feedback:
          "La mayoría de las diferencias nacen de «total de qué». Aclara siempre el denominador.",
      },
    },
    m14: {
      photo: "periodico",
      lead: "Interpretas con cuidado y presentas una recomendación que se sostenga ante preguntas incómodas.",
      why: [
        "El dato no habla solo",
        "Habla quien lo interpreta. Separar lo que viste de lo que supones te hace más creíble, no menos.",
      ],
      ideas: [
        [
          "Coincidir no es causar",
          {
            kind: "tabla",
            headers: ["Se observa", "Otra explicación"],
            rows: [
              ["Más publicidad y más ventas en diciembre", "Es diciembre"],
              ["La sucursal nueva vende menos", "Lleva dos meses abierta"],
              ["Quien usa la app compra más", "Quizá ya compraba más"],
            ],
          },
        ],
        [
          "Presentar al revés",
          {
            kind: "flujo",
            steps: [
              "Recomendación",
              "Evidencia principal",
              "Límites",
              "Qué falta saber",
              "Primer paso",
            ],
          },
        ],
      ],
      before: ["Tus indicadores están definidos", "Tu tablero fue corregido"],
      project: "Cierras el análisis, haces el segundo parcial y presentas a quien decide.",
      check: [
        "¿Qué otra explicación no has descartado?",
        "¿Qué dato te haría cambiar de opinión?",
        "¿Cuánto cuesta equivocarse si te hacen caso?",
      ],
      guide: {
        title: "El abogado del diablo",
        objective: "poner a prueba tu conclusión antes que tu público.",
        minutes: 120,
        steps: [
          "Escribe tu conclusión en una frase.",
          "Haz la lista de tres explicaciones distintas y busca datos sobre cada una.",
          "Pide a alguien que te cuestione durante diez minutos.",
          "Reescribe la conclusión con el grado de seguridad que merece.",
          "Prepara la presentación de diez minutos empezando por la recomendación.",
        ],
        deliverable: "Conclusión antes y después, y presentación",
        criteria: [
          "Una explicación alternativa se examinó con datos",
          "Los límites aparecen sin que los pidan",
          "La recomendación tiene un primer paso",
        ],
        feedback:
          "Si tu conclusión no cambió ni una palabra, el examen fue amable. Repite con quien no esté de acuerdo contigo.",
      },
    },
  },
  exams: {
    m7: {
      title: "Parcial de la etapa 1: datos confiables, Excel y SQL",
      questions: [
        opcion(
          "¿Cuál dato no tiene sentido promediar?",
          "El código postal",
          ["La edad", "Los minutos de espera", "El valor de una compra"],
          "Es una etiqueta escrita con números.",
        ),
        opcion(
          "¿Qué pregunta está mejor planteada?",
          "«¿Qué día entran menos personas entre 8 y 10?»",
          ["«¿Cómo están las ventas?»", "«Analizar todo»", "«¿Somos buenos?»"],
          "Se sabe qué contar y para qué sirve.",
        ),
        opcion(
          "`=B2*F1` da bien en la primera fila y mal en las siguientes. Falta escribir",
          "`$F$1`",
          ["`F$$1`", "`(F1)`", "`F1:F9`"],
          "Los signos fijan la celda al copiar.",
        ),
        opcion(
          "`BUSCARV` devuelve un nombre equivocado sin mostrar error. Lo más probable es que",
          "esté en búsqueda aproximada",
          ["falte internet", "la hoja esté protegida", "sobre una columna vacía"],
          "Sin `FALSO` puede devolver el valor más cercano.",
        ),
        opcion(
          "Una compra es veinte veces mayor que las demás. Lo correcto es",
          "averiguar si es real antes de decidir",
          ["borrarla", "cambiarla por el promedio", "ignorarla sin decirlo"],
          "Un valor extremo puede ser un error o un caso importante.",
        ),
        opcion(
          "Tenías 2.310 filas, quitaste 14 y quedan 2.290. ¿Qué haces?",
          "Buscar las 6 que faltan antes de seguir",
          ["Seguir, es poca diferencia", "Agregar 6 filas", "Cambiar la bitácora"],
          "Las cuentas deben cuadrar: 2.310 − 14 = 2.296.",
        ),
        opcion(
          "Para ver solo los barrios con más de 50 pedidos después de agrupar se usa",
          "`HAVING COUNT(*) > 50`",
          ["`WHERE COUNT(*) > 50`", "`LIMIT 50`", "`ORDER BY 50`"],
          "`HAVING` filtra grupos ya formados.",
        ),
        opcion(
          "Tu tabla dinámica no refleja una corrección que hiciste. Falta",
          "actualizarla",
          ["borrarla", "cambiarle el color", "guardar en PDF"],
          "No se actualiza sola en todas las configuraciones.",
        ),
        vf(
          "`AVG` en SQL cuenta los valores vacíos como cero.",
          false,
          "Los ignora, así que el promedio se calcula solo con los que existen.",
        ),
        opcion(
          "¿Dónde se hacen los cambios de limpieza?",
          "En una copia, con bitácora",
          ["En el original", "En un correo", "En la presentación"],
          "Así se puede volver atrás y revisar.",
        ),
      ],
    },
    m14: {
      title: "Parcial de la etapa 2: relaciones, tableros e interpretación",
      questions: [
        opcion(
          "Quieres la lista de todos los clientes, incluidos los que nunca compraron. Usas",
          "`LEFT JOIN` desde clientes",
          ["`INNER JOIN`", "`DELETE`", "`HAVING`"],
          "Conserva todas las filas de la izquierda.",
        ),
        opcion(
          "Al unir pedidos con pagos el total subió 28 %. La causa probable es",
          "pedidos con más de un pago que se repiten",
          ["un error de moneda", "falta de memoria", "el nombre de la tabla"],
          "Cada pago adicional duplica la fila del pedido.",
        ),
        opcion(
          "¿Qué revisas primero al abrir una base en pandas?",
          "Tamaño, tipos y vacíos",
          ["El color del gráfico", "La versión del navegador", "El título del informe"],
          "Antes de calcular hay que saber qué se tiene.",
        ),
        opcion(
          "Para mostrar cómo cambió algo durante doce meses conviene",
          "una línea",
          ["un gráfico circular", "un mapa", "una nube de palabras"],
          "La línea muestra continuidad en el tiempo.",
        ),
        opcion(
          "Un gráfico de barras empieza en 95 en lugar de 0. El efecto es que",
          "la diferencia parece mucho mayor",
          ["se ve más exacto", "cambia los datos", "no pasa nada"],
          "En barras, el largo representa el valor.",
        ),
        opcion(
          "Una medida en Power BI",
          "se recalcula según los filtros aplicados",
          ["guarda un valor fijo por fila", "es una imagen", "solo acepta texto"],
          "Depende de lo que se esté mirando.",
        ),
        opcion(
          "Premiar solo la rapidez de atención puede causar que",
          "se cierren casos sin resolver",
          ["bajen los costos de luz", "mejore siempre la calidad", "aumenten los datos"],
          "Por eso se acompaña con un indicador que equilibre.",
        ),
        opcion(
          "Venden más helado los días con más ahogamientos. Lo razonable es pensar que",
          "el calor influye en ambos",
          [
            "el helado causa ahogamientos",
            "los ahogamientos venden helado",
            "los datos son falsos",
          ],
          "Una tercera variable explica las dos.",
        ),
        vf(
          "Una presentación para quien decide debería empezar por la recomendación.",
          true,
          "Primero lo que necesita para actuar; después la evidencia y los límites.",
        ),
        opcion(
          "Antes de compartir una base con nombres y teléfonos se debe",
          "quitar o anonimizar esos datos",
          ["ponerle contraseña y ya", "cambiar el nombre del archivo", "enviarla de noche"],
          "Quien recibe el análisis no necesita identificar personas.",
        ),
      ],
    },
  },
});
