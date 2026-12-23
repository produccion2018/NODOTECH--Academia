import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué es un asistente de IA y qué no es": clase({
    description:
      "Entiendes cómo produce sus respuestas un asistente como ChatGPT, para saber cuándo confiar, cuándo dudar y cuándo no usarlo.",
    objectives: [
      "Explicar con palabras sencillas cómo genera texto un modelo de lenguaje",
      "Diferenciar un asistente de un buscador",
      "Reconocer tareas en las que ayuda y tareas en las que falla",
      "Definir qué es una alucinación",
    ],
    topics: [
      "Modelos de lenguaje",
      "Asistente y buscador",
      "Fortalezas y límites",
      "Alucinaciones y sesgos",
    ],
    concepts: [
      [
        "Modelo de lenguaje",
        "Programa entrenado con enormes cantidades de texto que calcula cómo continuar una conversación, fragmento por fragmento.",
      ],
      [
        "Asistente de IA",
        "Aplicación que pone un modelo de lenguaje en forma de conversación y puede sumarle herramientas, como búsqueda web.",
      ],
      [
        "Alucinación",
        "Respuesta falsa expresada con seguridad: una cita que no existe, una fecha inventada.",
      ],
      [
        "Sesgo",
        "Inclinación aprendida de los textos de entrenamiento, que puede repetir estereotipos o ignorar contextos.",
      ],
    ],
    theory: `Si escribes "El cielo es de color...", tu mente completa "azul". No consultaste nada: reconociste un patrón. Un modelo de lenguaje hace algo parecido a una escala enorme. Fue entrenado con muchísimos textos y aprendió qué palabras suelen seguir a otras según el contexto. Cuando responde, va eligiendo fragmento tras fragmento.

## Lo que eso implica

De ahí viene su habilidad para redactar, resumir, traducir o cambiar el tono. También su principal defecto: busca una continuación creíble, no una verdad comprobada. Si no tiene un dato, puede producir uno que suena bien. A eso se le llama alucinación. Lo delicado es que el tono no cambia: usa la misma seguridad cuando acierta y cuando inventa.

## No es un buscador

Un buscador te lleva a páginas que alguien publicó y puedes revisar quién lo dijo. Un asistente redacta una respuesta nueva. Algunos, como ChatGPT, también pueden buscar en la web y mostrar enlaces. Es mejor, pero igual conviene abrirlos: a veces la página no dice lo que el resumen afirma.

## Dónde ayuda y dónde no

Funciona bien cuando puedes juzgar el resultado: un borrador, una lista de ideas, una explicación distinta de algo que estás estudiando. Funciona mal cuando el error cuesta caro y no puedes detectarlo: una dosis de medicamento, un plazo legal, una noticia de hoy sin fuente.

Tampoco es una persona. Puede escribir "entiendo cómo te sientes", pero no siente, y no asume las consecuencias de lo que dice. La responsabilidad de lo que entregas, publicas o decides sigue siendo tuya.`,
    example: `**Pregunta:** "Dame tres libros sobre la historia de Cartagena, con autor y año."

**Lo que puede pasar:** una respuesta ordenada con tres títulos, tres autores y tres años. Dos existen. El tercero combina un historiador real con un libro que nunca escribió.

**Por qué ocurre:** el modelo sabe cómo luce una referencia bibliográfica y completa el patrón.

**Qué hacer:** buscar cada título en el catálogo de una biblioteca antes de citarlo. Si no aparece, se descarta, aunque suene perfecto.`,
    slidesTitle: "Qué es un asistente de IA y qué no es",
    slides: [
      {
        title: "Completa la frase",
        points: [
          '"Más vale tarde que…"',
          "Sabías la respuesta sin buscarla: reconociste un patrón.",
        ],
        note: "Un modelo de lenguaje aprendió patrones como ese a partir de muchísimos textos.",
      },
      {
        title: "Cómo produce una respuesta",
        diagram: {
          kind: "flujo",
          steps: [
            "Lee tu mensaje",
            "Calcula qué fragmento sigue",
            "Lo agrega",
            "Repite hasta terminar",
          ],
        },
      },
      {
        title: "Creíble no es lo mismo que cierto",
        points: [
          "Busca una continuación que suene bien.",
          "Si no tiene el dato, puede inventarlo.",
          "Lo dice con la misma seguridad.",
        ],
        note: "Eso se llama alucinación.",
      },
      {
        title: "Asistente y buscador",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Buscador",
              items: ["Te lleva a páginas", "Ves quién lo publicó", "Tú comparas"],
            },
            {
              title: "Asistente",
              items: ["Redacta una respuesta nueva", "La fuente puede no verse", "Tú verificas"],
            },
          ],
        },
      },
      {
        title: "¿Puedo notar si se equivoca?",
        diagram: {
          kind: "tabla",
          headers: ["Tarea", "Riesgo"],
          rows: [
            ["Mejorar un correo mío", "Bajo: lo reviso yo"],
            ["Ideas para un nombre", "Bajo"],
            ["Explicar un tema que estudio", "Medio: comparo con el libro"],
            ["Dosis de un medicamento", "Alto: consulto a un profesional"],
          ],
        },
      },
      {
        title: "No es una persona",
        points: [
          "No siente ni tiene intención.",
          "No responde por las consecuencias.",
          "Puede repetir prejuicios de los textos con los que aprendió.",
        ],
      },
      {
        title: "Una pregunta antes de usarlo",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Puedo comprobar el resultado?",
            "Sí: úsalo y revisa",
            "No: busca una fuente o una persona",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Predice texto; no consulta la verdad.",
          "La seguridad del tono no es una prueba.",
          "La responsabilidad es tuya.",
        ],
      },
    ],
    activity: {
      title: "Atrapa una alucinación",
      instructions: `Elige un tema que conozcas muy bien: tu barrio, tu equipo de fútbol, un oficio de tu familia.

- Haz cinco preguntas concretas sobre nombres, fechas o lugares.
- Marca cada respuesta como correcta, incorrecta o dudosa, y anota cómo lo comprobaste.
- Repite una de las preguntas en un chat nuevo. ¿Respondió igual?

Escribe un párrafo: ¿en qué falló y cómo lo habrías notado si no conocieras el tema?`,
    },
    questions: [
      opcion(
        "¿Cómo genera su respuesta un modelo de lenguaje?",
        "Calcula fragmento a fragmento una continuación probable",
        [
          "Copia la primera página de un buscador",
          "Consulta a un experto humano",
          "Busca la verdad en una base de datos oficial",
        ],
        "Aprendió patrones del lenguaje. Por eso suena natural, aunque a veces se equivoque.",
      ),
      opcion(
        "¿Qué es una alucinación en IA?",
        "Información falsa presentada con seguridad",
        ["Un error de ortografía", "Una respuesta demasiado larga", "Una imagen borrosa"],
        "Es peligrosa porque el tono no delata el error.",
      ),
      opcion(
        "¿En cuál tarea es más riesgoso confiar sin verificar?",
        "Calcular la dosis de un medicamento para un niño",
        [
          "Proponer títulos para un cuento",
          "Cambiar el tono de un correo",
          "Sugerir ideas para un cumpleaños",
        ],
        "El error puede causar daño y la persona no tiene cómo detectarlo.",
      ),
      vf(
        "Si el asistente muestra un enlace, ya no hace falta abrirlo.",
        false,
        "El enlace puede no decir lo que el resumen afirma. Hay que leer la fuente.",
      ),
      opcion(
        "¿Qué diferencia principal tiene con un buscador?",
        "Redacta una respuesta nueva en vez de llevarte a páginas existentes",
        ["Siempre es más exacto", "No necesita conexión", "Solo funciona en inglés"],
        "Por eso cuesta más saber de dónde salió cada dato.",
      ),
    ],
    resources: [
      [
        "UNESCO: orientación para el uso de IA generativa en educación",
        "https://www.unesco.org/es/articles/guia-para-el-uso-de-ia-generativa-en-educacion-e-investigacion",
      ],
      ["OpenAI: centro de ayuda", "https://help.openai.com/es-419/"],
    ],
  }),

  "Primer uso: conversación, historial y ajustes": clase({
    description:
      "Creas tu cuenta con seguridad, tienes tu primera conversación y organizas el espacio de trabajo.",
    objectives: [
      "Crear una cuenta desde el sitio oficial y protegerla",
      "Mantener conversaciones separadas por tema",
      "Usar el historial, la memoria y el chat temporal con intención",
      "Revisar los controles de datos antes de empezar",
    ],
    topics: [
      "Registro y seguridad de la cuenta",
      "Conversaciones y contexto",
      "Historial, memoria y chat temporal",
      "Controles de datos",
    ],
    concepts: [
      ["Prompt", "Mensaje o instrucción que escribes al asistente."],
      [
        "Contexto de la conversación",
        "Lo que se ha dicho en el chat actual y que el asistente usa para entender el siguiente mensaje.",
      ],
      [
        "Memoria",
        "Función que conserva datos sobre ti para usarlos en otras conversaciones. Se puede revisar y desactivar.",
      ],
      [
        "Chat temporal",
        "Conversación que no aparece en el historial ni crea memorias. OpenAI indica que puede conservar una copia hasta 30 días por seguridad.",
      ],
    ],
    theory: `## Entrar por la puerta correcta

Hay muchas aplicaciones con nombres y logos parecidos que cobran por algo gratuito o roban datos. Escribe tú la dirección \`chatgpt.com\` o descarga la aplicación publicada por OpenAI. Puedes usar un plan gratuito; los límites cambian con el tiempo, así que revisa los vigentes en la página oficial. Usa una contraseña que no repitas en otro sitio y activa la verificación en dos pasos si está disponible en tu cuenta.

## Una conversación tiene memoria corta

Dentro de un chat, el asistente considera lo anterior. Puedes decir "hazlo más corto" y sabrá a qué te refieres. Eso también causa confusiones: si mezclas la tarea de biología con la carta de trabajo, puede arrastrar detalles de una a otra. Abre un chat nuevo para cada tema. En conversaciones muy largas también puede perder de vista lo del principio; si notas que se desvía, empieza de nuevo con un resumen de lo importante.

## Historial, memoria y chat temporal

Son tres cosas distintas. El historial guarda tus conversaciones para que las retomes: ponles un nombre claro. La memoria guarda datos sobre ti, como "prefiere ejemplos sencillos", y los usa en otros chats. El chat temporal no se guarda en el historial ni crea memorias, útil cuando compartes un equipo o tratas un tema puntual.

## Antes de empezar

Abre la configuración y busca los controles de datos. Allí puedes decidir si tus conversaciones se usan para mejorar los modelos, exportar tu información o borrar tu cuenta. Los nombres y la ubicación de los menús cambian con las actualizaciones; lo importante es saber que esas opciones existen y revisarlas cada cierto tiempo.`,
    example: `**Chat 1, "Biología: la célula"**

Tú: Explícame qué hace la mitocondria en tres frases.

Tú: Ahora con una comparación de cocina.

El segundo mensaje funciona porque el asistente recuerda el primero.

**Chat 2, "Carta para el arriendo"**

Tú: Ayúdame a escribir una carta para pedir un plazo de diez días.

Al estar aparte, la carta no se mezcla con mitocondrias ni cocinas, y dentro de un mes encuentras cada tema por su nombre.`,
    slidesTitle: "Primer uso: conversación, historial y ajustes",
    slides: [
      {
        title: "Entra por el sitio oficial",
        points: [
          "Escribe `chatgpt.com` o usa la aplicación de OpenAI.",
          "Desconfía de copias con nombres parecidos que piden pago inmediato.",
          "Contraseña única para esta cuenta.",
        ],
      },
      {
        title: "Las partes de la pantalla",
        diagram: {
          kind: "tabla",
          headers: ["Zona", "Para qué"],
          rows: [
            ["Cuadro de mensaje", "Escribir, adjuntar o dictar"],
            ["Historial", "Retomar conversaciones"],
            ["Chat nuevo", "Cambiar de tema"],
            ["Configuración", "Datos, memoria, seguridad"],
          ],
        },
        note: "Los menús cambian de lugar con las actualizaciones. Busca la función, no la posición.",
      },
      {
        title: "El chat recuerda lo que acabas de decir",
        diagram: {
          kind: "flujo",
          steps: ['"Explica la mitocondria"', '"Con una comparación de cocina"', '"Más corto"'],
        },
        note: "No repites el tema porque está en el contexto.",
      },
      {
        title: "Un tema, un chat",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Mezclar todo",
              items: ["Arrastra detalles de otro tema", "Difícil de encontrar después"],
            },
            { title: "Separar", items: ["Respuestas más limpias", "Historial ordenado"] },
          ],
        },
      },
      {
        title: "Tres cosas que se confunden",
        diagram: {
          kind: "tabla",
          headers: ["Función", "Qué guarda"],
          rows: [
            ["Historial", "Tus conversaciones completas"],
            ["Memoria", "Datos sobre ti para otros chats"],
            ["Chat temporal", "Nada en tu historial ni en la memoria"],
          ],
        },
        note: "Según OpenAI, puede conservar una copia del chat temporal hasta 30 días por seguridad.",
      },
      {
        title: "Cinco minutos de ajustes",
        points: [
          "¿Se usan mis chats para mejorar los modelos?",
          "¿Qué recuerda sobre mí?",
          "¿Tengo activa la verificación en dos pasos?",
          "¿Cómo exporto o borro mis datos?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Sitio oficial y contraseña única.",
          "Un chat para cada tema, con nombre.",
          "Revisa memoria y datos antes de escribir lo personal.",
        ],
      },
    ],
    activity: {
      title: "Deja lista tu cuenta",
      instructions: `Entra desde el sitio oficial y completa esta lista:

- Contraseña única y verificación en dos pasos, si aparece.
- Revisa los controles de datos y anota qué decidiste y por qué.
- Abre la memoria: ¿hay algo guardado sobre ti? Borra lo que no quieras.
- Crea dos chats con temas distintos, haz tres mensajes en cada uno y cámbiales el nombre.
- En uno de ellos, pregunta por el otro tema. ¿Qué respondió?

No incluyas datos personales en estas pruebas.`,
    },
    questions: [
      opcion(
        'Le dices "hazlo más corto" y entiende a qué te refieres. ¿Por qué?',
        "Porque usa lo anterior del mismo chat como contexto",
        [
          "Porque lee tu mente",
          "Porque busca tu nombre en Internet",
          "Porque siempre responde corto",
        ],
        "El contexto de la conversación incluye los mensajes previos.",
      ),
      opcion(
        "Vas a empezar una tarea que no tiene relación con la anterior. ¿Qué conviene?",
        "Abrir un chat nuevo",
        [
          "Seguir en el mismo para no perder tiempo",
          "Crear otra cuenta",
          "Borrar todo el historial",
        ],
        "Evita que detalles del tema anterior se mezclen en las respuestas.",
      ),
      opcion(
        "¿Qué hace la memoria?",
        "Guarda datos sobre ti para usarlos en otras conversaciones",
        [
          "Amplía el espacio de tu celular",
          "Guarda copias de tus contraseñas",
          "Evita que el asistente se equivoque",
        ],
        "Puedes revisar lo guardado, borrarlo o desactivarla.",
      ),
      vf(
        "El chat temporal garantiza que nadie conserva copia alguna de lo que escribes.",
        false,
        "No aparece en tu historial, pero OpenAI indica que puede conservar una copia hasta 30 días por seguridad.",
      ),
      opcion(
        'Encuentras una aplicación llamada "Chat GPT Pro Español" de un desarrollador desconocido que pide tu tarjeta. ¿Qué haces?',
        "No la instalo y busco la publicada por OpenAI",
        [
          "La instalo, porque está en español",
          "Pongo la tarjeta de un familiar",
          "Escribo mi contraseña para probar",
        ],
        "Las copias son una forma común de cobrar por algo gratuito o robar datos.",
      ),
    ],
    resources: [
      [
        "OpenAI: chat temporal",
        "https://help.openai.com/es-419/articles/8914046-temporary-chat-in-chatgpt",
      ],
      [
        "OpenAI: memoria y controles en ChatGPT",
        "https://openai.com/es-419/index/memory-and-new-controls-for-chatgpt/",
      ],
    ],
  }),

  "Contexto, objetivo y formato de la respuesta": clase({
    description:
      "Aprendes a escribir instrucciones que el asistente puede cumplir a la primera o casi.",
    objectives: [
      "Incluir contexto, objetivo, formato y límites en una instrucción",
      "Transformar un pedido vago en uno claro",
      "Dar ejemplos de lo que esperas",
      "Separar tus instrucciones del texto que quieres trabajar",
    ],
    topics: [
      "Cuatro partes de una buena instrucción",
      "Ejemplos como guía",
      "Delimitar textos",
      "Errores comunes",
    ],
    concepts: [
      [
        "Contexto de un pedido",
        "Información que el asistente no puede adivinar: quién eres, para quién es, qué ya intentaste.",
      ],
      [
        "Formato de salida",
        "Forma en que quieres la respuesta: lista, tabla, correo, número de palabras.",
      ],
      [
        "Restricción",
        'Límite que debe respetar la respuesta, como "sin tecnicismos" o "máximo 100 palabras".',
      ],
      [
        "Ejemplo de referencia",
        "Muestra del resultado que esperas, para que el asistente imite la forma.",
      ],
    ],
    theory: `Imagina que le dices a una persona recién llegada a tu trabajo: "escribe un correo". ¿A quién? ¿Para qué? ¿En qué tono? Preguntaría. Un asistente muchas veces no pregunta: rellena los vacíos con lo más común, y por eso la respuesta suena genérica. El problema casi nunca es la herramienta, es lo que no dijimos.

## Cuatro partes

- **Contexto**: quién eres, para quién es y qué situación hay.
- **Objetivo**: qué quieres lograr, con un verbo claro. "Convence", "explica", "compara".
- **Formato**: lista, tabla, correo, cantidad de palabras.
- **Límites**: qué evitar, qué no inventar, qué debe aparecer sí o sí.

No necesitas las cuatro siempre. Para una pregunta simple basta la pregunta. Úsalas cuando la primera respuesta no te sirva o cuando el resultado importe.

## Muestra un ejemplo

Describir un tono es difícil; mostrarlo es fácil. Pega un correo tuyo que te haya gustado y di: "usa este tono". Uno o dos ejemplos orientan más que un párrafo de adjetivos.

## Separa instrucciones y material

Si vas a pedir algo sobre un texto, marca dónde empieza y termina, por ejemplo con comillas triples. Así el asistente no confunde tus órdenes con el contenido.

## Lo que no hace falta

No existen palabras mágicas. "Actúa como un experto mundial" ayuda menos que explicar para quién escribes. Tampoco necesitas pedidos larguísimos: agrega lo que cambia la respuesta y quita lo demás. Una buena prueba es leer tu instrucción como si la recibieras tú: si tendrías que preguntar algo, eso es lo que falta.`,
    example: `**Pedido vago:** "Escribe un correo para un cliente."

**Pedido claro:**

"Tengo una panadería de barrio. Una clienta encargó una torta para el sábado y no podré entregarla porque se dañó el horno.

Escribe un correo que se disculpe y le ofrezca dos opciones: entrega el lunes con 20 % de descuento o devolución completa.

Tono cercano y directo, máximo 90 palabras. No inventes otras compensaciones. Deja [NOMBRE] donde va el de ella."

La segunda versión tiene contexto, objetivo, formato y límites. La diferencia en la respuesta es enorme.`,
    slidesTitle: "Contexto, objetivo y formato",
    slides: [
      {
        title: '"Escribe un correo"',
        points: ["¿A quién?", "¿Para lograr qué?", "¿En qué tono?"],
        note: "Si no lo dices, el asistente rellena con lo más común. Por eso suena genérico.",
      },
      {
        title: "Cuatro partes de un buen pedido",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Contexto", items: ["Quién eres", "Para quién es"] },
            { title: "Objetivo", items: ["Qué quieres lograr"] },
            { title: "Formato", items: ["Lista, tabla, 90 palabras"] },
            { title: "Límites", items: ["Qué evitar", "Qué no inventar"] },
          ],
        },
      },
      {
        title: "De vago a claro",
        diagram: {
          kind: "tabla",
          headers: ["Vago", "Claro"],
          rows: [
            [
              '"Explica la inflación"',
              '"Explícala a un joven de 15 años con el precio del almuerzo, en 100 palabras"',
            ],
            [
              '"Dame ideas"',
              '"Dame 8 nombres para una heladería en Santa Marta, sin palabras en inglés"',
            ],
            ['"Mejora esto"', '"Corrige la ortografía sin cambiar mis palabras"'],
          ],
        },
      },
      {
        title: "Un ejemplo vale más que cinco adjetivos",
        code: {
          language: "text",
          source: `Usa el tono de este mensaje:
"Hola, Marta. Ya quedó tu pedido. Pasa cuando quieras."

Ahora escribe uno para avisar que cerramos el lunes.`,
        },
      },
      {
        title: "Separa la orden del texto",
        code: {
          language: "text",
          source: `Resume en tres viñetas el texto entre comillas triples.

"""
(aquí pegas el texto)
"""`,
        },
        note: "Así no confunde tu instrucción con el contenido.",
      },
      {
        title: "Mitos",
        points: [
          "No hay palabras mágicas.",
          "Más largo no es mejor.",
          '"Actúa como experto" ayuda menos que decir para quién escribes.',
        ],
      },
      {
        title: "Prueba de lectura",
        diagram: {
          kind: "flujo",
          steps: [
            "Lee tu pedido como si te lo hicieran a ti",
            "¿Tendrías que preguntar algo?",
            "Agrega esa respuesta",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Contexto, objetivo, formato, límites.",
          "Muestra un ejemplo de lo que te gusta.",
          "Úsalos cuando el resultado importe.",
        ],
      },
    ],
    activity: {
      title: "Tres pedidos, dos versiones",
      instructions: `Elige tres necesidades reales: una de estudio, una de trabajo y una personal.

- Escribe primero la versión rápida, tal como te sale. Guarda la respuesta.
- Marca qué faltaba: contexto, objetivo, formato o límites.
- Escribe la versión completa y compárala.

Entrega una tabla con el pedido vago, el claro y qué mejoró. En al menos uno agrega un ejemplo del resultado que esperas. No pongas nombres ni datos reales de otras personas.`,
    },
    questions: [
      opcion(
        '"Escribe un texto sobre reciclaje" da un resultado genérico. ¿Qué lo mejora más?',
        "Decir para quién es, con qué propósito y de qué extensión",
        ["Escribirlo en mayúsculas", "Repetir el pedido tres veces", 'Agregar "por favor"'],
        "El asistente llenó los vacíos con lo más común. Al darle contexto deja de adivinar.",
      ),
      opcion(
        "¿Cuál de estas frases es una restricción?",
        "No uses tecnicismos",
        ["Tengo una tienda de ropa", "Compara dos opciones", "Preséntalo en una tabla"],
        "Pone un límite. Las otras son contexto, objetivo y formato.",
      ),
      opcion(
        "Quieres que imite tu forma de escribir. ¿Qué funciona mejor?",
        "Pegar un ejemplo de un texto tuyo",
        [
          "Decirle que escriba bonito",
          "Pedirle que adivine tu estilo",
          "Decirle que es un experto",
        ],
        "Un ejemplo muestra el tono mejor que cualquier descripción.",
      ),
      opcion(
        "¿Para qué sirven las comillas triples en un pedido?",
        "Para separar el texto que se va a trabajar de la instrucción",
        [
          "Para que responda más rápido",
          "Para activar un modo secreto",
          "Para corregir la ortografía",
        ],
        "Marcan dónde empieza y termina el material.",
      ),
      vf(
        "Toda pregunta necesita contexto, objetivo, formato y límites.",
        false,
        "Una pregunta simple puede ir sola. Las cuatro partes sirven cuando el resultado importa.",
      ),
    ],
    resources: [
      [
        "OpenAI: buenas prácticas para escribir prompts",
        "https://help.openai.com/es-419/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api",
      ],
      [
        "Prompting Guide en español: elementos de un prompt",
        "https://www.promptingguide.ai/es/introduction/elements",
      ],
    ],
  }),

  "Iterar: corregir y pedir mejoras": clase({
    description:
      "Conviertes una primera respuesta regular en un buen resultado, con cambios precisos y sin perder tu propia voz.",
    objectives: [
      "Dar correcciones específicas sobre una respuesta",
      "Pedir alternativas y una crítica del resultado",
      "Decidir cuándo corregir y cuándo empezar de nuevo",
      "Conservar tu voz en el texto final",
    ],
    topics: [
      "Correcciones precisas",
      "Pedir opciones y críticas",
      "Editar el mensaje o empezar de cero",
      "Edición final propia",
    ],
    concepts: [
      ["Iterar", "Mejorar un resultado en pasos sucesivos, revisando y ajustando cada versión."],
      ["Corrección específica", "Indicación que señala qué parte cambiar, cómo y qué conservar."],
      [
        "Autocrítica guiada",
        "Pedir al asistente que revise su respuesta con criterios que tú defines.",
      ],
      ["Complacencia", "Tendencia del asistente a darte la razón, incluso cuando no la tienes."],
    ],
    theory: `La primera respuesta es un borrador. Quien obtiene buenos resultados no escribe un pedido perfecto: conversa.

## Señala con precisión

"No me gusta" obliga a adivinar. Compara: "El segundo párrafo es muy formal. Reescríbelo como si hablaras con una vecina y deja el resto igual". Dice dónde, qué cambiar y qué conservar. Esa última parte importa, porque al pedir un cambio pequeño el asistente a veces reescribe todo.

Cambia una o dos cosas por turno. Si pides ocho a la vez, no sabrás cuál mejoró el texto y es probable que olvide alguna.

## Pide opciones y críticas

"Dame tres comienzos distintos: uno con una pregunta, uno con un dato y uno con una anécdota" te da de dónde elegir. También puedes pedir que critique: "¿Qué parte de este texto no convencería a un cliente que ya compró una vez y quedó molesto?". Con un criterio concreto, la crítica es útil; con "¿está bien?", casi siempre dirá que sí.

Los asistentes tienden a ser complacientes. Si dices "creo que está mal", pueden cambiar una respuesta correcta para darte gusto. Pregunta sin mostrar tu opinión: "¿Cuáles son los argumentos a favor y en contra?".

## Cuándo empezar de nuevo

Si después de tres correcciones sigue sin entender, no insistas. Puedes editar tu mensaje original o abrir un chat nuevo con lo aprendido. Una conversación llena de intentos fallidos arrastra el error.

## El cierre es tuyo

Antes de usar el texto, léelo en voz alta. Quita lo que nunca dirías, agrega un detalle que solo tú conoces y comprueba los datos. Un texto que podría haber escrito cualquiera no te representa.`,
    example: `**Versión 1:** "Estimados clientes, nos complace informarles que nuestro establecimiento ampliará su horario de atención."

**Corrección 1:** "Muy formal. Somos una tienda de barrio. Tutea y quita 'nos complace'. Conserva la idea."

**Versión 2:** "¡Hola! Ahora abrimos más horas para ti."

**Corrección 2:** "Mejor. Falta el horario: 7 a. m. a 9 p. m., de lunes a sábado. Quita el signo de exclamación."

**Versión 3:** "Hola. Desde el lunes abrimos de 7 a. m. a 9 p. m., de lunes a sábado."

**Toque propio:** "Así alcanzas a comprar el pan antes del trabajo." Ese detalle lo agregó la dueña.`,
    slidesTitle: "Iterar: corregir y pedir mejoras",
    slides: [
      {
        title: "La primera respuesta es un borrador",
        diagram: {
          kind: "flujo",
          steps: ["Pides", "Lees", "Corriges una cosa", "Lees otra vez", "Tú editas el final"],
        },
      },
      {
        title: "Corregir con precisión",
        diagram: {
          kind: "tabla",
          headers: ["Impreciso", "Preciso"],
          rows: [
            ['"No me gusta"', '"El segundo párrafo es muy formal"'],
            ['"Hazlo mejor"', '"Acorta a 80 palabras y deja la primera frase"'],
            ['"Más creativo"', '"Empieza con una anécdota, sin exagerar"'],
          ],
        },
      },
      {
        title: "Dónde, qué y qué conservar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Dónde", items: ['"En el segundo párrafo…"'] },
            { title: "Qué cambiar", items: ['"…habla como a una vecina…"'] },
            { title: "Qué conservar", items: ['"…y deja el resto igual"'] },
          ],
        },
      },
      {
        title: "Pide opciones",
        code: {
          language: "text",
          source: `Dame tres comienzos:
1. con una pregunta
2. con un dato
3. con una anécdota`,
        },
        note: "Es más fácil elegir y combinar que esperar el texto perfecto.",
      },
      {
        title: "Cuidado: quiere darte la razón",
        points: [
          '"Creo que está mal, ¿no?" → puede cambiar algo correcto.',
          '"Dame argumentos a favor y en contra" → recibes un análisis.',
        ],
      },
      {
        title: "Pide críticas con un criterio",
        code: {
          language: "text",
          source: `Lee este aviso como un cliente con poco tiempo.
¿Qué dato no encuentra en los primeros cinco segundos?`,
        },
      },
      {
        title: "¿Corregir o empezar de nuevo?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Corrige", items: ["Entendió la idea", "Falta un detalle"] },
            {
              title: "Empieza de nuevo",
              items: ["Tres intentos sin avanzar", "Cambiaste de objetivo"],
            },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una o dos correcciones por turno.",
          "Pregunta sin insinuar la respuesta.",
          "Lee en voz alta y agrega algo tuyo.",
        ],
      },
    ],
    activity: {
      title: "Bitácora de tres versiones",
      instructions: `Escribe con el asistente un texto que de verdad necesites: un aviso, una presentación personal o un mensaje difícil.

- Guarda la versión 1 y escribe qué le falta.
- Haz al menos dos rondas de corrección. En cada una indica dónde, qué cambia y qué se conserva.
- Pide una crítica con un criterio concreto y decide si la aceptas.
- Haz la edición final sin ayuda: cambia al menos tres frases.

Entrega las versiones y señala qué partes son tuyas. Léelo a otra persona: ¿suena a ti?`,
    },
    questions: [
      opcion(
        "¿Cuál corrección es más útil?",
        "Acorta el tercer párrafo a dos frases y no toques lo demás",
        ["No me convence", "Hazlo más profesional y bonito", "Otra vez"],
        "Indica dónde, qué cambiar y qué conservar.",
      ),
      opcion(
        "Llevas cuatro intentos y el asistente repite el mismo error. ¿Qué conviene?",
        "Abrir un chat nuevo con un pedido mejor explicado",
        ["Repetir la orden en mayúsculas", "Aceptar el resultado", "Pedir diez cambios juntos"],
        "Los intentos fallidos quedan en el contexto y siguen influyendo.",
      ),
      opcion(
        "Quieres una opinión honesta sobre tu idea. ¿Qué pregunta la favorece?",
        "¿Cuáles son los principales riesgos y qué evidencia los apoyaría?",
        ["Mi idea es excelente, ¿verdad?", "¿Te gusta?", "Dime que va a funcionar"],
        "No insinúa la respuesta, así que reduce la tendencia a complacerte.",
      ),
      vf(
        "Al pedir un cambio pequeño conviene decir qué se debe conservar.",
        true,
        "Sin esa indicación, puede reescribir partes que ya estaban bien.",
      ),
      opcion(
        "¿Qué paso final no debería faltar?",
        "Leerlo, comprobar los datos y agregar algo propio",
        ["Publicarlo de inmediato", "Pedir que lo haga más largo", "Traducirlo a otro idioma"],
        "El texto lleva tu nombre: tú respondes por lo que dice y por cómo suena.",
      ),
    ],
    resources: [
      [
        "Prompting Guide en español: consejos generales",
        "https://www.promptingguide.ai/es/introduction/tips",
      ],
    ],
  }),

  "Resumir, explicar y estudiar con IA": clase({
    description:
      "Usas el asistente como tutor que te hace pensar, no como alguien que hace la tarea por ti.",
    objectives: [
      "Pedir resúmenes fieles a un texto que tú entregas",
      "Adaptar una explicación a tu nivel",
      "Practicar con preguntas y recibir correcciones",
      "Distinguir entre ayuda y reemplazo del aprendizaje",
    ],
    topics: [
      "Resúmenes a partir de un texto",
      "Explicaciones por niveles",
      "Práctica con preguntas",
      "Honestidad académica",
    ],
    concepts: [
      [
        "Recuperación activa",
        "Intentar recordar algo sin mirar. Fija el aprendizaje mejor que releer.",
      ],
      [
        "Resumen anclado",
        "Resumen que usa solo el texto entregado y señala de dónde sale cada idea.",
      ],
      ["Tutor socrático", "Forma de enseñar con preguntas que te llevan a la respuesta."],
      [
        "Honestidad académica",
        "Reconocer qué hiciste tú y qué ayuda recibiste, según las reglas del curso.",
      ],
    ],
    theory: `Un asistente puede ayudarte a estudiar o puede impedir que aprendas. La diferencia está en quién hace el esfuerzo.

## Resumir sin inventar

Entrega siempre el texto. Si solo escribes "resume Cien años de soledad", trabajará con lo que aprendió durante su entrenamiento y puede mezclar personajes. Si pegas un capítulo de tus apuntes, tiene de dónde sacar.

Pide que se limite a ese material y que lo indique cuando algo no esté: "Usa solo este texto. Si falta un dato, dilo". Luego elige dos afirmaciones del resumen y búscalas en el original. Si no aparecen, el resumen no es confiable.

## Explicar a tu medida

Dile qué ya sabes y dónde te perdiste: "Entiendo qué es una fracción, pero no por qué al dividir se invierte la segunda". Pide una comparación con algo de tu vida y después pregunta en qué falla esa comparación. Las analogías ayudan a entrar en un tema, pero todas tienen un límite.

## Practicar

Releer da sensación de saber. Lo que fija el conocimiento es intentar recordar. Pide preguntas de a una, sin mostrar la respuesta, y que espere la tuya antes de corregir. También puedes invertir los papeles: explica tú el tema y pide que señale errores u omisiones.

## La línea

Pedir que te haga preguntas sobre un ensayo es estudiar. Pedir que escriba el ensayo y entregarlo como propio no lo es, y además te deja sin la práctica que el ejercicio buscaba. Consulta la regla de tu institución, y si usaste ayuda, dilo: qué herramienta, para qué y qué hiciste tú.

Una prueba honesta: cierra el chat y explica el tema en voz alta. Si no puedes, todavía no lo aprendiste.`,
    example: `**Instrucción para practicar:**

"Voy a pegar mis apuntes sobre la Independencia de Cartagena. Hazme cinco preguntas, una por una, solo sobre ese texto. Espera mi respuesta antes de seguir. Si me equivoco, no me des la solución: dame una pista. Al final dime qué dos temas debo repasar."

**Qué la hace buena:** trabaja con un material concreto, te obliga a recordar, corrige sin regalar la respuesta y termina con un plan de repaso.`,
    slidesTitle: "Resumir, explicar y estudiar con IA",
    slides: [
      {
        title: "¿Quién hace el esfuerzo?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Te ayuda",
              items: ["Te pregunta", "Te da pistas", "Corrige lo que escribiste"],
            },
            {
              title: "Te reemplaza",
              items: ["Escribe el ensayo", "Resuelve el taller", "Tú solo copias"],
            },
          ],
        },
      },
      {
        title: "Resumir sin inventar",
        diagram: {
          kind: "flujo",
          steps: [
            "Pega el texto",
            '"Usa solo este material"',
            "Lee el resumen",
            "Comprueba dos frases en el original",
          ],
        },
      },
      {
        title: "Una instrucción fiel",
        code: {
          language: "text",
          source: `Resume el texto en cinco ideas.
Usa solo lo que dice el texto.
Después de cada idea, copia la frase que la respalda.
Si algo no aparece, dilo.`,
        },
      },
      {
        title: "Explícame desde donde estoy",
        points: [
          "Di qué ya entiendes.",
          "Señala el punto exacto donde te pierdes.",
          "Pide una comparación con tu vida diaria.",
        ],
        note: 'Luego pregunta: "¿en qué falla esa comparación?".',
      },
      {
        title: "Recordar vence a releer",
        code: {
          language: "text",
          source: `Hazme cinco preguntas, una por una.
Espera mi respuesta.
Si me equivoco, dame una pista, no la solución.`,
        },
      },
      {
        title: "Invierte los papeles",
        diagram: {
          kind: "flujo",
          steps: ["Tú explicas el tema", "El asistente señala huecos", "Vuelves a explicar"],
        },
      },
      {
        title: "Sé transparente",
        diagram: {
          kind: "tabla",
          headers: ["Uso", "¿Cómo decirlo?"],
          rows: [
            ["Preguntas de repaso", '"Practiqué con un asistente de IA"'],
            ["Corrección de ortografía", '"Revisé la ortografía con IA"'],
            ["Texto generado", "Solo si está permitido, y se declara"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Entrega el texto y verifica el resumen.",
          "Pide preguntas, no respuestas.",
          "Cierra el chat y explícalo en voz alta.",
        ],
      },
    ],
    activity: {
      title: "Una hora de estudio guiado",
      instructions: `Elige un tema que tengas que aprender de verdad y consigue un texto confiable de dos a cuatro páginas.

- Pide un resumen anclado al texto y comprueba tres afirmaciones.
- Pide una explicación del punto más difícil, a partir de lo que ya sabes.
- Haz una ronda de cinco preguntas con pistas.
- Cierra el chat y graba un audio de dos minutos explicando el tema.

Al día siguiente, intenta recordar las cinco preguntas sin ayuda. Anota cuántas respondiste y qué repasarás.`,
    },
    questions: [
      opcion(
        "Quieres un resumen fiel de un artículo. ¿Qué haces primero?",
        "Pegar el texto y pedir que use solo ese material",
        [
          "Escribir solo el título",
          "Pedir un resumen más largo",
          "Pedir que agregue datos curiosos",
        ],
        "Sin el texto trabajará con lo que recuerda, y puede inventar o mezclar.",
      ),
      opcion(
        "¿Cuál uso favorece más tu aprendizaje?",
        "Que te haga preguntas y corrija tus respuestas",
        [
          "Que resuelva el taller y lo copies",
          "Que te dé la respuesta final",
          "Que escriba tus apuntes sin leerlos",
        ],
        "El esfuerzo de recordar y responder es lo que fija el conocimiento.",
      ),
      opcion(
        "¿Por qué pedir que señale la frase que respalda cada idea?",
        "Para comprobar el resumen contra el original",
        ["Para que sea más largo", "Para evitar leer el texto", "Para mejorar la ortografía"],
        "Si la frase no existe o dice otra cosa, encontraste un error.",
      ),
      vf(
        "Releer un resumen varias veces es la forma más efectiva de aprender.",
        false,
        "Da familiaridad, pero intentar recordar sin mirar fija mejor el contenido.",
      ),
      opcion(
        "Tu institución permite usar IA solo para corregir ortografía. Pediste que escribiera un párrafo. ¿Qué haces?",
        "No lo entrego como propio y escribo el mío",
        [
          "Lo entrego, nadie lo notará",
          "Cambio dos palabras y lo entrego",
          "Digo que fue solo ortografía",
        ],
        "Las reglas del curso definen el límite, y declararlo falsamente es una falta.",
      ),
    ],
    resources: [
      [
        "UNESCO: IA generativa en educación e investigación",
        "https://www.unesco.org/es/articles/guia-para-el-uso-de-ia-generativa-en-educacion-e-investigacion",
      ],
    ],
  }),

  "Verificar datos y detectar errores": clase({
    description:
      "Aplicas un método corto para comprobar lo que responde un asistente antes de usarlo o compartirlo.",
    objectives: [
      "Separar en una respuesta hechos, opiniones e interpretaciones",
      "Priorizar qué datos verificar primero",
      "Comprobar con fuentes independientes",
      "Reconocer señales de alerta",
    ],
    topics: [
      "Qué verificar primero",
      "Fuentes primarias y secundarias",
      "Señales de alerta",
      "Cálculos y citas",
    ],
    concepts: [
      [
        "Fuente primaria",
        "Origen directo de un dato: la ley, el estudio, la entidad que publica la cifra.",
      ],
      ["Verificación cruzada", "Comprobar un dato en dos fuentes que no se copian entre sí."],
      [
        "Afirmación comprobable",
        "Frase que se puede confirmar o desmentir, como una fecha o una cantidad.",
      ],
      ["Fecha de corte", "Momento hasta el que llegan los datos de entrenamiento de un modelo."],
    ],
    theory: `Verificar todo es imposible; no verificar nada es imprudente. El método consiste en decidir qué comprobar.

## Separa la respuesta

Subraya las afirmaciones comprobables: nombres, fechas, cifras, leyes, citas, enlaces. "El ejercicio es bueno para la salud" es general. "Reduce el riesgo en 34 %" es un dato: tiene un número y alguien debió medirlo.

Empieza por lo que más daño haría si fuera falso y por lo que más fácil se inventa: citas textuales, referencias bibliográficas, artículos de leyes y estadísticas exactas.

## Ve a la fuente

No le preguntes al mismo asistente "¿estás seguro?". Puede disculparse y cambiar una respuesta correcta, o confirmar una falsa. Busca afuera. Para una ley, el sitio oficial que la publica; en Colombia, por ejemplo, el Gestor Normativo de Función Pública. Para una cifra nacional, el DANE. Para un estudio, el estudio mismo.

Dos páginas que copian la misma nota no son dos fuentes. Fíjate en la fecha: un dato verdadero en 2019 puede ser falso hoy. Los modelos se entrenan hasta cierto momento y, si no buscan en la web, desconocen lo posterior.

## Cuentas

Los modelos de lenguaje pueden fallar en operaciones aunque el procedimiento parezca correcto. Rehaz las cuentas con una calculadora o una hoja de cálculo.

## Señales de alerta

- Cifras muy precisas sin origen.
- Citas perfectas que no aparecen al buscarlas entre comillas.
- Enlaces que no abren o hablan de otra cosa.
- Una respuesta que confirma justo lo que querías oír.

Si no puedes comprobar un dato importante, tienes tres salidas honestas: quitarlo, decir que no está confirmado o preguntarle a alguien que sepa.`,
    example: `**Respuesta del asistente (ejemplo inventado):** "Según un estudio de 2021 de la Universidad del Litoral, el 73,4 % de los estudiantes mejora sus notas con música clásica."

**Paso 1, subrayar:** año, universidad, porcentaje exacto, relación de causa.

**Paso 2, buscar:** el estudio, por título o autores. La respuesta no los da: primera alerta.

**Paso 3, contrastar:** búsqueda en Google Académico. No aparece nada con esos datos.

**Decisión:** no se usa. Se reemplaza por "algunos estudiantes dicen que la música los ayuda a concentrarse", que no pretende ser un dato científico.`,
    slidesTitle: "Verificar datos y detectar errores",
    slides: [
      {
        title: "No todo se verifica igual",
        diagram: {
          kind: "flujo",
          steps: ["Subraya los datos", "Ordena por daño posible", "Busca la fuente", "Decide"],
        },
      },
      {
        title: "¿Qué es comprobable?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Comprobable",
              items: ['"Se fundó en 1533"', '"Reduce 34 %"', '"Según el artículo 15"'],
            },
            {
              title: "Opinión o consejo",
              items: ['"Es una ciudad hermosa"', '"Conviene empezar temprano"'],
            },
          ],
        },
      },
      {
        title: "Lo que más se inventa",
        points: [
          "Citas textuales.",
          "Libros y artículos.",
          "Números de leyes.",
          "Porcentajes con decimales.",
        ],
        note: "Empieza por ahí.",
      },
      {
        title: '"¿Estás seguro?" no sirve',
        points: [
          "Puede cambiar una respuesta correcta para complacerte.",
          "Puede confirmar una falsa.",
        ],
        note: "La comprobación se hace fuera del chat.",
      },
      {
        title: "¿Dónde busco?",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "Fuente"],
          rows: [
            ["Una ley colombiana", "Gestor Normativo de Función Pública"],
            ["Una cifra del país", "DANE"],
            ["Un estudio", "El propio artículo"],
            ["Un trámite", "La página de la entidad"],
          ],
        },
      },
      {
        title: "Dos páginas no siempre son dos fuentes",
        points: [
          "Si una copió a la otra, es la misma.",
          "Mira quién lo dijo primero.",
          "Mira la fecha.",
        ],
      },
      {
        title: "No pude comprobarlo. ¿Y ahora?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Quítalo", items: ["Si no es esencial"] },
            { title: "Acláralo", items: ['"Dato sin confirmar"'] },
            { title: "Pregunta", items: ["A alguien que sepa"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Primero lo que más daño haría.",
          "Fuente original, fecha y contraste.",
          "Las cuentas, con calculadora.",
        ],
      },
    ],
    activity: {
      title: "Informe de verificación",
      instructions: `Pide al asistente un texto de 200 palabras sobre la historia o la economía de tu ciudad, con cifras, fechas y fuentes.

- Subraya al menos ocho afirmaciones comprobables.
- Verifica las cinco más importantes en fuentes externas.
- Haz una tabla: afirmación, fuente consultada, fecha, resultado (confirmada, falsa, sin confirmar).
- Reescribe el texto solo con lo confirmado y cita tus fuentes.

Cierra con una frase: ¿qué error te habría dado más vergüenza publicar?`,
    },
    questions: [
      opcion(
        "¿Cuál afirmación debes verificar primero?",
        '"La multa por no presentarlo es de 12 salarios mínimos"',
        ['"Organizarse ahorra tiempo"', '"El azul transmite calma"', '"Es bueno preguntar"'],
        "Es un dato legal preciso, y actuar con uno falso puede salir caro.",
      ),
      opcion(
        '¿Por qué no basta con preguntarle "¿estás seguro?"?',
        "Porque puede cambiar una respuesta correcta o confirmar una falsa",
        ["Porque se molesta", "Porque gasta el plan gratuito", "Porque borra el historial"],
        "No consulta una fuente nueva por el hecho de preguntarle. La prueba está afuera.",
      ),
      opcion(
        "Dos blogs dan la misma cifra y ambos copian una nota de prensa. ¿Cuántas fuentes tienes?",
        "Una",
        ["Dos", "Tres", "Ninguna, porque los blogs nunca sirven"],
        "No son independientes. Hay que llegar a quien produjo el dato.",
      ),
      opcion(
        "¿Cuál es una señal de alerta?",
        "Una cita que no aparece al buscarla entre comillas",
        ["Una respuesta breve", "Una lista con viñetas", "Una explicación con ejemplos"],
        "Si es una cita famosa y no existe en ningún lado, probablemente fue inventada.",
      ),
      vf(
        "Conviene rehacer con calculadora los cálculos importantes de un asistente.",
        true,
        "El procedimiento puede verse bien y el resultado estar mal.",
      ),
    ],
    resources: [
      [
        "Gestor Normativo de Función Pública (Colombia)",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/",
      ],
      ["DANE: estadísticas oficiales de Colombia", "https://www.dane.gov.co/"],
      ["Google Académico", "https://scholar.google.es/"],
    ],
  }),

  "Privacidad: qué no compartir": clase({
    description:
      "Aprendes a aprovechar un asistente sin exponer tus datos ni los de otras personas, y cierras el proyecto del curso.",
    objectives: [
      "Identificar datos que no deben ir en un chat",
      "Quitar datos personales de un texto antes de pegarlo",
      "Explicar los derechos sobre los datos personales en Colombia",
      "Actuar si ya compartiste algo sensible",
    ],
    topics: [
      "Datos personales y sensibles",
      "Anonimizar un texto",
      "Información del trabajo",
      "Ley 1581 de 2012",
    ],
    concepts: [
      [
        "Dato personal",
        "Información que identifica o puede identificar a alguien: nombre, cédula, teléfono, foto.",
      ],
      [
        "Dato sensible",
        "Dato cuyo mal uso puede causar discriminación: salud, religión, orientación sexual, huellas.",
      ],
      ["Anonimizar", "Quitar o reemplazar lo que permite saber de quién se habla."],
      [
        "Habeas data",
        "Derecho a conocer, actualizar y corregir la información que otros guardan sobre ti. En Colombia lo desarrolla la Ley 1581 de 2012.",
      ],
    ],
    theory: `Escribirle a un asistente se siente como hablar a solas. No lo es: lo que escribes viaja a los servidores de una empresa, puede quedar guardado y, según tus ajustes, usarse para mejorar sus modelos.

## La prueba del cartel

Antes de enviar, pregúntate: ¿me molestaría ver esto en un cartel con mi nombre? Si la respuesta es sí, quítalo o cámbialo.

## Lo que nunca va

- Contraseñas, códigos de verificación y claves de aplicaciones.
- Números de tarjeta o de cuenta.
- Fotos de tu cédula o firma.
- Datos de otras personas sin su permiso: la historia clínica de un familiar, la lista de clientes.
- Información reservada de tu trabajo.

El último punto se olvida con facilidad. Pegar un contrato para "que lo resuma" puede incumplir un acuerdo de confidencialidad. Consulta la política de tu empresa; muchas ofrecen herramientas con condiciones distintas a las de una cuenta personal.

## Pide lo mismo sin exponer a nadie

Casi nunca hacen falta los datos reales. Reemplaza "Marta Gómez, CC 45.678.901, tiene diabetes" por "una persona de 50 años con una enfermedad crónica". Usa [NOMBRE], [EMPRESA], y completa después en tu documento. Revisa también las pistas indirectas: "la única pediatra de tal pueblo" identifica a alguien sin nombrarla.

## Tus derechos

En Colombia, la Ley 1581 de 2012 protege tus datos personales. Puedes pedir conocerlos, corregirlos o eliminarlos, y la autoridad encargada es la Superintendencia de Industria y Comercio.

## Si ya lo compartiste

Borra la conversación y revisa la memoria. Si fue una contraseña, cámbiala de inmediato; borrar el chat no basta. Si eran datos de un cliente o de tu trabajo, avisa a la persona responsable cuanto antes.`,
    example: `**Texto original (datos inventados):**

"Hola, soy Carlos Pérez, cédula 1.047.000.000. Mi jefa, Diana Ruiz de Transportes Mar Azul, me debe dos meses de sueldo. Ayúdame con una carta."

**Versión segura:**

"Una empresa de transporte le debe dos meses de sueldo a un trabajador. Ayúdame con una carta respetuosa para pedir el pago. Usa [NOMBRE], [CÉDULA], [JEFA] y [EMPRESA] donde corresponda."

La carta será igual de útil. Los datos reales se completan en tu computador.`,
    slidesTitle: "Privacidad: qué no compartir",
    slides: [
      {
        title: "No es una conversación a solas",
        diagram: {
          kind: "flujo",
          steps: [
            "Escribes",
            "Viaja a los servidores",
            "Puede guardarse",
            "Según tus ajustes, puede usarse para mejorar modelos",
          ],
        },
      },
      {
        title: "La prueba del cartel",
        points: ["¿Te molestaría verlo en una pared con tu nombre?", "Entonces no lo envíes así."],
      },
      {
        title: "Nunca en un chat",
        points: [
          "Contraseñas y códigos de verificación.",
          "Tarjetas y cuentas bancarias.",
          "Fotos de documentos.",
          "Historias clínicas o datos de terceros.",
          "Información reservada del trabajo.",
        ],
      },
      {
        title: "Pide lo mismo sin exponer",
        diagram: {
          kind: "tabla",
          headers: ["Con datos", "Sin datos"],
          rows: [
            ["Marta Gómez, CC 45.678.901", "[NOMBRE], [DOCUMENTO]"],
            ["Diabetes, Clínica Tal", "Una enfermedad crónica"],
            ["Transportes Mar Azul", "[EMPRESA]"],
          ],
        },
      },
      {
        title: "Las pistas también identifican",
        points: ['"La única pediatra del pueblo" no tiene nombre, pero todos saben quién es.'],
        note: "Quita también las combinaciones que señalan a una sola persona.",
      },
      {
        title: "Tus derechos en Colombia",
        points: [
          "Ley 1581 de 2012: conocer, actualizar, corregir y pedir eliminar tus datos.",
          "Autoridad: Superintendencia de Industria y Comercio.",
        ],
      },
      {
        title: "Si ya lo compartiste",
        diagram: {
          kind: "tabla",
          headers: ["Qué fue", "Qué hacer ya"],
          rows: [
            ["Una contraseña", "Cámbiala en todos los sitios donde la uses"],
            ["Una tarjeta", "Llama al banco"],
            ["Datos del trabajo", "Avisa al responsable"],
            ["Cualquiera", "Borra el chat y revisa la memoria"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Los datos reales casi nunca hacen falta.",
          "Reemplaza y completa después.",
          "Los datos de otros no son tuyos para compartir.",
        ],
      },
    ],
    activity: {
      title: "Limpia y cierra tu proyecto",
      instructions: `Parte 1. Escribe tres textos inventados con datos personales: un reclamo, una consulta de salud y un problema laboral. Anonimízalos y dáselos a otra persona: ¿puede deducir algo?

Parte 2. Entrega el proyecto del curso, una guía de estudio de un tema a elección:

- El texto final, con fuentes verificadas.
- Las instrucciones que usaste y qué corregiste en cada ronda.
- Tu tabla de verificación.
- Una nota de transparencia: qué hizo la IA y qué hiciste tú.`,
    },
    questions: [
      opcion(
        "Necesitas una carta de reclamo. ¿Qué escribes?",
        "La situación con [NOMBRE] y [EMPRESA] en lugar de los datos",
        [
          "Tu nombre, cédula y dirección completos",
          "La foto de tu cédula para que copie los datos",
          "Los datos de un vecino",
        ],
        "La carta sale igual y los datos reales se agregan después en tu equipo.",
      ),
      opcion(
        "Pegaste por error una contraseña en el chat. ¿Qué es lo primero?",
        "Cambiarla",
        [
          "Borrar solo el mensaje",
          "Pedirle al asistente que la olvide",
          "Esperar a ver si pasa algo",
        ],
        "Una vez compartida, se considera expuesta. Borrar el chat es útil, pero no suficiente.",
      ),
      opcion(
        "¿Cuál es un dato sensible?",
        "El diagnóstico médico de una persona",
        ["El color favorito", "La capital del país", "El precio de un producto"],
        "Los datos de salud pueden causar discriminación y tienen protección especial.",
      ),
      opcion(
        '"El único dentista de mi vereda tuvo un problema con la justicia". ¿Está anonimizado?',
        "No, porque se puede saber de quién se trata",
        [
          "Sí, porque no tiene nombre",
          "Sí, porque no tiene cédula",
          "Sí, si se escribe en minúsculas",
        ],
        "Las pistas indirectas también identifican.",
      ),
      vf(
        "Si trabajas en una empresa, puedes pegar cualquier contrato en tu cuenta personal para resumirlo.",
        false,
        "Puede ser información reservada. Se consulta la política de la empresa y se usa una herramienta autorizada.",
      ),
    ],
    resources: [
      [
        "Ley 1581 de 2012",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",
      ],
      ["Superintendencia de Industria y Comercio", "https://www.sic.gov.co/"],
    ],
  }),
};

export default content;
