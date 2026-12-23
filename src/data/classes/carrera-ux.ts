import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Jerarquía, alineación y contraste": clase({
    description:
      "Usas principios visuales para que una persona sepa qué mirar primero, qué va junto y qué puede hacer.",
    durationMinutes: 40,
    objectives: [
      "Crear una jerarquía visible",
      "Agrupar y alinear con intención",
      "Criticar un diseño con argumentos",
    ],
    topics: ["Jerarquía", "Proximidad y alineación", "Contraste y espacio", "Crítica"],
    concepts: [
      ["Jerarquía visual", "Orden de importancia que se percibe al mirar."],
      ["Proximidad", "Principio por el que los elementos cercanos se entienden como un grupo."],
      ["Espacio negativo", "Área vacía que separa y da aire."],
      ["Retícula", "Estructura de columnas y márgenes que guía la ubicación."],
    ],
    theory: `Mira un afiche de feria hecho con prisa: doce tipos de letra, todo en mayúsculas, todo en rojo. Quería que todo llamara la atención. Lo logró, y por eso no se lee nada.

## Una cosa primero

La **jerarquía** decide el recorrido. Se construye con tamaño, peso, color, posición y espacio. Haz la prueba de los ojos entrecerrados: lo que todavía distingues es lo que manda. ¿Es lo correcto?

Con tres niveles suele bastar: título, información, detalle. Si dudas entre dos tamaños, haz la diferencia más grande. Las diferencias tímidas parecen errores.

## Lo que va junto

**Proximidad**: acerca el precio a su producto y aléjalo del siguiente. Muchas cajas y líneas sobran cuando el espacio agrupa bien. **Alineación**: cada elemento debe compartir un borde con otro. Una **retícula** simple, de cuatro columnas en celular o doce en computador, evita decidir desde cero.

**Repetición**: si los enlaces son verdes y subrayados, todos lo son. La consistencia enseña a usar la página.

## Contraste y aire

El contraste llama; úsalo para la acción principal. El **espacio negativo** no está vacío: separa ideas y transmite calma. Usa una escala, como 4, 8, 16, 24, 32, en vez de medidas al azar.

## Hablar de diseño

"No me gusta" no ayuda. Prueba con: "El botón compite con el título porque tienen el mismo peso; la acción principal se pierde". Describe, relaciona con el objetivo y propone. Así recibes y das críticas sin que nadie salga herido.`,
    example: `AFICHE: Taller de cerámica

ANTES                                   DESPUÉS
TALLER DE CERAMICA!!!                   Taller de cerámica
sabado 9AM TRAE DELANTAL                Haz tu primera taza
CUPOS LIMITADOS Cra 5 #12-30
$40.000 incluye MATERIALES              Sábado 16 de enero, 9:00 a. m.
llama 300 000 0000                      Carrera 5 # 12-30, Honda

(6 tamaños, 4 colores,                  $40.000 con materiales
todo centrado y pegado)                 Trae delantal

                                        [ Reservar: 300 000 0000 ]

QUÉ CAMBIÓ
  Jerarquía     título 48, datos 24, detalle 16
  Proximidad    cuándo y dónde juntos; precio y qué traer juntos
  Alineación    todo a la izquierda, un solo borde
  Contraste     un color, solo en la reserva`,
    exampleLanguage: "text",
    slidesTitle: "Ordenar la mirada",
    slides: [
      {
        title: "Todo grita, nada se oye",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Antes", items: ["12 letras", "Todo en rojo", "Mayúsculas"] },
            { title: "Después", items: ["Una letra", "Un acento", "Tres niveles"] },
          ],
        },
      },
      {
        title: "Tres niveles",
        diagram: {
          kind: "barras",
          items: [
            { label: "Título", value: 48 },
            { label: "Información", value: 24 },
            { label: "Detalle", value: 16 },
          ],
          unit: "px",
        },
      },
      {
        title: "Entrecierra los ojos",
        diagram: {
          kind: "flujo",
          steps: ["Mira borroso", "¿Qué queda?", "¿Es lo importante?", "Ajusta"],
        },
      },
      {
        title: "Cerca es junto",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Confuso", items: ["Precio a igual distancia de dos productos"] },
            { title: "Claro", items: ["Precio pegado a su producto"] },
          ],
        },
      },
      {
        title: "Una escala de espacios",
        code: {
          language: "css",
          source: `:root {
  --e1: 4px;
  --e2: 8px;
  --e3: 16px;
  --e4: 24px;
  --e5: 32px;
}`,
        },
      },
      {
        title: "Una crítica que ayuda",
        diagram: { kind: "flujo", steps: ["Describe", "Relaciona con el objetivo", "Propone"] },
        note: '"El botón compite con el título. Bajaría el peso del título."',
      },
      {
        title: "Lo que te llevas",
        points: ["Una cosa manda.", "El espacio agrupa.", "La diferencia debe notarse."],
      },
    ],
    activity: {
      title: "Rediseña un aviso real",
      instructions: `Fotografía un aviso, menú o afiche de tu barrio.

- Marca con números el orden en que miras.
- Escribe qué debería verse primero y por qué.
- Rediséñalo en papel y luego en Figma o Canva con una letra, un color y tres niveles.
- Haz la prueba de los ojos entrecerrados con dos personas.
- Recibe una crítica con la estructura de la clase y ajusta.

Entrega antes, después y la explicación de cuatro cambios. No publiques datos personales que aparezcan en la foto.`,
    },
    questions: [
      opcion(
        "Todos los textos de un afiche son grandes y rojos. ¿Qué falta?",
        "Jerarquía",
        ["Más rojo", "Otra foto", "Mayúsculas"],
        "Sin diferencias, nada destaca.",
      ),
      opcion(
        "Un precio queda a igual distancia de dos productos. ¿Qué principio aplicas?",
        "Proximidad",
        ["Animación", "Simetría", "Transparencia"],
        "Al acercarlo a su producto se entiende la relación.",
      ),
      opcion(
        "¿Qué hace el espacio negativo?",
        "Separa y da claridad",
        ["Desperdicia pantalla", "Oculta contenido", "Aumenta el peso del archivo"],
        "Es una herramienta para agrupar y descansar la vista.",
      ),
      opcion(
        "¿Cuál comentario es una buena crítica?",
        '"El botón se pierde porque pesa igual que el título"',
        ['"Está feo"', '"No me gusta el azul"', '"Hazlo más moderno"'],
        "Describe el problema y su efecto.",
      ),
      vf(
        "Una diferencia de tamaño muy pequeña puede parecer un error.",
        true,
        "Si dos cosas son distintas, conviene que se note.",
      ),
    ],
    resources: [["Laws of UX (en inglés)", "https://lawsofux.com/"]],
  }),

  "Componentes y estados de una interfaz": clase({
    description:
      "Eliges el control adecuado, diseñas todos sus estados y escribes textos que orientan.",
    durationMinutes: 40,
    objectives: [
      "Escoger controles según la tarea",
      "Diseñar estados completos",
      "Escribir microtextos claros",
    ],
    topics: ["Controles", "Estados", "Retroalimentación", "Microtexto"],
    concepts: [
      ["Componente", "Pieza reutilizable de interfaz, como un botón o un campo."],
      ["Estado", "Apariencia y comportamiento de un componente en una situación."],
      ["Retroalimentación", "Respuesta de la interfaz a lo que hace la persona."],
      ["Microtexto", "Texto breve que guía: etiquetas, ayudas, errores y botones."],
    ],
    theory: `Presionas "Pagar" y no pasa nada. Presionas otra vez. Y otra. Mañana aparecen tres cobros. No faltaba un botón más bonito; faltaba el estado **cargando**.

## El control correcto

- Una opción entre pocas: botones de radio, todas a la vista.
- Varias opciones: casillas.
- Encender algo que se aplica de inmediato: interruptor.
- Una entre muchas: lista con búsqueda.
- Ir a otra página: enlace. Hacer algo: botón.

Usar lo conocido ahorra aprendizaje. Reinventar el calendario casi nunca vale la pena.

## Todos los estados

Un botón tiene: normal, cursor encima, **foco** de teclado, presionado, cargando, deshabilitado. Una lista tiene además vacía, con error, con uno y con mil elementos. En el celular no existe el cursor encima: nada importante puede depender de él.

Evita el botón deshabilitado sin explicación. Es mejor permitir el clic y decir qué falta.

## Responder

La interfaz contesta siempre: rápido, un cambio visible; si demora, un indicador; si terminó, qué ocurrió y qué sigue. Para lo irreversible, pide confirmar con palabras concretas: "Eliminar 3 fotos", no "Aceptar". Mejor todavía: ofrece **deshacer**.

## Palabras

El **microtexto** es interfaz. "Error 422" culpa; "La fecha debe ser posterior a hoy" ayuda. Usa verbos en los botones, la etiqueta siempre visible y el mensaje junto al campo. No dependas solo del color rojo.

Áreas táctiles cómodas: apunta a unos 44 a 48 píxeles.`,
    example: `BOTÓN "Pagar $48.000"

Estado          Apariencia                         Texto
Normal          fondo teal, texto oscuro           Pagar $48.000
Foco            borde de 3 px visible              Pagar $48.000
Presionado      un tono más oscuro                 Pagar $48.000
Cargando        indicador, no admite otro clic     Procesando el pago...
Éxito           cambia la pantalla                 Pago recibido. Enviamos el
                                                   recibo a tu correo.
Error           conserva los datos                 El banco no autorizó el pago.
                                                   No se hizo ningún cobro.
                                                   [ Probar otro medio ]

MICROTEXTO
  Antes     "Campo inválido"
  Después   "Escribe el número sin espacios. Ejemplo: 3001234567"`,
    exampleLanguage: "text",
    slidesTitle: "Un botón son ocho botones",
    slides: [
      {
        title: "Tres clics, tres cobros",
        diagram: {
          kind: "flujo",
          steps: ["Pagar", "Sin respuesta", "Pagar otra vez", "Cobro doble"],
        },
        note: 'Faltaba el estado "cargando".',
      },
      {
        title: "¿Qué control uso?",
        diagram: {
          kind: "tabla",
          headers: ["Necesidad", "Control"],
          rows: [
            ["Una entre tres", "Radio"],
            ["Varias", "Casillas"],
            ["Encender ya", "Interruptor"],
            ["Una entre 200", "Lista con búsqueda"],
          ],
        },
      },
      {
        title: "Los estados de un botón",
        points: ["Normal.", "Foco.", "Presionado.", "Cargando.", "Éxito o error."],
      },
      {
        title: "Los estados de una lista",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Vacía", items: ['"Aún no tienes citas"', "Agendar"] },
            { title: "Con error", items: ['"No pudimos cargar"', "Reintentar"] },
            { title: "Llena", items: ["Buscar", "Filtrar"] },
          ],
        },
      },
      {
        title: "Un error que ayuda",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Culpa", items: ['"Entrada inválida"'] },
            { title: "Guía", items: ['"La fecha debe ser posterior a hoy"'] },
          ],
        },
      },
      {
        title: "Antes de borrar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Vago", items: ['"¿Está seguro? Aceptar"'] },
            { title: "Concreto", items: ['"Eliminar 3 fotos"', "Deshacer"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Usa controles conocidos.",
          "Diseña el día malo también.",
          "Las palabras son parte del diseño.",
        ],
      },
    ],
    activity: {
      title: "Una pantalla con todos sus estados",
      instructions: `Diseña el formulario para agendar una cita.

- Elige un control para cada dato y justifica dos decisiones.
- Dibuja normal, foco, error, cargando, éxito y sin horarios disponibles.
- Escribe todos los textos, incluidos tres errores distintos.
- Recorre la pantalla solo con teclado, en papel o prototipo.
- Pide a alguien que lea los errores y diga qué haría.

Entrega el conjunto en una sola lámina y los textos que cambiaste.`,
    },
    questions: [
      opcion(
        "Una persona debe elegir una opción entre tres. ¿Qué control conviene?",
        "Botones de radio",
        ["Casillas", "Interruptor", "Campo de texto"],
        "Muestran todas las opciones y permiten solo una.",
      ),
      opcion(
        "¿Qué estado evita que se repita un pago?",
        "Cargando, sin admitir otro clic",
        ["Cursor encima", "Vacío", "Presionado"],
        "Informa que hay una operación en curso.",
      ),
      opcion(
        "¿Cuál botón de confirmación es más claro?",
        '"Eliminar 3 fotos"',
        ['"Aceptar"', '"Sí"', '"OK"'],
        "Dice exactamente qué ocurrirá.",
      ),
      opcion(
        "¿Por qué no poner información importante solo al pasar el cursor?",
        "En pantallas táctiles no existe esa acción",
        ["Porque es ilegal", "Porque pesa mucho", "Porque cambia el idioma"],
        "Quien usa celular o teclado no la encontraría.",
      ),
      vf(
        "Un error se comunica bien con solo pintar el borde de rojo.",
        false,
        "Hace falta texto que explique el problema y la solución.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: diez heurísticas de usabilidad (en inglés)",
        "https://www.nngroup.com/articles/ten-usability-heuristics/",
      ],
    ],
  }),

  "Personas basadas en evidencia": clase({
    description:
      "Resumes tu investigación en perfiles útiles, separas hechos de supuestos y los usas para decidir.",
    durationMinutes: 40,
    objectives: [
      "Agrupar participantes por comportamiento",
      "Redactar una persona con evidencia",
      "Usarla para tomar decisiones",
    ],
    topics: ["Patrones", "Contenido", "Uso", "Riesgos"],
    concepts: [
      ["Persona (en UX)", "Perfil ficticio que resume patrones observados en gente real."],
      ["Protopersona", "Perfil provisional basado en supuestos que aún hay que comprobar."],
      ["Patrón", "Comportamiento o necesidad que se repite en varios participantes."],
      ["Trabajo por hacer", "Progreso que alguien busca lograr en una situación."],
    ],
    theory: `"Carolina, 29 años, ama los atardeceres y el café." Lindo póster. ¿Ayuda a decidir si el formulario debe guardar borradores? No. Una persona útil sí.

## Nace de la investigación

Después de entrevistar, anota en tarjetas lo que cada quien **hizo**: cuándo pide citas, qué lo detuvo, quién le ayuda. Agrupa por comportamiento, no por edad. Si cinco de ocho personas piden citas **para otra**, ahí hay un patrón que cambia el producto.

Con dos o tres personas suele bastar. Si dos comparten necesidades, son una.

## Qué incluir

- Situación y objetivo.
- Comportamiento actual y obstáculos.
- Contexto: equipo, conexión, tiempo, capacidades.
- Una frase real, sin identificar a quien la dijo.
- Implicaciones de diseño.
- **Evidencia**: cuántas entrevistas lo respaldan.

Quita la edad, los hobbies y la foto de catálogo si no cambian ninguna decisión. Traen estereotipos.

## Si no has investigado

Haz una **protopersona** y escríbelo en grande: "supuestos". Su valor está en mostrar lo que debes averiguar. No la presentes como verdad.

## En la mesa de trabajo

La prueba es si resuelve discusiones. "¿Pedimos crear cuenta al inicio?" "Marina pide la cita para su papá en la fila del bus. Déjala terminar primero". Si nadie la menciona en un mes, está de adorno.

## Cuidado

Las personas simplifican. No dejes por fuera a quien usa lector de pantalla o lee con dificultad: inclúyelo como contexto real. Y actualízalas cuando aprendas algo que las contradiga.`,
    example: `MARINA PIDE LA CITA POR OTRA PERSONA
Evidencia: 5 de 8 entrevistas · Popayán · noviembre  (caso de ejemplo)

Situación      pide las citas de su papá, que no usa celular
Objetivo       terminar en una pausa, sin tener que llamar
Hoy hace       llama 3 o 4 veces; guarda la cédula de él en una foto
Obstáculos     el sistema supone que la cita es para quien inicia sesión
               pierde lo escrito si entra una llamada
Contexto       celular económico, datos limitados, interrupciones
Dice           "Yo no soy la enferma, pero me toca decir que sí"

IMPLICACIONES
  1  Primera pregunta: "¿Para quién es la cita?"
  2  Guardar el avance
  3  Confirmación fácil de reenviar por WhatsApp

NO SABEMOS     cómo comprobar que tiene permiso de su papá  → averiguar`,
    exampleLanguage: "text",
    slidesTitle: "Personas que no inventaste",
    slides: [
      {
        title: "Un póster que no decide nada",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Adorno", items: ["Ama los atardeceres", "Toma café"] },
            { title: "Útil", items: ["Pide citas para su papá", "Pierde lo escrito"] },
          ],
        },
      },
      {
        title: "De tarjetas a patrón",
        diagram: {
          kind: "flujo",
          steps: ["8 entrevistas", "Lo que cada uno hizo", "Agrupar", "5 piden para otra persona"],
        },
      },
      {
        title: "Agrupa por lo que hacen",
        diagram: {
          kind: "tabla",
          headers: ["Grupo", "Necesita"],
          rows: [
            ["Pide para otra persona", "Indicar para quién"],
            ["Pide cada mes", "Repetir la anterior"],
          ],
        },
      },
      {
        title: "Que se vea la evidencia",
        diagram: {
          kind: "barras",
          items: [
            { label: "Pide para otra persona", value: 5 },
            { label: "Pierde lo escrito", value: 4 },
            { label: "Llama antes de usar la web", value: 6 },
          ],
          unit: "de 8 entrevistas (ejemplo)",
        },
      },
      {
        title: "¿Aún no investigaste?",
        diagram: {
          kind: "flujo",
          steps: ["Protopersona", "Rótulo: supuestos", "Preguntas", "Entrevistas", "Persona"],
        },
      },
      {
        title: "Úsala para decidir",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Cuenta obligatoria?",
            "Marina está en la fila del bus",
            "Primero la cita, luego la cuenta",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Comportamiento antes que edad.",
          "Evidencia a la vista.",
          "Si no ayuda a decidir, sobra.",
        ],
      },
    ],
    activity: {
      title: "De entrevistas a una persona",
      instructions: `Usa las entrevistas de la clase anterior o haz cinco breves.

- Escribe tarjetas con hechos, una idea por tarjeta.
- Agrúpalas y encuentra dos patrones por comportamiento.
- Redacta una persona con evidencia, implicaciones y lo que no sabes.
- Úsala para resolver tres decisiones de diseño.
- Muéstrala a alguien del equipo y elimina lo que no aporte.

Entrega tarjetas sin datos que identifiquen, la persona y las decisiones.`,
    },
    questions: [
      opcion(
        "¿Qué convierte un perfil en una persona útil?",
        "Que resuma patrones observados y ayude a decidir",
        ["Que tenga una foto bonita", "Que incluya su signo", "Que sea muy largo"],
        "Su valor está en orientar decisiones con evidencia.",
      ),
      opcion(
        "Ocho entrevistados tienen edades distintas, pero cinco piden citas para un familiar. ¿Cómo agrupas?",
        "Por ese comportamiento",
        ["Por edad", "Por color favorito", "Por orden de llegada"],
        "Es lo que cambia sus necesidades en el producto.",
      ),
      opcion(
        "No has hablado con usuarios todavía. ¿Qué haces?",
        "Una protopersona rotulada como supuestos",
        ["Una persona definitiva", "Copiar la de otra empresa", "Decir que la investigaste"],
        "Hace visibles las preguntas pendientes.",
      ),
      opcion(
        "¿Cuál dato quitarías si no cambia ninguna decisión?",
        "Su afición a los atardeceres",
        ["Que usa datos limitados", "Que la interrumpen", "Que pide para su papá"],
        "No afecta el diseño y distrae.",
      ),
      vf(
        "Conviene escribir cuántas entrevistas respaldan cada patrón.",
        true,
        "Permite saber qué tan sólido es.",
      ),
    ],
    resources: [
      [
        "Interaction Design Foundation: personas (en inglés)",
        "https://ixdf.org/literature/topics/personas",
      ],
    ],
  }),

  "Mapa del recorrido del usuario": clase({
    description:
      "Dibujas lo que una persona hace, piensa y siente antes, durante y después, y encuentras dónde intervenir.",
    durationMinutes: 45,
    objectives: [
      "Definir alcance de un recorrido",
      "Identificar momentos críticos",
      "Convertir dolores en oportunidades",
    ],
    topics: ["Alcance", "Capas del mapa", "Momentos críticos", "Oportunidades"],
    concepts: [
      [
        "Mapa de recorrido",
        "Representación de las etapas que vive una persona para lograr un objetivo.",
      ],
      ["Punto de contacto", "Momento en que la persona interactúa con el servicio."],
      ["Momento de la verdad", "Punto que define si la experiencia se recuerda como buena o mala."],
      ["Oportunidad", "Pregunta de diseño que nace de un problema observado."],
    ],
    theory: `La aplicación de citas tiene cinco estrellas en diseño. La gente la odia. ¿Por qué? Porque al llegar al consultorio nadie sabe que reservaste. El problema no estaba en la pantalla.

## Define el alcance

Una persona, un objetivo, un inicio y un final. "Marina consigue una cita para su papá, desde que nota el dolor hasta que sale del consultorio." Dibuja primero cómo es **hoy**, con evidencia, y después cómo podría ser.

## Las capas

Por cada etapa anota:

- Qué **hace** y con qué canal: web, llamada, ventanilla.
- Qué **piensa** o pregunta.
- Qué **siente**: una línea que sube y baja.
- Qué ocurre **detrás**: sistemas y personas.
- Dolores y evidencia.

Incluye lo que pasa fuera de tu producto: pedir permiso en el trabajo, buscar la dirección, el bus.

## Dónde mirar

Los puntos bajos, las esperas y los **cambios de canal** suelen ser frágiles: empieza en la web, termina por teléfono y repite todo. Recordamos más el momento más intenso y el final; no dejes un mal cierre.

## De dolor a oportunidad

Convierte "nadie sabía de la reserva" en una pregunta: "¿Cómo podríamos hacer que la recepción la reconozca al instante?". Prioriza por impacto y esfuerzo, y asigna a alguien. A veces la solución es una hoja en la ventanilla, no una función nueva.

## Hazlo con otros

Reúne a quien atiende, a quien programa y a quien limpia la sala. Cada quien conoce un pedazo. El mapa vale más por la conversación que por el dibujo.`,
    example: `MARINA Y LA CITA DE SU PAPÁ   (mapa de hoy, ejemplo)

Etapa       Nota el dolor  Busca        Reserva        Llega            Sale
Hace        pregunta a     llama 3      web, 9 min     muestra captura  recibe papel
            una vecina     veces
Piensa      "¿es grave?"   "¿quién      "¿quedó?"      "no aparezco"    "¿y ahora?"
                           contesta?"
Siente      3              2            4              1                2      (1 a 5)
Detrás      —              1 persona    correo a una   nadie revisa     sin aviso de
                           contesta     bandeja        esa bandeja      control
Evidencia   3 de 8         6 de 8       5 de 8         4 de 8           5 de 8

PUNTO MÁS BAJO   llegada
OPORTUNIDAD      ¿Cómo podríamos hacer que recepción vea las reservas del día?
PRUEBA BARATA    imprimir la lista a las 7 a. m. durante una semana`,
    exampleLanguage: "text",
    slidesTitle: "El recorrido completo",
    slides: [
      {
        title: "La pantalla era buena",
        diagram: {
          kind: "flujo",
          steps: ["Reserva perfecta", "Llega al consultorio", '"No aparece"', "Mala experiencia"],
        },
      },
      {
        title: "Pon límites",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Respuesta"],
          rows: [
            ["¿Quién?", "Marina"],
            ["¿Qué busca?", "Cita para su papá"],
            ["¿Empieza?", "Nota el dolor"],
            ["¿Termina?", "Sale del consultorio"],
          ],
        },
      },
      { title: "Cinco capas", points: ["Hace.", "Piensa.", "Siente.", "Detrás.", "Evidencia."] },
      {
        title: "La línea de emociones",
        diagram: {
          kind: "barras",
          items: [
            { label: "Nota el dolor", value: 3 },
            { label: "Busca", value: 2 },
            { label: "Reserva", value: 4 },
            { label: "Llega", value: 1 },
            { label: "Sale", value: 2 },
          ],
          unit: "de 5 (ejemplo)",
        },
      },
      {
        title: "Vigila los cambios de canal",
        diagram: { kind: "flujo", steps: ["Web", "Correo", "Ventanilla", "Repite todo"] },
      },
      {
        title: "De queja a pregunta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Dolor", items: ['"Nadie sabía de mi reserva"'] },
            { title: "Oportunidad", items: ["¿Cómo podríamos hacer que recepción la vea?"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Empieza antes y termina después de la pantalla.",
          "Busca el punto más bajo.",
          "A veces la solución no es digital.",
        ],
      },
    ],
    activity: {
      title: "Mapa de un servicio real",
      instructions: `Elige un trámite, compra o servicio que puedas observar.

- Define persona, objetivo, inicio y fin.
- Vívelo o acompáñalo con permiso y toma notas.
- Completa las cinco capas con evidencia de al menos tres personas.
- Marca el punto más bajo y formula tres oportunidades.
- Diseña una prueba barata para una y, si puedes, realízala.

Entrega el mapa y el resultado. Protege los datos de las personas observadas.`,
    },
    questions: [
      opcion(
        "¿Dónde empieza un buen mapa de recorrido?",
        "En el momento en que surge la necesidad",
        ["Cuando abre la aplicación", "En el pago", "En el código"],
        "Parte de la experiencia ocurre antes de tu producto.",
      ),
      opcion(
        "Alguien reserva en la web y debe repetir todo por teléfono. ¿Qué detectas?",
        "Un cambio de canal que falla",
        ["Un buen servicio", "Un problema de color", "Un error de ortografía"],
        "La información no viajó entre canales.",
      ),
      opcion(
        "¿Cuál frase expresa una oportunidad?",
        '"¿Cómo podríamos avisar a recepción?"',
        ['"La recepción es mala"', '"Hay que hacer una app"', '"No sirve"'],
        "Abre posibilidades sin imponer una solución.",
      ),
      opcion(
        "¿Para qué incluir la capa de lo que ocurre detrás?",
        "Muestra la causa que el usuario no ve",
        ["Para llenar espacio", "Para culpar a alguien", "Para ocultar errores"],
        "Allí suelen estar los procesos que fallan.",
      ),
      vf(
        "El mapa debe hacerse a solas para que quede coherente.",
        false,
        "Hacerlo con quienes intervienen revela lo que cada uno sabe.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: mapas de recorrido (en inglés)",
        "https://www.nngroup.com/articles/journey-mapping-101/",
      ],
    ],
  }),

  "Diseñar para varias pantallas": clase({
    description:
      "Decides cómo se reorganiza una interfaz según el espacio y la entregas con reglas, no con dibujos sueltos.",
    durationMinutes: 45,
    objectives: [
      "Priorizar contenido desde la pantalla pequeña",
      "Definir comportamiento entre tamaños",
      "Probar casos extremos",
    ],
    topics: ["Contenido primero", "Patrones de adaptación", "Toque y alcance", "Especificación"],
    concepts: [
      ["Diseño responsive", "Diseño que se adapta al espacio disponible."],
      [
        "Punto de quiebre",
        "Ancho en el que la distribución cambia porque el contenido lo necesita.",
      ],
      ["Unidad flexible", "Medida que cambia con el contenedor, como porcentaje o fracción."],
      ["Contenido prioritario", "Lo que debe aparecer aunque el espacio sea mínimo."],
    ],
    theory: `Diseñas en una pantalla de 27 pulgadas. Marina la verá en un celular de 360 píxeles, con sol, una mano y 12 % de batería. Empieza por ella.

## Lo pequeño primero

Con poco espacio debes elegir. Escribe el contenido en una lista por importancia: esa es casi tu versión móvil. Lo que no cabe, ¿de verdad hacía falta en la grande? No **escondas** información solo porque estorba: quien usa celular también la necesita.

## Cómo se transforma

- **Apilar**: columnas que pasan a una sola.
- **Reacomodar**: la imagen sube, el texto baja.
- **Ajustar** cuántas tarjetas caben.
- **Cambiar de patrón**: tabla que se vuelve tarjetas o se desplaza dentro de su caja.

El **punto de quiebre** se pone donde el diseño empieza a verse mal, no en el tamaño de un teléfono de moda.

## Dedos

Zonas táctiles de unos 44 a 48 píxeles, con separación. Acciones frecuentes al alcance del pulgar. El teclado del celular tapa media pantalla: comprueba que el botón y el error sigan visibles. Pide el teclado adecuado: numérico para el teléfono.

## Explicar las reglas

Tres dibujos no dicen qué ocurre a 700 píxeles. Escribe qué crece, qué queda fijo, ancho máximo de lectura, cómo se cortan los textos.

## Extremos

Prueba 360 y 1440, un nombre larguísimo, letra ampliada al 200 %, celular horizontal, sin imágenes. Y abre un **dispositivo real**: el simulador no tiene sol ni pulgares.`,
    example: `TARJETA DE CLASE: reglas de adaptación

Prioridad   1 título   2 estado   3 duración   4 imagen   5 descripción

Ancho          Distribución                         Columnas
< 600          imagen arriba, texto abajo              1
600 a 959      imagen a la izquierda, 40 %             1
960 o más      imagen arriba                           3

Crece          ancho de la tarjeta
Fijo           espacio interior 16 · botón 48 de alto
Texto          título máximo 2 líneas; si no cabe, crece la tarjeta, NO se corta
Lectura        descripción máximo 65 caracteres por línea

PRUEBAS
  360 px                          ✓
  Título de 90 caracteres         ✓ ocupa 4 líneas en 360: se permite
  Letra al 200 %                  ✗ el estado tapa el título → pasa a otra línea ✓
  Teclado abierto                 ✓ el botón queda visible`,
    exampleLanguage: "text",
    slidesTitle: "Un diseño, muchos tamaños",
    slides: [
      {
        title: "Tu usuario real",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Tu escritorio", items: ["27 pulgadas", "Ratón", "Wifi"] },
            { title: "Marina", items: ["360 px", "Una mano", "Sol y datos"] },
          ],
        },
      },
      {
        title: "Prioriza antes de dibujar",
        diagram: {
          kind: "flujo",
          steps: ["Título", "Estado", "Duración", "Imagen", "Descripción"],
        },
      },
      {
        title: "Cuatro transformaciones",
        diagram: {
          kind: "tabla",
          headers: ["Patrón", "Ejemplo"],
          rows: [
            ["Apilar", "Dos columnas a una"],
            ["Reacomodar", "Imagen sube"],
            ["Ajustar", "De 3 tarjetas a 1"],
            ["Cambiar", "Tabla a tarjetas"],
          ],
        },
      },
      {
        title: "¿Dónde pongo el quiebre?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mal", items: ['"En el ancho del teléfono nuevo"'] },
            { title: "Bien", items: ['"Donde el texto deja de leerse bien"'] },
          ],
        },
      },
      {
        title: "Piensa en el pulgar",
        diagram: {
          kind: "barras",
          items: [
            { label: "Difícil de tocar", value: 24 },
            { label: "Cómodo", value: 48 },
          ],
          unit: "px de alto",
        },
      },
      {
        title: "Pruebas que rompen diseños",
        points: [
          "Título de 90 caracteres.",
          "Letra al 200 %.",
          "Teclado abierto.",
          "Celular horizontal.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Contenido antes que columnas.",
          "Reglas, no tres dibujos.",
          "Un celular de verdad en la mano.",
        ],
      },
    ],
    activity: {
      title: "Una pantalla en cuatro anchos",
      instructions: `Diseña la ficha de un curso para 360, 768, 1024 y 1440 píxeles.

- Lista contenido por prioridad y justifica qué va primero.
- Diseña primero 360 y luego las demás.
- Escribe una tabla de reglas: crece, fijo, máximo, corte de texto.
- Prueba los cuatro extremos y corrige al menos dos.
- Revísalo en un celular real y mide si puedes tocar todo con el pulgar.

Entrega los cuatro diseños, reglas y capturas de los problemas encontrados.`,
    },
    questions: [
      opcion(
        "¿Dónde conviene poner un punto de quiebre?",
        "Donde el contenido empieza a verse mal",
        ["En el ancho del celular más vendido", "Siempre en 1000 px", "En ninguna parte"],
        "El contenido decide, no un dispositivo.",
      ),
      opcion(
        "En celular no caben los requisitos del curso. ¿Qué haces?",
        "Reorganizarlos para que sigan disponibles",
        ["Ocultarlos en celular", "Reducir la letra a 8 px", "Quitar el título"],
        "Quien usa celular necesita la misma información.",
      ),
      opcion(
        "¿Qué puede tapar el botón de enviar en un celular?",
        "El teclado en pantalla",
        ["El ratón", "El puntero", "La impresora"],
        "Hay que comprobar la pantalla con el teclado abierto.",
      ),
      opcion(
        "Un título largo ocupa cuatro líneas. ¿Qué regla es más respetuosa?",
        "Dejar crecer la tarjeta",
        ["Cortarlo sin aviso", "Encimarlo con la imagen", "Borrarlo"],
        "La persona puede leerlo completo.",
      ),
      vf(
        "Es mejor entregar reglas de adaptación que solo tres imágenes.",
        true,
        "Explican lo que ocurre en los tamaños intermedios.",
      ),
    ],
    resources: [
      [
        "web.dev: fundamentos del diseño responsive",
        "https://web.dev/articles/responsive-web-design-basics?hl=es-419",
      ],
    ],
  }),

  "Tipografía para pantallas": clase({
    description: "Escoges familias, escala, interlineado y ancho de línea para que leer no canse.",
    durationMinutes: 40,
    objectives: [
      "Elegir una familia adecuada",
      "Construir una escala tipográfica",
      "Ajustar ritmo y comprobar legibilidad",
    ],
    topics: ["Elegir", "Escala", "Ritmo de lectura", "Rendimiento y permisos"],
    concepts: [
      ["Familia tipográfica", "Conjunto de estilos y pesos con un mismo diseño."],
      ["Interlineado", "Distancia vertical entre líneas de texto."],
      ["Escala tipográfica", "Serie de tamaños relacionados entre sí."],
      ["Legibilidad", "Facilidad con la que se distinguen letras y se recorre un texto."],
    ],
    theory: `Si alguien nota la letra de tu página, probablemente algo está mal. La buena tipografía desaparece: solo queda lo que se dice.

## Elegir

Prueba la letra con **tu** contenido, no con el nombre de la fuente. Escribe: \`Il1 O0 rn m ñ á ü ¿ ¡ $\`. ¿Se confunden la I, la l y el 1? ¿Tiene todos los signos del español? ¿Hay al menos dos pesos? Una familia bien usada alcanza; dos si cumplen papeles distintos, como títulos y texto.

## Tamaños

Para texto, parte de 16 px y sube si tu público lo necesita. Crea una **escala**: 16, 20, 25, 31, 39, multiplicando por 1,25. No inventes un tamaño nuevo en cada pantalla. En código usa \`rem\`, para respetar a quien amplió la letra en su equipo.

## Ritmo

- **Interlineado**: cerca de 1,5 para párrafos; 1,1 a 1,2 en títulos grandes.
- **Ancho**: entre 45 y 75 caracteres por línea.
- **Alineación** izquierda. El texto justificado abre huecos en pantallas angostas.
- Espacio entre párrafos mayor que entre líneas.
- Párrafos cortos y subtítulos que digan algo.

Las mayúsculas sostenidas se leen más despacio: resérvalas para etiquetas breves. La cursiva, para poco texto.

## Peso y permisos

Cada archivo de fuente se descarga. Usa formato WOFF2, solo los pesos necesarios y \`font-display: swap\` para mostrar texto mientras llega. Revisa la **licencia**: que puedas descargarla no significa que puedas usarla en un producto.

## Comprueba

Lee un párrafo completo en un celular, a la luz del día. Tus ojos son mejor juez que la muestra del catálogo.`,
    example: `:root {
  /* Escala: 1rem multiplicado por 1.25 */
  --t-1: 1rem; /* 16 px, párrafo */
  --t-2: 1.25rem; /* 20 px, entrada */
  --t-3: 1.563rem; /* 25 px, subtítulo */
  --t-4: 1.953rem; /* 31 px, título de sección */
  --t-5: 2.441rem; /* 39 px, título principal */
}

body {
  font-family: "Inter", system-ui, sans-serif;
  font-size: var(--t-1);
  line-height: 1.5;
}

p {
  max-width: 65ch; /* unos 65 caracteres */
}

h1 {
  font-size: var(--t-5);
  line-height: 1.15;
}`,
    exampleLanguage: "css",
    slidesTitle: "Letras que se dejan leer",
    slides: [
      {
        title: "La mejor letra no se nota",
        diagram: {
          kind: "flujo",
          steps: ["Letra clara", "Lees sin esfuerzo", "Recuerdas el mensaje"],
        },
      },
      {
        title: "Prueba de cinco segundos",
        code: {
          language: "text",
          source: `Il1  O0  rn m
ñ á ü ¿ ¡ $ 48.500
María Fernanda Muñoz`,
        },
      },
      {
        title: "Una escala, no un capricho",
        diagram: {
          kind: "barras",
          items: [
            { label: "Párrafo", value: 16 },
            { label: "Entrada", value: 20 },
            { label: "Subtítulo", value: 25 },
            { label: "Sección", value: 31 },
            { label: "Título", value: 39 },
          ],
          unit: "px",
        },
      },
      {
        title: "¿Qué tan ancha es tu línea?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Muy corta", items: ["El ojo salta a cada momento"] },
            { title: "Cómoda", items: ["45 a 75 caracteres"] },
            { title: "Muy larga", items: ["Se pierde el renglón"] },
          ],
        },
      },
      {
        title: "Ajustes que se sienten",
        diagram: {
          kind: "tabla",
          headers: ["Texto", "Interlineado"],
          rows: [
            ["Párrafo", "1,5"],
            ["Título grande", "1,15"],
          ],
        },
      },
      {
        title: "Antes de publicar",
        points: [
          "¿Tiene ñ y tildes?",
          "¿La licencia lo permite?",
          "¿Solo los pesos que uso?",
          "¿Se lee al sol?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Prueba con tu texto real.",
          "Escala fija, pocas decisiones.",
          "Línea cómoda y aire.",
        ],
      },
    ],
    activity: {
      title: "Una página que se deja leer",
      instructions: `Toma un texto de unas 400 palabras, tuyo o de uso libre.

- Compara tres familias con la línea de prueba y descarta una con argumentos.
- Define una escala de cinco tamaños.
- Maqueta el texto para celular y computador con interlineado y ancho adecuados.
- Pide a dos personas leer versiones distintas y cronometra; pregunta qué recuerdan.
- Escribe la licencia de la fuente elegida.

Entrega ambas versiones, los tiempos y tus reglas en una tabla.`,
    },
    questions: [
      opcion(
        "¿Qué compruebas al elegir una fuente para una página en español?",
        "Que incluya ñ, tildes y signos de apertura",
        ["Que sea la más nueva", "Que tenga cien pesos", "Que imite un manuscrito"],
        "Si faltan, el navegador mezcla otra letra.",
      ),
      opcion(
        "Un párrafo tiene líneas de 140 caracteres. ¿Qué ajustas?",
        "Limitar el ancho a unos 65",
        ["Reducir el interlineado", "Ponerlo en mayúsculas", "Justificarlo"],
        "Las líneas muy largas hacen perder el renglón.",
      ),
      opcion(
        "¿Por qué usar `rem` para el tamaño de letra?",
        "Respeta el tamaño que la persona configuró",
        ["Es más oscuro", "Evita las tildes", "Descarga más rápido"],
        "Se calcula a partir del tamaño base del navegador.",
      ),
      opcion(
        "¿Qué interlineado es razonable para un párrafo?",
        "1,5",
        ["0,8", "4", "0"],
        "Da espacio suficiente para seguir las líneas.",
      ),
      vf(
        "Poder descargar una fuente gratis significa que se puede usar en cualquier producto.",
        false,
        "Depende de la licencia; algunas solo permiten uso personal.",
      ),
    ],
    resources: [["Google Fonts Knowledge (en inglés)", "https://fonts.google.com/knowledge"]],
  }),

  "Color en interfaces": clase({
    description:
      "Construyes una paleta con funciones, compruebas contraste y la adaptas a fondo oscuro.",
    durationMinutes: 45,
    objectives: [
      "Asignar funciones a los colores",
      "Comprobar contraste y daltonismo",
      "Diseñar variantes clara y oscura",
    ],
    topics: ["Paleta", "Función", "Contraste", "Modo oscuro"],
    concepts: [
      [
        "Matiz, saturación y luminosidad",
        "Tres propiedades que describen un color: cuál es, qué tan intenso y qué tan claro.",
      ],
      ["Color semántico", "Color con un significado constante, como éxito o error."],
      [
        "Relación de contraste",
        "Medida de diferencia de luminosidad entre dos colores, de 1 a 21.",
      ],
      ["Neutros", "Grises o tonos poco saturados que forman la base de una interfaz."],
    ],
    theory: `Una persona de cada doce hombres, aproximadamente, distingue con dificultad ciertos colores. Si tu única señal de error es un borde rojo, para muchos no hay señal.

## Menos colores, más tonos

Empieza por los **neutros**: fondo, superficie, borde, texto. Serán la mayor parte. Agrega un color de marca y crea su escala, de muy claro a muy oscuro. Luego los **semánticos**: éxito, advertencia, error, información. Guía inicial: 60 % neutro, 30 % secundario, 10 % acento.

## Da trabajo a cada color

Nombra por **función**, no por apariencia: \`--accion\`, \`--texto-suave\`, \`--borde\`. Si mañana el verde pasa a azul, \`--verde\` mentiría. Si el acento sirve para botones, no lo uses en un título que no se puede tocar.

## Contraste

Las pautas WCAG piden en nivel AA al menos **4,5 a 1** para texto normal, 3 a 1 para texto grande y 3 a 1 para bordes y elementos que hay que reconocer. Usa un medidor, no el ojo. El gris clarito sobre blanco es el error más elegante y más común.

Suma siempre otra señal: icono, texto, forma, patrón.

## Oscuro

No inviertas los colores. Usa gris muy oscuro en lugar de negro puro si el brillo cansa, baja la saturación y muestra profundidad aclarando superficies, porque las sombras casi no se ven. Vuelve a medir todo.

## Cultura y contexto

Los significados cambian según el lugar. Prueba con tu público y mira tu paleta en un celular barato, con brillo bajo: ahí se decide.`,
    example: `PALETA CON FUNCIONES

Función           Claro      Oscuro     Uso
--fondo           #FFFFFF    #0B1220    página
--superficie      #F3F5F7    #141D2E    tarjetas
--texto           #17212B    #E8EEF4    lectura
--texto-suave     #4A5865    #A9B6C3    ayudas
--accion          #0B6E66    #35C4B5    botones y enlaces
--error           #B3261E    #FF8A80    mensajes, con icono y texto

CONTRASTE SOBRE EL FONDO
  texto           claro  16,2 a 1   ·   oscuro  16,0 a 1
  texto-suave     claro   7,3 a 1   ·   oscuro   9,0 a 1
  accion          claro   6,1 a 1   ·   oscuro   8,6 a 1
  error           claro   6,5 a 1   ·   oscuro   8,2 a 1

GRIS QUE FALLA    #A8B0B8 sobre #FFFFFF   2,1 a 1   → no usar para texto

SIN DEPENDER DEL COLOR
  ✗  borde rojo
  ✓  borde rojo + icono + "Escribe un correo con @"`,
    exampleLanguage: "text",
    slidesTitle: "Color que comunica",
    slides: [
      {
        title: "Tu rojo no llega a todos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solo color", items: ["Borde rojo"] },
            { title: "Tres señales", items: ["Borde", "Icono", '"Falta la fecha"'] },
          ],
        },
      },
      {
        title: "¿De qué está hecha una interfaz?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Neutros", value: 60 },
            { label: "Secundario", value: 30 },
            { label: "Acento", value: 10 },
          ],
          unit: "% (guía inicial)",
        },
      },
      {
        title: "Nombra por función",
        code: {
          language: "css",
          source: `:root {
  --texto: #17212b;
  --accion: #0b6e66;
  --error: #b3261e;
}`,
        },
      },
      {
        title: "Mínimos de contraste",
        diagram: {
          kind: "tabla",
          headers: ["Elemento", "AA"],
          rows: [
            ["Texto normal", "4,5 a 1"],
            ["Texto grande", "3 a 1"],
            ["Bordes de controles", "3 a 1"],
          ],
        },
      },
      {
        title: "Oscuro no es invertir",
        points: [
          "Fondo casi negro, no siempre negro.",
          "Colores menos saturados.",
          "Superficies más claras al subir.",
          "Medir otra vez.",
        ],
      },
      {
        title: "Prueba de la escala de grises",
        diagram: {
          kind: "flujo",
          steps: ["Quita el color", "¿Se entiende el botón?", "¿Se nota el error?", "Corrige"],
        },
      },
      {
        title: "Lo que te llevas",
        points: ["Pocos colores, con oficio.", "Mide el contraste.", "Nunca solo color."],
      },
    ],
    activity: {
      title: "Paleta para un servicio público",
      instructions: `Crea la paleta de una página de turnos médicos o de transporte.

- Define ocho funciones con su versión clara y oscura.
- Mide seis combinaciones y corrige las que fallen.
- Diseña una pantalla con normal, error y éxito.
- Mírala en escala de grises y con un simulador de daltonismo.
- Pruébala en un celular con brillo bajo.

Entrega la tabla de contraste, la pantalla en ambos modos y qué color tuviste que abandonar.`,
    },
    questions: [
      opcion(
        "¿Qué nombre de color resiste mejor un cambio de marca?",
        "`--accion`",
        ["`--verde`", "`--color3`", "`--bonito`"],
        "Describe la función, no la apariencia.",
      ),
      opcion(
        "¿Qué contraste mínimo pide el nivel AA para texto normal?",
        "4,5 a 1",
        ["2 a 1", "1 a 1", "21 a 1"],
        "Es el umbral para párrafos y etiquetas.",
      ),
      opcion(
        "¿Cómo indicas un error a alguien que no distingue el rojo?",
        "Con icono y texto además del color",
        ["Con un rojo más intenso", "Con más bordes rojos", "No es posible"],
        "La información no depende solo del color.",
      ),
      opcion(
        "Al pasar a modo oscuro, ¿qué haces con los colores?",
        "Ajustarlos y volver a medir contraste",
        ["Invertirlos automáticamente", "Dejarlos iguales siempre", "Quitarlos todos"],
        "Un acento correcto en claro puede fallar en oscuro.",
      ),
      vf(
        "Mirar un diseño en escala de grises ayuda a detectar problemas.",
        true,
        "Revela si la información depende únicamente del color.",
      ),
    ],
    resources: [
      [
        "WebAIM: verificador de contraste (en inglés)",
        "https://webaim.org/resources/contrastchecker/",
      ],
    ],
  }),

  "Sistemas de diseño": clase({
    description:
      "Organizas tokens, componentes y reglas para que un equipo construya pantallas coherentes.",
    durationMinutes: 45,
    objectives: [
      "Distinguir tokens, componentes y patrones",
      "Documentar un componente",
      "Planear adopción y cambios",
    ],
    topics: ["Inventario", "Tokens", "Documentación", "Gobierno"],
    concepts: [
      [
        "Sistema de diseño",
        "Conjunto de decisiones, componentes y guías compartidas para construir productos.",
      ],
      ["Token semántico", "Valor con nombre según su función, que apunta a un valor básico."],
      ["Patrón de diseño", "Solución repetible a una tarea, hecha con varios componentes."],
      ["Gobierno", "Forma de decidir qué entra, qué cambia y quién responde."],
    ],
    theory: `Un equipo revisa su producto y cuenta 27 azules y 14 botones. Nadie lo decidió. Pasó pantalla a pantalla, con buena voluntad y prisa.

## Empieza por mirar

Haz un **inventario**: capturas de todos los botones, campos, títulos y colores, agrupados. Verás qué unificar primero. No empieces dibujando 80 componentes que quizá nadie use.

## Tres capas

- **Tokens**: color, espacio, letra, radio. Básicos (\`teal-600\`) y **semánticos** (\`accion-fondo\`), que apuntan a los primeros.
- **Componentes**: botón, campo, tarjeta.
- **Patrones**: cómo pedir una cita, cómo mostrar un error.

Cambias el token y cambia todo. Esa es la magia, y también el riesgo.

## Documentar

Un componente sin guía se usará mal. Escribe: para qué sirve, cuándo **no** usarlo, variantes, estados, accesibilidad, ejemplos correctos e incorrectos, y dónde está en Figma y en código. Usa los **mismos nombres** en ambos: si en diseño es "Aviso" y en código \`Banner\`, habrá reuniones innecesarias.

## Un producto con usuarios

Tus usuarios son diseñadores y desarrolladores. Pregúntales qué les falta. Define cómo proponer un cambio, quién aprueba y cómo avisar. Versiona: retirar una variante de golpe rompe pantallas; anúnciala, da alternativa y plazo.

## ¿Hace falta uno?

Para una página, no. Una hoja con colores, letras y tres componentes basta. Puedes partir de uno abierto, como Material Design, y adaptarlo.

Mide si sirve: menos variantes repetidas, menos tiempo por pantalla, menos errores.`,
    example: `FICHA: Botón   ·   v1.2   ·   Figma "Botón"  =  código <Boton />

Para            ejecutar una acción
No usar para    ir a otra página (usa Enlace)

Variantes       principal · secundario · peligro
Regla           un solo principal por pantalla
Estados         normal, foco, presionado, cargando, deshabilitado

TOKENS
  accion-fondo     →  teal-600   →  #0B6E66
  accion-texto     →  blanco     →  #FFFFFF
  control-alto     →  48px
  radio-control    →  8px

Accesibilidad   foco visible de 3px · texto con verbo · nombre si solo hay icono

✓ "Reservar cita"            ✗ "Clic aquí"
✓ un principal y un secundario   ✗ tres principales juntos

CAMBIOS   1.2 agrega "cargando" · 1.1 "fantasma" en retiro, usar secundario hasta marzo`,
    exampleLanguage: "text",
    slidesTitle: "Decidir una vez, usar cien",
    slides: [
      {
        title: "27 azules",
        diagram: {
          kind: "flujo",
          steps: ["Cada pantalla decide sola", "Variantes repetidas", "Más errores", "Más tiempo"],
        },
      },
      {
        title: "Primero, inventario",
        diagram: {
          kind: "tabla",
          headers: ["Elemento", "Encontrados", "Necesarios"],
          rows: [
            ["Azules", "27", "5"],
            ["Botones", "14", "3"],
            ["Tamaños de letra", "19", "6"],
          ],
        },
      },
      {
        title: "Tres capas",
        diagram: { kind: "flujo", steps: ["Tokens", "Componentes", "Patrones", "Pantallas"] },
      },
      {
        title: "Un nombre que apunta a otro",
        code: {
          language: "css",
          source: `:root {
  --teal-600: #0b6e66;
  --accion-fondo: var(--teal-600);
}`,
        },
      },
      {
        title: "Un idioma para todos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Confusión", items: ["Diseño: Aviso", "Código: Banner"] },
            { title: "Acuerdo", items: ["Diseño: Aviso", "Código: Aviso"] },
          ],
        },
      },
      {
        title: "Cambiar sin romper",
        diagram: {
          kind: "flujo",
          steps: ["Propuesta", "Revisión", "Nueva versión", "Aviso y plazo", "Retiro"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Observa antes de dibujar.",
          "Documenta también cuándo no usarlo.",
          "Es un producto: escucha a sus usuarios.",
        ],
      },
    ],
    activity: {
      title: "Mini sistema de diseño",
      instructions: `Elige un producto existente o el de tu proyecto.

- Haz el inventario de colores, letras, botones y campos, con conteo.
- Define doce tokens semánticos.
- Diseña botón, campo y aviso con todos sus estados.
- Escribe la ficha de uno con usos incorrectos.
- Rehaz dos pantallas usando solo tu sistema y cuenta las variantes antes y después.

Entrega archivo, fichas y tabla. Pide a otra persona construir una tercera pantalla con tu guía y anota sus dudas.`,
    },
    questions: [
      opcion(
        "¿Cuál es el primer paso para crear un sistema de diseño en un producto existente?",
        "Inventariar lo que ya hay",
        ["Dibujar 80 componentes", "Cambiar el logotipo", "Elegir una fuente nueva"],
        "Muestra qué se repite y qué conviene unificar.",
      ),
      opcion(
        "`accion-fondo` apunta a `teal-600`. ¿Qué tipo de token es?",
        "Semántico",
        ["Básico", "Un componente", "Un patrón"],
        "Su nombre describe la función.",
      ),
      opcion(
        "Quieres retirar una variante que aún se usa. ¿Qué haces?",
        "Avisar, ofrecer alternativa y dar plazo",
        ["Borrarla hoy", "Ocultar el cambio", "Crear cinco más"],
        "Evita romper pantallas que dependen de ella.",
      ),
      opcion(
        "¿Qué debe decir la ficha de un componente además de cuándo usarlo?",
        "Cuándo no usarlo",
        ["El precio de Figma", "La historia de la empresa", "El horario del equipo"],
        "Previene usos incorrectos.",
      ),
      vf(
        "Toda página personal necesita un sistema de diseño completo.",
        false,
        "Para algo pequeño basta una hoja con unas pocas reglas.",
      ),
    ],
    resources: [["Material Design 3 (en inglés)", "https://m3.material.io/"]],
  }),

  "Figma: auto layout, componentes y entrega": clase({
    description:
      "Construyes piezas que se adaptan, componentes con variantes y un archivo listo para desarrollo.",
    durationMinutes: 50,
    objectives: [
      "Aplicar auto layout",
      "Crear componentes con propiedades",
      "Preparar la entrega a desarrollo",
    ],
    topics: ["Auto layout", "Componentes", "Variables y estilos", "Entrega"],
    concepts: [
      ["Auto layout", "Función de Figma que ordena elementos con espacio y tamaño automáticos."],
      ["Componente principal", "Original del que se crean copias conectadas."],
      ["Instancia", "Copia de un componente que recibe sus cambios."],
      ["Variante", "Versión de un componente, como tamaño o estado."],
    ],
    theory: `Cambias "Pagar" por "Confirmar y pagar" y el texto se sale del botón. Lo arreglas a mano en 34 pantallas. Con **auto layout** el botón habría crecido solo.

## Auto layout

Selecciona los elementos y presiona \`Shift + A\`. Define dirección, espacio entre elementos y relleno. Para el tamaño elige: **abrazar** el contenido, **llenar** el contenedor o **fijo**. Se parece a Flexbox en CSS, por eso facilita la conversación con desarrollo. Empieza por lo pequeño, un botón, y anida hasta la página.

## Componentes

Crea uno cuando algo se repite. Las **instancias** reciben los cambios del principal. Usa **variantes** para estados y tamaños, y **propiedades** para textos, iconos y elementos que se muestran u ocultan. No separes la instancia para "arreglar" un detalle: pierdes la conexión. Si te obliga a hacerlo, el componente necesita mejorar.

## Variables y estilos

Guarda colores y espacios como variables con nombres por función. Permiten modos, como claro y oscuro. Algunas funciones dependen del plan; revisa las condiciones actuales.

## Orden

Páginas: Portada, Investigación, Exploración, Final, Componentes. Nombra marcos y capas importantes; "Frame 1427" no ayuda. Marca con claridad qué está listo.

## Entregar

Incluye estados, reglas de adaptación, comportamiento, textos definitivos y casos límite. Muestra el recorrido y conversa: un archivo no reemplaza quince minutos juntos. Después revisa lo construido y acepta que algo pueda mejorar al pasar a código.

Protege el acceso: no compartas enlaces de edición públicos ni pongas datos reales de clientes.`,
    example: `BOTÓN EN FIGMA

Auto layout    horizontal · espacio 8 · relleno 12 vertical, 24 horizontal
Tamaño         ancho: abrazar · alto: 48 fijo
Variantes      tipo = principal | secundario
               estado = normal | foco | cargando | deshabilitado
Propiedades    texto = "Reservar"   ·   ¿icono? = no

TARJETA (usa el botón)
Auto layout    vertical · espacio 16 · relleno 16 · ancho: llenar

EQUIVALENCIA EN CSS
  .boton { display: inline-flex; gap: 8px; padding: 12px 24px; min-height: 48px; }

LISTA DE ENTREGA
  [x] 360, 768 y 1440
  [x] vacío, cargando, error y éxito
  [x] textos revisados, sin "Lorem ipsum"
  [x] foco y orden de teclado indicados
  [ ] ¿qué pasa si hay 200 citas?     → conversar con desarrollo`,
    exampleLanguage: "text",
    slidesTitle: "Archivos de Figma que se entienden",
    slides: [
      {
        title: "Un texto más largo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin auto layout", items: ["Se sale", "34 arreglos a mano"] },
            { title: "Con auto layout", items: ["El botón crece"] },
          ],
        },
      },
      {
        title: "Tres formas de medir",
        diagram: {
          kind: "tabla",
          headers: ["Opción", "Hace"],
          rows: [
            ["Abrazar", "Se ajusta al contenido"],
            ["Llenar", "Ocupa el espacio"],
            ["Fijo", "No cambia"],
          ],
        },
      },
      {
        title: "Se parece a Flexbox",
        code: {
          language: "css",
          source: `.boton {
  display: inline-flex;
  gap: 8px;
  padding: 12px 24px;
}`,
        },
      },
      {
        title: "Un cambio, todas las copias",
        diagram: {
          kind: "flujo",
          steps: [
            "Componente principal",
            "Instancia en Inicio",
            "Instancia en Pago",
            "Cambia el principal",
            "Cambian todas",
          ],
        },
      },
      {
        title: "Archivo que otro entiende",
        diagram: {
          kind: "flujo",
          steps: ["Portada", "Investigación", "Exploración", "Final", "Componentes"],
        },
      },
      {
        title: "Antes de entregar",
        points: [
          "Estados completos.",
          "Reglas entre tamaños.",
          "Textos finales.",
          "Preguntas abiertas.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Auto layout desde el botón.",
          "No rompas la instancia.",
          "Entregar es conversar.",
        ],
      },
    ],
    activity: {
      title: "De la maqueta al archivo listo",
      instructions: `Reconstruye una pantalla tuya.

- Convierte botón, campo y tarjeta a auto layout.
- Crea componentes con dos variantes y dos propiedades.
- Arma la pantalla en 360 y 1440 usando solo instancias.
- Cambia el texto más corto por uno de 60 caracteres y corrige.
- Prepara la lista de entrega y pide a alguien que explique tu diseño sin tu ayuda.

Comparte un enlace de solo lectura y anota las preguntas que hizo.`,
    },
    questions: [
      opcion(
        "Quieres que un botón crezca con su texto. ¿Qué tamaño eliges?",
        "Abrazar el contenido",
        ["Fijo", "Llenar siempre", "Cero"],
        "El ancho se ajusta a lo que contiene.",
      ),
      opcion(
        "¿Qué ocurre al modificar el componente principal?",
        "Se actualizan sus instancias",
        ["Se borran las copias", "Nada", "Cambia la contraseña"],
        "Conservan la conexión con el original.",
      ),
      opcion(
        "¿Para qué sirven las variantes?",
        "Reunir estados y tamaños de un mismo componente",
        ["Guardar copias de seguridad", "Cambiar de cuenta", "Exportar a PDF"],
        "Se elige la versión desde sus propiedades.",
      ),
      opcion(
        "¿Qué enlace compartes con quien solo debe mirar?",
        "Uno de solo lectura",
        ["Uno de edición público", "Tu contraseña", "Una captura con datos de clientes"],
        "Protege el archivo y la información.",
      ),
      vf(
        "Entregar el archivo reemplaza la conversación con desarrollo.",
        false,
        "Siempre quedan dudas y mejoras que se resuelven juntos.",
      ),
    ],
    resources: [
      [
        "Figma: guía de auto layout (en inglés)",
        "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout",
      ],
    ],
  }),

  "Contar tu caso de diseño": clase({
    description:
      "Conviertes un proyecto en un caso breve, honesto y verificable, y presentas el proyecto final de la carrera.",
    durationMinutes: 50,
    objectives: [
      "Estructurar un caso de estudio",
      "Mostrar decisiones y resultados sin exagerar",
      "Presentar y recibir preguntas",
    ],
    topics: ["Estructura", "Decisiones", "Honestidad", "Presentación"],
    concepts: [
      [
        "Caso de estudio",
        "Relato de un proyecto que muestra problema, proceso, decisiones y resultado.",
      ],
      ["Portafolio", "Selección de trabajos que demuestra cómo piensas y qué sabes hacer."],
      ["Resultado medible", "Cambio que se puede comprobar con un dato."],
      ["Acuerdo de confidencialidad", "Compromiso de no divulgar cierta información."],
    ],
    theory: `Quien revisa portafolios abre muchos y dedica poco tiempo a cada uno. No busca pantallas perfectas. Se pregunta: ¿cómo piensa?, ¿qué hizo esta persona?, ¿funcionó?

## La historia

1. **Contexto**: qué problema, de quién, tu papel y el tiempo.
2. **Lo que descubriste**, con evidencia.
3. **Decisiones**: dos o tres importantes, con alternativas descartadas.
4. **Prueba**: qué falló y qué cambiaste.
5. **Resultado** y aprendizaje.

Pon un resumen de treinta segundos al comienzo. Quien quiera más, seguirá.

## Muestra el pensamiento

Un proceso con veinte notas adhesivas no demuestra nada. Enseña el momento en que un dato te hizo cambiar: "Cuatro de cinco no vieron el botón; lo movimos y en la segunda ronda lo encontraron los cinco". Imágenes grandes, con una frase que diga qué mirar.

## Sin adornos falsos

Di qué hiciste **tú** y qué hizo el equipo. Rotula los proyectos de práctica. No inventes métricas: "probado con cinco personas; no se ha lanzado" es una respuesta digna. Si usaste IA, explica para qué. Respeta la confidencialidad y pide permiso para mostrar trabajos ajenos.

## El soporte

Dos o tres casos buenos superan a diez regulares. Tu portafolio también es una interfaz: que cargue rápido, se lea en celular y funcione con teclado.

## Presentar

Diez minutos: dos de problema, seis de decisiones y pruebas, dos de cierre. Ensaya en voz alta. Ante una crítica, escucha, pregunta y agradece antes de defender. "No lo consideré, lo probaría así" demuestra oficio.`,
    example: `CITAS PARA OTRA PERSONA          (proyecto de práctica, 4 semanas)

En 30 segundos
  5 de 8 entrevistados pedían citas para un familiar, y el formulario no lo permitía.
  Rediseñé el inicio. En la prueba, terminar bajó de 9 a 4 minutos.

Mi papel          investigación, diseño y pruebas. Textos con ayuda de Iván.

Decisión clave    ¿Preguntar "para quién" al inicio o al final?
  Al final        menos pasos, pero 3 de 5 pusieron sus propios datos
  Al inicio       un paso más; 5 de 5 correctos      ← elegida

Lo que falló      el aviso de confirmación parecía publicidad: 2 no lo leyeron

Resultado         mediana de 9 a 4 minutos, 5 personas por ronda
Límite            grupo pequeño, prototipo sin lanzar
Haría distinto    incluir desde el inicio a alguien que use lector de pantalla`,
    exampleLanguage: "text",
    slidesTitle: "Un portafolio que explica decisiones",
    slides: [
      {
        title: "Tres preguntas en poco tiempo",
        points: ["¿Cómo piensa?", "¿Qué hizo exactamente?", "¿Funcionó?"],
      },
      {
        title: "La estructura",
        diagram: {
          kind: "flujo",
          steps: ["Contexto", "Descubrimiento", "Decisiones", "Prueba", "Resultado"],
        },
      },
      {
        title: "Enseña el cambio",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Decoración", items: ["Foto de notas adhesivas"] },
            {
              title: "Evidencia",
              items: ["4 de 5 no vieron el botón", "Lo movimos", "5 de 5 lo vieron"],
            },
          ],
        },
      },
      {
        title: "Un resultado honesto",
        diagram: {
          kind: "barras",
          items: [
            { label: "Antes", value: 9 },
            { label: "Después", value: 4 },
          ],
          unit: "minutos, 5 personas por ronda (ejemplo)",
        },
      },
      {
        title: "Di la verdad completa",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Escribe"],
          rows: [
            ["Era un ejercicio", '"Proyecto de práctica"'],
            ["No se lanzó", '"Probado con 5 personas"'],
            ["Trabajó un equipo", "Tu parte exacta"],
          ],
        },
      },
      {
        title: "Diez minutos",
        diagram: {
          kind: "flujo",
          steps: ["2: problema", "6: decisiones y pruebas", "2: cierre", "Preguntas"],
        },
      },
      {
        title: "Cierre de la carrera",
        points: [
          "Pocos casos, bien contados.",
          "Decisiones antes que pantallas.",
          "Tu portafolio también se prueba.",
        ],
      },
    ],
    activity: {
      title: "Proyecto final de la carrera",
      instructions: `Diseña un servicio digital para una necesidad real de tu comunidad.

- Investigación con al menos cinco personas, una persona y un mapa de recorrido.
- Arquitectura, wireframes, sistema de diseño pequeño y prototipo para 360 y 1440.
- Dos rondas de prueba con cinco participantes y cambios entre ambas.
- Revisión de contraste, teclado y textos.
- Caso de estudio publicado o en PDF, con resumen de treinta segundos.

Preséntalo en diez minutos, defiende una alternativa que descartaste y señala con claridad qué no pudiste comprobar.`,
    },
    questions: [
      opcion(
        "¿Qué demuestra mejor cómo piensas?",
        "Una decisión, su alternativa y la evidencia",
        ["Veinte pantallas sin explicación", "Una lista de programas", "Una foto del escritorio"],
        "Permite entender por qué elegiste esa solución.",
      ),
      opcion(
        "Tu proyecto no se lanzó. ¿Qué escribes como resultado?",
        "Lo que mostró la prueba y que no se ha lanzado",
        ['"Aumentó ventas 300 %"', "Nada", "Una cifra aproximada inventada"],
        "Un dato modesto y verdadero es más creíble.",
      ),
      opcion(
        "Trabajaste con tres personas. ¿Cómo lo presentas?",
        "Explicando qué hiciste tú y qué hizo el equipo",
        ["Como trabajo individual", "Sin mencionarlo", "Diciendo que ayudaron poco"],
        "Es honesto y evita confusiones en una entrevista.",
      ),
      opcion(
        "En la presentación te señalan un problema que no viste. ¿Qué respuesta muestra oficio?",
        '"No lo consideré; lo probaría de esta forma"',
        ['"El usuario no entiende"', '"Así lo quería"', "Cambiar de tema"],
        "Escuchar y proponer una prueba es parte del trabajo.",
      ),
      vf(
        "Dos casos bien explicados pueden valer más que diez superficiales.",
        true,
        "Quien evalúa busca profundidad y claridad.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: portafolios de UX (en inglés)",
        "https://www.nngroup.com/articles/ux-design-portfolios/",
      ],
    ],
  }),
  "Usabilidad: que se pueda usar sin pensar": clase({
    description:
      "Revisas una pantalla con principios de usabilidad y conviertes una molestia en un problema demostrable.",
    durationMinutes: 40,
    objectives: [
      "Explicar qué es la usabilidad",
      "Aplicar una revisión con principios",
      "Clasificar problemas por gravedad",
    ],
    topics: ["Qué es la usabilidad", "Principios", "Revisión experta", "Gravedad"],
    concepts: [
      [
        "Usabilidad",
        "Facilidad con que una persona logra su objetivo con eficacia, eficiencia y satisfacción.",
      ],
      ["Heurística", "Principio general que sirve para revisar un diseño con criterio."],
      ["Revisión experta", "Inspección de una interfaz comparándola con principios conocidos."],
      ["Gravedad", "Medida de cuánto daño causa un problema a quien usa el producto."],
    ],
    theory: `Empujas una puerta que decía "hale". Te sientes torpe, pero la torpe es la puerta: su manija invita a empujar. La **usabilidad** estudia eso en pantallas: si alguien logra lo que vino a hacer, con cuánto esfuerzo y cómo se siente.

## Principios que se repiten

Jakob Nielsen propuso diez en los años noventa y siguen vigentes. Con palabras sencillas:

- **Muestra qué pasa**: "Subiendo 3 de 8 fotos".
- **Habla como la gente**: "Tu pago no pasó", no "Error 402".
- **Deja salir**: deshacer, cancelar, volver.
- **Sé coherente**: el mismo botón, el mismo lugar.
- **Evita el error** antes de corregirlo.
- **Que no haya que recordar**: muestra lo elegido en el paso anterior.
- **Ayuda a quien ya sabe**: atajos y repetir un pedido.
- **Quita lo que sobra**.
- **Explica el error y su salida**.
- **Ofrece ayuda** donde surge la duda.

## Cómo revisar

Elige una tarea, por ejemplo pedir una cita. Recórrela dos veces: la primera como usuaria, la segunda con la lista. Anota pantalla, qué pasa, principio afectado y a quién perjudica. Si pueden, revisen dos o tres personas por separado y junten notas: cada una ve cosas distintas.

## ¿Qué tan grave es?

Pregunta con qué frecuencia ocurre, si la persona puede superarlo y si vuelve a pasar. Perder un pago es crítico; un ícono desalineado, menor.

Esta revisión **no reemplaza** probar con personas. Encuentra lo evidente y deja la prueba para lo que no imaginabas.`,
    example: `REVISIÓN: pedir cita en "Salud Barrio" (aplicación inventada)

 N.º  Pantalla    Qué pasa                              Principio             Gravedad
 1    Fecha       Deja elegir domingos y luego falla    Evitar el error       Alta
 2    Confirmar   "Procesando" sin avance, 20 segundos  Mostrar qué pasa      Alta
 3    Datos       Al volver atrás se borra todo         Dejar salir           Crítica
 4    Inicio      "Agendamiento de servicios"           Hablar como la gente  Media
 5    Menú        Ícono 2 px más abajo                  Coherencia            Menor

PRIMERO: 3. Quien se equivoca en un dato pierde diez minutos y abandona.
PROPUESTA: guardar lo escrito y mostrarlo al volver.
CÓMO SABER SI SIRVIÓ: cinco personas corrigen un dato sin volver a escribir los demás.`,
    exampleLanguage: "text",
    slidesTitle: "Diez señales de que algo se usa bien",
    slides: [
      {
        title: 'La puerta que decía "hale"',
        diagram: {
          kind: "flujo",
          steps: ["La manija invita a empujar", "Empujas", "No abre", "Te culpas a ti"],
        },
        note: "El problema era el diseño, no la persona.",
      },
      {
        title: "Tres preguntas para medirla",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Se llama"],
          rows: [
            ["¿Lo logró?", "Eficacia"],
            ["¿Con cuánto esfuerzo?", "Eficiencia"],
            ["¿Cómo se sintió?", "Satisfacción"],
          ],
        },
      },
      {
        title: "Diez principios en palabras simples",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Durante",
              items: [
                "Muestra qué pasa",
                "Habla como la gente",
                "Sé coherente",
                "Quita lo que sobra",
              ],
            },
            {
              title: "Si algo sale mal",
              items: ["Deja salir", "Evita el error", "Explica la salida", "Ofrece ayuda"],
            },
          ],
        },
      },
      {
        title: "El mensaje que no ayuda",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Antes", items: ["Error 402"] },
            { title: "Después", items: ["Tu pago no pasó. No te cobramos. Prueba otra tarjeta."] },
          ],
        },
      },
      {
        title: 'De "no me gusta" a un hallazgo',
        diagram: {
          kind: "flujo",
          steps: ["Pantalla", "Qué pasa", "Principio afectado", "A quién perjudica", "Gravedad"],
        },
      },
      {
        title: "Ordenar por daño",
        diagram: {
          kind: "tabla",
          headers: ["Problema", "Gravedad"],
          rows: [
            ["Se pierde lo escrito", "Crítica"],
            ["Permite fecha imposible", "Alta"],
            ["Título confuso", "Media"],
            ["Ícono desalineado", "Menor"],
          ],
        },
      },
      {
        title: "Quédate con esto",
        points: [
          "Si muchos se equivocan, falla el diseño.",
          "Un hallazgo nombra pantalla, principio y daño.",
          "Revisar no reemplaza probar con personas.",
        ],
      },
    ],
    activity: {
      title: "Auditoría de un trámite",
      instructions: `Elige un trámite digital real que puedas recorrer sin enviar datos falsos: pedir una cita, consultar un recibo o buscar un bus.

- Haz el recorrido y toma capturas, tapando datos personales.
- Registra al menos seis hallazgos en la tabla de la clase.
- Asigna gravedad y defiende por qué el primero es el primero.
- Dibuja la solución del más grave y define cómo comprobarías que mejoró.`,
    },
    questions: [
      opcion(
        "Una persona no encuentra cómo cancelar un pedido. ¿Qué principio se incumple?",
        "Dejar salir y tener control",
        ["Usar colores de moda", "Tener más pantallas", "Mostrar publicidad"],
        "Las personas necesitan una salida clara cuando cambian de opinión.",
      ),
      opcion(
        "¿Cuál hallazgo está mejor escrito?",
        '"Al volver al paso 2 se borra la dirección y hay que escribirla otra vez"',
        ['"La página es fea"', '"No me gusta el formulario"', '"Mejorar la experiencia"'],
        "Describe qué pasa y el perjuicio.",
      ),
      opcion(
        "¿Qué problema de usabilidad atiendes primero?",
        "Se pierde lo escrito al corregir un dato",
        ["Un ícono desalineado", "Un color poco llamativo", "Un título en mayúsculas"],
        "Impide o dificulta mucho lograr el objetivo.",
      ),
      opcion(
        "¿Por qué conviene que revisen varias personas por separado?",
        "Cada una detecta problemas distintos",
        ["Para votar el color", "Para terminar en un minuto", "Porque así no hace falta probar"],
        "Al juntar las notas se cubre mucho más.",
      ),
      vf(
        "Una revisión con principios hace innecesaria la prueba con usuarios.",
        false,
        "Se complementan: la prueba muestra lo que no imaginabas.",
      ),
    ],
    resources: [
      [
        "Nielsen Norman Group: diez heurísticas de usabilidad (en inglés)",
        "https://www.nngroup.com/articles/ten-usability-heuristics/",
      ],
    ],
  }),

  "Diseño centrado en las personas": clase({
    description:
      "Organizas un proyecto alrededor de quienes lo usarán y decides cuándo avanzar y cuándo volver atrás.",
    durationMinutes: 35,
    objectives: [
      "Describir las actividades del ciclo",
      "Elegir qué método usar en cada momento",
      "Reconocer cuándo se finge escuchar",
    ],
    topics: [
      "Qué significa centrado",
      "Las cuatro actividades",
      "Iterar",
      "Participación e inclusión",
    ],
    concepts: [
      [
        "Diseño centrado en las personas",
        "Forma de trabajar que parte de quienes usarán el producto y los involucra hasta el final.",
      ],
      ["Contexto de uso", "Quién usa algo, para qué, dónde y en qué condiciones."],
      ["Iteración de diseño", "Vuelta completa de proponer, probar y corregir."],
      ["Supuesto", "Idea que se toma por cierta sin haberla comprobado."],
    ],
    theory: `Un equipo creó una aplicación para vendedores de mercado. Hermosa, con letra delgada y gris. En la plaza, a pleno sol y con las manos mojadas, nadie pudo usarla. Conocían su producto; no conocían el **contexto de uso**.

## Qué significa "centrado"

No es hacer todo lo que la gente pide ni poner una foto de una persona en la presentación. Es tomar decisiones con evidencia sobre quién lo usará, qué intenta lograr y en qué condiciones, y volver a comprobar.

## Cuatro actividades

La norma internacional ISO 9241-210 describe un ciclo:

- **Entender** el contexto: observar y entrevistar.
- **Definir** qué necesita la persona para tener éxito.
- **Proponer** soluciones: bocetos y prototipos.
- **Evaluar** con quienes las usarán.

Si la evaluación muestra un problema en la pantalla, vuelves a proponer. Si revela que entendiste mal la necesidad, vuelves al inicio. Eso no es fracasar: es barato en papel y caro en código.

## Tratar las ideas como supuestos

Escribe lo que crees: "los vendedores anotan sus ventas al final del día". ¿Lo viste o lo supones? Marca los supuestos que, si son falsos, tumban el proyecto, y compruébalos primero.

## Quién falta

Si solo hablas con gente parecida a ti, diseñas para ti. Incluye a quien usa celular viejo, ve poco, lee con dificultad o tiene mala señal.

## Señales de que es apariencia

Preguntar cuando todo está decidido, elegir solo comentarios bonitos o descartar una prueba con "es que no entendieron".`,
    example: `PROYECTO: registro de ventas para una plaza de mercado (caso inventado)

SUPUESTO                                 ¿LO VIMOS?   SI ES FALSO…
Anotan sus ventas al cerrar              No           Cambia todo el diseño  ← comprobar ya
Tienen celular propio                    Sí, 9 de 10  —
Leen números sin problema                Sí           —
Tienen datos móviles todo el día         No           Debe funcionar sin señal

VUELTA 1  Entender: dos mañanas en la plaza → anotan entre cliente y cliente, de pie
          Definir: registrar una venta con una mano en menos de 5 segundos
          Proponer: tres botones grandes en papel
          Evaluar: 4 de 5 lo logran; el sol tapa el gris
VUELTA 2  Proponer: más contraste y sonido de confirmación
          Evaluar: 5 de 5`,
    exampleLanguage: "text",
    slidesTitle: "Un ciclo, no una línea",
    slides: [
      {
        title: "Hermosa en la oficina, inútil en la plaza",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Lo que diseñaron", items: ["Letra gris delgada", "Tres pasos", "Dos manos"] },
            { title: "Lo que había", items: ["Pleno sol", "Fila de clientes", "Una mano mojada"] },
          ],
        },
      },
      {
        title: "El ciclo",
        diagram: {
          kind: "flujo",
          steps: ["Entender", "Definir", "Proponer", "Evaluar", "Volver donde haga falta"],
        },
      },
      {
        title: "¿A dónde regreso?",
        diagram: {
          kind: "tabla",
          headers: ["La prueba mostró", "Vuelvo a"],
          rows: [
            ["No vieron el botón", "Proponer"],
            ["Hacen la tarea de otra forma", "Entender"],
            ["No era un problema real", "Definir"],
          ],
        },
      },
      {
        title: "Lo vi o lo supongo",
        points: [
          '"Anotan sus ventas al cerrar": supuesto.',
          '"Nueve de diez tenían celular": observado.',
          "Comprueba primero el supuesto que tumbaría el proyecto.",
        ],
      },
      {
        title: "Lo que cuesta corregir tarde",
        diagram: {
          kind: "barras",
          items: [
            { label: "En papel", value: 1 },
            { label: "En prototipo", value: 4 },
            { label: "Ya programado", value: 20 },
          ],
          unit: "horas (ejemplo inventado)",
        },
      },
      {
        title: "¿Quién no estuvo en la conversación?",
        points: [
          "Quien tiene un celular viejo.",
          "Quien ve poco.",
          "Quien no tiene señal.",
          "Quien lee con dificultad.",
        ],
      },
      {
        title: "Centrado de verdad",
        points: [
          "Decide con evidencia, no con aplausos.",
          "Vuelve atrás cuando toca.",
          "Pregunta antes de decidir, no después.",
        ],
      },
    ],
    activity: {
      title: "Mapa de supuestos",
      instructions: `Escoge una idea de servicio para tu barrio, distinta a la de otras clases.

- Escribe ocho afirmaciones sobre las personas que lo usarían y marca cuáles viste y cuáles supones.
- Señala las dos más peligrosas si fueran falsas.
- Observa durante 30 minutos o conversa con dos personas para comprobar una.
- Cuenta qué cambió y a qué actividad del ciclo regresarías.`,
    },
    questions: [
      opcion(
        "¿Qué incluye el contexto de uso?",
        "Quién, para qué, dónde y en qué condiciones",
        ["Solo el tamaño de la pantalla", "El presupuesto", "El logo"],
        "Una misma pantalla funciona en la oficina y falla bajo el sol.",
      ),
      opcion(
        "La prueba muestra que las personas resuelven la tarea de otra manera. ¿Qué haces?",
        "Vuelvo a entender el contexto",
        ["Escribo un manual más largo", "Cambio el color", "Busco otras personas que sí entiendan"],
        "La comprensión inicial estaba equivocada.",
      ),
      opcion(
        "¿Qué supuesto se comprueba primero?",
        "El que tumba el proyecto si es falso",
        ["El más fácil", "El más divertido", "El que ya vimos"],
        "Reduce el mayor riesgo cuando aún es barato cambiar.",
      ),
      opcion(
        "¿Cuál es señal de participación aparente?",
        "Consultar cuando ya todo está decidido",
        [
          "Probar un boceto en papel",
          "Volver a entrevistar",
          "Cambiar la propuesta después de una prueba",
        ],
        "Si nada puede cambiar, no se está escuchando.",
      ),
      vf(
        "Diseñar centrado en las personas es hacer exactamente todo lo que piden.",
        false,
        "Se parte de sus necesidades y se comprueban soluciones.",
      ),
    ],
    resources: [
      [
        "ISO 9241-210: diseño centrado en el ser humano",
        "https://www.iso.org/es/contents/data/standard/07/75/77520.html",
      ],
    ],
  }),

  "Grillas y espaciado": clase({
    description:
      "Usas columnas, márgenes y una escala de espacios para que la pantalla se entienda antes de leerla.",
    durationMinutes: 35,
    objectives: [
      "Configurar una grilla para celular y escritorio",
      "Agrupar con espacios",
      "Usar una escala de medidas",
    ],
    topics: ["Columnas, márgenes y canales", "Proximidad", "Escala de espacios", "Densidad"],
    concepts: [
      ["Grilla", "Estructura de columnas que ayuda a alinear los elementos."],
      ["Canal (gutter)", "Separación entre dos columnas de una grilla."],
      ["Proximidad", "Principio por el que lo cercano se percibe como parte del mismo grupo."],
      ["Escala de espacios", "Lista corta de medidas permitidas, como 4, 8, 16, 24 y 32."],
    ],
    theory: `Mira una estantería ordenada. No notas las tablas; notas los libros. La **grilla** hace lo mismo: sostiene sin llamar la atención.

## Columnas

Tiene tres partes: **columnas**, **canales** entre ellas y **márgenes** a los lados. Un punto de partida común es 4 columnas en celular, 8 en tableta y 12 en escritorio. Doce es práctico porque se divide en mitades, tercios y cuartos. Son convenciones, no leyes.

Los elementos comienzan y terminan en columnas, no en la mitad. Y no todo debe llenar el ancho: un párrafo de 12 columnas en una pantalla grande tiene renglones eternos. Entre 45 y 75 caracteres se lee cómodo.

## El espacio agrupa

Una etiqueta debe estar más cerca de **su** campo que del anterior. Regla útil: el espacio dentro de un grupo es menor que el espacio entre grupos. Antes de poner una línea o una caja para separar, prueba a separar con espacio.

## Una escala corta

Si cada distancia es distinta, 13, 17, 22, la pantalla se siente descuidada aunque nadie sepa por qué. Elige una escala basada en 4 u 8 y úsala siempre. En Figma guarda esas medidas como variables; en CSS, como variables también. Así diseño y código hablan igual.

## Denso o amplio

Un tablero de operaciones necesita ver muchos datos: espacios pequeños pero constantes. Una página que presenta un servicio respira más. En pantallas táctiles, deja aire entre botones: juntar "Guardar" y "Eliminar" es invitar al accidente.`,
    example: `:root {
  --e1: 4px;
  --e2: 8px;
  --e3: 16px;
  --e4: 24px;
  --e5: 48px;
}

/* 4 columnas en celular, 12 en escritorio */
.grilla {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--e3);
  padding-inline: var(--e3);
}
.tarjeta {
  grid-column: span 4; /* todo el ancho en celular */
}

@media (min-width: 64rem) {
  .grilla {
    grid-template-columns: repeat(12, 1fr);
    gap: var(--e4); /* la tarjeta ocupa 4 de 12: tres por fila */
  }
}

/* Cerca lo que va junto, lejos lo que no */
.campo label {
  display: block;
  margin-bottom: var(--e1);
}
.campo + .campo {
  margin-top: var(--e4);
}
.texto {
  max-width: 65ch;
}`,
    exampleLanguage: "css",
    slidesTitle: "El orden que no se ve",
    slides: [
      {
        title: "La estantería que no notas",
        points: [
          "La grilla sostiene.",
          "El contenido se ve.",
          "Si algo se sale, que sea a propósito.",
        ],
      },
      {
        title: "Anatomía de una grilla",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Qué es"],
          rows: [
            ["Columna", "Donde vive el contenido"],
            ["Canal", "Aire entre columnas"],
            ["Margen", "Aire con el borde"],
          ],
        },
      },
      {
        title: "Un punto de partida",
        diagram: {
          kind: "barras",
          items: [
            { label: "Celular", value: 4 },
            { label: "Tableta", value: 8 },
            { label: "Escritorio", value: 12 },
          ],
          unit: "columnas",
        },
      },
      {
        title: "¿A qué campo pertenece la etiqueta?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Confuso", items: ["16 arriba", "16 abajo"] },
            { title: "Claro", items: ["24 arriba", "4 abajo"] },
          ],
        },
      },
      {
        title: "Cinco medidas bastan",
        diagram: { kind: "flujo", steps: ["4", "8", "16", "24", "48"] },
        note: "Dentro de un grupo, medidas pequeñas. Entre grupos, grandes.",
      },
      {
        title: "Amplio o denso",
        diagram: {
          kind: "tabla",
          headers: ["Pantalla", "Espacio"],
          rows: [
            ["Tablero de trabajo", "Pequeño y constante"],
            ["Presentar un servicio", "Amplio"],
            ["Botones táctiles", "Suficiente para no equivocarse"],
          ],
        },
      },
      {
        title: "Revisión de cinco segundos",
        points: [
          "Entrecierra los ojos: ¿se ven grupos?",
          "¿Todo cae en columnas?",
          "¿Alguna medida no está en la escala?",
        ],
      },
    ],
    activity: {
      title: "Ordena sin mover el contenido",
      instructions: `Toma una pantalla tuya o de un trámite público y rediséñala sin cambiar textos, colores ni letras.

- Mide seis distancias actuales y anótalas.
- Define tu escala y una grilla para 390 y 1280 píxeles de ancho.
- Reorganiza usando solo alineación y espacio, sin agregar líneas ni cajas.
- Muestra antes y después a dos personas durante cinco segundos y pregunta qué grupos vieron.`,
    },
    questions: [
      opcion(
        "¿Cómo se llama el espacio entre dos columnas de una grilla?",
        "Canal",
        ["Margen", "Relleno", "Borde"],
        "El margen es el espacio con el borde de la pantalla.",
      ),
      opcion(
        "Una etiqueta está a 16 px de su campo y a 16 px del campo anterior. ¿Qué cambias?",
        "La acerco a su campo y la alejo del anterior",
        ["La pongo en rojo", "Le agrego una caja", "La quito"],
        "La proximidad indica a qué pertenece.",
      ),
      opcion(
        "¿Por qué son útiles 12 columnas?",
        "Se dividen en mitades, tercios y cuartos",
        ["Lo exige el navegador", "Caben más colores", "Son obligatorias en celular"],
        "Permite muchas distribuciones con la misma base.",
      ),
      opcion(
        "¿Qué problema tiene un párrafo a todo el ancho de una pantalla grande?",
        "Los renglones son tan largos que cuesta seguirlos",
        ["Gasta más datos", "Se ve borroso", "No admite negrita"],
        "Entre 45 y 75 caracteres es más cómodo.",
      ),
      vf(
        "Usar una escala corta de medidas da orden aunque la persona no la note.",
        true,
        "La repetición produce coherencia.",
      ),
    ],
    resources: [
      [
        "MDN: diseño de cuadrícula CSS",
        "https://developer.mozilla.org/es/docs/Web/CSS/CSS_grid_layout",
      ],
    ],
  }),

  "Entrega a desarrollo (handoff)": clase({
    description:
      "Entregas un diseño que se puede construir sin adivinar y lo acompañas hasta verlo funcionando.",
    durationMinutes: 40,
    objectives: [
      "Preparar un archivo comprensible",
      "Documentar estados y comportamientos",
      "Revisar lo construido con criterio",
    ],
    topics: ["Preparar el archivo", "Estados y reglas", "Conversación", "Revisión"],
    concepts: [
      [
        "Handoff",
        "Entrega del diseño a quienes lo construirán, con lo necesario para hacerlo bien.",
      ],
      ["Especificación", "Descripción precisa de medidas, reglas y comportamientos."],
      ["Nombre compartido", "Decisión con el mismo nombre en diseño y código, como espacio-3."],
      ["Caso límite", "Situación poco frecuente que el diseño también debe resolver."],
    ],
    theory: `Diseñaste una tarjeta con el nombre "Ana Ruiz". En producción llega "María de los Ángeles Santamaría Villarreal" y todo se rompe. Quien programa improvisa a las seis de la tarde. No es su culpa: el diseño nunca respondió esa pregunta.

## La entrega empieza antes

Muestra bocetos a desarrollo **temprano**. "Esto toma dos horas y esto dos semanas" es información de diseño. La entrega no es lanzar un enlace; es terminar una conversación que ya existía.

## El archivo

Separa lo listo de las exploraciones, con páginas o secciones bien nombradas. Usa componentes y variables. Marca como listo solo lo que lo está. En Figma, el modo para desarrollo permite inspeccionar medidas, y las anotaciones dejan notas sobre el diseño; algunas funciones dependen del plan.

## Lo que se olvida

- **Estados**: cargando, vacío, error, sin permiso, deshabilitado, con foco.
- **Contenido real**: nombres largos, cero resultados, mil resultados.
- **Tamaños**: qué ocurre entre celular y escritorio.
- **Comportamiento**: qué pasa al tocar, cuánto dura, qué dice el lector de pantalla.
- **Recursos**: íconos en SVG, imágenes con texto alternativo.

Escribe reglas, no solo medidas: "el título ocupa máximo dos líneas y luego puntos suspensivos".

## Después de entregar

Revisa la versión funcionando, no una captura. Separa lo que **bloquea** de lo que puede esperar. Di "el botón queda tapado con el teclado abierto", no "no quedó igual". Y acepta que a veces la solución de desarrollo es mejor.`,
    example: `## Tarjeta de cita · lista para construir

**Componente:** \`TarjetaCita\` · variantes: próxima, pasada, cancelada
**Variables:** fondo \`superficie\`, título \`texto-fuerte\`, separación \`espacio-3\`

| Estado    | Qué se ve                                   |
| --------- | ------------------------------------------- |
| Cargando  | Tres tarjetas grises, sin texto             |
| Vacío     | "Aún no tienes citas" y botón "Pedir cita"  |
| Error     | "No pudimos cargar tus citas" + Reintentar  |
| Cancelada | Etiqueta "Cancelada", no solo color gris    |

**Reglas**
- Nombre: máximo 2 líneas, después puntos suspensivos.
- Menos de 640 px: botones uno debajo del otro.
- Orden con teclado: título → reprogramar → cancelar.
- "Cancelar" pide confirmación y dice qué se pierde.

**Pregunta abierta:** ¿la hora viene en zona horaria de Colombia? → Efraín`,
    exampleLanguage: "markdown",
    slidesTitle: "Que no se pierda en el camino",
    slides: [
      {
        title: '"Ana Ruiz" cabía perfecto',
        diagram: {
          kind: "flujo",
          steps: [
            "Diseño con nombre corto",
            "Llega un nombre largo",
            "Nadie definió qué hacer",
            "Se improvisa",
          ],
        },
      },
      {
        title: "La conversación empieza temprano",
        diagram: {
          kind: "flujo",
          steps: ["Boceto", '"¿Esto es viable?"', "Ajuste", "Diseño final", "Entrega", "Revisión"],
        },
      },
      {
        title: "Estados que casi nadie dibuja",
        diagram: {
          kind: "tabla",
          headers: ["Estado", "Pregunta"],
          rows: [
            ["Vacío", "¿Qué hago ahora?"],
            ["Cargando", "¿Está funcionando?"],
            ["Error", "¿Cómo salgo?"],
            ["Con foco", "¿Dónde estoy con el teclado?"],
          ],
        },
      },
      {
        title: "Medida o regla",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solo medida", items: ["Título: 312 px"] },
            { title: "Regla", items: ["Máximo dos líneas, luego puntos suspensivos"] },
          ],
        },
      },
      {
        title: "Un nombre para cada decisión",
        diagram: {
          kind: "flujo",
          steps: ["Figma: espacio-3", "CSS: --espacio-3", "Mismo valor", "Se cambia una vez"],
        },
      },
      {
        title: "Comentarios que ayudan",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No ayuda", items: ['"No quedó igual"'] },
            {
              title: "Ayuda",
              items: ['"Con el teclado abierto, el botón queda tapado. Bloquea."'],
            },
          ],
        },
      },
      {
        title: 'Lista antes de decir "listo"',
        points: [
          "Estados y contenido real.",
          "Reglas entre tamaños.",
          "Recursos exportables.",
          "Preguntas abiertas con responsable.",
        ],
      },
    ],
    activity: {
      title: "Entrega para una persona que no te oyó",
      instructions: `Toma una pantalla de tu proyecto y prepárala para que otra persona la construya.

- Ordena el archivo y separa exploraciones de lo listo.
- Documenta cinco estados, dos reglas de contenido y el orden del teclado.
- Prueba con un nombre de 45 letras y con cero datos.
- Pide a alguien que la describa o la construya sin preguntarte. Anota cada duda: es un hueco en tu entrega.
- Corrige y vuelve a entregar.`,
    },
    questions: [
      opcion(
        "¿Cuándo conviene mostrar el diseño a quien programa?",
        "Desde los primeros bocetos",
        ["Solo al final", "Después de publicar", "Nunca"],
        "Así se conocen a tiempo el costo y las limitaciones.",
      ),
      opcion(
        "¿Cuál indicación evita más dudas al construir?",
        '"Máximo dos líneas y después puntos suspensivos"',
        ['"Que se vea bien"', '"312 px"', '"Como en la captura"'],
        "Una regla sirve para cualquier contenido.",
      ),
      opcion(
        "¿Qué estado muestra una lista cuando todavía no hay datos propios?",
        "Vacío",
        ["Error", "Con foco", "Deshabilitado"],
        "Debe explicar qué puede hacer la persona.",
      ),
      opcion(
        "Revisando lo construido, ¿qué comentario es más útil?",
        '"Con el teclado abierto no se ve el botón Guardar"',
        ['"Está raro"', '"Hazlo otra vez"', '"No me convence"'],
        "Describe la situación y permite comprobar el arreglo.",
      ),
      vf(
        "La entrega termina cuando se comparte el enlace del archivo.",
        false,
        "Sigue la conversación y la revisión de lo construido.",
      ),
    ],
    resources: [
      [
        "Figma: optimizar archivos para la entrega a desarrollo (en inglés)",
        "https://help.figma.com/hc/en-us/articles/360040521453-Optimize-design-files-for-developer-handoff",
      ],
    ],
  }),
};

export default content;
