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
      ["SIC: protección del consumidor", "https://www.sic.gov.co/proteccion-del-consumidor"],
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
  "Marca y branding": clase({
    description:
      "Defines qué promete una marca, cómo se ve y cómo habla, y lo compruebas en cada punto de contacto.",
    durationMinutes: 40,
    objectives: [
      "Diferenciar marca, logotipo e identidad",
      "Definir promesa y personalidad",
      "Revisar la coherencia entre canales",
    ],
    topics: ["Qué es una marca", "Posicionamiento", "Identidad visual y verbal", "Coherencia"],
    concepts: [
      ["Marca", "Conjunto de ideas y expectativas que la gente asocia con un nombre."],
      ["Branding", "Trabajo de construir y cuidar esas asociaciones."],
      ["Posicionamiento", "Lugar que se busca ocupar en la mente frente a otras opciones."],
      ["Punto de contacto", "Momento en que alguien se encuentra con la marca."],
    ],
    theory: `Dos panaderías venden el mismo pan. De una dicen "la que siempre abre a las cinco"; de la otra, nada. La primera tiene **marca**, aunque su letrero sea pintado a mano.

## No es el logo

El logotipo es la firma. La identidad reúne lo visible: colores, letras, fotos y palabras. La marca es lo que queda en la cabeza de la gente después de comprar, esperar y reclamar. Tú propones; ellos deciden.

## Primero la promesa

Completa: "Para *quién*, somos *qué*, que *beneficio*, porque *prueba*". Si un competidor puede firmar la misma frase, todavía no estás **posicionado**. "Calidad y buen servicio" lo dice todo el mundo.

Escoge tres rasgos de personalidad con su límite: "cercana, pero no confianzuda". Ese "pero" ayuda más que el adjetivo.

## Después lo visible

- Logotipo legible en un celular y en un solo color.
- Dos o tres colores con contraste suficiente.
- Una o dos familias de letra.
- Estilo de fotografía.
- Palabras que usas y palabras que evitas.

Antes de adoptar un nombre, consulta si ya está registrado como marca; en Colombia, en la Superintendencia de Industria y Comercio.

## Donde se gana o se pierde

Haz la lista de contactos: anuncio, chat, empaque, factura, reclamo. Una marca "cercana" que responde en tres días con un texto copiado se desmiente sola. Corrige primero la experiencia y después el anuncio.

Todo cabe en una guía de dos páginas con ejemplos de sí y de no. Un manual de ochenta que nadie abre no protege nada.`,
    example: `GUÍA BREVE · Panadería "Cinco en Punto" (marca inventada)

PROMESA
  Para quienes madrugan a trabajar en el sur, somos la panadería
  que ya tiene pan caliente a las 5:00, porque horneamos desde las 3:00.

PERSONALIDAD       SÍ                               NO
  Puntual          "Listo a las 5:00"               "Lo antes posible"
  Cálida           "Buenos días, vecina"            "Holiii bebé"
  Sencilla         "Pan de queso, $2.500"           "Experiencia artesanal premium"

CONTACTOS                 ¿CUMPLE?   ARREGLO
  Letrero                 Sí
  WhatsApp a las 5:10     No         Mensaje automático con lo que hay y precio
  Empaque                 A medias   Agregar hora de horneado
  Reclamo                 No         Responder el mismo día y reponer el producto`,
    exampleLanguage: "text",
    slidesTitle: "Lo que dicen de ti cuando no estás",
    slides: [
      {
        title: '"La que siempre abre a las cinco"',
        points: ["Nadie habló del logo.", "Es una promesa cumplida muchas veces."],
      },
      {
        title: "Tres cosas distintas",
        diagram: {
          kind: "tabla",
          headers: ["Término", "Es"],
          rows: [
            ["Logotipo", "La firma"],
            ["Identidad", "Lo que se ve y se oye"],
            ["Marca", "Lo que la gente recuerda"],
          ],
        },
      },
      {
        title: "¿La podría firmar tu competencia?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí, no sirve", items: ["Calidad y buen servicio"] },
            { title: "No, sirve", items: ["Pan caliente a las 5:00"] },
          ],
        },
      },
      {
        title: "Adjetivo con límite",
        points: [
          "Cercana, pero no confianzuda.",
          "Experta, pero no arrogante.",
          "Divertida, pero no con los reclamos.",
        ],
      },
      {
        title: "Piezas mínimas",
        diagram: { kind: "flujo", steps: ["Logotipo", "Colores", "Letras", "Fotos", "Palabras"] },
      },
      {
        title: "La marca se prueba en el reclamo",
        diagram: {
          kind: "flujo",
          steps: ["Anuncio", "Compra", "Empaque", "Reclamo", "Lo que cuenta después"],
        },
      },
      {
        title: "Dos páginas que sí se usan",
        points: ["Promesa y prueba.", "Tres rasgos con sí y no.", "Contactos por corregir."],
      },
    ],
    activity: {
      title: "Marca de un negocio que no tiene una",
      instructions: `Elige un negocio pequeño de tu entorno, con permiso de quien lo atiende.

- Pregunta a tres clientes: "si se lo recomendaras a alguien, ¿qué dirías?".
- Escribe la promesa y comprueba que un competidor no pueda firmarla.
- Define tres rasgos con límite y ejemplos de sí y de no.
- Revisa cinco puntos de contacto y propone un arreglo barato para el peor.
- Entrega una guía de máximo dos páginas.`,
    },
    questions: [
      opcion(
        "¿Qué es la marca de un negocio?",
        "Lo que la gente recuerda y espera de él",
        ["El archivo del logotipo", "La cuenta de Instagram", "El color de la fachada"],
        "Se construye con cada experiencia, no solo con lo visual.",
      ),
      opcion(
        "¿Cuál frase ayuda a posicionar?",
        '"Reparamos tu bicicleta el mismo día o el arreglo es gratis"',
        ['"Calidad y buen servicio"', '"Los mejores del mercado"', '"Tu mejor opción"'],
        "Es concreta, diferente y se puede comprobar.",
      ),
      opcion(
        '¿Para qué sirve escribir "cercana, pero no confianzuda"?',
        "Para marcar el límite del tono",
        ["Para alargar la guía", "Para evitar usar colores", "Para copiar a otra marca"],
        "El límite guía decisiones reales.",
      ),
      opcion(
        "La marca promete rapidez y responde los reclamos en cuatro días. ¿Qué corriges primero?",
        "El tiempo de respuesta",
        ["El color del anuncio", "El eslogan", "El tamaño del logo"],
        "La experiencia desmiente la promesa.",
      ),
      vf(
        "Antes de adoptar un nombre conviene consultar si está registrado como marca.",
        true,
        "Evita conflictos y tener que cambiarlo después.",
      ),
    ],
    resources: [
      ["Superintendencia de Industria y Comercio: marcas", "https://www.sic.gov.co/marcas"],
    ],
  }),

  "El embudo: dónde se pierde la gente": clase({
    description:
      "Dibujas el recorrido hasta la compra, calculas cuántas personas pasan cada etapa y arreglas la que más pierde.",
    durationMinutes: 40,
    objectives: [
      "Definir etapas observables",
      "Calcular tasas de paso",
      "Elegir una mejora por etapa",
    ],
    topics: ["Qué es un embudo", "Etapas", "Tasas de paso", "Priorizar"],
    concepts: [
      ["Embudo", "Representación de las etapas entre conocer una marca y comprarle."],
      ["Tasa de paso", "Porcentaje de personas que avanzan de una etapa a la siguiente."],
      ["Fuga", "Etapa donde se pierde una proporción de personas inusualmente grande."],
      ["Retención", "Capacidad de que un cliente vuelva a comprar."],
    ],
    theory: `Un taller de bicicletas quería "más anuncios". De cada cien personas que escribían por WhatsApp, ochenta no recibían respuesta el mismo día. Más anuncios solo habrían llenado un balde roto.

## Dibuja tu recorrido

Hay nombres famosos para las etapas, pero sirven más las **acciones observables** de tu negocio: vio el anuncio, visitó, escribió, recibió precio, compró, volvió. Si no puedes contarla, no es una etapa.

La gente no avanza en línea recta: compara, desaparece y regresa. El embudo es un mapa simplificado, no una ley.

## Calcula el paso

**Tasa de paso** = personas en una etapa ÷ personas en la anterior × 100. Usa el mismo período y personas, no clics repetidos. También mira el total: compras ÷ visitas.

## Encuentra la fuga

No es siempre el porcentaje más bajo: de ver un anuncio a hacer clic es normal perder a casi todos. Compara con tus meses anteriores y pregunta dónde un arreglo pequeño salvaría más ventas.

## Un remedio para cada etapa

- Pocos te conocen: alcance y recomendaciones.
- Visitan y no escriben: propuesta clara, precio y botón visible.
- Escriben y no compran: respuesta rápida, fotos y condiciones.
- Compran una vez: seguimiento útil y buena entrega.

Cambia una cosa, espera suficientes datos y compara. Pregunta también a quien se fue: "¿qué te hizo dudar?". El número dice dónde; la persona dice por qué.

No tapes fugas con trucos: contadores falsos o costos escondidos suben ventas hoy y reclamos mañana.`,
    example: `TALLER "DOS RUEDAS" · marzo (datos inventados)

 Etapa                 Personas   Paso desde la anterior
 Vieron el anuncio     12.000     —
 Visitaron la página      600     5 %
 Escribieron              120     20 %
 Recibieron respuesta      24     20 %   ← fuga
 Agendaron                 18     75 %
 Volvieron en 6 meses       9     50 %

SI SE RESPONDE A 96 DE 120 (80 %) Y AGENDA EL 75 %
 96 × 0,75 = 72 citas, en vez de 18, con el mismo anuncio

DECISIÓN: respuesta automática con precios y turnos + persona a cargo de 8 a 6
MEDIR: dos semanas · NO tocar el anuncio mientras tanto`,
    exampleLanguage: "text",
    slidesTitle: "Encuentra la fuga",
    slides: [
      {
        title: "El balde roto",
        diagram: {
          kind: "flujo",
          steps: ["Más anuncios", "Más mensajes", "Nadie responde", "Mismas ventas"],
        },
      },
      {
        title: "Etapas que se pueden contar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Difícil de contar", items: ['"Siente interés"'] },
            { title: "Se puede contar", items: ['"Escribió por WhatsApp"'] },
          ],
        },
      },
      {
        title: "¿Dónde está la fuga?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Escribieron", value: 120 },
            { label: "Recibieron respuesta", value: 24 },
            { label: "Agendaron", value: 18 },
          ],
          unit: "personas (inventado)",
        },
      },
      {
        title: "La cuenta",
        diagram: {
          kind: "flujo",
          steps: ["24 respondidas", "÷ 120 que escribieron", "× 100", "20 %"],
        },
      },
      {
        title: "Un remedio distinto",
        diagram: {
          kind: "tabla",
          headers: ["Fuga", "Prueba"],
          rows: [
            ["No te conocen", "Alcance y recomendaciones"],
            ["Visitan, no escriben", "Precio y botón claros"],
            ["Escriben, no compran", "Responder antes"],
            ["No vuelven", "Seguimiento útil"],
          ],
        },
      },
      {
        title: "El número dice dónde, la persona dice por qué",
        points: ["Mide el paso.", 'Pregunta: "¿qué te hizo dudar?"', "Cambia una sola cosa."],
      },
      {
        title: "No tapes con trampas",
        points: ["Sin contadores falsos.", "Sin costos escondidos.", "Sin urgencia inventada."],
      },
    ],
    activity: {
      title: "Radiografía de un recorrido",
      instructions: `Usa un negocio conocido o los datos de una feria, rifa o inscripción de tu comunidad.

- Define entre cuatro y seis etapas que se puedan contar.
- Consigue o estima los números y marca con claridad cuáles son estimados.
- Calcula cada paso y el total.
- Elige la fuga que atenderías y calcula cuántas personas más llegarían al final si mejoras diez puntos.
- Diseña la prueba: cambio, tiempo y número que decidirá.`,
    },
    questions: [
      opcion(
        "Escribieron 80 personas y compraron 20. ¿Cuál es la tasa de paso?",
        "25 %",
        ["20 %", "80 %", "4 %"],
        "20 ÷ 80 × 100.",
      ),
      opcion(
        "¿Cuál es una etapa bien definida?",
        "Pidió cotización",
        ["Le gustó la marca", "Está casi convencido", "Tiene buena actitud"],
        "Se puede observar y contar.",
      ),
      opcion(
        "Muchos escriben y pocos reciben respuesta. ¿Qué haces primero?",
        "Mejorar la atención",
        ["Duplicar la publicidad", "Cambiar el logo", "Abrir otra red social"],
        "Más anuncios aumentarían la gente sin respuesta.",
      ),
      opcion(
        "¿Por qué no basta mirar el porcentaje más bajo?",
        "Algunas etapas pierden mucha gente de forma normal",
        ["Los porcentajes no sirven", "Siempre es el último", "Porque hay que mirar el más alto"],
        "Se compara con tu historial y con lo que un arreglo puede ganar.",
      ),
      vf(
        "Las personas avanzan siempre en línea recta por el embudo.",
        false,
        "Comparan, salen y regresan; es una simplificación.",
      ),
    ],
    resources: [
      [
        "Google Analytics: exploración del embudo de conversión",
        "https://support.google.com/analytics/answer/9327974?hl=es",
      ],
    ],
  }),

  "Presupuesto de una campaña": clase({
    description:
      "Calculas cuánto puedes pagar por un cliente, repartes el dinero por canal y defines cuándo detener el gasto.",
    durationMinutes: 40,
    objectives: [
      "Calcular el costo máximo por cliente",
      "Repartir un presupuesto",
      "Definir reglas para seguir o parar",
    ],
    topics: ["Costos completos", "Margen y tope", "Reparto", "Control del gasto"],
    concepts: [
      ["Margen", "Lo que queda de una venta después de los costos de producir y entregar."],
      ["Costo por cliente", "Gasto total de la campaña dividido entre los clientes obtenidos."],
      [
        "Presupuesto diario medio",
        "Cantidad promedio por día que indicas a una plataforma de anuncios.",
      ],
      ["Regla de parada", "Condición escrita de antemano para detener o cambiar una campaña."],
    ],
    theory: `"Pongamos trescientos mil a ver qué pasa." Lo que pasa es que en dos semanas nadie sabe si salió bien, porque nadie dijo qué era salir bien.

## Todo cuenta

El presupuesto no es solo publicidad. Incluye diseño, video, herramientas, descuentos, comisiones y **tu tiempo**. Una campaña con $200.000 en anuncios y 20 horas de trabajo cuesta bastante más.

## ¿Cuánto puedo pagar por un cliente?

Vendes un curso de costura a $180.000 y te cuesta $100.000 darlo. Tu **margen** es $80.000. Si pagas $90.000 por alumna, pierdes en cada venta. Decide qué parte del margen usarás, por ejemplo la mitad: tope de $40.000. Si muchos clientes repiten, puedes pagar más, pero con datos de repetición, no con esperanza.

## De la meta al dinero

Diez alumnas × $40.000 = $400.000. Si no los tienes, baja la meta o busca un canal más barato. No al revés.

## Repartir

Destina la mayor parte a lo que ya funciona, una parte a probar algo nuevo y una reserva. No dividas $200.000 entre cinco canales: ninguno tendrá datos suficientes.

## Cómo gastan las plataformas

En Google Ads defines un presupuesto diario **medio**. En la mayoría de campañas, un día puede gastar hasta el doble, y el mes hasta 30,4 veces ese valor. No es un error: compensa días. Lee las reglas vigentes de cada plataforma, configura alertas y revisa impuestos.

## Parar a tiempo

Escribe la regla antes: "si gasto $120.000 sin ninguna venta, reviso". Con dinero en juego, nadie es objetivo a mitad de camino.`,
    example: `ESCUELA DE COSTURA "PUNTADA" · abril (cifras inventadas)

 Precio por alumna                    $180.000
 Costo de dar el curso                $100.000
 Margen                                $80.000
 Tope por alumna (50 % del margen)     $40.000
 Meta                                  10 alumnas
 Presupuesto total                    $400.000

 REPARTO
  Anuncios de búsqueda      $200.000   $10.000 diarios × 20 días
  Video y diseño             $80.000
  Alianza con 3 almacenes    $60.000   prueba nueva
  Reserva                    $60.000

 REGLAS
  Con $80.000 gastados y 0 mensajes     → cambiar anuncio o palabras
  Con $120.000 gastados y 0 inscritas   → pausar y revisar
  Costo por alumna menor a $30.000      → usar la reserva ahí

 CIERRE: 9 alumnas con $378.000 → $42.000 por alumna. Pasó el tope por poco.`,
    exampleLanguage: "text",
    slidesTitle: "Cuánto poner y cuándo parar",
    slides: [
      {
        title: '"A ver qué pasa"',
        diagram: {
          kind: "flujo",
          steps: ["Sin meta", "Sin tope", "Se acaba el dinero", "Nadie sabe si funcionó"],
        },
      },
      {
        title: "Lo que también cuesta",
        points: ["Diseño y video.", "Herramientas.", "Descuentos.", "Tus horas."],
      },
      {
        title: "El tope por cliente",
        diagram: {
          kind: "flujo",
          steps: ["Precio 180.000", "− Costo 100.000", "= Margen 80.000", "Mitad: 40.000"],
        },
      },
      {
        title: "Reparto con intención",
        diagram: {
          kind: "barras",
          items: [
            { label: "Lo que ya funciona", value: 50 },
            { label: "Piezas", value: 20 },
            { label: "Prueba nueva", value: 15 },
            { label: "Reserva", value: 15 },
          ],
          unit: "% (ejemplo)",
        },
      },
      {
        title: "¿Por qué hoy gastó el doble?",
        diagram: {
          kind: "tabla",
          headers: ["Presupuesto medio de $10.000", "Límite habitual en Google Ads"],
          rows: [
            ["En un día", "$20.000"],
            ["En un mes", "$304.000"],
          ],
        },
      },
      {
        title: "Regla escrita antes de empezar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin regla", items: ['"Esperemos otra semana…"'] },
            { title: "Con regla", items: ['"$120.000 sin ventas: pausar"'] },
          ],
        },
      },
      {
        title: "Tu hoja de presupuesto",
        points: ["Margen y tope.", "Meta × tope.", "Reparto con reserva.", "Regla de parada."],
      },
    ],
    activity: {
      title: "Presupuesto que se puede defender",
      instructions: `Prepara el presupuesto de un mes para un producto o servicio con costos que puedas averiguar.

- Calcula margen y tope por cliente, mostrando la cuenta.
- Define meta y total; si no alcanza, ajusta y explica qué sacrificaste.
- Reparte entre dos o tres rubros, incluye tu tiempo y una reserva.
- Escribe tres reglas de decisión con cifras.
- Simula dos finales, uno bueno y uno malo, y di qué harías.`,
    },
    questions: [
      opcion(
        "Vendes a $50.000 y entregar te cuesta $35.000. ¿Cuál es el margen?",
        "$15.000",
        ["$85.000", "$50.000", "$35.000"],
        "Es lo que queda después del costo.",
      ),
      opcion(
        "Tu margen es $15.000 y cada cliente te cuesta $22.000. ¿Qué significa?",
        "Pierdes en cada primera venta",
        ["Ganas $7.000", "Es el doble de ganancia", "No influye"],
        "Gastas más de lo que deja la venta.",
      ),
      opcion(
        "Tienes $200.000. ¿Qué conviene?",
        "Concentrarlos en uno o dos canales",
        ["Dividirlos en ocho canales", "Gastarlos el primer día", "No medir nada"],
        "Con muy poco en cada canal no hay datos para decidir.",
      ),
      opcion(
        "¿Cuándo se escribe la regla para detener una campaña?",
        "Antes de empezar",
        ["Cuando ya no hay dinero", "Al final del año", "Cuando se queje alguien"],
        "Decidir antes evita justificar el gasto a mitad de camino.",
      ),
      vf(
        "En Google Ads, un día puede gastar más que el presupuesto diario medio.",
        true,
        "Es un promedio; en la mayoría de campañas el día llega hasta el doble.",
      ),
    ],
    resources: [
      [
        "Google Ads: presupuesto diario medio",
        "https://support.google.com/google-ads/answer/6385083?hl=es",
      ],
    ],
  }),

  "Informe de resultados que se entiende": clase({
    description:
      "Escribes un informe de una página que dice qué pasó, por qué y qué se hará, sin esconder lo que falló.",
    durationMinutes: 35,
    objectives: [
      "Elegir métricas ligadas al objetivo",
      "Interpretar comparando",
      "Terminar con decisiones",
    ],
    topics: ["Para quién es", "Métricas con contexto", "Interpretación", "Recomendación"],
    concepts: [
      ["Métrica de vanidad", "Número que luce bien pero no ayuda a decidir."],
      ["Línea base", "Valor anterior que sirve para comparar."],
      ["Hallazgo", "Conclusión respaldada por un dato."],
      ["Recomendación", "Acción concreta con responsable, fecha y razón."],
    ],
    theory: `Treinta y dos diapositivas, quince gráficos, un aplauso. Al salir, la dueña pregunta: "Entonces, ¿seguimos o no?". Nadie supo responder. Ese informe tenía datos y le faltaba lo único importante.

## Empieza por la respuesta

La primera frase dice el resultado frente a la meta: "Conseguimos 9 de 10 inscripciones, con un costo 5 % mayor al previsto. Recomendamos seguir". Quien solo lea eso ya puede decidir.

## Pocos números y con contexto

"Tuvimos 4.300 visitas" no dice nada. ¿Es mucho? Compara con la **meta**, con el **mes anterior** o con el **mismo mes** del año pasado. Entre tres y cinco métricas ligadas al objetivo bastan. Los "me gusta" y el alcance pueden ir en un anexo; suelen ser **vanidad** si el objetivo era vender.

## Explica sin inventar causas

Separa tres cosas:

- **Dato**: las inscripciones cayeron en la semana 3.
- **Hipótesis**: coincidió con el festivo.
- **Falta comprobar**: si otros años pasa lo mismo.

Que dos cosas ocurran juntas no prueba que una causó la otra. Con cifras pequeñas, evita porcentajes grandiosos: pasar de 2 a 4 ventas es "dos ventas más", no "crecimos 100 %".

## Cuenta lo que falló

Un anuncio que no funcionó también enseñó algo y ahorra dinero el próximo mes. Ocultarlo destruye la confianza cuando se descubre.

## Termina en acciones

Tres recomendaciones con responsable, fecha y cómo se medirán. Antes de enviarlo, haz que alguien ajeno lo lea en dos minutos y te diga qué decidiría. Si duda, falta claridad.`,
    example: `INFORME DE ABRIL · Escuela "Puntada" (datos inventados) · 1 página

EN UNA FRASE
Logramos 9 de 10 inscripciones, a $42.000 cada una (tope: $40.000).
Recomendamos seguir en mayo y cambiar el anuncio 2.

                      Meta     Abril    Marzo
 Inscripciones        10       9        6
 Costo por alumna     $40.000  $42.000  $51.000
 Mensajes recibidos   60       64       38

QUÉ APRENDIMOS
1. El anuncio "Aprende a coser tu primera falda" trajo 7 de las 9.
2. El anuncio 2 gastó $70.000 y trajo 1. Lo decimos: no funcionó.
3. La semana 3 cayó. Hipótesis: festivo. Falta comprobar.

QUÉ HAREMOS
 Acción                                 Responsable   Fecha   Se medirá con
 Reemplazar el anuncio 2                Yeimi         3 may   Costo por mensaje
 Responder antes de 1 hora              Rosa          Ya      % respondido
 Preguntar a 5 que no se inscribieron   Yeimi         10 may  Razones`,
    exampleLanguage: "text",
    slidesTitle: "De los números a la decisión",
    slides: [
      {
        title: '"Entonces, ¿seguimos o no?"',
        diagram: { kind: "flujo", steps: ["32 diapositivas", "15 gráficos", "Sin decisión"] },
      },
      {
        title: "La primera frase lo dice todo",
        points: ["Resultado frente a la meta.", "Costo.", "Qué recomiendas."],
      },
      {
        title: "Un número solo no habla",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Solo", items: ["4.300 visitas"] },
            { title: "Con contexto", items: ["4.300 visitas; meta 5.000; marzo 2.900"] },
          ],
        },
      },
      {
        title: "Dato, hipótesis o pendiente",
        diagram: {
          kind: "tabla",
          headers: ["Frase", "Es"],
          rows: [
            ["Cayó en la semana 3", "Dato"],
            ["Fue por el festivo", "Hipótesis"],
            ["Revisar otros años", "Pendiente"],
          ],
        },
      },
      {
        title: "De 2 a 4 ventas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Engaña", items: ['"Crecimos 100 %"'] },
            { title: "Honesto", items: ['"Dos ventas más que en marzo"'] },
          ],
        },
      },
      {
        title: "Una recomendación completa",
        diagram: { kind: "flujo", steps: ["Acción", "Responsable", "Fecha", "Cómo se medirá"] },
      },
      {
        title: "Prueba de los dos minutos",
        points: ["Alguien ajeno lo lee.", "Te dice qué decidiría.", "Si duda, reescribe."],
      },
    ],
    activity: {
      title: "Una página para decidir",
      instructions: `Usa los datos de una campaña real, de tu presupuesto o del ejemplo con números cambiados por ti.

- Escribe la frase inicial antes de armar cualquier gráfico.
- Escoge máximo cinco métricas y compáralas con meta y período anterior.
- Redacta tres hallazgos separando dato e hipótesis, y uno que haya salido mal.
- Cierra con tres acciones completas.
- Haz la prueba de los dos minutos y cuenta qué cambiaste.`,
    },
    questions: [
      opcion(
        "El objetivo era vender. ¿Qué dato va primero?",
        "Ventas logradas frente a la meta",
        ['Cantidad de "me gusta"', "Número de publicaciones", "Colores usados"],
        "Responde directamente al objetivo.",
      ),
      opcion(
        "¿Cuál frase es una hipótesis?",
        '"Quizá bajó por el festivo"',
        ['"Bajó de 20 a 12"', '"Se gastaron $300.000"', '"Hubo 64 mensajes"'],
        "Propone una causa que todavía no se comprueba.",
      ),
      opcion(
        "Pasaste de 3 a 6 clientes. ¿Cómo lo informas con honestidad?",
        '"Tres clientes más que el mes anterior"',
        ['"Crecimiento explosivo"', '"Duplicamos el mercado"', '"Resultados increíbles"'],
        "Con cifras pequeñas, el porcentaje exagera.",
      ),
      opcion(
        '¿Qué le falta a "mejorar las redes" como recomendación?',
        "Acción concreta, responsable y fecha",
        ["Más adjetivos", "Un gráfico circular", "Una foto"],
        "Así no se puede ejecutar ni comprobar.",
      ),
      vf(
        "Es mejor ocultar los anuncios que no funcionaron.",
        false,
        "Lo que falló también guía la próxima decisión.",
      ),
    ],
    resources: [
      [
        "Google Analytics: acerca de los informes",
        "https://support.google.com/analytics/answer/9212670?hl=es",
      ],
    ],
  }),
  "Posicionamiento: el lugar que ocupas en la mente": clase({
    description:
      "Descubres qué lugar ocupa hoy un negocio en la mente de la gente, eliges cuál quiere ocupar y lo demuestras.",
    durationMinutes: 40,
    objectives: [
      "Dibujar un mapa de posicionamiento con dos criterios que le importen al cliente",
      "Escribir una declaración de posicionamiento que un competidor no pueda copiar",
      "Elegir pruebas que la hagan creíble",
    ],
    topics: [
      "Percepción y posición",
      "Mapa de posicionamiento",
      "Declaración de posicionamiento",
      "Pruebas y reposicionamiento",
    ],
    concepts: [
      ["Percepción", "Idea que la gente ya tiene de una opción, sea justa o no."],
      [
        "Atributo decisivo",
        "Característica que de verdad inclina la elección, no una que simplemente se espera.",
      ],
      [
        "Espacio libre",
        "Combinación que el público valora y que nadie está ofreciendo con claridad.",
      ],
      ["Reposicionar", "Cambiar de forma planeada el lugar que una marca ocupa para su público."],
    ],
    theory: `Pide en tu barrio que te recomienden dónde almorzar. "Si tienes afán, donde Nelly. Si quieres celebrar, el de la esquina." Nadie dijo "el mejor". Dijeron **para qué** sirve cada uno. Eso es una posición.

## Tú no decides solo

La posición vive en la cabeza de la gente. Puedes escribir "somos rápidos" en la pared; si la fila dura media hora, tu lugar es "el demorado". Por eso el trabajo empieza preguntando, no diseñando. Haz tres preguntas: ¿qué opciones consideraste?, ¿por qué escogiste esa?, ¿para qué ocasión no la recomendarías?

## El mapa

Dibuja una cruz. En cada eje pon algo que el cliente use para decidir: rápido o tranquilo, básico o especializado. Evita "calidad": todos se ubican en el mismo extremo y el mapa no dice nada. Ubica a los competidores según lo que contaron las personas, no según lo que dicen sus anuncios.

Un hueco en el mapa puede ser una oportunidad o una advertencia. "Lento y caro" está vacío por una buena razón. Antes de instalarte, comprueba que alguien quiera eso.

## La declaración

Es una frase interna, no un eslogan: "Para *quién* que necesita *qué*, somos la opción *en qué* porque *prueba*". Haz la prueba del vecino: pon el nombre de tu competidor. Si sigue siendo cierta, falta filo.

## Demostrarlo

Una posición sin pruebas es un deseo. Si dices "almuerzo en doce minutos", muestra un reloj, reduce la carta y mide. Quizá tengas que renunciar a los veinte platos. **Posicionarse es renunciar** a ser la respuesta para todo.

Cambiar de lugar toma tiempo: primero cambia lo que haces, después lo que dices, y vuelve a preguntar a los tres meses.`,
    example: `MAPA DE ALMUERZOS CERCA DE LA UNIVERSIDAD (ejemplo inventado)
Fuente: conversaciones con 12 estudiantes

                     RÁPIDO
                       |
        Empanadas Rey  |   ( ¿vacío? )
                       |
  LLENA POCO ----------+---------- ALMUERZO COMPLETO
                       |
        Café Lunares   |   Donde Nelly
                       |
                     DEMORADO

ESPACIO LIBRE   Almuerzo completo y rápido.
¿ALGUIEN LO QUIERE?  9 de 12 tienen menos de 30 minutos entre clases.

DECLARACIÓN
  Para estudiantes con media hora entre clases, somos el almuerzo
  completo que se sirve en 12 minutos, porque solo hay tres platos
  y todo está listo antes de las 11:30.

RENUNCIAS   Carta larga, platos al gusto, reservas.
PRUEBA      Reloj visible y conteo diario de tiempos.`,
    exampleLanguage: "text",
    slidesTitle: "¿Por qué tú y no el de enfrente?",
    slides: [
      {
        title: '"Si tienes afán, donde Nelly"',
        points: ['Nadie recomienda "el mejor" y ya.', "Recomiendan para una ocasión."],
      },
      {
        title: "Tres preguntas para saber tu lugar",
        points: [
          "¿Qué opciones consideraste?",
          "¿Por qué escogiste esa?",
          "¿Para qué no la recomendarías?",
        ],
      },
      {
        title: "Ejes que sirven y ejes que no",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Sirven",
              items: ["Rápido o tranquilo", "Básico o especializado", "A domicilio o en el sitio"],
            },
            {
              title: "No sirven",
              items: ["Buena o mala calidad", "Buen o mal servicio", "Moderno o feo"],
            },
          ],
        },
      },
      {
        title: "Un vacío no siempre es oportunidad",
        diagram: {
          kind: "tabla",
          headers: ["Espacio vacío", "Pregunta antes de ocuparlo"],
          rows: [
            ["Completo y rápido", "¿Cuántos tienen afán a esa hora?"],
            ["Lento y caro", "¿Alguien quiere eso?"],
          ],
        },
      },
      {
        title: "De la percepción a la posición",
        diagram: {
          kind: "flujo",
          steps: ["Preguntar", "Mapear", "Elegir", "Cumplir", "Contarlo", "Volver a preguntar"],
        },
      },
      {
        title: "Posicionarse es renunciar",
        points: ["Tres platos en vez de veinte.", "Una ocasión clara en vez de todas."],
        note: "Si nadie queda por fuera, tampoco queda claro para quién es.",
      },
      {
        title: "La frase debe tener filo",
        points: [
          "Cambia tu nombre por el del competidor.",
          "¿Sigue siendo cierta? Reescribe.",
          "¿Tiene una prueba que se vea? Avanza.",
        ],
      },
    ],
    activity: {
      title: "Mapa y declaración de un negocio cercano",
      instructions: `Escoge un tipo de negocio que tenga al menos cuatro opciones en tu zona.

- Haz las tres preguntas de la clase a seis personas que hayan comprado allí.
- Elige dos ejes con sus palabras y ubica las cuatro opciones.
- Señala un espacio libre y busca una evidencia de que alguien lo quiere.
- Escribe la declaración para uno de los negocios y hazle la prueba del competidor.
- Define dos pruebas visibles y dos renuncias.`,
    },
    questions: [
      opcion(
        "¿Dónde está realmente la posición de una marca?",
        "En la percepción de la gente",
        ["En el letrero", "En el registro mercantil", "En el presupuesto de anuncios"],
        "La marca propone, pero el lugar lo asigna quien compara y decide.",
      ),
      opcion(
        "¿Qué par de ejes ayuda a construir un mapa útil?",
        "Entrega inmediata o por encargo, y básico o especializado",
        [
          "Bueno o malo, y bonito o feo",
          "Calidad alta, y servicio excelente",
          "Nuevo o viejo, y grande o importante",
        ],
        "Son criterios con los que alguien elige y en los que las opciones se separan.",
      ),
      opcion(
        "Encuentras un espacio que nadie ocupa. ¿Qué haces primero?",
        "Comprobar que el público lo valora",
        ["Lanzar la campaña", "Cambiar el logotipo", "Bajar los precios"],
        "Puede estar vacío porque a nadie le interesa.",
      ),
      opcion(
        'Una tienda quiere ser "la más rápida", pero demora dos días en responder. ¿Por dónde empieza?',
        "Por reducir el tiempo de respuesta",
        ["Por un eslogan sobre velocidad", "Por pautar más", "Por contratar un influenciador"],
        "La experiencia tiene que respaldar la posición antes de anunciarla.",
      ),
      vf(
        "La declaración de posicionamiento se publica tal cual como eslogan.",
        false,
        "Es una guía interna para decidir; el mensaje público se escribe a partir de ella.",
      ),
    ],
    resources: [
      ["Superintendencia de Industria y Comercio: marcas", "https://www.sic.gov.co/marcas"],
    ],
  }),

  "SEM: cuándo pagar por aparecer en el buscador": clase({
    description:
      "Entiendes qué es el SEM, en qué se diferencia del SEO y cuándo conviene combinar los dos.",
    durationMinutes: 40,
    objectives: [
      "Diferenciar resultados pagados y orgánicos en una página de búsqueda",
      "Relacionar puja, calidad y posición del anuncio",
      "Decidir con cuentas entre SEO, SEM o ambos",
    ],
    topics: ["Página de resultados", "SEO y SEM", "Subasta y calidad", "Decidir con números"],
    concepts: [
      [
        "SEM",
        "Marketing en buscadores; en la práctica, se usa sobre todo para los anuncios pagados.",
      ],
      [
        "Resultado orgánico",
        "Página que aparece porque el buscador la considera útil, sin pagar por el clic.",
      ],
      ["CPC", "Costo por clic: lo que se paga cuando alguien toca el anuncio."],
      [
        "Nivel de calidad",
        "Valoración de qué tan útiles y pertinentes son un anuncio y su página para una búsqueda.",
      ],
    ],
    theory: `Se te inunda la cocina a las diez de la noche. Buscas "plomero urgente". ¿Bajas hasta el octavo resultado? No. Llamas a uno de los primeros. Aparecer ahí, justo a esa hora, es de lo que trata el **SEM**.

## Dos formas de estar

La página de resultados mezcla anuncios, marcados como patrocinados, y resultados **orgánicos**. Al orgánico se llega con SEO: una página útil, clara y rápida. Toma semanas o meses, y cada clic no se cobra. El anuncio aparece el mismo día y desaparece cuando se acaba el dinero.

Es como arrendar o construir. El arriendo te resuelve hoy. La casa propia tarda, pero queda.

## No gana solo quien más paga

Cada búsqueda abre una subasta en milésimas de segundo. Cuentan la puja, la calidad del anuncio y de la página, el contexto de la persona y otros factores. Un anuncio muy pertinente puede quedar por encima de otro que ofrece más.

Google Ads muestra un **nivel de calidad** de 1 a 10 como diagnóstico. Sirve para encontrar qué mejorar: si el clic era esperable, si el anuncio coincide con lo buscado y si la página responde.

## La cuenta que decide

Antes de encender, multiplica: visitas por tasa de contacto por tasa de cierre. Si cien clics de $900 traen cinco contactos y dos ventas, cada cliente costó $45.000. ¿Te dejan más que eso? Entonces tiene sentido. ¿Dejan $30.000? Cada venta te hunde un poco.

## ¿SEO, SEM o ambos?

- **SEM** cuando hay urgencia, una temporada corta o una página nueva que nadie conoce.
- **SEO** cuando la gente investiga y puedes explicar algo que sabes de verdad.
- **Ambos** cuando los anuncios te enseñan qué palabras venden y luego creas páginas para ellas.

Si nadie busca lo que ofreces porque no sabe que existe, el buscador no es el lugar: primero hay que darlo a conocer en otra parte.`,
    example: `PLOMERÍA "LA LLAVE" · decisión de un mes (números inventados)

SUPUESTOS
  Costo por clic promedio          $900
  De cada 100 visitas, contactan   5
  De cada 5 contactos, contratan   2
  Ganancia por servicio            $80.000

CUENTA CON 300 CLICS
  Gasto        300 × $900              = $270.000
  Contactos    300 × 5 %               = 15
  Clientes     15 × 40 %               = 6
  Por cliente  $270.000 ÷ 6            = $45.000
  Queda        $80.000 − $45.000       = $35.000 por servicio

DECISIÓN
  SEM hoy para "plomero urgente" (la gente no puede esperar).
  SEO desde ya con la página "qué hacer mientras llega el plomero".
  Se revisa el día 15: si el cliente cuesta más de $60.000, se pausa.`,
    exampleLanguage: "text",
    slidesTitle: "Pagar por aparecer, ¿sí o no?",
    slides: [
      {
        title: "Diez de la noche, cocina inundada",
        points: ["Nadie baja al octavo resultado.", "Tienes que estar cuando te necesitan."],
      },
      {
        title: "Arrendar o construir",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "SEM, arriendo",
              items: ["Apareces hoy", "Pagas por clic", "Se acaba con el dinero"],
            },
            {
              title: "SEO, casa propia",
              items: ["Tarda semanas o meses", "No pagas por clic", "Sigue trabajando"],
            },
          ],
        },
      },
      {
        title: "Una subasta en un parpadeo",
        diagram: {
          kind: "flujo",
          steps: [
            "Alguien busca",
            "Se comparan pujas y calidad",
            "Se ordenan los anuncios",
            "Alguien hace clic",
            "Se cobra",
          ],
        },
      },
      {
        title: "Lo que revisa el nivel de calidad",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Si falla"],
          rows: [
            ["¿Es probable que hagan clic?", "Título más claro"],
            ["¿Coincide con lo buscado?", "Grupos más pequeños"],
            ["¿La página responde?", "Una página por necesidad"],
          ],
        },
      },
      {
        title: "De 300 clics a 6 clientes",
        diagram: {
          kind: "barras",
          items: [
            { label: "Clics", value: 300 },
            { label: "Contactos", value: 15 },
            { label: "Clientes", value: 6 },
          ],
        },
        note: "Datos inventados para practicar la cuenta.",
      },
      {
        title: "¿Conviene?",
        points: [
          "Gasto dividido entre clientes: $45.000.",
          "Ganancia por servicio: $80.000.",
          "Queda margen, así que se puede probar.",
        ],
      },
      {
        title: "¿Qué escoges?",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Empieza por"],
          rows: [
            ["Urgencia o temporada corta", "SEM"],
            ["La gente investiga mucho", "SEO"],
            ["No sabes qué palabras venden", "SEM pequeño y luego SEO"],
            ["Nadie sabe que existe", "Otro canal"],
          ],
        },
      },
    ],
    activity: {
      title: "SEO, SEM o ninguno",
      instructions: `Trabaja con tres negocios distintos: uno de urgencia, uno que la gente investiga con calma y uno muy nuevo.

- Haz una búsqueda de cada uno en ventana privada y anota qué resultados son patrocinados y cuáles orgánicos.
- Decide para cada negocio si empiezas por SEO, SEM, ambos u otro canal, con una razón.
- Para uno, haz la cuenta completa con supuestos escritos: clics, contactos, clientes y costo por cliente.
- Cambia la tasa de contacto a la mitad y explica qué pasa.
- Escribe la regla con la que pausarías.`,
    },
    questions: [
      opcion(
        "Un cerrajero acaba de abrir y necesita llamadas esta semana. ¿Qué conviene primero?",
        "Anuncios de búsqueda para servicios urgentes",
        [
          "Un blog de historia de las llaves",
          "Esperar seis meses de SEO",
          "Cambiar de nombre cada día",
        ],
        "La necesidad es inmediata y existe gente buscándolo.",
      ),
      opcion(
        "200 clics cuestan $1.000 cada uno y traen 4 clientes. ¿Cuánto costó cada cliente?",
        "$50.000",
        ["$1.000", "$200.000", "$4.000"],
        "El gasto fue $200.000; dividido entre 4 da $50.000.",
      ),
      opcion(
        "¿Por qué un anuncio que ofrece menos puede quedar por encima?",
        "Porque también cuentan la calidad y la pertinencia",
        [
          "Porque se turnan por orden alfabético",
          "Porque lleva más tiempo registrado",
          "Porque usa mayúsculas",
        ],
        "La subasta combina varios factores además de la puja.",
      ),
      opcion(
        "¿Qué ocurre con los anuncios cuando se acaba el presupuesto?",
        "Dejan de mostrarse",
        ["Pasan a ser resultados orgánicos", "Suben de posición", "Se cobran al año siguiente"],
        "El tráfico pagado depende de seguir pagando.",
      ),
      vf(
        "Un producto que nadie conoce puede necesitar otro canal antes que el buscador.",
        true,
        "Sin búsquedas, no hay a quién mostrarle el anuncio.",
      ),
    ],
    resources: [
      [
        "Google Ads: información sobre el nivel de calidad",
        "https://support.google.com/google-ads/answer/6167118?hl=es",
      ],
      [
        "Google Ads: cómo funciona la subasta",
        "https://support.google.com/google-ads/answer/6366577?hl=es",
      ],
    ],
  }),
};

export default content;
