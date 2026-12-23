import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué es UX y qué es UI": clase({
    description:
      "Separas la experiencia de la interfaz, evalúas una aplicación que usas a diario y eliges el proyecto del curso.",
    objectives: [
      "Explicar la diferencia entre UX y UI con un ejemplo",
      "Describir las etapas de un proceso de diseño",
      "Evaluar una pantalla con principios de usabilidad",
    ],
    topics: ["Experiencia e interfaz", "Proceso", "Usabilidad", "Heurísticas"],
    concepts: [
      [
        "UX (experiencia de usuario)",
        "Todo lo que una persona vive al usar un producto, desde que lo necesita hasta que termina.",
      ],
      ["UI (interfaz de usuario)", "Lo que ve y toca: botones, textos, colores, formularios."],
      ["Usabilidad", "Qué tan fácil es lograr un objetivo sin errores ni frustración."],
      ["Heurística", "Regla general que ayuda a detectar problemas sin hacer una prueba."],
    ],
    theory: `Pides una cita médica por una aplicación. La pantalla es hermosa: colores suaves, letras elegantes. Pero no hay citas hasta dentro de dos meses y solo lo descubres después de llenar catorce campos. La interfaz es buena; la experiencia, mala.

**UI** es la superficie: qué hay en la pantalla y cómo se ve. **UX** abarca el camino completo, incluso lo que ocurre fuera: la espera, el correo que nunca llegó, la persona que atiende. Se necesitan mutuamente. Un proceso perfecto con botones invisibles tampoco funciona.

## El proceso

- **Investigar**: ¿qué necesita la gente?
- **Definir**: ¿cuál problema resolveremos?
- **Idear**: ¿de qué formas?
- **Prototipar**: una versión barata para probar.
- **Probar**: ¿funcionó con personas reales?

No es una fila recta. Una prueba puede devolverte al principio, y eso es bueno: corregir un dibujo cuesta minutos; corregir un producto terminado, semanas.

## Reglas para mirar

Jakob Nielsen propuso diez principios que siguen vigentes. Cuatro para empezar:

- **Muestra el estado**: "Subiendo, 60 %".
- **Habla como la persona**: "No hay cupos ese día", no "Error 409".
- **Permite deshacer**: una salida clara.
- **Previene errores**: es mejor un calendario sin días ocupados que un mensaje de rechazo.

## No eres tu usuario

Conoces tu diseño y por eso todo te parece obvio. "Yo lo entiendo" no es una prueba. Tampoco lo es "me gusta". La pregunta es si la persona logra lo que vino a hacer.

El proyecto del curso resolverá algo pequeño y cercano: pedir turno en una barbería, apartar un libro o reportar un daño en un edificio.`,
    example: `APP PARA PEDIR CITA (ejemplo inventado)

Lo que ocurre                           ¿UX o UI?   Principio
El botón gris parece desactivado        UI          Estado visible
Pide 14 datos antes de mostrar cupos    UX          Prevenir errores
"Error 409"                             UI y UX     Hablar como la persona
No se puede cancelar desde la app       UX          Permitir deshacer
La confirmación nunca llega             UX          Estado visible

Primera mejora: mostrar los cupos antes de pedir los datos.`,
    exampleLanguage: "text",
    slidesTitle: "Qué es UX y qué es UI",
    slides: [
      {
        title: "Hermosa y frustrante",
        diagram: {
          kind: "flujo",
          steps: ["Pantalla bonita", "14 campos", '"No hay cupos"', "Cierro la app"],
        },
      },
      {
        title: "Dos capas del mismo producto",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "UI", items: ["Botones", "Color", "Letra", "Textos"] },
            { title: "UX", items: ["El camino", "La espera", "La respuesta", "El resultado"] },
          ],
        },
      },
      {
        title: "Un proceso que regresa",
        diagram: {
          kind: "flujo",
          steps: ["Investigar", "Definir", "Idear", "Prototipar", "Probar"],
        },
        note: "Probar puede devolverte a cualquier paso anterior.",
      },
      {
        title: "Equivocarse temprano sale barato",
        diagram: {
          kind: "barras",
          items: [
            { label: "En papel", value: 1 },
            { label: "En prototipo", value: 5 },
            { label: "En el producto terminado", value: 40 },
          ],
          unit: "horas para corregir",
        },
        note: "Cifras de ejemplo. Lo que importa es la tendencia.",
      },
      {
        title: "Cuatro principios para mirar",
        diagram: {
          kind: "tabla",
          headers: ["Principio", "Ejemplo"],
          rows: [
            ["Muestra el estado", '"Subiendo, 60 %"'],
            ["Habla como la persona", '"No hay cupos ese día"'],
            ["Permite deshacer", '"Cita cancelada. Recuperar"'],
            ["Previene errores", "Días ocupados sin opción de tocar"],
          ],
        },
      },
      {
        title: "No eres tu usuario",
        points: [
          '"Yo lo entiendo" no es una prueba.',
          '"Me gusta" tampoco.',
          "¿Logró lo que vino a hacer?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "UI es lo que se toca; UX, lo que se vive.",
          "El proceso va y vuelve.",
          "Se diseña para lograr un objetivo.",
        ],
      },
    ],
    activity: {
      title: "Diario de una experiencia",
      instructions: `Realiza una tarea sencilla en una aplicación o sitio que uses: consultar un horario, buscar un producto o cambiar un dato. No hagas compras reales para el ejercicio.

- Anota cada paso, qué esperabas y qué ocurrió.
- Captura cinco pantallas y tapa tus datos personales.
- Clasifica cada problema como UX, UI o ambos.
- Relaciona tres con los principios de la clase.
- Propón una mejora y explica qué dificultad elimina.

Elige también el proyecto del curso. Debe tener una tarea principal que se termine en menos de cinco pantallas y personas a las que puedas entrevistar.`,
    },
    questions: [
      opcion(
        "Una aplicación bonita pide 14 datos antes de decir que no hay cupos. ¿Qué falla sobre todo?",
        "La experiencia (UX)",
        ["El color", "La tipografía", "Nada, porque es bonita"],
        "El orden del camino hace perder tiempo a la persona.",
      ),
      opcion(
        '¿Qué mensaje cumple "hablar como la persona"?',
        "No hay cupos ese día. Mira el martes",
        ["Error 409", "Excepción no controlada", "Solicitud inválida"],
        "Dice qué pasó y ofrece un siguiente paso.",
      ),
      opcion(
        "¿Por qué conviene probar un dibujo en papel?",
        "Porque cambiarlo cuesta minutos",
        [
          "Porque es más bonito",
          "Porque reemplaza al producto",
          "Porque así no hay que hablar con nadie",
        ],
        "Cuanto más tarde se descubre un error, más caro es corregirlo.",
      ),
      opcion(
        "¿Qué es más importante preguntar en una evaluación?",
        "¿La persona logró lo que vino a hacer?",
        ["¿Al equipo le gusta?", "¿Tiene animaciones?", "¿Usa el color de moda?"],
        "La usabilidad se mide por objetivos cumplidos.",
      ),
      vf(
        "UX y UI son dos nombres para el mismo trabajo.",
        false,
        "Están relacionadas, pero la UI es una parte de la experiencia.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: diez heurísticas de usabilidad (en inglés)",
        "https://www.nngroup.com/articles/ten-usability-heuristics/",
      ],
    ],
  }),

  "Entrevistas y observación": clase({
    description: "Hablas con personas para descubrir qué hacen de verdad, sin venderles tu idea.",
    objectives: [
      "Preparar un guion de preguntas abiertas",
      "Entrevistar y observar con consentimiento",
      "Convertir notas en hallazgos",
    ],
    topics: ["Preguntas abiertas", "Observar", "Consentimiento", "Agrupar notas"],
    concepts: [
      [
        "Entrevista de investigación",
        "Conversación guiada para entender experiencias, no para convencer.",
      ],
      ["Pregunta abierta", 'La que no se responde con sí o no: "cuéntame cómo…".'],
      ["Sesgo de confirmación", "Tendencia a escuchar solo lo que apoya lo que ya creemos."],
      ["Hallazgo de investigación", "Patrón que se repite y ayuda a entender una necesidad."],
    ],
    theory: `La gente no miente a propósito, pero dice que hace ejercicio tres veces por semana. Entre lo que alguien cuenta y lo que hace hay una distancia, y el buen diseño vive ahí.

## Un guion corto

Prepara cinco o seis preguntas que lleven a hechos:

- "Cuéntame la última vez que pediste turno en la barbería."
- "¿Qué hiciste primero? ¿Y después?"
- "¿Qué fue lo más incómodo?"
- "¿Cómo lo resolviste?"

Evita "¿te gustaría una app para eso?". Induce la respuesta y habla del futuro. Tampoco preguntes dos cosas a la vez.

## Durante la conversación

Habla poco. Cuando la persona termine, cuenta hasta cinco en silencio: a menudo lo más valioso llega ahí. Usa "¿por qué?" con suavidad, o "¿me cuentas más?". No defiendas tu idea ni corrijas. Si dice que algo es horrible, es un regalo.

## Observar

Pide que te muestre. "¿Me enseñas cómo lo haces?" revela cosas que nadie menciona, como la libreta donde el barbero apunta los turnos porque tiene las manos con talco y no puede tocar el celular. Esos arreglos caseros señalan necesidades reales.

## Con respeto

Explica quién eres, para qué es, cuánto dura y que puede detenerse cuando quiera. Pide permiso para grabar. Guarda las notas sin nombres: P1, P2, P3. No entrevistes a menores sin sus responsables.

## De notas a hallazgos

Escribe cada observación en una nota: una idea por papel. Agrúpalas por lo que tienen en común y ponle nombre al grupo con una frase: "no sabe si su turno quedó confirmado". Con cinco personas aparecen los primeros patrones. No calcules porcentajes con cinco; di "cuatro de cinco lo mencionaron".`,
    example: `PROYECTO: turnos en la barbería (ejemplo inventado)

P1  "Le escribo y a veces responde al otro día."
P2  "Llego y si hay fila, me devuelvo."
P3  "Yo voy los sábados temprano, así no espero."
P4  "Una vez me dijo que sí y se le olvidó."
P5  "Le marco, pero no puede contestar cortando."
Observado: el barbero anota turnos en una libreta.

GRUPOS
  No hay confirmación confiable     P1, P4, P5
  Evitan la espera con trucos       P2, P3

HALLAZGO
  Las personas aceptan esperar si saben cuánto.
  Lo que las aleja es no saber si tienen turno.`,
    exampleLanguage: "text",
    slidesTitle: "Entrevistas y observación",
    slides: [
      {
        title: "Lo que decimos y lo que hacemos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Dice", items: ['"Siempre pido turno"'] },
            { title: "Hace", items: ["Llega y mira si hay fila"] },
          ],
        },
      },
      {
        title: "Preguntas que abren",
        diagram: {
          kind: "tabla",
          headers: ["Cierra", "Abre"],
          rows: [
            ["¿Te gustaría una app?", "Cuéntame la última vez que fuiste"],
            ["¿Es difícil?", "¿Qué pasó después?"],
            ["¿Esperaste mucho y te molestó?", "¿Cómo fue la espera?"],
          ],
        },
      },
      {
        title: "El silencio también pregunta",
        diagram: {
          kind: "flujo",
          steps: ["Termina de hablar", "Cuenta hasta cinco", "Llega el detalle"],
        },
      },
      {
        title: '"¿Me muestras?"',
        points: [
          "La libreta del barbero.",
          "El papelito en la nevera.",
          "La alarma con nombre raro.",
        ],
        note: "Los arreglos caseros señalan necesidades reales.",
      },
      {
        title: "Antes de empezar",
        diagram: {
          kind: "flujo",
          steps: ["Quién soy", "Para qué es", "Cuánto dura", "Puedes parar", "¿Puedo grabar?"],
        },
      },
      {
        title: "Notas que se agrupan",
        diagram: {
          kind: "tabla",
          headers: ["Grupo", "Quiénes"],
          rows: [
            ["No hay confirmación confiable", "P1, P4, P5"],
            ["Evitan la espera con trucos", "P2, P3"],
          ],
        },
      },
      {
        title: '¿60 %? Mejor "tres de cinco"',
        points: ["Con cinco personas ves patrones, no estadísticas."],
      },
      {
        title: "Lo que te llevas",
        points: ["Pregunta por el pasado.", "Escucha más de lo que hablas.", "Una idea por nota."],
      },
    ],
    activity: {
      title: "Cinco entrevistas",
      instructions: `Prepara un guion de máximo seis preguntas para tu proyecto. Pruébalo con alguien y corrígelo.

- Entrevista a cinco personas que vivan la situación, de 15 minutos cada una. Si no puedes, haz tres y dilo.
- Observa a una de ellas realizando la tarea.
- Pide consentimiento y usa códigos en vez de nombres.
- Escribe al menos 25 notas con una idea cada una.
- Agrúpalas y redacta tres hallazgos con las notas que los apoyan.

Incluye algo que contradijo lo que esperabas y una pregunta que harías distinta.`,
    },
    questions: [
      opcion(
        "¿Cuál es una buena pregunta de entrevista?",
        "Cuéntame la última vez que pediste un turno",
        [
          "¿Verdad que una app sería genial?",
          "¿Usarías mi producto?",
          "¿Es fácil, rápido y barato?",
        ],
        "Es abierta y se refiere a algo que ya ocurrió.",
      ),
      opcion(
        "El barbero anota los turnos en una libreta porque tiene las manos ocupadas. ¿Qué es eso?",
        "Un arreglo casero que muestra una necesidad",
        ["Un error que hay que prohibir", "Un dato sin importancia", "Una falta de educación"],
        "Observar revela condiciones que nadie menciona.",
      ),
      opcion(
        "Una persona critica tu idea durante la entrevista. ¿Qué haces?",
        "Pregunto más para entenderla",
        ["La defiendo", "Termino la conversación", "Anoto que no entendió"],
        "Buscas entender, no convencer.",
      ),
      opcion(
        "Cuatro de cinco entrevistados mencionan lo mismo. ¿Cómo lo informas?",
        "Cuatro de cinco personas lo mencionaron",
        ["El 80 % de Colombia lo piensa", "Está científicamente comprobado", "Todos lo dicen"],
        "Cinco personas sirven para ver patrones, no para generalizar porcentajes.",
      ),
      vf(
        "La persona entrevistada puede detenerse cuando quiera.",
        true,
        "Es parte del consentimiento y se dice al comenzar.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: entrevistas con usuarios (en inglés)",
        "https://www.nngroup.com/articles/user-interviews/",
      ],
    ],
  }),

  "Problema y objetivo del diseño": clase({
    description:
      "Conviertes hallazgos en un problema bien escrito, sin meter la solución antes de tiempo.",
    objectives: [
      "Redactar un problema con persona, necesidad y causa",
      'Formular preguntas "¿cómo podríamos…?"',
      "Definir criterios de éxito y límites",
    ],
    topics: ["Enunciado del problema", "¿Cómo podríamos?", "Priorizar", "Éxito y límites"],
    concepts: [
      ["Enunciado del problema", "Frase que dice quién necesita qué y por qué hoy no lo consigue."],
      ["¿Cómo podríamos…?", "Pregunta que abre soluciones sin elegir una."],
      ["Criterio de éxito", "Señal observable de que el diseño resolvió el problema."],
      ["Alcance", "Lo que se hará y lo que no en esta versión."],
    ],
    theory: `"El problema es que no tienen una aplicación". Eso es una solución disfrazada. Si empiezas ahí, solo puedes hacer una aplicación, aunque lo mejor fuera un tablero en la puerta.

## La frase

**[Persona] necesita [hacer algo] porque [causa que descubriste].**

"Quien se corta el pelo en su hora de almuerzo necesita saber si su turno está confirmado, porque el barbero no puede contestar mientras trabaja".

Revisa tres cosas: ¿sale de tus notas?, ¿evita nombrar botones o pantallas?, ¿es lo bastante concreta para saber si la resolviste? "Mejorar la experiencia" no pasa ninguna.

## Abrir posibilidades

Convierte la frase en preguntas: "¿Cómo podríamos confirmar un turno sin que el barbero suelte la máquina?". "¿Cómo podríamos mostrar la espera antes de que la persona salga de la oficina?". Una pregunta demasiado amplia, como "¿cómo mejoramos la barbería?", no ayuda; una demasiado cerrada, como "¿cómo ponemos un botón verde?", ya decidió.

Dedica ocho minutos a dibujar ocho ideas rápidas. La primera suele ser la más obvia. Júntate con otra persona si puedes.

## Elegir

Ubica las ideas según el valor para la persona y el esfuerzo. Empieza por mucho valor y poco esfuerzo. Descarta con respeto, pero descarta.

## Cómo sabrás que funcionó

Antes de diseñar, escribe dos o tres criterios: "cuatro de cinco personas piden un turno en menos de un minuto sin ayuda", "todas pueden decir a qué hora es su turno". Sin esto, cualquier resultado parecerá bueno.

También escribe qué no harás: pagos, puntos, varias sedes. Un alcance pequeño y terminado enseña más que uno enorme a medias.`,
    example: `HALLAZGO
Lo que aleja a la gente es no saber si tiene turno.

PROBLEMA
Quien se corta el pelo en su hora de almuerzo necesita saber
si su turno está confirmado, porque el barbero no puede
contestar mientras trabaja.

¿CÓMO PODRÍAMOS…
  confirmar un turno sin que el barbero suelte la máquina?
  mostrar la espera antes de salir de la oficina?

ÉXITO
  4 de 5 personas piden turno en menos de un minuto, sin ayuda
  Todas dicen correctamente a qué hora es

NO HAREMOS: pagos, varias sedes, programa de puntos`,
    exampleLanguage: "text",
    slidesTitle: "Problema y objetivo del diseño",
    slides: [
      {
        title: "¿Problema o solución disfrazada?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solución", items: ['"No tienen una app"'] },
            { title: "Problema", items: ['"No saben si su turno quedó confirmado"'] },
          ],
        },
      },
      {
        title: "Una frase, tres piezas",
        diagram: {
          kind: "flujo",
          steps: [
            "Quién: sale a la hora de almuerzo",
            "Necesita: saber si hay turno",
            "Porque: el barbero no puede contestar",
          ],
        },
      },
      {
        title: "Tres filtros",
        points: [
          "¿Sale de mis notas?",
          "¿No nombra botones ni pantallas?",
          "¿Sabré si lo resolví?",
        ],
      },
      {
        title: "La pregunta del tamaño justo",
        diagram: {
          kind: "tabla",
          headers: ["Muy amplia", "Útil", "Muy cerrada"],
          rows: [
            [
              "¿Cómo mejoramos la barbería?",
              "¿Cómo confirmamos sin soltar la máquina?",
              "¿Cómo ponemos un botón verde?",
            ],
          ],
        },
      },
      {
        title: "Ocho ideas en ocho minutos",
        diagram: {
          kind: "flujo",
          steps: ["1: la obvia", "3: una variante", "6: la rara", "8: la que no esperabas"],
        },
      },
      {
        title: "¿Qué hacemos primero?",
        diagram: {
          kind: "tabla",
          headers: ["", "Poco esfuerzo", "Mucho esfuerzo"],
          rows: [
            ["Mucho valor", "Primero", "Planear"],
            ["Poco valor", "Quizá", "No"],
          ],
        },
      },
      {
        title: "Escribe el éxito antes",
        points: ["4 de 5 piden turno en menos de un minuto.", "Todas saben a qué hora es."],
        note: "Y escribe qué no harás en esta versión.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "El problema sale de la investigación.",
          "Pregunta antes de decidir la forma.",
          "Éxito y límites por escrito.",
        ],
      },
    ],
    activity: {
      title: "Define tu reto",
      instructions: `Con tus tres hallazgos:

- Redacta tres enunciados de problema y elige uno. Señala qué notas lo apoyan.
- Escribe cinco preguntas "¿cómo podríamos…?".
- Dibuja ocho ideas en ocho minutos para la mejor pregunta. No borres las malas.
- Ubícalas en una matriz de valor y esfuerzo.
- Elige una y explica por qué dejaste otra atractiva.
- Define dos criterios de éxito y tres cosas fuera de alcance.

Lee el problema a uno de tus entrevistados: ¿se reconoce en él? Anota su reacción.`,
    },
    questions: [
      opcion(
        "¿Cuál es un problema bien planteado?",
        "Quien sale a almorzar necesita saber si tiene turno, porque el barbero no puede contestar",
        ["Falta una app", "Hay que usar inteligencia artificial", "Mejorar todo"],
        "Dice quién, qué necesita y por qué no lo logra.",
      ),
      opcion(
        '¿Qué tiene de malo "¿cómo ponemos un botón verde?"?',
        "Ya decidió la solución",
        ["Es muy larga", "Menciona un color primario", "No tiene signos"],
        "Una buena pregunta deja espacio para varias respuestas.",
      ),
      opcion(
        "¿Qué idea eliges primero en la matriz?",
        "Mucho valor y poco esfuerzo",
        ["Poco valor y mucho esfuerzo", "La más vistosa", "La última que se dibujó"],
        "Ayuda pronto y permite aprender.",
      ),
      opcion(
        "¿Cuál es un criterio de éxito observable?",
        "Cuatro de cinco personas piden turno en menos de un minuto",
        ["Que quede bonito", "Que guste mucho", "Que sea moderno"],
        "Se puede comprobar en una prueba.",
      ),
      vf(
        "Los criterios de éxito se escriben después de ver los resultados.",
        false,
        "Si los escribes después, es fácil acomodarlos a lo que salió.",
      ),
    ],
    resources: [
      [
        "Interaction Design Foundation: ¿cómo podríamos? (en inglés)",
        "https://www.interaction-design.org/literature/topics/how-might-we",
      ],
    ],
  }),

  "Flujos y arquitectura de información": clase({
    description:
      "Decides qué pasos recorre la persona y dónde vive cada cosa antes de dibujar pantallas.",
    objectives: [
      "Dibujar un flujo con decisiones y errores",
      "Organizar contenidos con los nombres que usa la gente",
      "Aplicar una clasificación de tarjetas",
      "Quitar pasos innecesarios",
    ],
    topics: ["Flujo de usuario", "Caminos alternativos", "Clasificación de tarjetas", "Navegación"],
    concepts: [
      ["Flujo de usuario", "Secuencia de pasos y decisiones para completar una tarea."],
      ["Arquitectura de información", "Forma de organizar, nombrar y conectar el contenido."],
      [
        "Clasificación de tarjetas",
        "Ejercicio en el que otras personas agrupan los temas a su manera.",
      ],
      ["Camino feliz", "Recorrido en el que todo sale bien."],
    ],
    theory: `Dibujar pantallas sin flujo es construir cuartos sin saber por dónde se entra. El flujo es barato: cajas, flechas y preguntas.

## Empieza y termina fuera

La tarea no comienza en tu pantalla de inicio. Comienza cuando alguien se mira al espejo y piensa que necesita un corte; termina cuando se sienta en la silla. Dibujar de punta a punta te recuerda el mensaje de confirmación y el aviso del día.

Cada paso debe ganarse su lugar. ¿Necesitas registro antes de mostrar los horarios? ¿Y el segundo apellido? Pregunta "¿qué pasaría si lo quitamos?".

## El camino infeliz

El camino feliz es solo uno. Dibuja también:

- No hay turnos ese día.
- Alguien tomó el horario mientras escribías.
- Se fue la señal.
- La persona quiere cancelar.

Para cada caso define qué ve y cuál es la salida. Un callejón sin salida es un usuario perdido.

## Dónde vive cada cosa

Los negocios organizan por áreas internas; la gente, por lo que quiere hacer. "Gestión documental" no le dice nada a quien busca su certificado.

Haz una **clasificación de tarjetas**: escribe cada tema en un papel, entrega el montón a cinco personas y pide que agrupen y pongan nombre a los grupos. Mira dónde coinciden y qué palabras usan. Después haz lo contrario: con tus categorías listas, pregunta dónde buscarían cada cosa.

## Navegación

Quien llegue a una pantalla debería saber dónde está, qué puede hacer y cómo volver. En un celular, tres a cinco destinos principales abajo suelen bastar. Esconder todo en un menú de tres rayas ahorra espacio, pero también oculta lo importante.`,
    example: `FLUJO: pedir turno

[Quiere un corte]
      |
[Ve los horarios de hoy] --- ¿Hay? --- No --> [Ve mañana o
      |                                       "Avísame si se libera"]
      Sí
      |
[Toca 12:30]
      |
[Escribe nombre y celular]
      |
¿Sigue libre? --- No --> [Se ocupó. Libres: 12:45 y 1:15]
      |
      Sí
      |
["Turno confirmado, 12:30"] --> [Aviso 30 minutos antes]
                                     |
                               [Voy]  [Cancelar]

Eliminado: crear cuenta, correo, fecha de nacimiento`,
    exampleLanguage: "text",
    slidesTitle: "Flujos y arquitectura de información",
    slides: [
      {
        title: "La tarea empieza antes de la app",
        diagram: {
          kind: "flujo",
          steps: [
            "Se mira al espejo",
            "Busca un turno",
            "Confirma",
            "Recibe un aviso",
            "Se sienta en la silla",
          ],
        },
      },
      {
        title: "¿Este paso se gana su lugar?",
        diagram: {
          kind: "tabla",
          headers: ["Paso", "¿Y si lo quitamos?"],
          rows: [
            ["Crear cuenta", "No pasa nada: fuera"],
            ["Nombre y celular", "No podríamos avisar: se queda"],
            ["Fecha de nacimiento", "Nadie la usa: fuera"],
          ],
        },
      },
      {
        title: "El camino infeliz",
        diagram: {
          kind: "tabla",
          headers: ["Qué pasa", "Salida"],
          rows: [
            ["No hay turnos", 'Mañana o "avísame"'],
            ["Se ocupó", "Dos horarios cercanos"],
            ["Sin señal", "Guardar y reintentar"],
            ["Quiere cancelar", "Un toque desde el aviso"],
          ],
        },
      },
      {
        title: "Palabras de la gente",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Del negocio", items: ["Gestión documental", "Agendamiento"] },
            { title: "De la persona", items: ["Mi certificado", "Pedir turno"] },
          ],
        },
      },
      {
        title: "Clasificación de tarjetas",
        diagram: {
          kind: "flujo",
          steps: [
            "Un tema por papel",
            "Cinco personas agrupan",
            "Ponen nombre",
            "Buscas coincidencias",
          ],
        },
      },
      {
        title: "Tres respuestas en cada pantalla",
        points: ["¿Dónde estoy?", "¿Qué puedo hacer?", "¿Cómo vuelvo?"],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Flujo antes que pantallas.",
          "Los errores también se diseñan.",
          "Organiza como piensa la gente.",
        ],
      },
    ],
    activity: {
      title: "Flujo completo y tarjetas",
      instructions: `Dibuja el flujo de tu tarea principal, desde que nace la necesidad hasta que se resuelve.

- Incluye al menos dos decisiones y cuatro situaciones que salen mal, con su salida.
- Marca qué pasos ocurren fuera de la pantalla.
- Elimina o une dos pasos y justifica.

Luego escribe entre 12 y 20 temas de tu producto en tarjetas. Pide a tres personas que los agrupen y nombren. Entrega fotos sin rostros, coincidencias, diferencias y el mapa final de tu navegación.`,
    },
    questions: [
      opcion(
        "¿Qué es el camino feliz?",
        "El recorrido donde todo sale bien",
        ["El más largo", "El que usa colores alegres", "El registro de usuario"],
        "Es necesario, pero también hay que diseñar los demás.",
      ),
      opcion(
        "Mientras alguien escribe su nombre, otra persona toma el turno. ¿Qué debe mostrar el diseño?",
        "Que se ocupó y otros horarios cercanos",
        ["Un error con código", "Una pantalla en blanco", "La confirmación de todas formas"],
        "Explica qué pasó y da una salida inmediata.",
      ),
      opcion(
        "¿Para qué sirve la clasificación de tarjetas?",
        "Para ver cómo agrupa y nombra los temas la gente",
        ["Para elegir colores", "Para programar", "Para medir la velocidad"],
        "Ayuda a organizar con la lógica de quien usa el producto.",
      ),
      opcion(
        "Pides la fecha de nacimiento, pero nadie la usa. ¿Qué haces?",
        "La quito",
        ["La vuelvo obligatoria", "La pido dos veces", "La pongo al inicio"],
        "Cada dato innecesario agrega esfuerzo y riesgo.",
      ),
      vf(
        "Las categorías deben copiar los departamentos internos de la empresa.",
        false,
        "La persona no conoce el organigrama; busca lo que quiere hacer.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: clasificación de tarjetas (en inglés)",
        "https://www.nngroup.com/articles/card-sorting-definition/",
      ],
    ],
  }),

  "Wireframes en papel y en Figma": clase({
    description:
      "Pasas del flujo a la pantalla con bocetos rápidos y los ordenas en Figma sin preocuparte por el color.",
    objectives: [
      "Dibujar varias alternativas en papel",
      "Construir un wireframe con marcos y auto layout",
      "Usar contenido real para probar el espacio",
    ],
    topics: ["Baja fidelidad", "Bocetos", "Figma básico", "Contenido real"],
    concepts: [
      ["Wireframe", "Esquema de una pantalla con estructura y contenido, sin estilo final."],
      ["Fidelidad", "Qué tanto se parece un diseño al producto terminado."],
      ["Marco (frame)", "Contenedor de Figma que representa una pantalla o una parte."],
      [
        "Auto layout",
        "Función de Figma que acomoda elementos y espacios solos al cambiar el contenido.",
      ],
    ],
    theory: `Si muestras una pantalla con colores, te hablarán del azul. Si muestras un dibujo con cajas, te hablarán de si tiene sentido. Por eso se empieza feo.

## Papel primero

Toma una hoja, dóblala en seis y dibuja seis versiones de la misma pantalla, un minuto cada una. Rectángulos para imágenes, líneas para texto y palabras reales en los botones. No importa si dibujas mal.

Escoge lo mejor de cada una y haz una versión más cuidada. Decide qué es lo primero que necesita la persona y ponlo arriba. Las acciones principales van donde llega el pulgar, en la parte baja.

## Después, Figma

Figma funciona en el navegador y tiene un plan gratuito. Lo esencial:

- **F** crea un marco. Elige un tamaño de teléfono.
- **R** dibuja un rectángulo y **T** escribe texto.
- **Shift + A** aplica auto layout: define dirección, espacio y relleno, y los elementos se acomodan solos.
- **Ctrl/Cmd + D** duplica.
- Nombra las capas: "Botón confirmar", no "Rectangle 47".

Usa solo blanco, negro y dos grises. Cuando una parte se repita, conviértela en componente con **Ctrl/Cmd + Alt + K**: cambias uno y cambian todos.

## Palabras de verdad

El "lorem ipsum" siempre cabe. "Corte y barba con toalla caliente" quizá no. Usa textos reales, nombres largos, precios altos y una lista con diez elementos. Prueba también sin ninguno: ¿qué ve alguien el primer día?

## Todos los estados

Cada pantalla puede estar vacía, cargando, con error, con datos y completada. Dibuja al menos los que aparecieron en tu flujo. Son los que se olvidan y luego se improvisan.`,
    example: `+---------------------------+
| Barbería El Corte         |
| Hoy, martes 14            |
|                           |
| Próximos turnos libres    |
| +--------+ +--------+     |
| | 12:30  | | 12:45  |     |
| +--------+ +--------+     |
| +--------+ +--------+     |
| | 1:15   | | 3:00   |     |
| +--------+ +--------+     |
|                           |
| Ver otro día              |
|                           |
| +-----------------------+ |
| |   Pedir las 12:30     | |
| +-----------------------+ |
+---------------------------+

Estados: con turnos · sin turnos · cargando · sin señal`,
    exampleLanguage: "text",
    slidesTitle: "Wireframes en papel y en Figma",
    slides: [
      {
        title: "Empieza feo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Con color", items: ['"No me gusta ese azul"'] },
            { title: "Con cajas", items: ['"¿Por qué pide el correo antes?"'] },
          ],
        },
      },
      {
        title: "Seis versiones en seis minutos",
        diagram: {
          kind: "flujo",
          steps: [
            "Dobla la hoja en seis",
            "Un minuto por cuadro",
            "Marca lo mejor",
            "Haz una versión nueva",
          ],
        },
      },
      {
        title: "El pulgar manda",
        diagram: {
          kind: "tabla",
          headers: ["Zona del celular", "Ubica"],
          rows: [
            ["Arriba", "Información y título"],
            ["Centro", "Opciones"],
            ["Abajo", "Acción principal"],
          ],
        },
      },
      {
        title: "Figma en cinco teclas",
        diagram: {
          kind: "tabla",
          headers: ["Tecla", "Hace"],
          rows: [
            ["`F`", "Marco"],
            ["`R` y `T`", "Rectángulo y texto"],
            ["`Shift + A`", "Auto layout"],
            ["`Ctrl/Cmd + D`", "Duplicar"],
            ["`Ctrl/Cmd + Alt + K`", "Crear componente"],
          ],
        },
      },
      {
        title: "Un componente, muchos usos",
        diagram: {
          kind: "flujo",
          steps: [
            'Diseñas "Turno" una vez',
            "Lo usas en tres pantallas",
            "Cambias el original",
            "Cambian todos",
          ],
        },
      },
      {
        title: "Lorem ipsum siempre cabe",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Falso", items: ["Lorem ipsum dolor"] },
            { title: "Real", items: ["Corte y barba con toalla caliente, $45.000"] },
          ],
        },
      },
      {
        title: "Cinco estados",
        points: ["Vacío.", "Cargando.", "Con datos.", "Con error.", "Terminado."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Papel, varias opciones, luego Figma.",
          "Grises y textos reales.",
          "Diseña también lo vacío y lo que falla.",
        ],
      },
    ],
    activity: {
      title: "Del papel al wireframe",
      instructions: `Para tu tarea principal:

- Dibuja seis alternativas de la pantalla más importante en seis minutos.
- Construye en Figma entre tres y cinco pantallas en grises, con marcos de teléfono y auto layout.
- Usa textos reales y prueba un nombre muy largo.
- Crea al menos un componente y úsalo tres veces.
- Agrega dos estados: vacío y error.

Entrega las fotos de los bocetos y el enlace con permiso de solo lectura. Explica qué tomaste de cada alternativa. Si no puedes usar Figma, haz los wireframes completos en papel cuadriculado.`,
    },
    questions: [
      opcion(
        "¿Por qué un wireframe se hace en grises?",
        "Para hablar de estructura y contenido antes que de estilo",
        [
          "Porque Figma no tiene color gratis",
          "Para gastar menos tinta",
          "Porque el producto será gris",
        ],
        "Sin color, la conversación se centra en si tiene sentido.",
      ),
      opcion(
        "¿Qué hace el auto layout?",
        "Acomoda los elementos y espacios cuando cambia el contenido",
        ["Elige los colores", "Publica la aplicación", "Escribe los textos"],
        "Con textos más largos, el contenedor crece y todo se ajusta.",
      ),
      opcion(
        "¿Dónde conviene la acción principal en un celular?",
        "Abajo, al alcance del pulgar",
        ["En la esquina superior izquierda", "Dentro de un menú oculto", "En otra pantalla"],
        "Es más cómodo si se usa con una mano.",
      ),
      opcion(
        "¿Qué problema tiene usar solo lorem ipsum?",
        "Oculta que los textos reales no caben o no se entienden",
        ["Es ilegal", "No se puede escribir en Figma", "Ocupa mucha memoria"],
        "Los nombres y precios reales ponen a prueba el diseño.",
      ),
      vf(
        "Conviene diseñar qué ve la persona cuando todavía no hay datos.",
        true,
        "Es lo primero que encuentra un usuario nuevo.",
      ),
    ],
    resources: [
      ["Figma: aprende diseño y herramientas (en inglés)", "https://help.figma.com"],
      [
        "Figma: plan Starter gratuito (en inglés)",
        "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview",
      ],
    ],
  }),

  "Tipografía, color y espaciado": clase({
    description:
      "Conviertes tu wireframe en una interfaz con un sistema pequeño de letras, colores y medidas.",
    objectives: [
      "Definir una escala tipográfica legible",
      "Asignar un papel a cada color",
      "Usar una escala de espacio constante",
      "Diseñar los estados de un botón",
    ],
    topics: ["Escala tipográfica", "Color por función", "Espacio", "Estados"],
    concepts: [
      ["Escala tipográfica", "Conjunto corto de tamaños para títulos, texto y detalles."],
      ["Interlineado", "Distancia entre líneas de texto. Suele rondar 1,5 veces el tamaño."],
      ["Color semántico", "Color con una función fija: acción, error, éxito."],
      ["Sistema de 8 puntos", "Usar múltiplos de 8, con 4 para ajustes, en medidas y espacios."],
    ],
    theory: `La diferencia entre una pantalla casera y una profesional casi nunca es el talento. Es la constancia: los mismos tamaños, los mismos espacios, los mismos colores.

## Letra

Una familia con dos pesos resuelve casi todo. Define cuatro tamaños, por ejemplo 28 para el título, 20 para secciones, 16 para el texto y 14 para detalles. En celular no bajes de 16 en textos de lectura ni en campos.

Un interlineado cercano a 1,5 y líneas de 45 a 75 caracteres se leen con comodidad. Alinea a la izquierda; el texto justificado deja huecos y el centrado cansa después de dos líneas. EVITA ESCRIBIR TODO EN MAYÚSCULAS, porque las palabras pierden su silueta.

## Color

No escojas "colores bonitos", asigna trabajos:

- **Fondo y superficies**: neutros.
- **Texto**: casi negro, y un gris para lo secundario.
- **Acción**: uno solo, para lo que se toca.
- **Mensajes**: error, éxito y aviso, siempre con texto o ícono.

Si el color de acción también decora títulos, la gente tocará cosas que no hacen nada. Comprueba el contraste: 4,5 a 1 para texto normal.

## Espacio

Lo cercano se entiende como un grupo. Deja 8 entre un título y su texto, y 32 entre secciones. Usa una escala como 4, 8, 16, 24, 32, 48 y no inventes un 13. Si algo se ve apretado, prueba primero con más espacio y no con una línea.

## Botones con estados

Normal, presionado, enfocado con teclado, desactivado y cargando. Un área de al menos 44 por 44 píxeles se toca sin fallar. Una sola acción principal por pantalla; las demás, más discretas.

Guarda letras y colores como estilos o variables en Figma. Cambiar de idea costará un clic.`,
    example: `:root {
  /* Color con trabajo asignado */
  --fondo: #ffffff;
  --texto: #1b1f27;
  --texto-suave: #5a6273;
  --accion: #0b5fa5;
  --error: #b3261e;

  /* Letra */
  --titulo: 28px;
  --seccion: 20px;
  --cuerpo: 16px;
  --detalle: 14px;

  /* Espacio */
  --e1: 8px;
  --e2: 16px;
  --e3: 32px;
}

.boton {
  min-height: 48px;
  padding: 0 24px;
  background: var(--accion);
  color: #ffffff;
  font-size: var(--cuerpo);
}`,
    exampleLanguage: "css",
    slidesTitle: "Tipografía, color y espaciado",
    slides: [
      {
        title: "Lo profesional es la constancia",
        points: ["Mismos tamaños.", "Mismos espacios.", "Mismos colores."],
      },
      {
        title: "Cuatro tamaños bastan",
        diagram: {
          kind: "barras",
          items: [
            { label: "Título", value: 28 },
            { label: "Sección", value: 20 },
            { label: "Texto", value: 16 },
            { label: "Detalle", value: 14 },
          ],
          unit: "px",
        },
      },
      {
        title: "Leer cómodo",
        diagram: {
          kind: "tabla",
          headers: ["Decisión", "Medida"],
          rows: [
            ["Interlineado", "Cerca de 1,5"],
            ["Largo de línea", "45 a 75 caracteres"],
            ["Texto en celular", "16 px o más"],
            ["Alineación", "Izquierda"],
          ],
        },
      },
      {
        title: "Cada color, un trabajo",
        diagram: {
          kind: "tabla",
          headers: ["Color", "Trabajo"],
          rows: [
            ["Neutros", "Fondo y texto"],
            ["Azul", "Solo lo que se toca"],
            ["Rojo con ícono", "Error"],
          ],
        },
        note: "Si el azul decora títulos, la gente intentará tocarlos.",
      },
      {
        title: "Cerca es junto",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Dentro del grupo", items: ["8 px"] },
            { title: "Entre grupos", items: ["32 px"] },
          ],
        },
        note: "Escala: 4, 8, 16, 24, 32, 48.",
      },
      {
        title: "Un botón tiene cinco caras",
        diagram: {
          kind: "flujo",
          steps: ["Normal", "Presionado", "Enfocado", "Desactivado", "Cargando"],
        },
        note: "Área táctil mínima recomendada: 44 × 44.",
      },
      {
        title: "Guárdalo como sistema",
        code: {
          language: "css",
          source: `.boton {
  min-height: 48px;
  background: var(--accion);
  color: #ffffff;
}`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pocos valores, siempre iguales.",
          "Color por función.",
          "El espacio agrupa mejor que las líneas.",
        ],
      },
    ],
    activity: {
      title: "Tu primer sistema visual",
      instructions: `En Figma crea una página "Sistema" con cuatro estilos de texto, máximo seis colores y su función, una escala de espacio y un botón con cinco estados.

- Verifica el contraste de cada combinación de texto y fondo. Anota los resultados.
- Aplica el sistema a todos tus wireframes.
- Busca tamaños o espacios que no estén en la escala y corrígelos.
- Mira las pantallas en tu celular, al sol si puedes.

Entrega un antes y después con tres decisiones justificadas. Ninguna puede ser "porque se ve bonito".`,
    },
    questions: [
      opcion(
        "¿Qué problema causa usar el color de acción en títulos decorativos?",
        "La gente cree que se pueden tocar",
        ["El archivo pesa más", "El título se borra", "Ninguno"],
        "El color de acción debe significar siempre lo mismo.",
      ),
      opcion(
        "Dos secciones se ven mezcladas. ¿Qué pruebas primero?",
        "Aumentar el espacio entre ellas",
        ["Poner cuatro colores", "Escribir todo en mayúsculas", "Reducir la letra"],
        "La distancia comunica qué pertenece a cada grupo.",
      ),
      opcion(
        "¿Qué tamaño de texto conviene para leer en un celular?",
        "16 px o más",
        ["9 px", "11 px", "6 px"],
        "Por debajo cuesta leer y algunos navegadores amplían los campos al tocarlos.",
      ),
      opcion(
        "¿Cuál es la ventaja de guardar colores como variables?",
        "Cambias el valor una vez y se actualiza en todas partes",
        ["La pantalla brilla más", "Se programa sola", "No hay que revisar el contraste"],
        "Mantiene la constancia y facilita los cambios.",
      ),
      vf(
        "El texto justificado siempre es más fácil de leer en pantalla.",
        false,
        "Suele dejar huecos irregulares. En columnas angostas es peor.",
      ),
    ],
    resources: [
      [
        "Google Fonts Knowledge: guía de tipografía (en inglés)",
        "https://fonts.google.com/knowledge",
      ],
      ["Material Design: sistema de diseño de Google (en inglés)", "https://m3.material.io"],
    ],
  }),

  "Prototipo navegable": clase({
    description: "Conectas tus pantallas para que alguien pueda recorrerlas y preparas una prueba.",
    objectives: [
      "Crear conexiones entre pantallas en Figma",
      "Decidir qué simular y qué dejar fuera",
      "Revisar el prototipo antes de mostrarlo",
    ],
    topics: ["Para qué sirve", "Conexiones", "Alcance", "Revisión"],
    concepts: [
      ["Prototipo", "Simulación de un producto para probar una idea antes de construirla."],
      ["Punto interactivo (hotspot)", "Zona de una pantalla que responde al toque."],
      ["Disparador", "Acción que inicia un cambio: tocar, arrastrar, esperar."],
      ["Superposición (overlay)", "Pantalla que aparece encima de otra, como un aviso."],
    ],
    theory: `Un prototipo es una pregunta con forma de aplicación. "¿Entenderá la gente que el turno quedó confirmado?". Si no sabes qué quieres averiguar, tampoco sabrás qué construir.

## Solo lo necesario

Prototipa el camino de la tarea que vas a probar, con su camino infeliz más importante. El menú puede verse y no funcionar. Nadie va a crear una cuenta real: el campo puede aparecer ya lleno. Eso sí, si alguien toca algo que no está listo, el prototipo no debe dejarlo atrapado.

## Conectar

En Figma pasa a la pestaña **Prototype**:

- Selecciona un botón y arrastra el círculo hasta la pantalla de destino.
- Disparador: **On tap**, al tocar.
- Acción: **Navigate to** para ir, **Back** para volver, **Open overlay** para un aviso.
- Animación: **Instant** o una disolución breve. Las vueltas y rebotes distraen.
- Marca el punto de inicio del flujo y presiona reproducir.

Conecta también los regresos. Olvidar la flecha de volver es el error más común.

## Que parezca creíble

La hora del celular, el nombre de la persona y los precios deben coincidir de una pantalla a otra. Si alguien elige 12:30 y la confirmación dice 3:00, hablará de eso y no de tu diseño.

Simula también la respuesta: al tocar "Pedir", muestra "Confirmando…" un segundo y luego el resultado. Sin esa señal, la gente toca dos veces.

## Revisión

Recórrelo en tu teléfono con la aplicación de Figma. Pide a alguien ajeno que lo abra desde el enlace, para comprobar permisos. Después guarda una copia con nombre y fecha: la versión que probarás no se cambia a mitad de las pruebas.`,
    example: `PLAN DEL PROTOTIPO

Pregunta: ¿la persona entiende que su turno quedó confirmado?

Pantalla        Toca             Va a             Acción
Horarios        12:30            Horarios, 12:30  Navigate to
                                 seleccionado
Horarios        Pedir las 12:30  Confirmando      Navigate to
Confirmando     (espera 1 s)     Confirmado       After delay
Confirmado      Cancelar         ¿Seguro?         Open overlay
¿Seguro?        No               Confirmado       Close overlay
Horarios        3:00             Se ocupó         Navigate to
Se ocupó        Volver           Horarios         Back

Se ve, pero no funciona: menú, perfil`,
    exampleLanguage: "text",
    slidesTitle: "Prototipo navegable",
    slides: [
      {
        title: "Una pregunta con forma de app",
        points: ["¿Entenderá que su turno quedó confirmado?"],
        note: "La pregunta decide qué pantallas necesitas.",
      },
      {
        title: "Simula lo justo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Funciona", items: ["Tarea principal", "Un error importante", "Volver"] },
            { title: "Solo se ve", items: ["Menú", "Perfil"] },
            { title: "No aparece", items: ["Pagos"] },
          ],
        },
      },
      {
        title: "Conectar en Figma",
        diagram: {
          kind: "flujo",
          steps: [
            "Pestaña Prototype",
            "Arrastra el círculo",
            "On tap",
            "Navigate to",
            "Reproducir",
          ],
        },
      },
      {
        title: "Acciones frecuentes",
        diagram: {
          kind: "tabla",
          headers: ["Acción", "Úsala para"],
          rows: [
            ["Navigate to", "Ir a otra pantalla"],
            ["Back", "Regresar"],
            ["Open overlay", "Un aviso encima"],
            ["After delay", "Simular una espera"],
          ],
        },
      },
      {
        title: "Los datos deben coincidir",
        diagram: { kind: "flujo", steps: ["Elige 12:30", "Confirma 12:30", "Aviso 12:30"] },
        note: "Si cambia a 3:00, la prueba se contamina.",
      },
      {
        title: "Muestra que algo ocurre",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin señal", items: ["Toca", "Nada", "Vuelve a tocar"] },
            { title: "Con señal", items: ['"Confirmando…"', '"Listo"'] },
          ],
        },
      },
      {
        title: "Antes de probar",
        points: [
          "Recorrido en un celular real.",
          "Enlace abierto por otra persona.",
          "Sin callejones.",
          "Copia con fecha.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Prototipo con pregunta.",
          "Camino principal, un error y los regresos.",
          "Datos coherentes de principio a fin.",
        ],
      },
    ],
    activity: {
      title: "Conecta tu tarea principal",
      instructions: `Escribe la pregunta que responderá tu prototipo y una tabla de conexiones como la del ejemplo.

- Conecta las pantallas de la tarea, los regresos y un camino que sale mal.
- Agrega una respuesta de espera y una superposición.
- Revisa que nombres, fechas y precios sean iguales en todas.
- Pruébalo en tu celular y pide a alguien que abra el enlace.

Anota los errores encontrados y corrígelos. Entrega el enlace en modo lectura y una lista de lo que se ve pero no funciona. Si trabajas en papel, prepara las hojas para que tú cambies la pantalla cuando la persona toque.`,
    },
    questions: [
      opcion(
        "¿Qué decide qué pantallas debe tener el prototipo?",
        "La pregunta que quieres responder",
        ["La cantidad de colores", "El número de seguidores", "El tamaño del teléfono"],
        "Solo necesitas lo que permita observar esa tarea.",
      ),
      opcion(
        "¿Qué acción usas para mostrar un aviso encima de la pantalla?",
        "Open overlay",
        ["Back", "Duplicate", "Export"],
        "La pantalla de base sigue detrás del aviso.",
      ),
      opcion(
        "La persona elige 12:30 y la confirmación dice 3:00. ¿Qué ocurre en la prueba?",
        "Se confunde y no sabrás si el diseño funciona",
        ["Nada, porque es un prototipo", "Aprende más rápido", "Mejora la medición"],
        "Los datos incoherentes introducen un problema ajeno a tu pregunta.",
      ),
      opcion(
        '¿Para qué simulas "Confirmando…"?',
        "Para mostrar que el sistema recibió el toque",
        ["Para hacer esperar a la gente", "Para ocultar un error", "Para llenar espacio"],
        "Sin respuesta visible, muchas personas tocan otra vez.",
      ),
      vf(
        "Un buen prototipo debe tener todas las funciones del producto final.",
        false,
        "Basta con lo necesario para responder la pregunta.",
      ),
    ],
    resources: [
      [
        "Figma: guía de prototipos (en inglés)",
        "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma",
      ],
    ],
  }),

  "Prueba de usabilidad con cinco personas": clase({
    description:
      "Observas a cinco personas usar tu prototipo, sin ayudarlas, y conviertes lo que ves en mejoras.",
    objectives: [
      "Redactar tareas que no revelen la respuesta",
      "Moderar sin guiar",
      "Registrar éxito, errores y severidad",
      "Priorizar cambios",
    ],
    topics: ["Por qué cinco", "Tareas", "Moderar", "Severidad"],
    concepts: [
      ["Prueba de usabilidad", "Observar a personas intentando tareas reales con un diseño."],
      [
        "Pensar en voz alta",
        "Pedir a la persona que diga lo que mira, espera y duda mientras actúa.",
      ],
      ["Severidad", "Qué tan grave es un problema según su impacto y frecuencia."],
      ["Prueba piloto", "Ensayo con una persona para corregir la prueba misma."],
    ],
    theory: `Nada enseña tanto como ver a alguien buscar durante cuarenta segundos el botón que tú creías evidente. Duele, y sirve.

## ¿Por qué cinco?

Con pocas personas del mismo tipo aparecen muchos de los problemas más frecuentes; después empiezan a repetirse. Es mejor probar con cinco, corregir y volver a probar con otras cinco que hacer una sola prueba con quince. Cinco no sirven para calcular porcentajes ni para grupos muy distintos entre sí.

## Tareas, no instrucciones

"Toca el botón Pedir" regala la respuesta. Mejor una situación: "Sales a almorzar a las 12 y quieres cortarte el pelo hoy. Muéstrame qué harías". No uses las palabras que aparecen en la pantalla. Tres tareas son suficientes para veinte minutos.

## Moderar

Empieza con esto: "Probamos el diseño, no a ti. Si algo no se entiende, es culpa del diseño". Pide que piense en voz alta. Después, cállate.

Cuando pregunte "¿toco aquí?", responde "¿qué esperarías que pasara?". Si se queda bloqueada más de un par de minutos, pasa a la siguiente tarea sin drama. No expliques ni defiendas. Si puedes, que otra persona tome notas.

Haz antes una prueba piloto. Siempre descubre un enlace roto o una tarea confusa.

## Qué anotar

- ¿Lo logró: solo, con dificultad o no?
- ¿Dónde dudó? ¿Qué dijo textualmente?
- ¿Cuánto tardó, más o menos?

Lo que hace pesa más que lo que opina. Mucha gente dice "muy fácil" después de perderse.

## Ordenar los problemas

**Grave**: impide terminar. **Medio**: retrasa o confunde. **Leve**: molesta. Cruza con cuántas personas lo tuvieron y corrige primero lo grave y repetido. Si solo una se quejó del color, anótalo y sigue.`,
    example: `TAREA 1: "Quieres cortarte el pelo hoy a la hora de almuerzo."

       Lo logró         Dónde dudó
P1     Solo             -
P2     Con dificultad   Tocó 12:30 y creyó que ya estaba
P3     Con dificultad   Igual que P2
P4     No               Cerró después de tocar 12:30
P5     Solo             Buscó "otro día" al principio

Problema                               Severidad   Personas
Al elegir la hora parece confirmada    Grave       3 de 5
"Otro día" se ve poco                  Leve        1 de 5

Cambio: al tocar 12:30, el botón pasa a "Confirmar 12:30" y
la hora aparece como "Elegida, falta confirmar".`,
    exampleLanguage: "text",
    slidesTitle: "Prueba de usabilidad con cinco personas",
    slides: [
      {
        title: "Probamos el diseño, no a ti",
        points: ["Si algo no se entiende, falla el diseño."],
        note: "Dilo en voz alta al empezar cada sesión.",
      },
      {
        title: "Cinco, corrijo, otras cinco",
        diagram: {
          kind: "flujo",
          steps: ["Cinco personas", "Problemas repetidos", "Corrijo", "Cinco personas nuevas"],
        },
      },
      {
        title: "Una tarea no da pistas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Instrucción", items: ['"Toca el botón Pedir"'] },
            { title: "Tarea", items: ['"Quieres cortarte el pelo hoy al almuerzo"'] },
          ],
        },
      },
      {
        title: "Lo difícil es callarse",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Respondes"],
          rows: [
            ["¿Toco aquí?", "¿Qué esperarías que pasara?"],
            ["¿Voy bien?", "Cuéntame qué estás viendo"],
            ["¿Dónde está?", "¿Dónde lo buscarías?"],
          ],
        },
      },
      {
        title: "Observar pesa más que opinar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Dice", items: ['"Muy fácil"'] },
            { title: "Hace", items: ["Tarda dos minutos", "Toca tres veces lo equivocado"] },
          ],
        },
      },
      {
        title: "Resultado de la tarea 1",
        diagram: {
          kind: "barras",
          items: [
            { label: "Solo", value: 2 },
            { label: "Con dificultad", value: 2 },
            { label: "No lo logró", value: 1 },
          ],
          unit: "personas",
        },
      },
      {
        title: "Primero lo grave y repetido",
        diagram: {
          kind: "tabla",
          headers: ["Problema", "Severidad", "Personas"],
          rows: [
            ["Parece confirmado al elegir", "Grave", "3 de 5"],
            ['"Otro día" se ve poco', "Leve", "1 de 5"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Tareas con situaciones, sin pistas.",
          "Silencio y preguntas devueltas.",
          "Severidad por cantidad de personas.",
        ],
      },
    ],
    activity: {
      title: "Tu ronda de cinco",
      instructions: `Prepara una prueba de veinte minutos con tres tareas, introducción y consentimiento. Haz un piloto y corrige.

- Prueba con cinco personas parecidas a tu usuario y que no hayan visto el diseño. Si consigues menos, indícalo.
- Registra éxito, dudas, frases textuales y tiempo aproximado, usando P1 a P5.
- No modifiques el prototipo entre sesiones.
- Crea una tabla de problemas con severidad y frecuencia.
- Corrige los tres más importantes y muestra antes y después.

Escribe algo que tú habrías jurado que era claro y no lo fue.`,
    },
    questions: [
      opcion(
        "¿Cuál es una buena tarea para la prueba?",
        "Quieres cortarte el pelo hoy al almuerzo. Muéstrame qué harías",
        ["Toca el botón azul Pedir turno", "¿Te gusta esta pantalla?", "Lee todos los textos"],
        "Plantea una situación sin revelar los pasos.",
      ),
      opcion(
        'La persona pregunta "¿toco aquí?". ¿Qué respondes?',
        "¿Qué esperarías que pasara?",
        ["Sí, ahí", "No, el de abajo", "Es obvio"],
        "Así entiendes su expectativa sin guiarla.",
      ),
      opcion(
        "Tres de cinco creen que el turno quedó confirmado cuando no es así. ¿Qué prioridad tiene?",
        "Máxima: es grave y se repite",
        [
          "Baja: fueron solo tres",
          "Ninguna: leyeron mal",
          "Se arregla en la próxima versión, dentro de un año",
        ],
        "Se quedarían sin turno pensando que lo tienen.",
      ),
      opcion(
        'Alguien tarda dos minutos, se pierde y dice "muy fácil". ¿Qué registras?',
        "Ambas cosas, dando más peso a lo que hizo",
        ["Solo que fue fácil", "Que la persona es lenta", "Nada"],
        "Muchas personas responden con amabilidad.",
      ),
      vf(
        "Con cinco participantes puedes afirmar que el 60 % de los clientes tendrá el problema.",
        false,
        "La muestra sirve para descubrir problemas, no para calcular porcentajes de la población.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: por qué basta probar con cinco personas (en inglés)",
        "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
      ],
    ],
  }),

  "Accesibilidad básica": clase({
    description:
      "Haces que tu diseño lo puedan usar personas con distintas capacidades y presentas el proyecto completo.",
    objectives: [
      "Reconocer barreras permanentes, temporales y de situación",
      "Revisar contraste, tamaño, teclado, textos y formularios",
      "Documentar decisiones y hallazgos en un caso de estudio",
    ],
    topics: ["Barreras", "Cuatro principios WCAG", "Lista de revisión", "Caso de estudio"],
    concepts: [
      [
        "Accesibilidad",
        "Que personas con distintas capacidades puedan percibir, entender y usar un producto.",
      ],
      ["WCAG", "Pautas internacionales de accesibilidad web del W3C, con niveles A, AA y AAA."],
      ["Lector de pantalla", "Programa que lee en voz alta el contenido y los controles."],
      ["Foco", "Señal que muestra qué elemento está activo al navegar con teclado."],
    ],
    theory: `Una persona ciega no puede usar tu aplicación si los botones no tienen nombre. Tampoco puede usarla bien quien se fracturó la mano, ni quien carga a un bebé, ni quien está al sol en la calle. La barrera puede ser permanente, temporal o del momento. Diseñar para la primera ayuda a todas.

## Cuatro principios

Las pautas WCAG piden que todo sea:

- **Perceptible**: contraste suficiente, subtítulos, texto alternativo.
- **Operable**: con dedo, teclado o voz; áreas amplias; sin límites de tiempo injustos.
- **Comprensible**: lenguaje claro, errores que explican.
- **Robusto**: compatible con lectores de pantalla y otras ayudas.

El nivel AA es la meta habitual.

## Lo que puedes revisar hoy

Texto con contraste de 4,5 a 1. Botones de 44 píxeles o más; WCAG 2.2 fija un mínimo de 24 en AA, pero más grande es más cómodo. Nada comunicado solo con color. Al ampliar el texto al doble, nada se corta.

En formularios, la etiqueta va siempre visible: el texto de ejemplo dentro del campo desaparece al escribir y no la reemplaza. El error va junto al campo y dice cómo corregir: "Escribe 10 números, por ejemplo 300 123 4567".

Activa VoiceOver en iPhone o TalkBack en Android e intenta usar una aplicación con los ojos cerrados cinco minutos. Antes averigua cómo desactivarlo.

Las revisiones automáticas ayudan, pero detectan solo una parte. Lo mejor es probar con personas con discapacidad y reconocer su tiempo.

## Cuenta tu proyecto

Un caso de estudio muestra cómo piensas: problema, lo que aprendiste, opciones, decisión, prueba y cambio. Incluye lo que salió mal. Diez pantallas perfectas sin proceso dicen menos que un error bien corregido.`,
    example: `<!-- Difícil de usar -->
<input placeholder="Celular" />
<div class="btn">OK</div>

<!-- Accesible -->
<label for="celular">Número de celular</label>
<input
  id="celular"
  type="tel"
  autocomplete="tel"
  aria-describedby="celular-error"
  aria-invalid="true"
/>
<p id="celular-error">
  Faltan números. Escribe 10, por ejemplo 300 123 4567.
</p>
<button type="submit">Confirmar turno de las 12:30</button>`,
    exampleLanguage: "html",
    slidesTitle: "Accesibilidad básica",
    slides: [
      {
        title: "Una barrera, tres situaciones",
        diagram: {
          kind: "tabla",
          headers: ["Permanente", "Temporal", "Del momento"],
          rows: [
            ["Ceguera", "Operación de ojos", "Sol en la pantalla"],
            ["Un brazo", "Fractura", "Bebé en brazos"],
            ["Sordera", "Infección de oído", "Bus con ruido"],
          ],
        },
      },
      {
        title: "Cuatro principios",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Perceptible", items: ["Contraste", "Subtítulos"] },
            { title: "Operable", items: ["Teclado", "Áreas amplias"] },
            { title: "Comprensible", items: ["Lenguaje claro"] },
            { title: "Robusto", items: ["Lector de pantalla"] },
          ],
        },
      },
      {
        title: "Lista rápida",
        points: [
          "Contraste de 4,5 a 1.",
          "Botones de 44 px o más.",
          "No solo color.",
          "Texto al 200 % sin cortes.",
        ],
      },
      {
        title: "La etiqueta no desaparece",
        code: {
          language: "html",
          source: `<label for="celular">Número de celular</label>
<input id="celular" type="tel" autocomplete="tel" />`,
        },
        note: "El texto de ejemplo no reemplaza a la etiqueta.",
      },
      {
        title: "Un error que ayuda",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No ayuda", items: ['"Dato inválido"'] },
            { title: "Ayuda", items: ['"Faltan números. Escribe 10, por ejemplo 300 123 4567"'] },
          ],
        },
      },
      {
        title: "Escucha tu diseño",
        diagram: {
          kind: "flujo",
          steps: [
            "Activa TalkBack o VoiceOver",
            "Cierra los ojos",
            "Intenta la tarea",
            "Anota dónde te pierdes",
          ],
        },
        note: "Aprende primero a desactivarlo.",
      },
      {
        title: "Cuenta el proceso",
        diagram: {
          kind: "flujo",
          steps: ["Problema", "Investigación", "Opciones", "Prueba", "Cambio", "Resultado"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Diseñar para barreras ayuda a todas las personas.",
          "Revisa contraste, tamaño, etiquetas y foco.",
          "Muestra también lo que corregiste.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: prototipo y caso de estudio",
      instructions: `Revisa tu diseño con la lista de accesibilidad y corrige al menos cuatro problemas. Prueba una aplicación con lector de pantalla y escribe dos aprendizajes que aplicarás.

Entrega:

- Prototipo navegable corregido, con enlace de solo lectura.
- Investigación resumida y problema.
- Flujo, bocetos y sistema visual.
- Tabla de la prueba con cinco personas, o las que lograste, y tres cambios antes y después.
- Revisión de accesibilidad.
- Límites y siguiente paso.

Preséntalo en cinco minutos. Protege la identidad de los participantes y no atribuyas a tu diseño resultados que no mediste.`,
    },
    questions: [
      opcion(
        "¿Por qué un ejemplo dentro del campo no reemplaza a la etiqueta?",
        "Porque desaparece al escribir",
        ["Porque ocupa espacio", "Porque está prohibido usarlo", "Porque solo funciona en Android"],
        "La persona pierde la referencia y puede no ser leído correctamente.",
      ),
      opcion(
        "¿Cuál es el mejor mensaje de error?",
        "Faltan números. Escribe 10, por ejemplo 300 123 4567",
        ["Error", "Dato inválido", "Inténtalo de nuevo"],
        "Explica qué falta y cómo corregirlo.",
      ),
      opcion(
        "¿Qué principio incluye poder usar todo con el teclado?",
        "Operable",
        ["Perceptible", "Comprensible", "Decorativo"],
        "La persona debe poder accionar los controles de varias formas.",
      ),
      opcion(
        "Una herramienta automática no encontró errores. ¿Qué significa?",
        "Que faltan revisiones manuales y con personas",
        [
          "Que es completamente accesible",
          "Que nadie tendrá problemas",
          "Que cumple todos los niveles",
        ],
        "Solo puede detectar una parte de las barreras.",
      ),
      vf(
        "Un buen contraste ayuda también a quien usa el celular al sol.",
        true,
        "Las mejoras de accesibilidad sirven en muchas situaciones.",
      ),
    ],
    resources: [
      [
        "W3C: introducción a la accesibilidad web",
        "https://www.w3.org/WAI/fundamentals/accessibility-intro/es",
      ],
      [
        "WebAIM: verificador de contraste (en inglés)",
        "https://webaim.org/resources/contrastchecker/",
      ],
    ],
  }),
};

export default content;
