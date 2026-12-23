import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Investigación de mercados": clase({
    description:
      "Averiguas si existe demanda, quién compite y qué valora la gente, con métodos que puedes pagar.",
    durationMinutes: 40,
    objectives: [
      "Formular una pregunta de investigación",
      "Combinar datos existentes con datos propios",
      "Convertir hallazgos en decisiones",
    ],
    topics: ["La pregunta", "Datos secundarios", "Entrevistas y encuestas", "Competencia"],
    concepts: [
      [
        "Investigación de mercados",
        "Trabajo ordenado para reducir la incertidumbre antes de una decisión comercial.",
      ],
      ["Dato secundario", "Información que otra entidad ya recogió, como un censo."],
      ["Muestra", "Grupo de personas que consultas para entender a uno mayor."],
      ["Competidor indirecto", "Quien resuelve la misma necesidad con otro producto."],
    ],
    theory: `Una amiga quiere abrir una lavandería de tenis. Pregunta a diez familiares si la usarían y los diez dicen que sí. Abre, y nadie llega. Los familiares no mintieron: respondieron una pregunta que no predice nada.

## Parte de una decisión

"Quiero saber del mercado" no tiene fin. "¿Abro en este barrio o solo recojo a domicilio?" sí. Escribe qué decidirás según cada respuesta. Si ningún resultado cambiaría tu plan, no hace falta investigar.

## Primero lo que ya existe

Consulta datos del DANE, de la cámara de comercio de tu ciudad, tendencias de búsqueda y reseñas de negocios parecidos. Las reseñas de tres estrellas son oro: cuentan qué funciona y qué falta.

## Luego, la gente

Entrevista a pocas personas para **descubrir** y encuesta a muchas para **medir**. Pregunta por el pasado, no por el futuro: "¿Cuándo fue la última vez que mandaste lavar unos tenis? ¿Cuánto pagaste?". Lo que alguien hizo pesa más que lo que promete.

Cuida a quién preguntas. Cien respuestas de tus seguidores describen a tus seguidores, no a la ciudad.

## La competencia

Compara a los directos y también a los **indirectos**: el lavadero casero con cepillo y jabón es tu rival más barato. Registra precio, promesa, tiempos y quejas.

## La prueba más honesta

Antes del local, ofrece el servicio una semana con un formulario y cobra. Una persona que paga vale más que cincuenta que dicen "qué buena idea".`,
    example: `DECISIÓN: ¿abrir local o empezar con recogida a domicilio?  (caso ficticio)

Método            Qué se hizo                      Hallazgo
Datos existentes  reseñas de 6 lavanderías         queja repetida: demoras de 8 días
Entrevistas       7 personas que ya pagaron        temen que dañen la suela
Encuesta          84 respuestas en 2 barrios       31 lavaron tenis fuera en 6 meses
Competencia       precios de 5 negocios            entre $18.000 y $35.000
Prueba            1 semana, recogida, $25.000      12 pedidos, 9 en el mismo barrio

LÍMITE     la encuesta circuló en grupos de deporte: no representa a toda la ciudad
DECISIÓN   recogida a domicilio en ese barrio por 2 meses, entrega en 48 horas`,
    exampleLanguage: "text",
    slidesTitle: "Investigar antes de vender",
    slides: [
      {
        title: 'Diez "sí" que no compraron',
        diagram: {
          kind: "flujo",
          steps: ['"¿La usarías?"', '"Claro que sí"', "Abre el local", "Nadie llega"],
        },
      },
      {
        title: "Empieza por la decisión",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Tema sin fin", items: ['"Saber del mercado"'] },
            { title: "Decisión", items: ['"¿Local o domicilio?"'] },
          ],
        },
      },
      {
        title: "Pregunta por lo que hicieron",
        diagram: {
          kind: "tabla",
          headers: ["En vez de", "Pregunta"],
          rows: [
            ["¿Comprarías esto?", "¿Cuándo compraste algo así?"],
            ["¿Cuánto pagarías?", "¿Cuánto pagaste?"],
            ["¿Te gusta?", "¿Qué te molestó la última vez?"],
          ],
        },
      },
      {
        title: "Dos herramientas, dos usos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Entrevista", items: ["Pocas personas", "Descubrir por qué"] },
            { title: "Encuesta", items: ["Muchas personas", "Medir cuántos"] },
          ],
        },
      },
      {
        title: "El rival que no ves",
        diagram: {
          kind: "flujo",
          steps: [
            "Lavandería de tenis",
            "Otra lavandería",
            "Cepillo y jabón en casa",
            "No lavarlos",
          ],
        },
      },
      {
        title: "De más débil a más fuerte",
        diagram: {
          kind: "barras",
          items: [
            { label: "Dice que le gusta", value: 10 },
            { label: "Deja su correo", value: 35 },
            { label: "Reserva", value: 65 },
            { label: "Paga", value: 100 },
          ],
          unit: "fuerza de la evidencia (ilustrativo)",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una decisión, no un tema.",
          "El pasado predice más que la promesa.",
          "Prueba pequeña antes que inversión grande.",
        ],
      },
    ],
    activity: {
      title: "Investiga una idea en cinco días",
      instructions: `Elige una idea de negocio, tuya o de alguien cercano.

- Escribe la decisión y qué harás según cada resultado.
- Reúne tres datos secundarios con fuente y fecha.
- Entrevista a cinco personas que ya hayan resuelto ese problema.
- Compara tres competidores directos y dos indirectos.
- Diseña una prueba de una semana que cueste poco.

Entrega una página con hallazgos, límites de tu muestra y decisión. No publiques nombres de las personas entrevistadas.`,
    },
    questions: [
      opcion(
        "¿Cuál pregunta de entrevista da mejor evidencia?",
        '"¿Cuándo fue la última vez que pagaste por esto?"',
        [
          '"¿Te gustaría este servicio?"',
          '"¿Verdad que es buena idea?"',
          '"¿Comprarías algún día?"',
        ],
        "Indaga un comportamiento real, no una intención.",
      ),
      opcion(
        "Encuestas solo a tus seguidores. ¿Qué limitación tiene?",
        "No representa a quienes no te siguen",
        ["Ninguna", "Son demasiadas respuestas", "No sirve preguntar en línea"],
        "La muestra describe al grupo consultado.",
      ),
      opcion(
        "¿Cuál es un competidor indirecto de una lavandería de tenis?",
        "Lavarlos en casa",
        ["Otra lavandería de tenis", "El proveedor de bolsas", "El dueño del local"],
        "Resuelve la misma necesidad de otra manera.",
      ),
      opcion(
        "¿Qué señal es la más fuerte de que hay demanda?",
        "Personas que pagan por la prueba",
        ["Comentarios amables", "Me gusta en una foto", "Opinión de familiares"],
        "Pagar implica un compromiso real.",
      ),
      vf(
        "Si ningún resultado cambiaría tu decisión, la investigación no es necesaria.",
        true,
        "Investigar sirve para decidir.",
      ),
    ],
    resources: [
      ["DANE: estadísticas por tema", "https://www.dane.gov.co/index.php/estadisticas-por-tema"],
    ],
  }),

  "Segmentar el público": clase({
    description:
      "Divides un mercado en grupos útiles, eliges a cuál atender y descartas con argumentos.",
    durationMinutes: 35,
    objectives: [
      "Diferenciar criterios de segmentación",
      "Evaluar un segmento",
      "Escribir a quién no te diriges",
    ],
    topics: ["Criterios", "Evaluar segmentos", "Elegir", "Segmentar con respeto"],
    concepts: [
      ["Segmento", "Grupo de personas que comparten una necesidad y responden de forma parecida."],
      [
        "Segmentación por comportamiento",
        "División según lo que hacen: frecuencia, motivo o momento de compra.",
      ],
      ["Nicho", "Segmento pequeño con una necesidad muy específica."],
      ["Público objetivo", "Segmento que decides atender primero."],
    ],
    theory: `"Mi producto es para todo el mundo" suele terminar en un mensaje que no le habla a nadie. Una panadería vende a la señora que compra el desayuno, a la oficina que pide refrigerios y a quien busca torta para un cumpleaños. Mismo pan, tres conversaciones.

## Con qué dividir

- **Dónde** están: barrio, ciudad, clima.
- **Quiénes** son: edad, ocupación, composición del hogar.
- **Qué valoran**: ahorro, tiempo, salud, estatus.
- **Qué hacen**: con qué frecuencia, para qué ocasión, por cuál canal.

La edad se consigue fácil y explica poco. Dos personas de 35 años pueden no tener nada en común. El **comportamiento** y la necesidad suelen decir más.

## ¿Es un buen segmento?

Hazle cinco preguntas: ¿se puede medir?, ¿es suficientemente grande?, ¿puedo llegar a él?, ¿responde distinto a los demás?, ¿puedo atenderlo bien? Si dos grupos reaccionan igual al mismo mensaje, son uno solo.

## Elegir es renunciar

Con poco presupuesto, escoge uno para empezar. Escribe también a quién **no** te diriges: ayuda a decir que no a ideas sueltas. No es para siempre; cuando funcione, sumas otro.

## Sin discriminar

Segmentar sirve para ser pertinente, no para excluir de un derecho o aprovecharse. No uses datos sensibles, como salud, religión u orientación sexual, para dirigir anuncios. No busques a personas endeudadas para ofrecerles créditos dañinos. Y revisa que tus supuestos no sean estereotipos: compruébalos hablando con la gente.`,
    example: `PANADERÍA DE BARRIO (ejemplo ficticio)

Segmento          Necesidad              Cuándo          Canal          Pedido medio
Desayuno diario   rápido y fresco        6 a 8 a. m.     pasa a pie     $6.000
Oficinas          puntual, con factura   martes, jueves  WhatsApp       $95.000
Celebraciones     que se vea especial    fin de semana   Instagram      $80.000

Evaluación        medible  tamaño  llego  distinto  puedo atender
Desayuno diario     sí      sí      sí     sí        sí
Oficinas            sí      sí      sí     sí        sí, hasta 5 al día
Celebraciones       sí      sí      sí     sí        no: falta pastelera

ELECCIÓN     oficinas a menos de 2 km
NO, POR AHORA    tortas personalizadas`,
    exampleLanguage: "text",
    slidesTitle: "Hablarle a alguien, no a todos",
    slides: [
      {
        title: "Un pan, tres conversaciones",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Desayuno", items: ['"Recién salido a las 6"'] },
            { title: "Oficina", items: ['"Puntual y con factura"'] },
            { title: "Cumpleaños", items: ['"Hecho para ese día"'] },
          ],
        },
      },
      {
        title: "Cuatro maneras de dividir",
        diagram: {
          kind: "tabla",
          headers: ["Criterio", "Ejemplo"],
          rows: [
            ["Dónde", "A menos de 2 km"],
            ["Quiénes", "Pequeñas empresas"],
            ["Qué valoran", "Puntualidad"],
            ["Qué hacen", "Piden cada semana"],
          ],
        },
      },
      {
        title: "La edad explica poco",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Ana, 35", items: ["Vive sola", "Cocina los domingos"] },
            { title: "Luis, 35", items: ["Tres hijos", "Compra a las 6 a. m."] },
          ],
        },
      },
      {
        title: "Cinco preguntas al segmento",
        points: [
          "¿Lo mido?",
          "¿Alcanza el tamaño?",
          "¿Llego a él?",
          "¿Reacciona distinto?",
          "¿Puedo atenderlo bien?",
        ],
      },
      {
        title: "Elegir también es decir que no",
        diagram: {
          kind: "flujo",
          steps: ["Tres segmentos", "Uno primero", "Aprender", "Sumar otro"],
        },
      },
      {
        title: "Líneas rojas",
        points: ["Datos sensibles.", "Aprovecharse de una deuda.", "Suponer por estereotipo."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Necesidad antes que edad.",
          "Un segmento para empezar.",
          "Escribe a quién no le hablas.",
        ],
      },
    ],
    activity: {
      title: "Mapa de segmentos",
      instructions: `Toma un negocio real de tu barrio.

- Identifica al menos cuatro segmentos usando comportamiento o necesidad.
- Evalúalos con las cinco preguntas y justifica cada respuesta.
- Elige uno y escribe a quién no se dirigirá el negocio por ahora.
- Redacta el mismo aviso para dos segmentos distintos.
- Habla con dos personas del segmento elegido y corrige un supuesto.

Entrega la tabla, los avisos y qué supuesto resultó falso.`,
    },
    questions: [
      opcion(
        "Dos grupos responden igual al mismo mensaje y producto. ¿Qué concluyes?",
        "Que funcionan como un solo segmento",
        ["Que son dos nichos", "Que hay que excluirlos", "Que la edad está mal"],
        "Un segmento útil responde de forma distinta.",
      ),
      opcion(
        "¿Cuál es una segmentación por comportamiento?",
        "Quienes piden refrigerios cada semana",
        ["Mujeres de 30 a 40", "Habitantes de Cali", "Personas casadas"],
        "Describe lo que hacen.",
      ),
      opcion(
        "Un segmento es atractivo, pero no puedes atenderlo bien. ¿Qué haces?",
        "Dejarlo para después",
        ["Prometer igual", "Bajar el precio", "Ignorar las quejas"],
        "Prometer lo que no puedes cumplir daña el negocio.",
      ),
      opcion(
        "¿Cuál uso de segmentación es inaceptable?",
        "Dirigirse a personas por una enfermedad que tienen",
        [
          "Mostrar el anuncio cerca del local",
          "Hablar a quienes ya compraron",
          "Ofrecer factura a empresas",
        ],
        "La salud es un dato sensible.",
      ),
      vf(
        "Elegir un público objetivo obliga a rechazar para siempre a los demás.",
        false,
        "Es una prioridad de comunicación que puede ampliarse.",
      ),
    ],
    resources: [
      ["Cámara de Comercio de Bogotá: recursos para empresas", "https://www.ccb.org.co/"],
    ],
  }),

  "Estrategia digital": clase({
    description:
      "Conectas un objetivo de negocio con canales, mensajes y recursos en un plan de una página.",
    durationMinutes: 40,
    objectives: [
      "Diferenciar estrategia y táctica",
      "Ubicar canales en el recorrido del cliente",
      "Repartir tiempo y presupuesto",
    ],
    topics: ["Objetivo y diagnóstico", "Embudo", "Canales", "Plan de una página"],
    concepts: [
      ["Estrategia", "Decisión sobre dónde concentrar recursos para lograr un objetivo."],
      ["Táctica", "Acción concreta que ejecuta la estrategia."],
      ["Embudo", "Representación de las etapas desde conocer una marca hasta comprar y volver."],
      [
        "Medios propios, ganados y pagados",
        "Tus canales, lo que otros dicen de ti y los espacios que compras.",
      ],
    ],
    theory: `"Hay que estar en TikTok" es una táctica sin estrategia. ¿Para qué, para quién, en vez de qué? Una estrategia se reconoce porque también dice lo que **no** harás.

## Diagnóstico

Antes de planear mira qué pasa hoy: de dónde llegan los clientes, qué contenido funciona, cuántos preguntan y cuántos compran. Puede que no te falten visitas, sino respuestas a tiempo en WhatsApp.

## El recorrido

1. **Descubre**: ve un video, escucha una recomendación.
2. **Considera**: compara, lee reseñas, pregunta.
3. **Compra**.
4. **Vuelve y recomienda**.

La gente no avanza en línea recta, pero el mapa ayuda a encontrar el hueco. Si muchos consideran y pocos compran, más alcance solo llenará un balde roto.

## Escoger canales

Usa tres filtros: ¿está allí tu público?, ¿puedes producir ese formato cada semana?, ¿ayuda en la etapa que falla? Dos canales bien atendidos superan a seis abandonados. Cuida los **propios**, como tu sitio y tu lista de correo: una red puede cambiar sus reglas mañana.

## Una página

Objetivo, público, mensaje central, etapa a mejorar, canales, responsables, presupuesto e indicadores. Un ejemplo de reparto para empezar es 70 % en lo que ya funciona, 20 % en mejoras y 10 % en experimentos. Es una guía, no una ley.

## Ritmo

Trabaja por trimestres y revisa cada mes. Cambia de táctica cuando los datos lo pidan; no cambies de estrategia cada lunes.`,
    example: `PLAN DE UNA PÁGINA, enero a marzo   (academia de guitarra ficticia)

Diagnóstico    180 preguntas al mes, 14 matrículas. Respuesta media: 9 horas.
Objetivo       pasar de 14 a 24 matrículas al mes en marzo
Público        personas adultas que empiezan de cero
Mensaje        "Tu primera canción en cuatro clases"
Etapa débil    consideración: preguntan y no reciben respuesta a tiempo
Canales        WhatsApp (responder en 1 h) · página con precios · 2 videos por semana
No haremos     TikTok diario ni pauta, hasta mejorar las respuestas
Tiempo         70 % respuestas y página · 20 % videos · 10 % prueba: clase abierta
Indicadores    tiempo de respuesta, preguntas que agendan, matrículas
Revisión       primer lunes de cada mes`,
    exampleLanguage: "text",
    slidesTitle: "Estrategia antes que publicaciones",
    slides: [
      {
        title: "¿Táctica o estrategia?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Táctica", items: ['"Subir videos diarios"'] },
            { title: "Estrategia", items: ['"Mejorar respuestas antes de buscar más alcance"'] },
          ],
        },
      },
      {
        title: "El recorrido",
        diagram: {
          kind: "flujo",
          steps: ["Descubre", "Considera", "Compra", "Vuelve y recomienda"],
        },
      },
      {
        title: "¿Dónde se rompe?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Visitan el perfil", value: 900 },
            { label: "Preguntan", value: 180 },
            { label: "Agendan", value: 30 },
            { label: "Se matriculan", value: 14 },
          ],
          unit: "personas (ejemplo)",
        },
      },
      {
        title: "Tres filtros para un canal",
        points: ["¿Está mi público?", "¿Puedo sostenerlo?", "¿Ayuda en la etapa débil?"],
      },
      {
        title: "Tres tipos de medios",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ejemplo"],
          rows: [
            ["Propio", "Sitio, correo"],
            ["Ganado", "Reseñas, prensa"],
            ["Pagado", "Anuncios"],
          ],
        },
      },
      {
        title: "Reparte el esfuerzo",
        diagram: {
          kind: "barras",
          items: [
            { label: "Lo que funciona", value: 70 },
            { label: "Mejoras", value: 20 },
            { label: "Experimentos", value: 10 },
          ],
          unit: "% (guía inicial)",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Diagnostica antes de publicar.",
          "Arregla la etapa débil.",
          "Escribe lo que no harás.",
        ],
      },
    ],
    activity: {
      title: "Tu estrategia en una página",
      instructions: `Elige una organización a la que puedas preguntar.

- Reúne cuatro números actuales, aunque sean aproximados, y marca su origen.
- Dibuja el recorrido y señala la etapa débil con evidencia.
- Escribe el plan de una página con un objetivo, máximo tres canales y dos cosas que no harán.
- Asigna horas semanales reales.
- Preséntalo en tres minutos y anota las objeciones.

Entrega la versión corregida. Si inventas un número, dilo.`,
    },
    questions: [
      opcion(
        "¿Cuál frase expresa una estrategia?",
        '"Priorizar la respuesta a interesados antes que el alcance"',
        ['"Publicar a las 6 p. m."', '"Usar el filtro azul"', '"Hacer un video hoy"'],
        "Concentra recursos y justifica qué se deja de hacer.",
      ),
      opcion(
        "Muchas personas preguntan y casi ninguna compra. ¿Dónde buscas primero?",
        "En la etapa de consideración",
        ["En el número de seguidores", "En el color del logo", "En abrir otra red"],
        "El interés existe; algo falla antes de decidir.",
      ),
      opcion(
        "¿Por qué cuidar los medios propios?",
        "Porque no dependen de las reglas de otra plataforma",
        [
          "Porque siempre son gratis",
          "Porque no necesitan contenido",
          "Porque reemplazan a los clientes",
        ],
        "Tu sitio y tu lista siguen contigo si una red cambia.",
      ),
      opcion(
        "Tienes seis horas semanales. ¿Qué decisión es más sensata?",
        "Atender bien dos canales",
        ["Abrir seis canales", "Publicar sin responder", "Copiar a la competencia"],
        "La constancia y la atención requieren tiempo.",
      ),
      vf(
        "Una buena estrategia incluye lo que no se hará.",
        true,
        "Sin renuncias, los recursos se dispersan.",
      ),
    ],
    resources: [["Google Actívate: formación digital", "https://skillshop.withgoogle.com/"]],
  }),

  "SEO: palabras clave y contenido": clase({
    description:
      "Investigas cómo busca la gente, eliges una intención y mejoras una página para personas y buscadores.",
    durationMinutes: 45,
    objectives: [
      "Agrupar búsquedas por intención",
      "Mejorar título, estructura y contenido",
      "Medir con Search Console",
    ],
    topics: ["Intención", "Contenido", "Aspectos técnicos", "Medición"],
    concepts: [
      ["Intención de búsqueda", "Lo que la persona quiere lograr al escribir una consulta."],
      [
        "Palabra clave de cola larga",
        "Consulta específica, con menos búsquedas y una necesidad más clara.",
      ],
      ["Fragmento de resultado", "Título y descripción que aparecen en el buscador."],
      [
        "Google Search Console",
        "Herramienta gratuita que muestra cómo aparece tu sitio en Google.",
      ],
    ],
    theory: `Nadie busca "soluciones integrales de calzado". Busca "zapatos para estar de pie todo el día". El SEO empieza por escuchar esas palabras.

## Reúne consultas

Escribe lo que preguntan los clientes por WhatsApp. Agrega lo que sugiere el buscador al escribir y la sección de preguntas relacionadas. Compara el interés en Google Trends.

## ¿Qué quiere lograr?

- **Aprender**: "cómo limpiar zapatos de gamuza". Una guía.
- **Comparar**: "mejores zapatos para enfermería". Una comparación honesta.
- **Comprar**: "zapatos antideslizantes Medellín precio". Una página de producto.
- **Ir a un sitio**: "tienda La Suela horario".

Busca tú la consulta y mira qué aparece. Si todo son guías, tu página de venta difícilmente encajará.

## Una página, una intención

Responde pronto y completa con experiencia propia: fotos, medidas, errores. Usa un título claro, un solo \`h1\`, subtítulos y enlaces a páginas relacionadas. No repitas la palabra veinte veces: se lee mal y es una práctica considerada spam.

## Lo técnico

Que cargue rápido, funcione en celular y pueda indexarse. Cada página, con su título y descripción. Imágenes con texto alternativo.

Los buscadores muestran también respuestas generadas con IA. Lo que sirve sigue siendo lo mismo: información clara, original y verificable.

## Medir y esperar

En Search Console revisa consultas, impresiones, clics y posición. Muchas impresiones y pocos clics sugieren mejorar el título. Los cambios tardan semanas o meses. Desconfía de quien garantice el primer lugar.`,
    example: `CONSULTA: "zapatos para estar de pie todo el día"
Intención: comparar antes de comprar

Antes
  Título        Inicio | Calzado La Suela
  Contenido     12 fotos y "calidad y confort a tu alcance"

Después
  Título        Zapatos para estar de pie todo el día: cómo elegirlos
  Descripción   Suela, horma y plantilla: qué revisar y tres opciones con precio.
  h1            Cómo elegir zapatos para jornadas de pie
  h2            Qué revisar en la suela · Cuál horma te sirve · Tres opciones
  Propio        fotos de la suela después de 6 meses, tabla de medidas en cm
  Enlaces       guía de tallas, cambios y devoluciones

Search Console (cifras de ejemplo, 3 meses)
                impresiones   clics   posición media
  Antes             1.200       10        28
  Después           4.900      196        11`,
    exampleLanguage: "text",
    slidesTitle: "SEO que responde preguntas",
    slides: [
      {
        title: "Habla como tu cliente",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "La empresa dice", items: ['"Soluciones integrales de calzado"'] },
            { title: "La persona busca", items: ['"zapatos para estar de pie"'] },
          ],
        },
      },
      {
        title: "Cuatro intenciones",
        diagram: {
          kind: "tabla",
          headers: ["Quiere", "Le sirve"],
          rows: [
            ["Aprender", "Una guía"],
            ["Comparar", "Tabla honesta"],
            ["Comprar", "Página de producto"],
            ["Llegar", "Horario y mapa"],
          ],
        },
      },
      {
        title: "Mira antes de escribir",
        diagram: {
          kind: "flujo",
          steps: ["Busca la consulta", "¿Qué formatos aparecen?", "¿Qué falta?", "Crea algo mejor"],
        },
      },
      {
        title: "Una buena página",
        code: {
          language: "html",
          source: `<title>Zapatos para estar de pie: cómo elegirlos</title>
<h1>Cómo elegir zapatos para jornadas de pie</h1>
<h2>Qué revisar en la suela</h2>
<h2>Tres opciones con precio</h2>`,
        },
      },
      {
        title: "Muchas miradas, pocos clics",
        diagram: {
          kind: "flujo",
          steps: ["1.200 impresiones", "10 clics", "Título poco claro", "Reescribir y medir"],
        },
      },
      {
        title: "Alertas",
        points: [
          '"Garantizamos el puesto 1."',
          "Comprar enlaces.",
          "Textos copiados.",
          "Repetir la palabra sin sentido.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una página, una intención.",
          "Experiencia propia, no relleno.",
          "Paciencia y Search Console.",
        ],
      },
    ],
    activity: {
      title: "Mejora una página real",
      instructions: `Elige una página de un negocio que conozcas o una creada por ti.

- Reúne quince consultas de clientes y del buscador y clasifícalas por intención.
- Escoge una y analiza los cinco primeros resultados.
- Reescribe título, descripción, encabezados y primer párrafo.
- Agrega dos elementos de experiencia propia.
- Revisa celular, velocidad y texto alternativo.

Entrega antes y después, y qué medirías en dos meses. Pide permiso antes de cambiar el sitio de otra persona.`,
    },
    questions: [
      opcion(
        'Alguien busca "cómo limpiar gamuza". ¿Qué página conviene?',
        "Una guía paso a paso",
        ["El formulario de pago", "La historia de la empresa", "Una lista de vacantes"],
        "Su intención es aprender.",
      ),
      opcion(
        "Una página tiene muchas impresiones y casi ningún clic. ¿Qué pruebas primero?",
        "Mejorar título y descripción",
        ["Borrar la página", "Repetir la palabra clave treinta veces", "Cambiar el dominio"],
        "La ven, pero el resultado no los invita a entrar.",
      ),
      opcion(
        "¿Qué aporta más a una página sobre zapatos de trabajo?",
        "Fotos y medidas de tu propia prueba",
        ["Párrafos copiados", "Texto oculto", "Cien etiquetas"],
        "Es información original y útil.",
      ),
      opcion(
        "Una agencia garantiza el primer lugar en una semana. ¿Qué haces?",
        "Desconfiar: nadie controla los resultados",
        ["Pagar de inmediato", "Pedir el puesto cero", "Compartir tus claves"],
        "Los buscadores no venden posiciones orgánicas.",
      ),
      vf(
        '"Zapatos antideslizantes para cocina talla 38" es una consulta de cola larga.',
        true,
        "Es específica y revela una necesidad clara.",
      ),
    ],
    resources: [
      [
        "Google: guía básica de SEO",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es",
      ],
    ],
  }),

  "Google Ads: campaña de búsqueda": clase({
    description:
      "Estructuras una campaña de búsqueda, escribes anuncios pertinentes y evitas pagar por clics inútiles.",
    durationMinutes: 45,
    objectives: [
      "Organizar campaña, grupos y palabras",
      "Elegir concordancias y negativas",
      "Calcular el costo por cliente",
    ],
    topics: ["Estructura", "Palabras clave", "Anuncio", "Control del gasto"],
    concepts: [
      ["Grupo de anuncios", "Conjunto de palabras y anuncios sobre un mismo tema."],
      [
        "Concordancia",
        "Regla que define qué tan parecida debe ser la búsqueda a tu palabra clave.",
      ],
      ["Palabra clave negativa", "Término para el que no quieres aparecer."],
      ["Costo por adquisición", "Dinero invertido dividido entre clientes conseguidos."],
    ],
    theory: `Una cerrajería paga por la palabra "llaves". Aparece ante quien busca "llaves de agua", "llaves para tornillos" y "acordes de Llaves". Gasta todo antes del almuerzo sin una sola llamada.

## La estructura

Una **campaña** define objetivo, presupuesto, ciudad e idioma. Dentro, cada **grupo de anuncios** trata un tema: "apertura de puertas" y "copia de llaves" van separados, porque prometen cosas distintas.

## Qué tan parecido

Google ofrece tres concordancias. **Amplia** alcanza búsquedas relacionadas y es la predeterminada. De **frase**, \`"cerrajero 24 horas"\`, exige que se incluya ese significado. **Exacta**, \`[cerrajero en Bello]\`, busca el mismo significado. Con poco presupuesto, empieza por frase y exacta.

Agrega **negativas**: "curso", "empleo", "gratis". Cada semana lee el informe de términos de búsqueda: ahí ves lo que la gente escribió de verdad.

## El anuncio

Repite la necesidad, di algo comprobable y pide una acción. El sistema combina varios títulos, así que cada uno debe tener sentido solo. Lleva a una página que cumpla lo prometido, no al inicio.

## La cuenta

No siempre gana quien más paga: también pesan la calidad y la pertinencia. Mide **llamadas o ventas**, no solo clics. Si cada cliente deja $60.000 de ganancia, no puedes pagar $80.000 por conseguirlo.

## Antes de encender

Configura la medición, fija un presupuesto diario y revisa ubicación: "presencia" y no "interés" si solo atiendes allí. Google puede gastar algunos días por encima del promedio diario y compensarlo en el mes. Acepta recomendaciones automáticas solo si las entiendes.`,
    example: `CAMPAÑA: Cerrajería en Bello (ficticia)   $20.000 diarios · radio de 6 km

Grupo 1  Apertura urgente
  [cerrajero en bello]   "cerrajero 24 horas"   "abrir puerta sin llave"
  Títulos      Cerrajero en Bello, 24 horas · Llegamos en 40 minutos
               Precio antes de empezar
  Página       /apertura-de-puertas  (teléfono visible)

Grupo 2  Copia de llaves
  "copia de llaves bello"   →  página /copias con horario del local

Negativas: curso, empleo, gratis, agua, carro, juego

RESULTADO DE 14 DÍAS (cifras de ejemplo)
  Gasto $280.000 · 140 clics ($2.000 cada uno) · 21 llamadas · 7 servicios
  Costo por cliente: $280.000 / 7 = $40.000
  Ganancia por servicio $60.000  →  deja $20.000 por cliente`,
    exampleLanguage: "text",
    slidesTitle: "Aparecer cuando te buscan",
    slides: [
      {
        title: "Pagar por la búsqueda equivocada",
        diagram: {
          kind: "flujo",
          steps: ['"llaves"', "llaves de agua", "clic", "gasto sin cliente"],
        },
      },
      {
        title: "Campaña ordenada",
        diagram: {
          kind: "flujo",
          steps: [
            "Campaña: Bello, $20.000 al día",
            "Grupo: urgencias",
            "Palabras y anuncios",
            "Página de urgencias",
          ],
        },
      },
      {
        title: "Tres concordancias",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Se escribe", "Alcance"],
          rows: [
            ["Amplia", "cerrajero", "Relacionadas"],
            ["Frase", '"cerrajero 24 horas"', "Incluye el significado"],
            ["Exacta", "[cerrajero en bello]", "Mismo significado"],
          ],
        },
      },
      { title: "Negativas que ahorran", points: ["curso", "empleo", "gratis", "agua"] },
      {
        title: "Anuncio que cumple",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Vago", items: ['"Los mejores del mercado"'] },
            { title: "Comprobable", items: ['"Precio antes de empezar"'] },
          ],
        },
      },
      {
        title: "La cuenta que importa",
        diagram: {
          kind: "barras",
          items: [
            { label: "Ganancia por servicio", value: 60 },
            { label: "Costo por cliente", value: 40 },
            { label: "Te queda", value: 20 },
          ],
          unit: "miles de pesos (ejemplo)",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un tema por grupo.",
          "Lee los términos reales cada semana.",
          "Decide por costo por cliente.",
        ],
      },
    ],
    activity: {
      title: "Campaña lista para revisar",
      instructions: `Diseña en papel una campaña para un servicio local. No necesitas gastar.

- Define ciudad, presupuesto diario y acción que medirás.
- Crea dos grupos con cuatro palabras cada uno, su concordancia y ocho negativas.
- Escribe seis títulos de máximo 30 caracteres y dos descripciones de máximo 90.
- Indica la página de destino de cada grupo.
- Calcula cuánto puedes pagar por cliente sin perder.

Entrega la estructura y cinco búsquedas reales que activarían un anuncio equivocado, con su solución.`,
    },
    questions: [
      opcion(
        'Una cerrajería aparece en "curso de cerrajería". ¿Qué agrega?',
        '"curso" como negativa',
        ['"curso" como exacta', "Más presupuesto", "Otra ciudad"],
        "La negativa evita mostrarse en esa búsqueda.",
      ),
      opcion(
        "Gastaste $300.000 y conseguiste 6 clientes. ¿Cuál es el costo por cliente?",
        "$50.000",
        ["$30.000", "$60.000", "$18.000"],
        "300.000 dividido entre 6 es 50.000.",
      ),
      opcion(
        "¿A dónde debe llevar un anuncio de aperturas urgentes?",
        "A la página de ese servicio, con teléfono visible",
        ["A la página de inicio", "A la historia de la empresa", "A una red social"],
        "Cumple la promesa y acorta el camino.",
      ),
      opcion(
        "¿Dónde ves lo que la gente escribió realmente?",
        "En el informe de términos de búsqueda",
        ["En el logotipo", "En la factura", "En el presupuesto"],
        "Sirve para encontrar negativas y nuevas palabras.",
      ),
      vf(
        "En la subasta de anuncios siempre gana quien ofrece más dinero.",
        false,
        "También cuentan la calidad y la pertinencia.",
      ),
    ],
    resources: [
      [
        "Google Ads: palabras clave en la Red de Búsqueda",
        "https://support.google.com/google-ads/answer/1704371?hl=es",
      ],
      [
        "Google Ads: llegar a los clientes adecuados",
        "https://support.google.com/google-ads/answer/6167111?hl=es-419",
      ],
    ],
  }),

  "Meta Ads: campaña paso a paso": clase({
    description:
      "Eliges un objetivo, defines público y creatividades, y lees resultados sin tocar la campaña cada hora.",
    durationMinutes: 45,
    objectives: [
      "Relacionar objetivo de negocio y de campaña",
      "Preparar creatividades distintas",
      "Evaluar una prueba con paciencia",
    ],
    topics: ["Campaña, conjunto y anuncio", "Público", "Creatividad", "Lectura de resultados"],
    concepts: [
      ["Objetivo de campaña", "Resultado que pides al sistema, como mensajes o ventas."],
      [
        "Conjunto de anuncios",
        "Nivel donde se definen público, ubicación, calendario y optimización.",
      ],
      ["Creatividad", "Imagen o video, texto y llamado del anuncio."],
      ["Frecuencia", "Promedio de veces que cada persona vio el anuncio."],
    ],
    theory: `En el buscador la gente ya quiere algo. En Instagram está mirando fotos de una prima. Tu anuncio **interrumpe**, así que debe ganarse el lugar en un segundo.

## Tres niveles

- **Campaña**: el objetivo. Meta los agrupa en reconocimiento, tráfico, interacción, clientes potenciales, promoción de la aplicación y ventas.
- **Conjunto**: público, lugares, fechas.
- **Anuncio**: lo que se ve.

El sistema entrega lo que pides. Si eliges tráfico, buscará a quienes hacen clic, compren o no. Escoge lo más cercano a tu meta real que puedas medir.

## Público

Los sistemas actuales funcionan con audiencias amplias y aprenden de los resultados. Define bien lo que no se negocia: ciudad, edad legal, idioma. La creatividad también segmenta: "¿Tu perro le teme a la pólvora?" llama a quien corresponde.

## Creatividad

Prepara tres ideas **diferentes**, no tres colores: una demostración, un testimonio real y autorizado, una respuesta a una objeción. Usa video vertical, subtítulos y el producto desde el inicio.

## Leer

Durante los primeros días la entrega varía mientras aprende. Cambiar todo cada hora reinicia ese aprendizaje. Decide de antemano cuánto tiempo y dinero darás a la prueba. Mira costo por resultado; el alcance solo es contexto. Si la **frecuencia** sube y los resultados bajan, la gente se cansó: cambia la idea.

## Reglas y confianza

No prometas curas ni ganancias aseguradas, no señales características personales y protege tu cuenta con verificación en dos pasos. El botón "Promocionar" es cómodo, pero el administrador de anuncios ofrece más control.`,
    example: `GUARDERÍA CANINA (ficticia): conseguir conversaciones por WhatsApp

Campaña     Interacción → mensajes            $25.000 diarios, 10 días
Conjunto    Pereira + 8 km · 21 a 60 años     ubicaciones automáticas

Anuncio A   video: un día completo en la guardería, 20 s
Anuncio B   "¿Tu perro llora cuando sales?" y cómo es la adaptación
Anuncio C   respuesta: "¿Y si se pelean?", con el protocolo de grupos

REGLA ESCRITA ANTES: no tocar nada hasta el día 5.

RESULTADOS (ejemplo)
           Gasto      Conversaciones   Costo     Reservas
  A        $84.000         14          $6.000       2
  B        $98.000         28          $3.500       7
  C        $68.000         17          $4.000       5
Lectura: B trae más. C convierte mejor: 5 de 17. Se conservan B y C.`,
    exampleLanguage: "text",
    slidesTitle: "Anuncios en Facebook e Instagram",
    slides: [
      {
        title: "Interrumpes una charla",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Buscador", items: ["Ya quiere algo", "Compara"] },
            { title: "Red social", items: ["Mira a su gente", "Debes interesarle"] },
          ],
        },
      },
      {
        title: "Tres niveles",
        diagram: {
          kind: "tabla",
          headers: ["Nivel", "Decide"],
          rows: [
            ["Campaña", "Objetivo"],
            ["Conjunto", "A quién, dónde, cuándo"],
            ["Anuncio", "Qué se ve"],
          ],
        },
      },
      {
        title: "Te da lo que pides",
        diagram: {
          kind: "flujo",
          steps: [
            "Pides clics",
            "Encuentra gente que hace clic",
            "Pocas compras",
            "Cambia el objetivo",
          ],
        },
      },
      {
        title: "Ideas distintas, no colores",
        points: ["Demostración.", "Testimonio real autorizado.", "Respuesta a una duda."],
      },
      {
        title: "¿Cuál anuncio conservas?",
        diagram: {
          kind: "tabla",
          headers: ["Anuncio", "Costo por charla", "Reservas"],
          rows: [
            ["A", "$6.000", "2"],
            ["B", "$3.500", "7"],
            ["C", "$4.000", "5"],
          ],
        },
      },
      {
        title: "Señal de cansancio",
        diagram: {
          kind: "flujo",
          steps: ["Sube la frecuencia", "Bajan los resultados", "Cambia la idea, no solo el color"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pide el resultado que necesitas.",
          "La creatividad hace gran parte del trabajo.",
          "Decide la regla antes de mirar.",
        ],
      },
    ],
    activity: {
      title: "Prueba de tres ideas",
      instructions: `Prepara una campaña completa para un servicio local sin publicarla.

- Escribe objetivo de negocio y objetivo de campaña, con la razón.
- Define el conjunto: ciudad, edad, fechas y presupuesto.
- Crea tres anuncios con ideas distintas: guion, primera frase, texto y llamado.
- Escribe la regla de decisión: días, dinero y qué significa ganar.
- Revisa que no haya promesas prohibidas ni imágenes sin permiso.

Muestra los tres a cinco personas y pregunta qué entendieron en tres segundos. Entrega resultados y cambios.`,
    },
    questions: [
      opcion(
        'Necesitas conversaciones por WhatsApp y eliges "tráfico". ¿Qué puede pasar?',
        "Que consigas clics sin conversaciones",
        ["Que no se muestre", "Que sea gratis", "Que se bloquee WhatsApp"],
        "El sistema busca el resultado que le pediste.",
      ),
      opcion(
        "¿Cuáles anuncios forman una mejor prueba?",
        "Una demostración, un testimonio y una respuesta a una duda",
        ["El mismo en tres tonos de azul", "Tres textos casi iguales", "Uno solo repetido"],
        "Comparas ideas realmente diferentes.",
      ),
      opcion(
        "La frecuencia pasa de 2 a 7 y los resultados caen. ¿Qué indica?",
        "Que el público ya vio demasiado el anuncio",
        ["Que faltan seguidores", "Que hay que esperar un año", "Que el logo es pequeño"],
        "Conviene renovar la idea o ampliar el público.",
      ),
      opcion(
        "¿En qué nivel se define la ciudad?",
        "En el conjunto de anuncios",
        ["En el anuncio", "En el perfil personal", "En la factura"],
        "Allí están público, ubicación y calendario.",
      ),
      vf(
        "Conviene cambiar presupuesto, público y anuncio cada hora durante la prueba.",
        false,
        "Impide que el sistema aprenda y que tú sepas qué funcionó.",
      ),
    ],
    resources: [["Meta Blueprint: cursos gratuitos", "https://www.facebook.com/business/learn"]],
  }),

  "Correos automáticos y segmentos": clase({
    description:
      "Diseñas una secuencia de bienvenida, separas tu lista por comportamiento y respetas la decisión de cada persona.",
    durationMinutes: 40,
    objectives: [
      "Planear una secuencia con un propósito por correo",
      "Segmentar por comportamiento",
      "Cumplir con autorización, horario y salida",
    ],
    topics: ["Secuencias", "Segmentos", "Entregabilidad", "Normas en Colombia"],
    concepts: [
      [
        "Secuencia automática",
        "Serie de correos que se envía cuando ocurre algo, como una suscripción.",
      ],
      ["Entregabilidad", "Capacidad de llegar a la bandeja de entrada y no a spam."],
      ["Doble confirmación", "Paso en el que la persona confirma su suscripción desde su correo."],
      ["Tasa de baja", "Porcentaje de personas que cancelan después de un envío."],
    ],
    theory: `Alguien se suscribe hoy a tu lista. Está interesado **hoy**. Si el primer correo llega en tres semanas, ya no recuerda quién eres.

## Bienvenida

Una secuencia corta aprovecha ese interés:

1. Inmediato: entrega lo prometido y cuenta qué recibirá.
2. Día 2: ayuda con un problema común.
3. Día 5: muestra un caso real.
4. Día 8: presenta una oferta clara.

Cada correo tiene **un** propósito y un llamado. Si compra en el segundo, debe salir de la secuencia: nada molesta más que la oferta de lo que ya pagaste.

## Segmentos que cambian el mensaje

Separa por lo que hicieron: compraron, preguntaron, no abren hace tres meses. Las aperturas son un dato impreciso, porque algunos programas cargan imágenes solos. Da más peso a clics, respuestas y compras.

## Llegar a la bandeja

Autentica tu dominio con SPF, DKIM y DMARC. Nunca compres listas. Limpia direcciones que rebotan y deja de insistir a quien no responde. Los grandes proveedores exigen además una baja sencilla.

## En Colombia

Necesitas autorización previa para usar los datos, según la Ley 1581 de 2012. La Ley 2300 de 2023 limita los mensajes publicitarios: de lunes a viernes entre 7 a. m. y 7 p. m. y sábados de 8 a. m. a 3 p. m., no los domingos ni festivos. Exige también un mecanismo sencillo para cancelar. Programa tus automatizaciones para respetarlo y consulta a un profesional ante casos dudosos.`,
    example: `SECUENCIA: tienda de plantas (ficticia)   Entrada: se suscribe a la guía de riego

#  Cuándo       Asunto                                   Llamado
1  Al instante  Tu guía de riego (y qué te enviaremos)   Descargar
2  Día 2        ¿Hojas amarillas? Tres causas            Leer
3  Día 5        El balcón de Rosa, con luz de tarde      Ver plantas usadas
4  Día 8        Tres plantas difíciles de matar          Comprar

Reglas
  Si compra                  → sale y entra a "cuidados de tu planta"
  Si cae en domingo/festivo  → espera al siguiente día permitido, 9:00
  Si pide la baja            → no recibe nada más, de inmediato

RESULTADO (ejemplo, 400 personas)
  Clics: 1) 210   2) 96   3) 88   4) 60   ·   Compras 22   ·   Bajas 9`,
    exampleLanguage: "text",
    slidesTitle: "El correo correcto, en el momento correcto",
    slides: [
      {
        title: "El interés tiene fecha",
        diagram: {
          kind: "barras",
          items: [
            { label: "Día 0", value: 100 },
            { label: "Día 3", value: 55 },
            { label: "Día 21", value: 12 },
          ],
          unit: "interés (ilustrativo)",
        },
      },
      {
        title: "Cuatro correos, cuatro propósitos",
        diagram: { kind: "flujo", steps: ["Entregar", "Ayudar", "Mostrar", "Ofrecer"] },
      },
      {
        title: "Sabe cuándo salir",
        diagram: {
          kind: "flujo",
          steps: [
            "Compra en el día 2",
            "Sale de la secuencia",
            "Recibe cuidados",
            "Evita la oferta repetida",
          ],
        },
      },
      {
        title: "Segmenta por lo que hicieron",
        diagram: {
          kind: "tabla",
          headers: ["Hizo", "Recibe"],
          rows: [
            ["Compró", "Cuidados y reposición"],
            ["Preguntó", "Respuesta a su duda"],
            ["Nada en 90 días", "Una despedida amable"],
          ],
        },
      },
      {
        title: "Horario para publicidad en Colombia",
        diagram: {
          kind: "tabla",
          headers: ["Día", "Ventana"],
          rows: [
            ["Lunes a viernes", "7 a. m. a 7 p. m."],
            ["Sábado", "8 a. m. a 3 p. m."],
            ["Domingo y festivo", "No enviar"],
          ],
        },
        note: "Ley 2300 de 2023. Verifica cambios.",
      },
      {
        title: "Camino a la bandeja",
        points: ["Dominio autenticado.", "Lista propia, nunca comprada.", "Baja en un clic."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un propósito por correo.",
          "El comportamiento manda.",
          "Salir debe ser tan fácil como entrar.",
        ],
      },
    ],
    activity: {
      title: "Tu secuencia de bienvenida",
      instructions: `Diseña una para una organización real.

- Escribe los cuatro correos completos, con asunto de máximo 50 caracteres.
- Dibuja entradas, salidas y qué ocurre en domingo.
- Define tres segmentos por comportamiento y un mensaje para cada uno.
- Redacta el texto de autorización y el enlace de baja.
- Pide a dos personas que lean solo los asuntos y digan cuál abrirían.

Entrega textos, dibujo y cambios. Prueba con tu propio correo, nunca con direcciones ajenas sin permiso.`,
    },
    questions: [
      opcion(
        "Alguien compra después del segundo correo. ¿Qué debe pasar?",
        "Sale de la secuencia de venta",
        ["Recibe la oferta tres veces", "Se borra su compra", "Se le escribe a otra persona"],
        "El mensaje debe reflejar lo que ya hizo.",
      ),
      opcion(
        "¿Cuál señal es más confiable que la apertura?",
        "El clic o la respuesta",
        ["La hora", "El color del botón", "El tamaño del logo"],
        "Las aperturas pueden registrarse automáticamente.",
      ),
      opcion(
        "Te ofrecen una lista de diez mil correos. ¿Qué haces?",
        "Rechazarla: esas personas no te autorizaron",
        ["Comprarla y enviar el domingo", "Usar solo la mitad", "Cambiar los nombres"],
        "Incumple la ley y daña tu reputación de envío.",
      ),
      opcion(
        "Tu automatización enviaría publicidad un domingo en Colombia. ¿Qué configuras?",
        "Esperar al siguiente día y hora permitidos",
        ["Enviarla a medianoche", "Enviarla dos veces", "Quitar el enlace de baja"],
        "La Ley 2300 de 2023 excluye domingos y festivos.",
      ),
      vf(
        "Cada correo de una secuencia debería tener un propósito principal.",
        true,
        "Con varios llamados, la persona no sabe qué hacer.",
      ),
    ],
    resources: [
      [
        "Ley 2300 de 2023 (Función Pública)",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=213990",
      ],
    ],
  }),

  "Analítica con Google Analytics": clase({
    description:
      "Etiquetas enlaces, eliges eventos clave y respondes preguntas de negocio sin ahogarte en informes.",
    durationMinutes: 45,
    objectives: [
      "Definir qué medir antes de abrir la herramienta",
      "Usar parámetros UTM de forma ordenada",
      "Interpretar datos con sus límites",
    ],
    topics: ["Plan de medición", "Eventos", "UTM", "Límites y privacidad"],
    concepts: [
      ["Evento", "Interacción registrada, como ver una página o enviar un formulario."],
      ["Evento clave", "Evento que marcas por ser importante para el negocio."],
      [
        "Parámetros UTM",
        "Etiquetas agregadas a un enlace para saber de qué campaña vino la visita.",
      ],
      ["Atribución", "Regla para repartir el crédito de un resultado entre varios contactos."],
    ],
    theory: `"Tuvimos 5.000 visitas." ¿Y? Puede ser un éxito o un error de un robot. Un número sin pregunta es decoración.

## Pregunta primero

Escribe un plan corto: objetivo, pregunta, evento que la responde y decisión posible. "¿El boletín trae inscripciones?" requiere saber quién llegó desde el boletín y quién se inscribió.

## Eventos

Google Analytics 4 registra **eventos**. Algunos son automáticos, como \`page_view\` o \`scroll\`; otros los configuras, como \`generate_lead\`. Marca como **evento clave** solo lo que importa: un formulario enviado, una compra. Si marcas las visitas, todo parecerá un triunfo.

## Etiqueta tus enlaces

Agrega **UTM** a los enlaces que compartes fuera de tu sitio:

- \`utm_source\`: de dónde, \`boletin\`.
- \`utm_medium\`: tipo de canal, \`email\`.
- \`utm_campaign\`: cuál campaña, \`matriculas-enero\`.

Usa minúsculas y una lista acordada: \`Email\`, \`email\` y \`correo\` aparecerán como tres cosas. No los uses en enlaces internos, porque borran el origen verdadero.

## Leer con humildad

Los datos nunca están completos: hay bloqueadores, personas que rechazan las cookies y alguien que vio tu anuncio en el celular y compró en la oficina. Por eso los números de la red social y los de Analytics no coinciden. Compara tendencias dentro de una misma herramienta.

## Privacidad

Informa y pide consentimiento cuando corresponda. Nunca envíes nombres, correos ni cédulas a Analytics, tampoco dentro de la dirección de la página.

Termina cada informe con una frase: "Por eso, haremos…". Si no puedes, sobra el informe.`,
    example: `PLAN DE MEDICIÓN: taller de cerámica (ficticio)

Pregunta                     Evento clave      Decisión
¿El boletín llena cupos?     inscripcion_ok    seguir o cambiar el contenido
¿La página convence?         clic_whatsapp     mejorar preguntas frecuentes

ENLACE DEL BOLETÍN
https://taller.example/enero
  ?utm_source=boletin&utm_medium=email&utm_campaign=enero

RESULTADO (ejemplo, enero)
Fuente / medio         Sesiones   Inscripciones   Tasa
boletin / email             180              18   10,0 %
instagram / social          900              18    2,0 %
google / organic            400              20    5,0 %

Lectura: Instagram trae cinco veces más visitas que el boletín y las mismas inscripciones.
Por eso: en febrero invitaremos desde Instagram a suscribirse al boletín.`,
    exampleLanguage: "text",
    slidesTitle: "Saber qué funcionó",
    slides: [
      {
        title: "Un número no es una respuesta",
        diagram: {
          kind: "flujo",
          steps: ["5.000 visitas", "¿Quiénes?", "¿Qué hicieron?", "¿Qué cambia?"],
        },
      },
      {
        title: "Mide lo que decide",
        diagram: {
          kind: "tabla",
          headers: ["Marca como clave", "No marques"],
          rows: [
            ["Compra", "Vista de página"],
            ["Formulario enviado", "Desplazamiento"],
          ],
        },
      },
      {
        title: "Etiqueta el enlace",
        code: {
          language: "text",
          source: `?utm_source=boletin
&utm_medium=email
&utm_campaign=enero`,
        },
      },
      {
        title: "Orden en los nombres",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Desorden", items: ["Email", "email", "correo", "E-mail"] },
            { title: "Orden", items: ["email"] },
          ],
        },
      },
      {
        title: "Visitas no son inscripciones",
        diagram: {
          kind: "barras",
          items: [
            { label: "Boletín", value: 10 },
            { label: "Google", value: 5 },
            { label: "Instagram", value: 2 },
          ],
          unit: "% que se inscribe (ejemplo)",
        },
      },
      {
        title: "Lo que no ves",
        points: ["Bloqueadores.", "Consentimiento rechazado.", "Dos dispositivos, una persona."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pregunta, evento, decisión.",
          "UTM en minúsculas y con lista.",
          'Termina con "por eso, haremos…".',
        ],
      },
    ],
    activity: {
      title: "Medir una campaña de principio a fin",
      instructions: `Usa un sitio propio o la cuenta de demostración de Google.

- Escribe tres preguntas con evento y decisión.
- Crea una lista de nombres UTM y arma cinco enlaces.
- Explica qué evento marcarías como clave y cuál no.
- Encuentra las tres fuentes con mejor **tasa**, no con más visitas.
- Escribe un informe de diez líneas que termine en una acción.

Entrega el informe y dos razones por las que los datos podrían estar incompletos.`,
    },
    questions: [
      opcion(
        "¿Cuál debe ser un evento clave en un taller?",
        "Inscripción enviada",
        ["Cada página vista", "Cada desplazamiento", "Cada imagen cargada"],
        "Representa un resultado del negocio.",
      ),
      opcion(
        "Una fuente trae 200 visitas y 20 compras; otra, 1.000 visitas y 20 compras. ¿Cuál tiene mejor tasa?",
        "La de 200 visitas",
        ["La de 1.000", "Son iguales", "No se puede calcular"],
        "20 de 200 es 10 %; 20 de 1.000 es 2 %.",
      ),
      opcion(
        "¿Por qué no usar UTM en enlaces internos?",
        "Porque reemplazan el origen real de la visita",
        ["Porque son ilegales", "Porque pesan mucho", "Porque solo sirven en correos"],
        "La sesión parecería venir de tu propio enlace.",
      ),
      opcion(
        "¿Qué dato nunca debe llegar a Analytics?",
        "El correo o la cédula de una persona",
        ["La página visitada", "El tipo de dispositivo", "El nombre de la campaña"],
        "Son datos que identifican y no deben enviarse.",
      ),
      vf(
        "Es normal que Instagram y Analytics muestren cifras distintas.",
        true,
        "Miden con reglas y accesos diferentes.",
      ),
    ],
    resources: [
      [
        "Google Analytics: acerca de los eventos",
        "https://support.google.com/analytics/answer/9322688?hl=es",
      ],
      [
        "Google Analytics: crear eventos clave",
        "https://support.google.com/analytics/answer/12844695?hl=es",
      ],
    ],
  }),

  "Conversión y página de destino": clase({
    description:
      "Construyes una página con un solo objetivo, quitas obstáculos y pruebas cambios con criterio.",
    durationMinutes: 40,
    objectives: [
      "Ordenar los elementos de una página de destino",
      "Detectar fricciones",
      "Plantear una prueba comparativa",
    ],
    topics: ["Una acción", "Estructura", "Fricción", "Pruebas"],
    concepts: [
      ["Página de destino", "Página creada para que quien llega realice una acción concreta."],
      ["Tasa de conversión", "Porcentaje de visitantes que realiza la acción."],
      ["Fricción", "Todo lo que hace más difícil o dudoso completar la acción."],
      ["Prueba A/B", "Comparación de dos versiones mostradas al azar a grupos distintos."],
    ],
    theory: `Pagas por llevar a cien personas a tu tienda. Al entrar encuentran siete puertas, música fuerte y nadie que indique la caja. Se van tres minutos después. Muchas páginas son así.

## Una página, una acción

Decide qué debe ocurrir: reservar, comprar, escribir. Todo lo que no ayude, sale: menús largos, otros productos, enlaces a redes.

## Orden

1. **Titular** que continúa la promesa del anuncio.
2. Qué obtiene la persona y para quién es.
3. Botón que dice lo que pasará: "Reservar mi clase", no "Enviar".
4. Prueba real: fotos, reseñas autorizadas, garantías.
5. Dudas: precio, tiempos, devoluciones.
6. Botón otra vez.

## Quitar piedras

Cada campo del formulario cuesta. ¿Necesitas la dirección para agendar una llamada? Muestra el precio total desde el inicio: los costos sorpresa al final hacen abandonar. Prueba tú mismo desde un celular con datos lentos.

## Honestidad

Los trucos funcionan una vez: contadores falsos, "quedan 2" inventado, casillas marcadas, bajas escondidas. Se llaman **patrones oscuros**, rompen la confianza y pueden ser publicidad engañosa según el Estatuto del Consumidor.

## Probar

Pregunta primero a cinco personas qué entienden: es barato y revela lo grande. La prueba A/B sirve cuando tienes bastante tráfico. Cambia una idea, reparte al azar, define de antemano cuánto durará y no la detengas al primer resultado bueno. Con 40 visitas, pasar de 2 a 4 ventas puede ser pura suerte.`,
    example: `ANUNCIO     "Aprende a nadar de adulto, sin vergüenza"

ANTES                                     DESPUÉS
Bienvenidos a AquaClub                    Aprende a nadar de adulto, desde cero
Menú con 9 opciones                       Sin menú
"Excelencia desde 1998"                   Grupos de 6 personas, piscina de 1,30 m
Formulario de 11 campos                   Nombre y WhatsApp
Botón "Enviar"                            "Reservar clase de prueba, $15.000"
Precio al escribir                        Precio visible y política de cambios

RESULTADO (ejemplo ficticio, 4 semanas, reparto al azar)
             Visitas   Reservas   Tasa
  Antes        1.000        20    2,0 %
  Después      1.000        46    4,6 %

No se sabe cuál cambio pesó más: se cambió todo. Siguiente prueba: solo el titular.`,
    exampleLanguage: "text",
    slidesTitle: "De la visita a la acción",
    slides: [
      {
        title: "Siete puertas y ninguna caja",
        diagram: { kind: "flujo", steps: ["Anuncio claro", "Página confusa", "Dudas", "Se va"] },
      },
      {
        title: "Orden que responde",
        diagram: {
          kind: "flujo",
          steps: ["Promesa", "Para quién", "Acción", "Prueba", "Dudas", "Acción"],
        },
      },
      {
        title: "Cada campo cuesta",
        diagram: {
          kind: "barras",
          items: [
            { label: "2 campos", value: 46 },
            { label: "5 campos", value: 33 },
            { label: "11 campos", value: 20 },
          ],
          unit: "reservas de cada 1.000 (ilustrativo)",
        },
      },
      {
        title: "Un botón que avisa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Ambiguo", items: ['"Enviar"', '"Clic aquí"'] },
            { title: "Claro", items: ['"Reservar mi clase, $15.000"'] },
          ],
        },
      },
      {
        title: "Trucos que cobran después",
        points: [
          "Contador falso.",
          '"Quedan 2" inventado.',
          "Casilla ya marcada.",
          "Baja escondida.",
        ],
      },
      {
        title: "¿Suerte o mejora?",
        diagram: {
          kind: "tabla",
          headers: ["Visitas", "Antes", "Después", "¿Confías?"],
          rows: [
            ["40", "2", "4", "Muy poco"],
            ["1.000", "20", "46", "Mucho más"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una página, una acción.",
          "Quita dudas y campos.",
          "Sin trampas: la confianza también convierte.",
        ],
      },
    ],
    activity: {
      title: "Rediseña una página de destino",
      instructions: `Elige un anuncio real y la página a la que lleva.

- Haz una captura y marca cada fricción.
- Escribe la única acción y elimina lo que no la apoye.
- Rediseña en papel o Figma con el orden de la clase.
- Muestra ambas a cinco personas durante cinco segundos y pregunta qué se ofrece.
- Plantea una prueba A/B: qué cambia, cuánto dura y qué decide.

Entrega el antes, el después y las respuestas. Verifica que no uses ningún patrón engañoso.`,
    },
    questions: [
      opcion(
        "¿Qué debe hacer el titular de la página de destino?",
        "Continuar la promesa del anuncio",
        ["Dar la bienvenida", "Contar la historia de la empresa", "Mostrar nueve opciones"],
        "La persona confirma que llegó al lugar correcto.",
      ),
      opcion(
        "1.200 visitas y 60 reservas. ¿Cuál es la tasa de conversión?",
        "5 %",
        ["20 %", "2 %", "60 %"],
        "60 dividido entre 1.200 es 0,05.",
      ),
      opcion(
        "¿Cuál es un patrón engañoso?",
        "Un contador que se reinicia en cada visita",
        ["Mostrar el precio total", "Un formulario de dos campos", "Una reseña real autorizada"],
        "Finge una urgencia que no existe.",
      ),
      opcion(
        "Con 40 visitas, la versión nueva vendió 4 y la vieja 2. ¿Qué concluyes?",
        "Que faltan datos",
        ["Que duplica las ventas", "Que la vieja es mala", "Que hay que borrar ambas"],
        "Una diferencia tan pequeña puede ser azar.",
      ),
      vf(
        "El costo de envío que aparece al final es una fricción frecuente.",
        true,
        "Conviene mostrar el total desde el comienzo.",
      ),
    ],
    resources: [
      ["SIC: protección del consumidor", "https://www.sic.gov.co/tema/proteccion-del-consumidor"],
    ],
  }),

  "Planear una campaña completa": clase({
    description:
      "Unes investigación, mensaje, canales, presupuesto y medición en una campaña coherente y presentable.",
    durationMinutes: 50,
    objectives: [
      "Redactar un brief",
      "Coordinar piezas y canales en el tiempo",
      "Presentar resultados y aprendizajes",
    ],
    topics: ["Brief", "Concepto y piezas", "Calendario y presupuesto", "Cierre"],
    concepts: [
      ["Campaña", "Conjunto coordinado de acciones con un mensaje, un plazo y una meta."],
      ["Brief", "Documento breve que explica problema, público, objetivo y límites."],
      ["Concepto", "Idea central que une todas las piezas."],
      [
        "Informe de cierre",
        "Documento que compara lo planeado con lo ocurrido y registra aprendizajes.",
      ],
    ],
    theory: `Una campaña no es publicar mucho durante un mes. Es una idea contada de varias formas, a la misma gente, con un fin y una fecha.

## El brief

Una página: situación, objetivo con número y fecha, público, qué piensa hoy y qué queremos que piense, mensaje, límites y presupuesto. Si el cliente no lo aprueba, todavía no empieces a diseñar.

## La idea

El **concepto** debe caber en una frase y servir para un afiche, un video y un mensaje de voz. "Lo reparamos contigo" funciona para un taller de bicicletas que enseña mientras arregla. Prueba la frase con tres personas del público.

## Fases

- **Expectativa**: despertar interés.
- **Lanzamiento**: mostrar la propuesta.
- **Refuerzo**: responder dudas, mostrar casos.
- **Cierre**: última oportunidad verdadera.

Cada pieza lleva responsable, fecha, enlace con UTM y estado.

## Dinero

Incluye producción, pauta, herramientas y tu tiempo. Guarda alrededor de un 10 % para imprevistos. Calcula al revés: si necesitas 40 ventas y convierte el 4 %, requieres unas 1.000 visitas. ¿Alcanza el presupuesto para traerlas? Si no, cambia la meta antes de empezar.

## Antes de salir

Prueba enlaces, precios, permisos de imagen, inventario y quién responderá los mensajes. Muchas campañas fracasan porque **funcionan** y nadie contesta.

## Cierre

Compara meta y resultado, explica qué ayudó y qué no, y qué harías distinto. Un mal resultado bien explicado vale más que un informe que solo muestra lo bonito.`,
    example: `BRIEF: "Lo reparamos contigo"   taller de bicicletas (ficticio)

Situación     en febrero caen los servicios; la gente teme cobros sorpresa
Objetivo      40 mantenimientos entre el 1 y el 28 de febrero (hoy: 22)
Público       personas que van en bicicleta al trabajo, a menos de 5 km
Hoy piensa    "me van a cambiar piezas que no hacen falta"
Queremos      "me muestran y yo decido"
Límites       no prometer "el mismo día"; logo sin cambios
Presupuesto   $900.000: pauta 500, video 200, afiches 110, reserva 90 (miles)

Fase          Fechas    Pieza                               Responsable
Expectativa   1 a 4     video: "esto suena mal, ¿qué es?"   Nico
Lanzamiento   5 a 12    revisión de 10 puntos, $35.000      Nico, Sara
Refuerzo      13 a 22   tres clientes reales, autorizados   Sara
Cierre        23 a 28   últimos cupos REALES de la agenda   Sara

CUENTA INVERSA    40 servicios / 4 % = 1.000 visitas a la página`,
    exampleLanguage: "text",
    slidesTitle: "Una campaña de principio a fin",
    slides: [
      {
        title: "Una idea, muchas formas",
        diagram: {
          kind: "flujo",
          steps: ['"Lo reparamos contigo"', "Video", "Afiche", "Mensaje", "Página"],
        },
      },
      {
        title: "El brief en siete líneas",
        points: [
          "Situación.",
          "Objetivo con fecha.",
          "Público.",
          "Qué piensa hoy.",
          "Qué queremos que piense.",
          "Límites.",
          "Presupuesto.",
        ],
      },
      {
        title: "Cuatro fases",
        diagram: { kind: "flujo", steps: ["Expectativa", "Lanzamiento", "Refuerzo", "Cierre"] },
      },
      {
        title: "Calcula al revés",
        diagram: {
          kind: "flujo",
          steps: ["40 ventas", "Convierte 4 %", "1.000 visitas", "¿Alcanza el dinero?"],
        },
      },
      {
        title: "¿En qué se va el presupuesto?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Pauta", value: 500 },
            { label: "Video", value: 200 },
            { label: "Afiches", value: 110 },
            { label: "Reserva", value: 90 },
          ],
          unit: "miles de pesos (ejemplo)",
        },
      },
      {
        title: "¿Y si funciona?",
        points: ["¿Hay inventario?", "¿Quién responde?", "¿Hasta cuándo es el precio?"],
      },
      {
        title: "Tu proyecto final",
        points: [
          "Una campaña para una organización real.",
          "Con números honestos.",
          "Y un aprendizaje que nadie esperaba.",
        ],
      },
    ],
    activity: {
      title: "Proyecto final de la carrera",
      instructions: `Crea una campaña completa para una organización de tu ciudad y preséntala en diez minutos.

- Investigación breve, segmento elegido y brief aprobado por la organización.
- Concepto y al menos cinco piezas: una página de destino, dos anuncios, un correo y un video corto.
- Calendario con responsables, presupuesto con cuenta inversa y enlaces UTM.
- Plan de medición con tres preguntas.
- Si se ejecuta, informe de cierre; si no, una prueba con diez personas.

Entrega todo en una carpeta ordenada, separa datos reales y supuestos, y defiende dos decisiones que descartaste.`,
    },
    questions: [
      opcion(
        "Necesitas 30 ventas y tu página convierte el 3 %. ¿Cuántas visitas requieres?",
        "1.000",
        ["90", "300", "10.000"],
        "30 dividido entre 0,03 es 1.000.",
      ),
      opcion(
        "¿Qué hace un buen concepto de campaña?",
        "Une todas las piezas con una sola idea",
        ["Cambia en cada publicación", "Enumera todos los productos", "Reemplaza el presupuesto"],
        "Las piezas se refuerzan entre sí.",
      ),
      opcion(
        "El presupuesto no alcanza para las visitas necesarias. ¿Qué haces antes de empezar?",
        "Ajustar la meta, el presupuesto o la oferta",
        ["Lanzar y esperar suerte", "Ocultarlo en el informe", "Comprar seguidores"],
        "Es mejor corregir el plan que explicar un fracaso previsible.",
      ),
      opcion(
        "¿Qué debe incluir el informe de cierre?",
        "Meta, resultado, razones y cambios",
        ["Solo los números buenos", "Solo capturas", "Únicamente el gasto"],
        "Permite aprender para la siguiente campaña.",
      ),
      vf(
        'Decir "últimos cupos" es válido aunque queden muchos.',
        false,
        "Es información falsa que engaña al consumidor.",
      ),
    ],
    resources: [["Think with Google: casos e ideas", "https://business.google.com/es-all/think/"]],
  }),
};

export default content;
