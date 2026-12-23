import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué es el marketing digital": clase({
    description:
      "Ves el recorrido completo de un cliente, desde que no te conoce hasta que te recomienda, y ubicas cada canal en ese camino.",
    objectives: [
      "Definir marketing como algo más que publicidad",
      "Describir las etapas que recorre un cliente",
      "Diferenciar canales propios, ganados y pagados",
      "Elegir un negocio real para trabajar en el curso",
    ],
    topics: [
      "Marketing y publicidad",
      "Recorrido del cliente",
      "Tipos de canales",
      "Diagnóstico inicial",
    ],
    concepts: [
      [
        "Marketing",
        "Entender qué necesita un grupo de personas, ofrecerlo y comunicarlo de forma que el negocio se sostenga.",
      ],
      [
        "Embudo",
        "Representación de cuántas personas pasan de una etapa a la siguiente hasta comprar.",
      ],
      ["Canal propio", "El que controlas: tu sitio, tu lista de correos, tu local."],
      ["Conversión", "Acción que quieres que la persona haga: escribir, reservar, comprar."],
    ],
    theory: `Abrir una cuenta de Instagram no es hacer marketing, igual que comprar una olla no es cocinar. El marketing empieza antes: a quién le sirves, qué problema resuelves, cuánto vale y cómo llega. La parte digital agrega canales y, sobre todo, la posibilidad de medir.

## El recorrido

Imagina una panadería en el barrio Manga. Una persona:

- **Descubre**: ve una foto en el mapa al buscar "pan cerca".
- **Considera**: lee reseñas, mira precios y horario.
- **Compra**: escribe por WhatsApp o pasa por el local.
- **Vuelve**: recibe un aviso cuando sale el pan de queso.
- **Recomienda**: lo cuenta en el grupo del edificio.

En cada paso se pierde gente. Si mil personas te ven, cincuenta preguntan y cinco compran, publicar más no es necesariamente la solución. Quizá las cincuenta no recibieron respuesta a tiempo. Encontrar dónde se rompe el camino es el trabajo central del marketing.

## Tres clases de canales

- **Propios**: sitio web, lista de correo, vitrina. Los controlas.
- **Ganados**: reseñas, recomendaciones, notas de prensa. Los mereces.
- **Pagados**: anuncios. Los alquilas; al dejar de pagar, desaparecen.

Las redes son un caso intermedio: la cuenta es tuya, pero la plataforma decide a quién le muestra lo que publicas. Construir solo sobre redes es edificar en terreno prestado.

## Lo que no es

No es engañar ni presionar. Una promesa falsa trae una venta y diez reseñas malas. En Colombia, el Estatuto del Consumidor, Ley 1480 de 2011, exige que la información sea veraz y que las promociones se cumplan.

Durante el curso trabajarás con un solo negocio local. Al final tendrás un plan de un mes que podrías ejecutar.`,
    example: `Panadería La Masa (ejemplo inventado), un mes

Etapa       Personas   Pasa a la siguiente
La ven      1.000
Preguntan      50      5 de cada 100
Compran         5      10 de cada 100 que preguntan
Vuelven         4      80 de cada 100 que compran

¿Dónde se rompe?
  Quien compra, vuelve: el producto es bueno.
  De 50 que preguntan solo compran 5: respondían al día siguiente.
Primera mejora: contestar en menos de 15 minutos, no publicar más.`,
    exampleLanguage: "text",
    slidesTitle: "Qué es el marketing digital",
    slides: [
      {
        title: 'Marketing no es "publicar"',
        diagram: {
          kind: "flujo",
          steps: ["A quién sirvo", "Qué resuelvo", "Cuánto vale", "Cómo lo cuento", "Cómo mejoro"],
        },
      },
      {
        title: "El camino de un cliente",
        diagram: {
          kind: "flujo",
          steps: ["Descubre", "Considera", "Compra", "Vuelve", "Recomienda"],
        },
      },
      {
        title: "En cada paso se pierde gente",
        diagram: {
          kind: "barras",
          items: [
            { label: "La ven", value: 1000 },
            { label: "Preguntan", value: 50 },
            { label: "Compran", value: 5 },
            { label: "Vuelven", value: 4 },
          ],
          unit: "personas",
        },
        note: "Quien compra, vuelve. El problema está entre preguntar y comprar.",
      },
      {
        title: "¿Más publicaciones?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Reacción", items: ["Publicar todos los días"] },
            { title: "Diagnóstico", items: ["Contestar en 15 minutos en vez de un día"] },
          ],
        },
      },
      {
        title: "Tres clases de canales",
        diagram: {
          kind: "tabla",
          headers: ["Clase", "Ejemplo", "Límite"],
          rows: [
            ["Propio", "Sitio, lista de correo", "Hay que construirlo"],
            ["Ganado", "Reseñas", "No lo controlas"],
            ["Pagado", "Anuncios", "Termina cuando dejas de pagar"],
          ],
        },
      },
      {
        title: "Redes: terreno prestado",
        points: ["La cuenta es tuya; el alcance, no.", "Lleva a la gente a un canal propio."],
      },
      {
        title: "Decir la verdad también vende",
        points: [
          "Una promesa falsa: una venta y diez malas reseñas.",
          "Ley 1480 de 2011: información veraz y promociones que se cumplen.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Piensa en el recorrido completo.",
          "Mejora primero el paso donde más se pierde.",
          "Un negocio local para todo el curso.",
        ],
      },
    ],
    activity: {
      title: "Elige y diagnostica un negocio",
      instructions: `Escoge un negocio pequeño real: tuyo, de un familiar o de tu barrio, con permiso para analizarlo. Entrega una página con:

- Qué vende, dónde y a quién.
- Cómo pasa hoy un cliente por las cinco etapas.
- Canales propios, ganados y pagados que usa.
- El punto donde crees que pierde más personas y la evidencia que tienes.

Haz la prueba como cliente: busca el negocio en internet y escríbele una pregunta. Anota cuánto tarda y qué falta. Marca con "supuesto" todo lo que aún no hayas comprobado.`,
    },
    questions: [
      opcion(
        "De mil personas que ven un negocio, 200 preguntan y 2 compran. ¿Dónde miras primero?",
        "En qué pasa entre la pregunta y la compra",
        ["En conseguir más vistas", "En cambiar el logo", "En abrir otra red social"],
        "Ya hay interés. La mayor pérdida está después de la pregunta.",
      ),
      opcion(
        "¿Cuál es un canal propio?",
        "La lista de correos de clientes",
        ["Un anuncio en una red", "Una reseña", "Una nota en el periódico"],
        "Puedes usarla sin depender de lo que decida una plataforma.",
      ),
      opcion(
        "¿Qué es una conversión?",
        "La acción que quieres que haga la persona",
        ["Cambiar de moneda", 'Cualquier "me gusta"', "El número de publicaciones"],
        "Puede ser reservar, escribir, comprar o inscribirse, según tu objetivo.",
      ),
      opcion(
        "¿Qué pasa con un canal pagado cuando dejas de invertir?",
        "Deja de traer personas",
        ["Sigue igual para siempre", "Se vuelve propio", "Se convierte en reseñas"],
        "Por eso conviene que ayude a construir algo propio.",
      ),
      vf(
        "Hacer marketing digital es lo mismo que publicar en redes todos los días.",
        false,
        "Publicar es una táctica. Antes están el público, la propuesta y el recorrido.",
      ),
    ],
    resources: [["SIC: protección del consumidor en Colombia", "https://www.sic.gov.co"]],
  }),

  "Público objetivo y buyer persona": clase({
    description:
      'Dejas de hablarle a "todo el mundo" y describes a un cliente a partir de conversaciones reales.',
    objectives: [
      "Delimitar un público por situación y necesidad",
      "Preguntar sin inducir respuestas",
      "Construir una buyer persona con evidencia",
    ],
    topics: ["Segmentar", "Entrevistar", "Buyer persona", "Trabajo por hacer"],
    concepts: [
      ["Público objetivo", "Grupo de personas con una necesidad parecida al que decides atender."],
      ["Buyer persona", "Retrato de un cliente típico, basado en datos, que orienta decisiones."],
      ["Segmentar", "Dividir un mercado en grupos que compran por razones distintas."],
      ["Objeción", "Razón por la que alguien interesado todavía no compra."],
    ],
    theory: `"Mi producto es para todos" termina en mensajes que no le hablan a nadie. Elegir un público no significa prohibir la entrada a los demás; significa decidir para quién escribes.

## Más que edad y ciudad

"Mujeres de 25 a 45 años en Cartagena" incluye a una estudiante, una médica de turno nocturno y una abuela joven. No compran por lo mismo. Funciona mejor describir la **situación**: "personas que salen del trabajo después de las seis y no alcanzan a cocinar".

Una frase útil: "cuando ___, quiero ___, para ___". Cuando salgo tarde, quiero comida lista en veinte minutos, para cenar con mis hijos. Eso ya sugiere horario, producto y mensaje.

## Pregunta por el pasado

Si preguntas "¿comprarías esto?", casi todos dirán que sí por amabilidad. Pregunta por lo que ya ocurrió:

- "Cuéntame la última vez que pediste comida entre semana."
- "¿Qué otras opciones miraste?"
- "¿Qué estuvo a punto de hacer que no pidieras?"

Cinco conversaciones suelen mostrar patrones para empezar. Anota sus palabras exactas: serán tus mejores textos. También puedes leer reseñas de negocios parecidos.

## El retrato

Una buyer persona cabe en media página: situación, qué intenta lograr, qué le preocupa, dónde busca, cómo decide y una frase real. Sin evidencia es un personaje de novela. Marca qué viene de conversaciones y qué es suposición.

El color favorito o el signo zodiacal sobran, salvo que cambien alguna decisión.

Si guardas nombres, teléfonos u otros datos, pide autorización y explica para qué los usarás. La Ley 1581 de 2012 lo exige. Para el retrato no necesitas identificar a nadie.`,
    example: `PERSONA: "Llego tarde" (basada en 6 conversaciones)

Situación      Sale del trabajo a las 6:30 p. m., tiene dos hijos
Quiere         Cena lista en 20 minutos
Le preocupa    Que llegue fría o que no sepa cuánto cuesta el envío
Busca en       Grupos de WhatsApp del conjunto y el mapa
Decide por     Tiempo de entrega y recomendación de vecinos
Frase real     "Si no me dicen cuánto demora, pido en otro lado"

Supuesto por comprobar: pagaría un poco más por porción infantil

Decisión: publicar tiempo y costo de envío antes que el menú.`,
    exampleLanguage: "text",
    slidesTitle: "Público objetivo y buyer persona",
    slides: [
      {
        title: '"Para todos" no le habla a nadie',
        points: ["Elegir un público no excluye a los demás.", "Decide para quién escribes."],
      },
      {
        title: "La misma edad, tres mundos",
        diagram: {
          kind: "tabla",
          headers: ["Mujeres de 25 a 45 en Cartagena", "Compra porque"],
          rows: [
            ["Estudiante", "Es barato"],
            ["Médica de turno", "Está abierto a las 2 a. m."],
            ["Mamá que sale a las 6:30", "Llega en 20 minutos"],
          ],
        },
      },
      {
        title: "Describe la situación",
        diagram: {
          kind: "flujo",
          steps: ["Cuando salgo tarde", "quiero comida en 20 minutos", "para cenar con mis hijos"],
        },
      },
      {
        title: "Pregunta por lo que pasó",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Respuesta amable", items: ["¿Comprarías esto?", "¿Te gusta mi idea?"] },
            { title: "Respuesta útil", items: ["Cuéntame la última vez", "¿Qué casi te detiene?"] },
          ],
        },
      },
      {
        title: "Un retrato que decide",
        diagram: {
          kind: "tabla",
          headers: ["Dato", "Decisión"],
          rows: [
            ['"Si no me dicen cuánto demora…"', "Publicar tiempo y costo de envío"],
            ["Pregunta a los vecinos", "Pedir recomendaciones en el conjunto"],
            ["Color favorito", "Ninguna: se elimina"],
          ],
        },
      },
      {
        title: "Hecho o supuesto",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Evidencia", items: ["5 de 6 preguntaron por el envío"] },
            { title: "Supuesto", items: ["Pagaría más por porción infantil"] },
          ],
        },
        note: "Márcalos distinto. Los supuestos se comprueban.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Situación antes que edad.",
          "Conversaciones antes que imaginación.",
          "Pide autorización para guardar datos.",
        ],
      },
    ],
    activity: {
      title: "Cinco conversaciones",
      instructions: `Habla con cinco clientes o personas que compren algo parecido. Explica para qué es y pide permiso para tomar notas.

- Prepara cuatro preguntas sobre experiencias pasadas.
- Escribe tres frases textuales, sin nombres.
- Señala dos patrones que se repiten y algo que te sorprendió.
- Completa la frase cuando, quiero, para.
- Construye la buyer persona de tu negocio, separando evidencia y supuestos.

Cierra con dos decisiones concretas que cambiarías después de escucharlos.`,
    },
    questions: [
      opcion(
        "¿Qué descripción de público ayuda más a decidir?",
        "Personas que salen tarde del trabajo y no alcanzan a cocinar",
        ["Mujeres de 25 a 45 años", "Todo el que tenga hambre", "Usuarios de internet"],
        "Explica una situación y una necesidad.",
      ),
      opcion(
        "¿Qué pregunta da información más confiable?",
        "¿Qué hiciste la última vez que necesitaste esto?",
        ["¿Comprarías mi producto?", "¿Verdad que es buena idea?", "¿Te parece caro?"],
        "Lo que hicieron predice mejor que lo que dicen que harían.",
      ),
      opcion(
        "¿Qué hace útil a una buyer persona?",
        "Que se base en evidencia y cambie decisiones",
        ["Que tenga una foto bonita", "Que incluya su signo", "Que sea muy larga"],
        "Si un dato no cambia nada, sobra.",
      ),
      opcion(
        "Vas a guardar los teléfonos de tus entrevistados. ¿Qué necesitas?",
        "Su autorización y decirles para qué los usarás",
        ["Nada, porque son pocos", "Solo su nombre", "Publicarlos"],
        "Así lo pide la Ley 1581 de 2012 sobre datos personales.",
      ),
      vf(
        "Elegir un público objetivo significa negarse a venderles a los demás.",
        false,
        "Orienta el mensaje y los recursos, no la puerta del local.",
      ),
    ],
    resources: [
      [
        "Función Pública: Ley 1581 de 2012, protección de datos personales",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",
      ],
    ],
  }),

  "Propuesta de valor": clase({
    description:
      "Escribes en una frase por qué alguien debería elegirte, y la respaldas con pruebas.",
    objectives: [
      "Diferenciar característica y beneficio",
      "Comparar alternativas desde la mirada del cliente",
      "Redactar una propuesta concreta y comprobable",
    ],
    topics: ["Característica y beneficio", "Alternativas", "Redacción", "Pruebas"],
    concepts: [
      [
        "Propuesta de valor",
        "Razón principal por la que un cliente te elige frente a sus otras opciones.",
      ],
      ["Característica", "Lo que el producto es o tiene."],
      ["Beneficio", "Lo que la persona consigue gracias a esa característica."],
      ["Prueba", "Evidencia de una promesa: dato, garantía, reseña, demostración."],
    ],
    theory: `"Calidad, servicio y buen precio". Lo dicen la panadería, el taller y la notaría. Haz la prueba: si tu competencia puede firmar tu frase sin cambiar nada, no es una propuesta de valor.

## De característica a beneficio

Horno de leña es una característica. "Pan con corteza crujiente que aguanta hasta la noche" es lo que gana el cliente. Para pasar de una a otra, pregunta "¿y eso para qué le sirve?" hasta llegar a algo que la persona diría con sus palabras.

## Tu competencia real

No es solo el negocio de enfrente. Si vendes almuerzos, compites con la olla de la casa, con el mecato y con saltarse la comida. Haz una tabla con las opciones y los criterios que tu cliente mencionó. Busca un punto importante para él donde seas claramente mejor.

No necesitas ganar en todo. Quien entrega en veinte minutos puede no ser el más barato. Intentar ser el más rápido, el más barato y el más exclusivo confunde y sale caro.

## Una fórmula para empezar

**Para [público] que [situación], ofrecemos [qué] que [beneficio principal], porque [prueba].**

"Para familias de Manga que llegan tarde, preparamos cenas que llegan calientes en 20 minutos. Si demoramos más, el envío es gratis".

Después quita palabras hasta que suene como hablas. Evita "líder", "soluciones integrales" e "innovador".

## Promete lo que puedes cumplir

La prueba da fuerza: tiempo medio registrado, garantía, reseñas reales, fotos propias. Una reseña inventada es engaño. Y si ofreces garantía, escribe las condiciones donde se vean.

Comprueba tu frase: muéstrasela cinco segundos a alguien y pregúntale qué vendes, para quién y por qué elegirte.`,
    example: `Criterios del cliente    La Masa    Supermercado   Cocinar en casa
Tiempo                   20 min     50 min         60 min
Precio de cena para 4    48.000     40.000         28.000
Llega caliente           Sí         No             Sí
Esfuerzo                 Bajo       Medio          Alto

Punto fuerte: caliente, rápido y sin esfuerzo. No el precio.

Antes:   Calidad, servicio y buen precio.
Después: Cena caliente en Manga en 20 minutos.
         Si demoramos más, el envío va por nuestra cuenta.`,
    exampleLanguage: "text",
    slidesTitle: "Propuesta de valor",
    slides: [
      {
        title: "La prueba de la firma",
        points: ['"Calidad, servicio y buen precio".', "¿Tu competencia podría firmarla?"],
        note: "Entonces no dice por qué elegirte.",
      },
      {
        title: "¿Y eso para qué le sirve?",
        diagram: {
          kind: "flujo",
          steps: [
            "Horno de leña",
            "Corteza crujiente",
            "Aguanta hasta la noche",
            "No hay que volver a comprar",
          ],
        },
      },
      {
        title: "Compites con más de lo que crees",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Parecidos", items: ["Otra cafetería"] },
            { title: "Distintos", items: ["Supermercado", "Cocinar", "No comer"] },
          ],
        },
      },
      {
        title: "Elige dónde ganar",
        diagram: {
          kind: "tabla",
          headers: ["Criterio", "La Masa", "Supermercado", "Casa"],
          rows: [
            ["Tiempo", "20 min", "50 min", "60 min"],
            ["Precio para 4", "48.000", "40.000", "28.000"],
            ["Llega caliente", "Sí", "No", "Sí"],
          ],
        },
        note: "Gana en rapidez con comida caliente. No en precio.",
      },
      {
        title: "La fórmula",
        points: ["Para quién.", "Qué situación.", "Qué consigue.", "Por qué creerte."],
      },
      {
        title: "Sin palabras infladas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Antes", items: ["Soluciones gastronómicas innovadoras"] },
            { title: "Después", items: ["Cena caliente en Manga en 20 minutos"] },
          ],
        },
      },
      {
        title: "Una promesa con respaldo",
        diagram: {
          kind: "tabla",
          headers: ["Promesa", "Prueba"],
          rows: [
            ["20 minutos", "Registro de entregas"],
            ["Llega caliente", "Envío gratis si no"],
            ["Les gusta", "Reseñas reales"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un beneficio principal.",
          "Una diferencia que le importe al cliente.",
          "Una prueba que puedas mostrar.",
        ],
      },
    ],
    activity: {
      title: "Tu frase en cinco segundos",
      instructions: `Con el negocio elegido:

- Convierte cinco características en beneficios usando "¿y eso para qué sirve?".
- Compara tu negocio con tres alternativas, una de ellas de otro tipo, en cuatro criterios que hayan mencionado tus entrevistados.
- Escribe tres versiones de la propuesta de valor.
- Muestra cada una durante cinco segundos a tres personas y pregunta qué vende, para quién y por qué elegirlo.

Entrega la versión ganadora, la prueba que la respalda y una promesa que decidiste no hacer porque no podrías cumplirla.`,
    },
    questions: [
      opcion(
        "¿Cuál es un beneficio?",
        "Cenas con tus hijos aunque salgas tarde",
        ["Horno de leña", "Cuatro empleados", "Bolsa de papel"],
        "Expresa lo que la persona consigue.",
      ),
      opcion(
        "¿Cómo reconoces una propuesta débil?",
        "La competencia puede decir exactamente lo mismo",
        ["Es corta", "Menciona un barrio", "Incluye una garantía"],
        "Si sirve para cualquiera, no ayuda a elegir.",
      ),
      opcion(
        "Vendes almuerzos. ¿Cuál es también una alternativa del cliente?",
        "Llevar comida de la casa",
        ["La papelería", "El banco", "Ninguna, si no hay otro restaurante"],
        "Compites con todas las formas de resolver el hambre.",
      ),
      opcion(
        "Tu negocio es el más rápido, pero no el más barato. ¿Qué comunicas?",
        "La rapidez, a quienes la valoran",
        [
          "Que también eres el más barato",
          "Nada sobre el tiempo",
          "Todas las características por igual",
        ],
        "Una ventaja clara y cierta es mejor que tres discutibles.",
      ),
      vf(
        "Está bien escribir reseñas inventadas mientras llegan las primeras reales.",
        false,
        "Es engañar al consumidor. Pide opiniones a tus primeros clientes.",
      ),
    ],
    resources: [
      ["SENA: cursos gratuitos de emprendimiento y mercadeo", "https://betowa.sena.edu.co"],
    ],
  }),

  "Sitio web y SEO básico": clase({
    description:
      "Logras que te encuentren cuando alguien busca lo que ofreces, empezando por el mapa y una página clara.",
    objectives: [
      "Explicar cómo un buscador encuentra y ordena páginas",
      "Completar un perfil de negocio en el mapa",
      "Redactar título y descripción de una página",
      "Escoger búsquedas según la intención",
    ],
    topics: ["Rastrear, indexar, ordenar", "Búsqueda local", "Intención", "Título y contenido"],
    concepts: [
      ["SEO", "Trabajo para que una página aparezca en los resultados gratuitos de un buscador."],
      ["Intención de búsqueda", "Lo que la persona quiere lograr con lo que escribe."],
      [
        "Perfil de Negocio de Google",
        "Ficha gratuita que muestra un negocio en el buscador y en el mapa.",
      ],
      ["Indexar", "Guardar una página en el catálogo del buscador para poder mostrarla."],
    ],
    theory: `Quien busca "cerrajero cerca abierto ahora" no está paseando: tiene un problema y va a pagar por resolverlo. Aparecer ahí vale más que mil vistas de curiosos.

## Cómo funciona

El buscador **rastrea** páginas siguiendo enlaces, las **indexa** en su catálogo y, cuando alguien busca, las **ordena** por utilidad. Nadie puede garantizarte el primer lugar. Desconfía de quien lo ofrezca.

## Empieza por el mapa

Para un negocio local, el Perfil de Negocio de Google es gratis y suele dar resultados antes que un sitio. Complétalo: categoría exacta, dirección o zona de atención, horario real, teléfono, fotos propias y servicios. Actualiza los festivos.

Pide reseñas a clientes satisfechos y responde todas, también las malas, con calma y una solución. No ofrezcas descuentos a cambio de reseñas: va contra las reglas de Google.

## Una página que responda

Cada página atiende una intención. "Cómo quitar una mancha de café" busca aprender; "lavandería a domicilio Cartagena" busca contratar. No las mezcles.

Para la de contratar, incluye arriba qué haces, dónde, cuánto cuesta desde y un botón para escribir. Debajo, fotos, preguntas frecuentes y reseñas. Que cargue rápido y se lea bien en un celular.

## Lo que ve el buscador

- **Título**: "Lavandería a domicilio en Cartagena | Burbuja". Lo importante primero.
- **Descripción**: una o dos frases que inviten a entrar.
- **Encabezados** con las palabras que usa la gente, no las del gremio.
- **Texto alternativo** en las imágenes.

Repetir "lavandería Cartagena" veinte veces no ayuda; molesta. Escribe para la persona. Google Search Console, también gratis, muestra con qué búsquedas llegan.

El SEO tarda semanas o meses. Por eso se empieza pronto.`,
    example: `<title>Lavandería a domicilio en Cartagena | Burbuja</title>
<meta
  name="description"
  content="Recogemos tu ropa en Manga, Pie de la Popa y Getsemaní y la entregamos en 24 horas. Desde $18.000."
/>

<h1>Lavandería a domicilio en Cartagena</h1>
<p>Recogemos y entregamos en 24 horas. Desde $18.000.</p>
<a href="https://wa.me/570000000000">Pedir recogida por WhatsApp</a>

<h2>Barrios donde recogemos</h2>
<h2>Precios</h2>
<h2>Preguntas frecuentes</h2>`,
    exampleLanguage: "html",
    slidesTitle: "Sitio web y SEO básico",
    slides: [
      {
        title: "Una búsqueda es una necesidad",
        points: ['"cerrajero cerca abierto ahora"'],
        note: "Esa persona ya decidió pagar. Solo falta a quién.",
      },
      {
        title: "Tres pasos del buscador",
        diagram: {
          kind: "flujo",
          steps: ["Rastrea enlaces", "Indexa páginas", "Ordena por utilidad"],
        },
        note: "Nadie puede garantizar el primer lugar.",
      },
      {
        title: "Primero, el mapa",
        diagram: {
          kind: "tabla",
          headers: ["Completa", "Por qué"],
          rows: [
            ["Categoría exacta", "Decide en qué búsquedas apareces"],
            ["Horario y festivos", "Evita un viaje perdido"],
            ["Fotos propias", "Muestran que existes"],
            ["Reseñas respondidas", "Dan confianza"],
          ],
        },
      },
      {
        title: "¿Qué quiere lograr?",
        diagram: {
          kind: "tabla",
          headers: ["Búsqueda", "Intención", "Página"],
          rows: [
            ["cómo quitar mancha de café", "Aprender", "Artículo"],
            ["lavandería a domicilio Cartagena", "Contratar", "Servicio"],
            ["Burbuja teléfono", "Encontrarte", "Contacto"],
          ],
        },
      },
      {
        title: "Título y descripción",
        code: {
          language: "html",
          source: `<title>Lavandería a domicilio en Cartagena | Burbuja</title>
<meta name="description"
  content="Recogemos y entregamos en 24 horas." />`,
        },
      },
      {
        title: "Arriba de la página",
        diagram: {
          kind: "flujo",
          steps: ["Qué haces", "Dónde", "Desde cuánto", "Botón para escribir"],
        },
      },
      {
        title: "Lo que ya no funciona",
        points: [
          "Repetir la misma palabra veinte veces.",
          "Comprar reseñas.",
          "Copiar textos de otro sitio.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Mapa primero si eres local.",
          "Una intención por página.",
          "Paciencia: semanas o meses.",
        ],
      },
    ],
    activity: {
      title: "Que encuentren tu negocio",
      instructions: `Para el negocio elegido:

- Escribe diez búsquedas que haría un cliente y clasifícalas por intención.
- Búscalas en una ventana privada y anota quién aparece y qué ofrece.
- Revisa su ficha del mapa con una lista de categoría, horario, fotos, servicios y reseñas. Si el negocio no es tuyo, propón los cambios sin publicarlos.
- Redacta título, descripción y la parte superior de la página principal.
- Escribe la respuesta a una reseña negativa.

Entrega capturas y tres mejoras en orden de prioridad.`,
    },
    questions: [
      opcion(
        '¿Qué intención tiene "plomero urgente en Manga"?',
        "Contratar pronto",
        ["Aprender un oficio", "Leer noticias", "Ver videos"],
        "La página debe mostrar teléfono, zona y tiempo de llegada.",
      ),
      opcion(
        "¿Qué hace primero un negocio de barrio con poco presupuesto?",
        "Completar su perfil gratuito en el mapa",
        [
          "Comprar mil reseñas",
          "Hacer una página en cinco idiomas",
          'Pagar por el "primer lugar garantizado"',
        ],
        "Es gratis y atiende búsquedas cercanas.",
      ),
      opcion(
        "¿Cuál es el mejor título de página?",
        "Lavandería a domicilio en Cartagena | Burbuja",
        [
          "Inicio",
          "Bienvenidos a nuestra página web oficial",
          "lavandería lavandería lavandería barata",
        ],
        "Dice qué, dónde y quién con naturalidad.",
      ),
      opcion(
        "Recibes una reseña negativa justa. ¿Qué haces?",
        "Respondo con calma y ofrezco una solución",
        ["La ignoro", "Publico cinco positivas falsas", "Discuto con el cliente"],
        "Tu respuesta la leerán muchos futuros clientes.",
      ),
      vf(
        "Los resultados del SEO suelen tardar semanas o meses.",
        true,
        "El buscador necesita encontrar, indexar y evaluar tu contenido.",
      ),
    ],
    resources: [
      [
        "Google: guía de SEO para principiantes",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es",
      ],
      [
        "Perfil de Negocio de Google",
        "https://business.google.com/es-all/business-profile/?hl=es-419",
      ],
    ],
  }),

  "Redes sociales y contenido": clase({
    description:
      "Eliges una red por razones de negocio y planeas contenido que acerque a la compra sin publicar por publicar.",
    objectives: [
      "Escoger canal según público, producto y capacidad",
      "Relacionar cada contenido con una etapa del recorrido",
      "Atender mensajes y comentarios como parte de la venta",
    ],
    topics: ["Elegir red", "Contenido por etapa", "Conversación", "Ritmo sostenible"],
    concepts: [
      ["Alcance orgánico", "Personas que ven tu contenido sin que pagues."],
      ["Contenido de valor", "El que ayuda, enseña o entretiene por sí mismo."],
      ["Prueba social", "Muestras de que otras personas ya confiaron en ti."],
      ["Llamado a la acción (CTA)", "Instrucción clara de qué hacer después."],
    ],
    theory: `Estar en todas las redes con una persona atendiendo es estar mal en todas. Elige una, dos como máximo, y hazlo bien durante tres meses.

## Cómo elegir

Tres preguntas:

- **¿Dónde está tu público cuando piensa en esto?** Lo sabes por tus entrevistas.
- **¿Tu producto se entiende mejor en foto, video o texto?** Un postre se ve; una asesoría contable se explica.
- **¿Qué puedes producir cada semana?** Si odias grabarte, no bases el plan en video.

WhatsApp Business merece mención aparte. En Colombia muchas ventas pequeñas se cierran allí: catálogo, etiquetas y respuestas rápidas son gratuitas.

## Un contenido, una tarea

- **Descubrir**: algo útil o curioso que se comparta. "Tres panes que aguantan una semana".
- **Considerar**: resuelve dudas. Precios, proceso, comparaciones.
- **Comprar**: oferta clara con pasos.
- **Volver y recomendar**: usos, clientes, agradecimientos.

Si todo es "compra ya", la gente deja de mirar. Si nada invita a comprar, tendrás aplausos y caja vacía. Revisa tu mezcla.

Cada pieza termina con una sola acción: "Escribe CENA y te mando el menú". Tres opciones equivalen a ninguna.

## La conversación vende

Un comentario sin respuesta es un cliente en la puerta al que nadie saluda. Define un horario de atención y publícalo. Nunca respondas "precio por interno": quien pregunta el precio en público no es el único que quiere saberlo.

Pide permiso para publicar la foto de un cliente, y no muestres niños sin autorización de sus responsables. Si alguien recibe pago o producto por hablar de ti, debe decirlo.

El curso "Contenido para redes" profundiza en piezas y calendarios. Aquí basta con decidir para qué usarás la red.`,
    example: `La Masa: una semana en Instagram y WhatsApp

Lunes      Descubrir   Video: por qué el pan se endurece
Miércoles  Considerar  Carrusel: menú de cenas, precios y tiempos
Jueves     Comprar     Historia: "Hoy hay pan de queso. Escribe QUESO"
Sábado     Recomendar  Foto de una familia clienta, con permiso

Atención: lunes a sábado, 7 a. m. a 7 p. m.
Respuesta objetivo: menos de 15 minutos
Medida de la semana: conversaciones iniciadas por WhatsApp`,
    exampleLanguage: "text",
    slidesTitle: "Redes sociales y contenido",
    slides: [
      {
        title: "Una red bien atendida",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Cinco redes", items: ["Una publicación al mes en cada una"] },
            { title: "Una red", items: ["Constancia", "Respuestas rápidas"] },
          ],
        },
      },
      {
        title: "Tres preguntas para elegir",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Dónde está mi público?",
            "¿Se ve, se explica o se escucha?",
            "¿Qué puedo producir cada semana?",
          ],
        },
      },
      {
        title: "Cada pieza tiene un trabajo",
        diagram: {
          kind: "tabla",
          headers: ["Etapa", "Ejemplo"],
          rows: [
            ["Descubrir", "Por qué el pan se endurece"],
            ["Considerar", "Menú, precios y tiempos"],
            ["Comprar", '"Escribe QUESO"'],
            ["Recomendar", "Cliente con permiso"],
          ],
        },
      },
      {
        title: "Mezcla con sentido",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solo ventas", items: ["Dejan de mirar"] },
            { title: "Solo entretener", items: ["Aplausos, caja vacía"] },
            { title: "Mezcla", items: ["Interés y compra"] },
          ],
        },
      },
      {
        title: "Una sola acción",
        points: ['"Escribe CENA y te mando el menú."'],
        note: "Comenta, comparte, visita, sigue y etiqueta: nadie hace nada.",
      },
      {
        title: '"Precio por interno"',
        points: [
          "Quien pregunta no es el único interesado.",
          "Responde en público y ofrece ayuda por mensaje.",
        ],
      },
      {
        title: "Con permiso",
        points: [
          "Fotos de clientes: autorización.",
          "Niños: autorización de sus responsables.",
          "Publicidad pagada: se dice.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Elige por público y capacidad.",
          "Un objetivo por pieza.",
          "Contestar también es marketing.",
        ],
      },
    ],
    activity: {
      title: "Una semana con propósito",
      instructions: `Trabaja con el negocio que vienes usando en el curso.

- Elige una red y justifica la decisión con las tres preguntas. Descarta otra y explica por qué.
- Planea cuatro piezas para una semana: etapa, idea, formato, texto principal y acción.
- Escribe el texto completo de dos de ellas.
- Prepara cinco respuestas para WhatsApp: precio, horario, envío, reclamo y "lo voy a pensar". Deben sonar como una persona, no como un contestador.
- Indica cuánto tiempo semanal exige tu plan y quién lo hará.`,
    },
    questions: [
      opcion(
        "Una persona atiende sola un negocio pequeño. ¿Qué estrategia es más realista?",
        "Una red, con constancia y buenas respuestas",
        ["Cinco redes desde el primer día", "Publicar cada hora", "Ninguna presencia"],
        "La constancia depende de la capacidad real.",
      ),
      opcion(
        "¿Qué contenido ayuda en la etapa de considerar?",
        "Una comparación de opciones con precios",
        ["Un meme sin relación", "Una frase motivadora", "El logo girando"],
        "Resuelve dudas de quien ya está interesado.",
      ),
      opcion(
        "¿Cuál es el mejor llamado a la acción?",
        "Escribe CENA y te enviamos el menú",
        ["Comenta, comparte, síguenos y visita la página", "Hola", "Compra, compra, compra"],
        "Es uno solo, fácil y dice qué ocurre después.",
      ),
      opcion(
        "Alguien pregunta el precio en un comentario. ¿Qué haces?",
        "Lo respondo allí y ofrezco más ayuda por mensaje",
        ['Escribo "interno"', "Borro el comentario", "Espero al lunes"],
        "Muchas personas leen esa respuesta sin preguntar.",
      ),
      vf(
        "Si un cliente compró, puedes publicar su foto sin preguntarle.",
        false,
        "Necesitas su autorización, y la de los responsables si es menor.",
      ),
    ],
    resources: [
      ["WhatsApp Business: herramientas para pequeñas empresas", "https://business.whatsapp.com"],
      ["SIC: guía de buenas prácticas en publicidad con influenciadores", "https://www.sic.gov.co"],
    ],
  }),

  "Correo electrónico": clase({
    description:
      "Construyes una lista propia con permiso y escribes correos que la gente quiere abrir.",
    objectives: [
      "Conseguir suscriptores con consentimiento",
      "Escribir asunto, cuerpo y acción",
      "Planear una secuencia de bienvenida",
      "Leer aperturas, clics y bajas con criterio",
    ],
    topics: ["Lista con permiso", "Anatomía de un correo", "Automatizar la bienvenida", "Métricas"],
    concepts: [
      ["Lista de suscriptores", "Personas que aceptaron recibir tus mensajes."],
      [
        "Segmento de una lista",
        "Parte de los suscriptores con algo en común, como haber comprado este mes.",
      ],
      ["Tasa de clics", "Porcentaje de correos entregados en los que alguien hizo clic."],
      ["Darse de baja", "Dejar de recibir correos. Debe ser fácil e inmediato."],
    ],
    theory: `Si mañana desaparece tu red social, ¿cómo avisas a tus clientes? La lista de correo es tuya: puedes llevártela a otra herramienta y nadie decide a quién se la muestras.

## Permiso

Comprar bases de datos es mala idea y puede ser ilegal. No te conocen, marcan tu correo como no deseado y perjudican tu dirección. En Colombia, la Ley 1581 de 2012 exige autorización previa e informada.

Consíguela con un motivo: "Recibe cada viernes el pan de la semana y un cupón de bienvenida". Di qué enviarás y cada cuánto, y deja la casilla sin marcar.

## Un correo que se lee

- **Remitente**: una persona o negocio reconocible.
- **Asunto**: concreto y cierto. "El pan de queso vuelve el viernes" es mejor que "Boletín 14".
- **Cuerpo**: una idea. Párrafos cortos, legibles en el celular.
- **Acción**: un botón que diga qué pasa: "Reservar mi pan".
- **Pie**: quién eres y cómo darse de baja.

Un asunto engañoso, como "Re: tu pedido" cuando no hay pedido, consigue una apertura y pierde a la persona.

## La bienvenida

El primer correo suele ser el más leído, porque la persona acaba de interesarse. Automatiza tres: gracias y lo prometido; tu historia o el producto más querido, dos días después; una invitación a comprar, al quinto día. Así trabajas una vez.

## Medir

La tasa de apertura es aproximada: algunas aplicaciones de correo cargan las imágenes solas y cuentan aperturas que no ocurrieron. Fíjate en los clics y en las ventas. Si suben las bajas, quizá escribes demasiado o prometiste otra cosa.

Muchas herramientas tienen planes gratuitos con límites. Compara el número de contactos y si permiten automatizar. Usa siempre copia oculta o una de estas herramientas: poner cien correos a la vista revela datos de tus clientes.`,
    example: `De:      Rosa, de La Masa
Asunto:  El pan de queso vuelve el viernes
Vista previa: Salen 40. Puedes apartar el tuyo hoy.

Hola, Camila:

El viernes a las 4 p. m. salen 40 panes de queso.
El mes pasado se acabaron en una hora, así que esta
vez puedes apartar el tuyo.

        [ Reservar mi pan ]

Nos vemos el viernes,
Rosa

La Masa, Manga, Cartagena. Recibes esto porque te
suscribiste en el local. Darse de baja.`,
    exampleLanguage: "text",
    slidesTitle: "Correo electrónico",
    slides: [
      {
        title: "Un canal que es tuyo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Red social", items: ["La plataforma decide a quién llega"] },
            { title: "Lista de correo", items: ["Llega a quien te dio permiso"] },
          ],
        },
      },
      {
        title: "Con permiso o nada",
        diagram: {
          kind: "tabla",
          headers: ["Forma", "Resultado"],
          rows: [
            ["Comprar una base", "Reclamos y correo no deseado"],
            ["Casilla ya marcada", "Nadie eligió"],
            ['"Cada viernes, el pan de la semana"', "Personas interesadas"],
          ],
        },
      },
      {
        title: "Anatomía de un correo",
        diagram: {
          kind: "flujo",
          steps: ["Remitente conocido", "Asunto concreto", "Una idea", "Un botón", "Darse de baja"],
        },
      },
      {
        title: "Asuntos",
        diagram: {
          kind: "tabla",
          headers: ["Débil", "Mejor"],
          rows: [
            ["Boletín 14", "El pan de queso vuelve el viernes"],
            ["¡¡¡OFERTA!!!", "2 panes por 9.000 hasta el sábado"],
            ["Re: tu pedido (falso)", "Nunca: es engaño"],
          ],
        },
      },
      {
        title: "Bienvenida automática",
        diagram: {
          kind: "flujo",
          steps: [
            "Día 0: gracias y cupón",
            "Día 2: el producto favorito",
            "Día 5: invitación a pedir",
          ],
        },
      },
      {
        title: "Qué mirar",
        diagram: {
          kind: "barras",
          items: [
            { label: "Entregados", value: 200 },
            { label: "Abiertos, aproximado", value: 90 },
            { label: "Clics", value: 24 },
            { label: "Reservas", value: 11 },
          ],
          unit: "personas",
        },
        note: "Las aperturas son aproximadas. Los clics y reservas orientan mejor.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pide permiso y cumple lo prometido.",
          "Un correo, una idea, un botón.",
          "Mide clics y ventas.",
        ],
      },
    ],
    activity: {
      title: "Secuencia de bienvenida",
      instructions: `Escribe para tu negocio:

- El texto del formulario: qué recibirán, cada cuánto y autorización de datos.
- Tres correos de bienvenida completos, con remitente, asunto, vista previa, cuerpo y botón.
- Dos asuntos alternativos para uno de ellos.

Envía el primero a tu propio correo y revísalo en el celular. Si quieres probar con otras personas, pide permiso antes.

Calcula sobre 200 correos entregados con 24 clics y 11 reservas: ¿qué porcentaje hizo clic y qué parte de ellos reservó? ¿Qué mejorarías primero?`,
    },
    questions: [
      opcion(
        "Te ofrecen comprar 5.000 correos. ¿Por qué lo rechazas?",
        "Porque no dieron autorización y dañaría tu reputación",
        [
          "Porque son pocos",
          "Porque el correo ya no existe",
          "Porque solo sirve para empresas grandes",
        ],
        "Además del problema legal, quienes no te conocen marcarán tus mensajes como no deseados.",
      ),
      opcion(
        "¿Con qué asunto abrirías el correo de la panadería?",
        "El pan de queso vuelve el viernes",
        ["Boletín 14", "Re: tu factura, sin que haya factura", "¡¡¡ÁBRELO YA!!!"],
        "Es concreto, cierto y da una razón para abrir.",
      ),
      opcion(
        "De 200 entregados, 24 hicieron clic. ¿Cuál es la tasa de clics?",
        "12 %",
        ["24 %", "8 %", "48 %"],
        "24 ÷ 200 × 100 = 12.",
      ),
      opcion(
        "¿Por qué se automatiza una bienvenida?",
        "Porque llega cuando la persona está más interesada, sin trabajo diario",
        ["Porque evita pedir permiso", "Porque sube los precios", "Porque reemplaza el producto"],
        "Se escribe una vez y funciona para cada nuevo suscriptor.",
      ),
      vf(
        "La tasa de apertura es un dato exacto.",
        false,
        "Algunas aplicaciones cargan imágenes solas y registran aperturas falsas.",
      ),
    ],
    resources: [
      [
        "Función Pública: Ley 1581 de 2012",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",
      ],
    ],
  }),

  "Publicidad paga: cómo funciona": clase({
    description:
      "Entiendes la subasta de anuncios, calculas cuánto puedes pagar por un cliente y diseñas una prueba pequeña.",
    objectives: [
      "Explicar cómo una subasta decide qué anuncio aparece",
      "Calcular costo por clic y por cliente",
      "Definir un tope antes de invertir",
      "Diseñar una prueba con una sola variable",
    ],
    topics: ["Subasta", "Buscar o interrumpir", "Números antes de pagar", "Prueba"],
    concepts: [
      ["CPC", "Costo por clic: gasto dividido por clics."],
      ["CPA", "Costo por adquisición: gasto dividido por clientes o acciones conseguidas."],
      ["Margen", "Lo que queda de una venta después de los costos de producirla."],
      ["Página de destino", "Página a la que llega quien toca el anuncio."],
    ],
    theory: `Un anuncio no arregla un negocio que no contesta. Acelera lo que ya hay: si tu página convence, trae más clientes; si no, trae más gente a irse. Por eso esta clase viene después de las otras.

## La subasta

Cada vez que hay un espacio, la plataforma compara a los anunciantes. No gana siempre quien más paga: también cuenta qué tan útil o interesante espera que sea el anuncio. Uno relevante puede aparecer pagando menos.

## Buscar o descubrir

En los **anuncios de búsqueda** apareces cuando alguien ya escribió "torta de cumpleaños Cartagena". Hay intención, pero poco volumen. En los de **redes** interrumpes a quien miraba otra cosa: hay mucho volumen y debes despertar el interés. Para urgencias, búsqueda. Para algo visual que nadie está buscando, redes.

## Los números antes que el anuncio

Vendes una torta en 80.000 y te cuesta 50.000. Tu margen es 30.000. Si pagas más de eso por cada cliente, pierdes dinero en esa venta. Decide tu tope, por ejemplo 15.000.

Ahora al revés: si cada clic cuesta 500 y compra 1 de cada 20, un cliente cuesta 10.000. Cabe. Si compra 1 de cada 100, cuesta 50.000 y no cabe. Mejorar la página puede valer más que bajar el costo del clic.

Si los clientes vuelven, el tope puede ser mayor, pero solo cuando tengas el dato, no la esperanza.

## Una prueba, no una apuesta

- Pon un tope de gasto total y una fecha de fin.
- Prueba **una** diferencia: dos imágenes con el mismo texto.
- Espera a tener datos suficientes; con seis clics no se concluye nada.
- Lleva a una página que cumpla lo que promete el anuncio.

Comprueba en la plataforma que no quedó activo. Y nunca prometas lo que no puedes cumplir: los anuncios también son información al consumidor.`,
    example: `Torta: precio 80.000, costo 50.000, margen 30.000
Tope que decido pagar por cliente: 15.000

Prueba: 7 días, máximo 100.000 en total

               Imagen A (torta)   Imagen B (cumpleaños)
Gasto          50.000             50.000
Clics          100                80
CPC            500                625
Ventas         3                  5
CPA            16.667             10.000

A tiene clics más baratos. B trae clientes más baratos y cumple
el tope. Son pocas ventas: repito B una semana antes de subir.`,
    exampleLanguage: "text",
    slidesTitle: "Publicidad paga: cómo funciona",
    slides: [
      {
        title: "Un anuncio acelera",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Si tu página convence", items: ["Más clientes"] },
            { title: "Si no convence", items: ["Más gente que se va"] },
          ],
        },
      },
      {
        title: "No gana solo quien más paga",
        diagram: {
          kind: "flujo",
          steps: [
            "Aparece un espacio",
            "Compiten los anuncios",
            "Cuenta la oferta y la relevancia",
            "Se muestra uno",
          ],
        },
      },
      {
        title: "Dos momentos",
        diagram: {
          kind: "tabla",
          headers: ["", "Búsqueda", "Redes"],
          rows: [
            ["La persona", "Ya lo busca", "Mira otra cosa"],
            ["Volumen", "Menor", "Mayor"],
            ["Sirve para", "Urgencias, necesidades claras", "Productos visuales"],
          ],
        },
      },
      {
        title: "¿Cuánto puedo pagar?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Precio", value: 80000 },
            { label: "Costo", value: 50000 },
            { label: "Margen", value: 30000 },
            { label: "Tope por cliente", value: 15000 },
          ],
          unit: "pesos",
        },
      },
      {
        title: "Del clic al cliente",
        code: {
          language: "text",
          source: `clic a 500, compra 1 de cada 20   →  10.000 por cliente
clic a 500, compra 1 de cada 100  →  50.000 por cliente`,
        },
        note: "Con el mismo costo por clic, una página mejor lo cambia todo.",
      },
      {
        title: "El clic barato puede engañar",
        diagram: {
          kind: "tabla",
          headers: ["", "Imagen A", "Imagen B"],
          rows: [
            ["CPC", "500", "625"],
            ["Ventas", "3", "5"],
            ["CPA", "16.667", "10.000"],
          ],
        },
      },
      {
        title: "Antes de activar",
        points: [
          "Tope total y fecha de fin.",
          "Una sola diferencia.",
          "Página que cumple la promesa.",
          "Alguien listo para responder.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Margen primero, anuncio después.",
          "Compara costo por cliente, no por clic.",
          "Prueba pequeño.",
        ],
      },
    ],
    activity: {
      title: "Diseña una prueba en papel",
      instructions: `No necesitas gastar dinero ni registrar una tarjeta.

- Elige un producto y calcula precio, costo y margen. Si no conoces los datos, usa supuestos y márcalos.
- Define el tope por cliente y el presupuesto total.
- Decide búsqueda o redes y justifica.
- Escribe dos versiones del anuncio que cambien en una sola cosa.
- Describe la página de destino.
- Calcula el costo por cliente si compra 1 de cada 20, 50 y 100 visitantes con el clic a 600.

Indica qué resultado te haría continuar, cambiar o detener la prueba.`,
    },
    questions: [
      opcion(
        "Un clic cuesta 600 y compra 1 de cada 50. ¿Cuánto cuesta un cliente?",
        "30.000",
        ["12", "600", "3.000"],
        "600 × 50 = 30.000.",
      ),
      opcion(
        "Tu margen por venta es 20.000 y cada cliente nuevo cuesta 35.000 y no vuelve. ¿Qué pasa?",
        "Pierdes 15.000 en cada venta",
        ["Ganas 15.000", "Ganas 55.000", "Quedas igual"],
        "El costo de conseguirlo supera lo que deja la venta.",
      ),
      opcion(
        "¿Qué anuncio conviene para un cerrajero de urgencias?",
        "Búsqueda",
        ["Un video de entretenimiento", "Una valla en otra ciudad", "Ninguno puede funcionar"],
        "La persona ya está buscando con una necesidad inmediata.",
      ),
      opcion(
        "El anuncio A tiene clics más baratos y el B, clientes más baratos. ¿Cuál va mejor?",
        "B",
        ["A", "Son iguales", "El que tenga más comentarios"],
        "Tu objetivo es el cliente, no el clic.",
      ),
      vf(
        "Para probar rápido conviene cambiar imagen, texto, público y precio al mismo tiempo.",
        false,
        "No sabrías qué causó la diferencia. Cambia una cosa.",
      ),
    ],
    resources: [
      [
        "Google Ads: cómo funciona la subasta",
        "https://support.google.com/google-ads/answer/6366577?hl=es",
      ],
      [
        "Meta para empresas: conceptos básicos de anuncios",
        "https://www.facebook.com/business/ads",
      ],
    ],
  }),

  "Objetivos e indicadores": clase({
    description:
      'Conviertes "vender más" en un objetivo que se puede cumplir o no, con pocos números que te digan cómo vas.',
    objectives: [
      "Redactar objetivos específicos, medibles y con fecha",
      "Encadenar resultado, indicadores y acciones",
      "Calcular hacia atrás cuántas personas necesitas",
      "Marcar enlaces para saber de dónde llegan",
    ],
    topics: [
      "Objetivo SMART",
      "Cálculo hacia atrás",
      "Indicadores de avance y resultado",
      "Enlaces con UTM",
    ],
    concepts: [
      ["Objetivo SMART", "Específico, medible, alcanzable, relevante y con plazo."],
      ["Indicador de resultado", "Muestra lo que ya ocurrió: ventas, inscritos."],
      [
        "Indicador de avance",
        "Anticipa el resultado y puedes moverlo esta semana: conversaciones, cotizaciones.",
      ],
      ["UTM", "Texto añadido a un enlace para identificar de qué canal o campaña vino la visita."],
    ],
    theory: `"Quiero crecer en redes" no se puede cumplir ni incumplir. "Pasar de 5 a 15 pedidos semanales de cena antes del 30 de abril" sí. La diferencia es que al final de abril sabrás qué contestar.

## Cinco filtros

Un objetivo **SMART** es específico, medible, alcanzable, relevante y con plazo. "Alcanzable" exige conocer el punto de partida. Si no sabes cuántos pedidos tienes hoy, tu primera tarea es contarlos dos semanas.

"Relevante" evita perseguir números vistosos. Diez mil seguidores en otro país no compran pan en Manga.

## Cuenta hacia atrás

Quieres 15 pedidos. Si compra 1 de cada 3 personas que escriben, necesitas 45 conversaciones. Si escribe 1 de cada 20 que ven el menú, necesitas 900 vistas. Ahora tienes metas por etapa y descubres opciones: pasar de 1 de cada 3 a 1 de cada 2 bajaría la necesidad a 30 conversaciones sin buscar a nadie nuevo.

## Avance y resultado

Las ventas llegan tarde: cuando caen, la causa ocurrió antes. Los indicadores de avance avisan a tiempo. Para los pedidos podrían ser conversaciones nuevas y tiempo de respuesta. Elige uno de resultado y dos o tres de avance. Más no se revisan.

Los "me gusta" pueden servir para comparar temas, pero no son el objetivo de un negocio.

## ¿De dónde vienen?

Si compartes el mismo enlace en todas partes, no sabrás qué funcionó. Agrega UTM: fuente, medio y campaña. Herramientas como Google Analytics los leen. Usa siempre minúsculas y los mismos nombres, porque \`Instagram\` e \`instagram\` se cuentan aparte.

¿Sin sitio web? Pregunta "¿cómo nos conociste?" y anótalo, o usa una palabra distinta por canal: "Escribe CENA", "Escribe MENÚ".`,
    example: `OBJETIVO
Pasar de 5 a 15 pedidos semanales de cena antes del 30 de abril.

HACIA ATRÁS
15 pedidos  ←  45 conversaciones (compra 1 de cada 3)
            ←  900 vistas del menú (escribe 1 de cada 20)

INDICADORES
Resultado: pedidos por semana
Avance:    conversaciones nuevas · tiempo de respuesta

ENLACE MARCADO
https://lamasa.example/cenas
  ?utm_source=instagram
  &utm_medium=historia
  &utm_campaign=cenas-abril`,
    exampleLanguage: "text",
    slidesTitle: "Objetivos e indicadores",
    slides: [
      {
        title: "¿Se puede incumplir?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Deseo", items: ["Crecer en redes", "Vender más"] },
            { title: "Objetivo", items: ["De 5 a 15 pedidos semanales antes del 30 de abril"] },
          ],
        },
      },
      {
        title: "Cinco filtros",
        diagram: {
          kind: "tabla",
          headers: ["Filtro", "Pregunta"],
          rows: [
            ["Específico", "¿Qué exactamente?"],
            ["Medible", "¿Con qué número?"],
            ["Alcanzable", "¿Desde dónde parto?"],
            ["Relevante", "¿Le sirve al negocio?"],
            ["Con plazo", "¿Para cuándo?"],
          ],
        },
      },
      {
        title: "Cuenta hacia atrás",
        diagram: {
          kind: "flujo",
          steps: ["15 pedidos", "45 conversaciones", "900 vistas del menú"],
        },
        note: "Compra 1 de cada 3 que escriben. Escribe 1 de cada 20 que ven.",
      },
      {
        title: "Dos caminos a 15 pedidos",
        diagram: {
          kind: "tabla",
          headers: ["Si compra", "Necesitas"],
          rows: [
            ["1 de cada 3", "45 conversaciones"],
            ["1 de cada 2", "30 conversaciones"],
          ],
        },
        note: "Atender mejor puede costar menos que atraer más.",
      },
      {
        title: "Lo que avisa y lo que confirma",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Avance", items: ["Conversaciones", "Tiempo de respuesta"] },
            { title: "Resultado", items: ["Pedidos", "Ingresos"] },
          ],
        },
      },
      {
        title: "Enlaces con apellido",
        code: {
          language: "text",
          source: `https://lamasa.example/cenas
  ?utm_source=instagram
  &utm_medium=historia
  &utm_campaign=cenas-abril`,
        },
        note: "Minúsculas y nombres iguales siempre.",
      },
      {
        title: "Sin sitio web también se mide",
        points: [
          '"¿Cómo nos conociste?"',
          "Una palabra distinta por canal.",
          "Una hoja con fecha, canal y resultado.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Punto de partida, meta y fecha.",
          "Un resultado y dos o tres avances.",
          "Saber de dónde llega cada cliente.",
        ],
      },
    ],
    activity: {
      title: "Tablero mínimo de tu negocio",
      instructions: `Escribe un objetivo para el mes del plan final y pásalo por los cinco filtros. Después:

- Cuenta hacia atrás cuántas conversaciones y vistas necesitas. Indica qué proporciones son datos y cuáles supuestos.
- Repite el cálculo mejorando una sola proporción y explica cuál conviene más.
- Elige un indicador de resultado y dos de avance, con fuente y frecuencia.
- Crea tres enlaces con UTM, o tres palabras clave por canal.
- Prepara una hoja para registrar los datos cada semana.`,
    },
    questions: [
      opcion(
        "¿Cuál es un objetivo SMART?",
        "Pasar de 5 a 15 pedidos semanales antes del 30 de abril",
        ["Vender mucho más", "Ser los mejores", "Publicar cuando se pueda"],
        "Tiene punto de partida, número y fecha.",
      ),
      opcion(
        "Necesitas 20 ventas y compra 1 de cada 4 personas que escriben. ¿Cuántas conversaciones necesitas?",
        "80",
        ["5", "24", "20"],
        "20 × 4 = 80.",
      ),
      opcion(
        "¿Cuál es un indicador de avance?",
        "Conversaciones nuevas esta semana",
        ["Ingresos del año pasado", "Ganancia anual", "Pedidos entregados el mes pasado"],
        "Ocurre antes de la venta y todavía puedes influir en él.",
      ),
      opcion(
        "¿Para qué sirve un UTM?",
        "Para saber de qué canal o campaña llegó la visita",
        [
          "Para acelerar la página",
          "Para cifrar los datos",
          "Para subir de posición en el buscador",
        ],
        "Etiqueta el enlace con fuente, medio y campaña.",
      ),
      vf(
        "`Instagram` e `instagram` se cuentan igual en los reportes de UTM.",
        false,
        "Se registran como fuentes distintas. Usa siempre minúsculas.",
      ),
    ],
    resources: [
      [
        "Google Analytics: recopilar datos de campañas con URL personalizadas",
        "https://support.google.com/analytics/answer/10917952?hl=es",
      ],
    ],
  }),

  "Leer resultados y ajustar": clase({
    description:
      "Interpretas los números de una campaña, decides un cambio a la vez y cierras el plan de un mes.",
    objectives: [
      "Comparar resultados con la meta y el periodo anterior",
      "Localizar la etapa que limita el resultado",
      "Distinguir una señal del azar",
      "Presentar un plan mensual completo",
    ],
    topics: ["Rutina de revisión", "Diagnóstico por etapas", "Tamaño de muestra", "Plan de un mes"],
    concepts: [
      ["Cuello de botella", "Etapa que más limita el resultado final."],
      ["Hipótesis", 'Explicación que se puede comprobar: "si hacemos X, cambiará Y porque Z".'],
      [
        "Prueba A/B",
        "Comparación de dos versiones con personas repartidas al azar y una sola diferencia.",
      ],
      ["Ruido", "Variación normal que no tiene una causa que valga la pena perseguir."],
    ],
    theory: `Revisar las métricas cada hora no es analizar. Un martes flojo no significa nada; cuatro semanas a la baja, sí. Fija un momento: treinta minutos cada lunes.

## La rutina

- **¿Qué pasó?** Compara con la meta y con la semana anterior.
- **¿Dónde?** Recorre las etapas y busca la que más se alejó de lo esperado.
- **¿Por qué?** Lee mensajes, habla con clientes, revisa si hubo lluvia o festivo.
- **¿Qué cambio?** Uno solo, escrito como hipótesis.

Los números dicen dónde mirar; las personas dicen por qué. Si muchas conversaciones terminan después del precio del envío, ahí hay una pista que ningún gráfico te dará.

## Señal o ruido

Si una versión vendió 3 y otra 5, la diferencia puede ser casualidad. Con números pequeños no declares ganadores: repite. Tampoco compares dos semanas distintas como si fuera una prueba A/B, porque pudo cambiar la quincena.

## Decidir

Cada revisión termina en una de tres palabras: **seguir**, **cambiar** o **parar**. Parar es difícil cuando ya invertiste, pero ese dinero no vuelve por insistir. Escribe antes de empezar qué resultado te haría detenerte.

Anota también lo que no funcionó. Un diario de pruebas evita repetir el mismo error en seis meses.

## Tu plan de un mes

Cabe en dos páginas: público, propuesta de valor, objetivo, canales, calendario por semana, presupuesto, indicadores y reglas de decisión. No es una promesa de resultados. Es una serie de apuestas ordenadas, con fechas para comprobarlas.

Preséntalo a quien dirige el negocio con honestidad: qué sabes, qué supones y qué necesitas de esa persona.`,
    example: `REVISIÓN, lunes 13 de abril

                 Meta   Semana 1   Semana 2
Vistas del menú  900    870        940
Conversaciones    45     44         47
Pedidos           15      6          7
Respuesta        <15 min  12 min    11 min

¿Dónde?      Entre conversación y pedido: 7 de 47
¿Por qué?    En 21 chats el cliente no volvió tras ver el envío
Hipótesis    Si mostramos el envío junto al precio, llegarán
             menos preguntas pero más pedidos por conversación
Cambio       Solo eso, durante dos semanas
Seguir si    Compra al menos 1 de cada 4`,
    exampleLanguage: "text",
    slidesTitle: "Leer resultados y ajustar",
    slides: [
      {
        title: "Treinta minutos cada lunes",
        diagram: { kind: "flujo", steps: ["¿Qué pasó?", "¿Dónde?", "¿Por qué?", "¿Qué cambio?"] },
      },
      {
        title: "Busca el cuello de botella",
        diagram: {
          kind: "tabla",
          headers: ["Etapa", "Meta", "Real"],
          rows: [
            ["Vistas", "900", "940"],
            ["Conversaciones", "45", "47"],
            ["Pedidos", "15", "7"],
          ],
        },
        note: "Atraer funciona. El problema está al cerrar.",
      },
      {
        title: "El número señala, la persona explica",
        points: ["21 chats terminaron tras el costo de envío."],
        note: "Ningún gráfico te lo dice. Hay que leer las conversaciones.",
      },
      {
        title: "Una hipótesis completa",
        diagram: {
          kind: "flujo",
          steps: [
            "Si mostramos el envío junto al precio",
            "subirán los pedidos por conversación",
            "porque no habrá sorpresa",
          ],
        },
      },
      {
        title: "¿Señal o casualidad?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No concluyas", items: ["3 contra 5 ventas", "Un martes flojo"] },
            {
              title: "Presta atención",
              items: ["Cuatro semanas a la baja", "Se repite en varias pruebas"],
            },
          ],
        },
      },
      {
        title: "Tres decisiones",
        diagram: {
          kind: "tabla",
          headers: ["Decisión", "Cuándo"],
          rows: [
            ["Seguir", "Cumple la regla que escribiste"],
            ["Cambiar", "Hay una pista clara"],
            ["Parar", "No mejora tras el plazo acordado"],
          ],
        },
      },
      {
        title: "El plan en dos páginas",
        points: [
          "Público y propuesta.",
          "Objetivo, canales y calendario.",
          "Presupuesto, indicadores y reglas.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: ["Compara con meta y pasado.", "Un cambio a la vez.", "Escribe qué aprendiste."],
      },
    ],
    activity: {
      title: "Proyecto: plan de un mes",
      instructions: `Entrega el plan de marketing digital para tu negocio local:

- Diagnóstico y recorrido del cliente.
- Buyer persona y propuesta de valor con evidencia.
- Objetivo SMART con cálculo hacia atrás.
- Máximo dos canales y la razón de cada uno.
- Calendario de cuatro semanas con responsable.
- Presupuesto, incluso si es cero, y tope por cliente.
- Tres indicadores, rutina de revisión y reglas para seguir, cambiar o parar.

Agrega tres piezas listas: una publicación, un correo y la parte superior de una página. Incluye una lista de supuestos sin comprobar. No presentes cifras inventadas como resultados reales.`,
    },
    questions: [
      opcion(
        "Las vistas y conversaciones cumplen la meta, pero los pedidos no. ¿Dónde actúas?",
        "En el paso de conversación a pedido",
        ["En conseguir más vistas", "En el logo", "En abrir otra red"],
        "Las etapas anteriores funcionan; el límite está al cerrar.",
      ),
      opcion(
        "La versión A vendió 3 y la B, 5. ¿Qué concluyes?",
        "Que faltan datos para asegurar cuál es mejor",
        ["Que B es 67 % mejor, sin duda", "Que A se debe borrar", "Que ambas son malas"],
        "Con números tan pequeños la diferencia puede ser casualidad.",
      ),
      opcion(
        "¿Cuál es una hipótesis comprobable?",
        "Si mostramos el envío junto al precio, más conversaciones terminarán en pedido",
        ["Hay que mejorar", "A la gente no le gusta nada", "El algoritmo nos odia"],
        "Dice qué cambias y qué resultado esperas.",
      ),
      opcion(
        "¿Cuándo conviene decidir en qué caso pararás una campaña?",
        "Antes de empezarla",
        ["Cuando se acabe el dinero", "Nunca", "Después de un año"],
        "Así la decisión no depende de lo que ya gastaste.",
      ),
      vf(
        "Comparar dos semanas distintas no equivale a una prueba A/B.",
        true,
        "Pudieron cambiar otras cosas, como la quincena o el clima.",
      ),
    ],
    resources: [
      ["Google Analytics: centro de ayuda", "https://support.google.com/analytics/?hl=es"],
    ],
  }),
};

export default content;
