import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "mercado",
    hello:
      "Vas a salir con un plan de un mes para un negocio real, escrito después de hablar con sus clientes y no antes.",
    hook: [
      "Publicar no es tener un plan",
      "Muchos negocios suben una foto cada tanto y esperan. Aquí decides primero a quién le hablas, qué le ofreces y cómo sabrás si funcionó.",
    ],
    firstWeek: [
      "Elige un negocio local que puedas visitar: el tuyo, el de un familiar o uno del barrio",
      "Pide permiso para usarlo como caso",
      "Observa media hora qué compra la gente y qué pregunta",
      "Consigue tres personas dispuestas a conversar quince minutos",
    ],
    ai: "La IA redacta opciones de mensajes, pero no conoce a tus clientes. Las entrevistas las haces tú; no aceptes un «cliente ideal» inventado por un asistente.",
    doubts: [
      [
        "¿Tengo que gastar en anuncios?",
        "No. Aprendes cómo funcionan; el plan puede hacerse sin pagar",
      ],
      ["¿Y si no tengo negocio?", "Trabajas con uno del barrio, con permiso de su dueño"],
      ["¿Necesito seguidores?", "No. Necesitas entender a tres clientes"],
    ],
    closing:
      "La herramienta más importante del curso cabe en el bolsillo: una libreta con las palabras exactas que usan los clientes.",
  },
  intro: {
    photo: "publico",
    lead: "Marketing es entender qué necesita alguien y hacer que encuentre, entienda y elija una solución.",
    ideas: [
      [
        "El camino de quien compra",
        {
          kind: "flujo",
          steps: ["Se entera", "Compara", "Pregunta", "Compra", "Vuelve o recomienda"],
        },
        "Un plan corto elige en qué paso se está perdiendo gente y trabaja ahí.",
      ],
      [
        "Hablar a todos es no hablarle a nadie",
        {
          kind: "comparacion",
          columns: [
            { title: "Para todos", items: ["«Los mejores almuerzos de la ciudad»"] },
            {
              title: "Para alguien",
              items: ["«Almuerzo casero en tu oficina de Getsemaní antes de la 1»"],
            },
          ],
        },
        "Negocio de ejemplo.",
      ],
    ],
    tools: [
      ["Libreta o grabadora con permiso", "Guardar lo que dicen los clientes"],
      ["Hoja de cálculo", "Calendario, presupuesto e indicadores"],
      ["Perfil de Empresa de Google", "Que encuentren al negocio en el mapa"],
      ["Herramienta de correo", "Escribir a quienes aceptaron recibirlo"],
    ],
    closing:
      "Antes de la primera clase, escribe qué crees que valoran los clientes de tu negocio. Guárdalo: compararlo con las entrevistas será revelador.",
  },
  project: {
    brief:
      "Un negocio local te da un mes. Entregas un plan que su dueño pueda ejecutar sin ti: a quién le habla, qué le dice, en qué canales, cuánto cuesta y qué mirar cada semana para saber si va bien.",
    requirements: [
      "Al menos tres conversaciones con clientes o personas del público",
      "Un público descrito con hechos, no con adjetivos",
      "Propuesta de valor en una frase, con su prueba",
      "Dos canales como máximo, y el motivo de haber descartado otros",
      "Calendario de cuatro semanas con responsable y costo",
      "Una meta con número y fecha, y tres indicadores",
    ],
    deliverables: [
      "Plan de cuatro a seis páginas",
      "Notas de las entrevistas sin datos que identifiquen a nadie",
      "Tres piezas listas: un texto para redes, un correo y la ficha del negocio en el mapa",
    ],
    criteria: [
      "Lo que propone se apoya en lo que dijeron los clientes",
      "El dueño puede hacerlo con el tiempo y el dinero que tiene",
      "Las cuentas del presupuesto cierran",
      "Se sabe qué hacer si la meta no se cumple",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Público, propuesta y canales",
      objective: "Definir la estrategia y corregirla antes de escribir el calendario.",
      steps: [
        "Resume las tres entrevistas: qué buscaban, qué los hizo dudar y qué decidió la compra.",
        "Describe el público y escribe la propuesta de valor.",
        "Compara cuatro canales por alcance, costo y trabajo semanal, y elige dos.",
        "Lee la propuesta a una de las personas entrevistadas y anota su reacción.",
      ],
      deliverable: "Dos páginas con público, propuesta, canales elegidos y descartados",
      criteria: [
        "Aparecen palabras textuales de clientes",
        "La competencia no podría firmar la misma propuesta",
        "Los canales tienen motivo",
      ],
      feedback:
        "Subraya cada frase que no salga de una entrevista u observación. Si queda casi todo subrayado, necesitas una conversación más antes de seguir.",
      days: 18,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "publico",
      lead: "Hablas con personas de verdad y descubres por qué compran.",
      why: [
        "Lo que el dueño cree y lo que el cliente dice",
        "Una panadería puede pensar que la eligen por el precio y descubrir que es porque abre a las cinco y media. El mensaje cambia por completo.",
      ],
      ideas: [
        [
          "Preguntas que sirven",
          {
            kind: "comparacion",
            columns: [
              { title: "Piden opinión", items: ["¿Comprarías esto?", "¿Te gusta el logo?"] },
              {
                title: "Piden hechos",
                items: ["¿Cuándo compraste la última vez?", "¿Qué otra opción miraste?"],
              },
            ],
          },
          "La gente es amable cuando opina y precisa cuando recuerda.",
        ],
        [
          "Una propuesta en una frase",
          {
            kind: "tabla",
            headers: ["Parte", "Ejemplo"],
            rows: [
              ["Para quién", "Familias que cenan tarde"],
              ["Qué consigue", "Comida caliente sin cocinar"],
              ["Por qué creerlo", "Llega en 30 minutos o el envío es gratis"],
            ],
          },
        ],
      ],
      before: ["Tienes negocio y permiso de su dueño", "Hay tres personas con quienes hablar"],
      project:
        "Haces las entrevistas y escribes la propuesta de valor: es la base de todo el plan.",
      check: [
        "¿Qué hecho de una entrevista contradijo lo que creías?",
        "¿Tu propuesta podría firmarla la competencia?",
        "¿Con qué compite tu negocio además de otros iguales?",
      ],
      guide: {
        title: "Tres conversaciones",
        objective: "reunir hechos para describir a tu público.",
        minutes: 120,
        needs: ["Cinco preguntas escritas", "Permiso de cada persona para tomar notas"],
        steps: [
          "Escribe cinco preguntas sobre la última compra, no sobre gustos.",
          "Conversa quince minutos con cada persona. Escucha más de lo que hablas.",
          "Anota frases textuales, sin nombres ni teléfonos.",
          "Busca lo que se repite en al menos dos conversaciones.",
          "Escribe tres versiones de la propuesta y elige una.",
        ],
        deliverable: "Notas, coincidencias encontradas y la propuesta elegida",
        criteria: [
          "Hay citas textuales",
          "Las coincidencias salen de dos o más personas",
          "La propuesta usa palabras de clientes",
        ],
        feedback:
          "Si las tres dijeron cosas distintas, quizá son públicos distintos: elige uno y busca una persona más parecida.",
      },
    },
    "modulo-2": {
      photo: "periodico",
      lead: "Conoces los canales, lo que cuesta cada uno en tiempo y dinero, y eliges pocos.",
      why: [
        "Cinco canales a medias rinden menos que uno bien atendido",
        "Cada canal pide trabajo todas las semanas. Quien abre una cuenta y la abandona muestra un negocio que parece cerrado.",
      ],
      ideas: [
        [
          "Qué resuelve cada canal",
          {
            kind: "tabla",
            headers: ["Canal", "Bueno para", "Pide"],
            rows: [
              ["Buscador y mapa", "Quien ya necesita algo", "Datos al día y reseñas atendidas"],
              ["Redes", "Que te conozcan", "Publicar y responder"],
              ["Correo", "Que vuelvan", "Permiso para escribir"],
              ["Anuncios", "Llegar rápido", "Dinero y seguimiento"],
            ],
          },
        ],
        [
          "Cuánto cuesta un cliente con anuncios",
          {
            kind: "flujo",
            steps: ["100.000 pesos", "200 clics", "10 mensajes", "2 ventas", "50.000 por venta"],
          },
          "Ejemplo inventado: si cada venta deja 30.000 de ganancia, ese anuncio pierde dinero.",
        ],
      ],
      before: ["Tienes tu propuesta de valor", "Sabes en qué paso se pierden los clientes"],
      project: "Eliges dos canales, justificas los que descartas y haces la preentrega.",
      check: [
        "¿Por qué no se compra una lista de correos?",
        "¿Qué debe decir el título de la página del negocio?",
        "¿Cuándo un anuncio barato sale caro?",
      ],
      guide: {
        title: "Dos canales y tres piezas",
        objective: "pasar de la elección a algo que se pueda publicar.",
        minutes: 100,
        steps: [
          "Puntúa cuatro canales según dónde está tu público, costo y horas por semana.",
          "Elige dos y escribe por qué dejaste los otros.",
          "Revisa la ficha del negocio en el mapa: horario, teléfono, fotos, reseñas.",
          "Escribe un texto para redes y un correo, cada uno con una sola acción pedida.",
          "Lee las piezas a alguien y pregúntale qué haría después.",
        ],
        deliverable: "Tabla de canales y las tres piezas",
        criteria: [
          "Los canales salen de la tabla y no del gusto",
          "Cada pieza pide una sola acción",
          "No promete lo que el negocio no puede cumplir",
        ],
        feedback:
          "Si la persona no supo qué hacer, lleva la acción al principio y elimina las demás.",
      },
    },
    "modulo-3": {
      photo: "linea-tiempo",
      lead: "Le pones número y fecha a lo que esperas, y decides qué harás si no ocurre.",
      why: [
        "«Vender más» no se puede revisar",
        "Una meta con número permite decidir a mitad de mes. Sin ella, cualquier resultado parece bueno o malo según el ánimo.",
      ],
      ideas: [
        [
          "De deseo a meta",
          {
            kind: "comparacion",
            columns: [
              { title: "Deseo", items: ["Tener más clientes"] },
              {
                title: "Meta",
                items: ["Pasar de 40 a 55 pedidos semanales antes del 30, por WhatsApp"],
              },
            ],
          },
        ],
        [
          "Leer y actuar",
          {
            kind: "tabla",
            headers: ["Ves", "Puede ser", "Prueba"],
            rows: [
              ["Muchas visitas, pocos mensajes", "No se entiende qué hacer", "Un botón más claro"],
              [
                "Muchos mensajes, pocas ventas",
                "Precio o respuesta tardía",
                "Contestar antes de una hora",
              ],
              ["Pocas visitas", "No te encuentran", "Corregir la ficha del mapa"],
            ],
          },
        ],
      ],
      before: [
        "La preentrega volvió con comentarios",
        "Conoces cuántos pedidos tiene hoy el negocio",
      ],
      project: "Agregas metas, calendario y presupuesto, y se lo presentas al dueño.",
      check: [
        "¿Qué indicador mirarías cada lunes?",
        "¿Por qué cambiar una sola cosa por vez?",
        "¿En qué caso detendrías el plan?",
      ],
      guide: {
        title: "El mes en una hoja",
        objective: "convertir la estrategia en algo que se pueda seguir semana a semana.",
        minutes: 90,
        steps: [
          "Averigua el punto de partida: pedidos, mensajes o visitas de una semana normal.",
          "Escribe una meta con número, plazo y canal.",
          "Arma el calendario de cuatro semanas con tarea, responsable, horas y costo.",
          "Define tres indicadores y qué harías si cada uno va mal.",
          "Presenta el plan al dueño en diez minutos y anota sus objeciones.",
        ],
        deliverable: "Calendario, meta con indicadores y objeciones del dueño",
        criteria: [
          "La meta parte de un dato medido",
          "Las horas caben en la semana del dueño",
          "Cada indicador tiene una reacción prevista",
        ],
        feedback:
          "Si el dueño dijo «no tengo tiempo para esto», recorta tareas hasta que las dos primeras semanas sean posibles.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Marketing digital, fundamentos",
      questions: [
        opcion(
          "¿Qué pregunta da información más confiable sobre un cliente?",
          "¿Qué hiciste la última vez que necesitaste este servicio?",
          [
            "¿Te gustaría un servicio excelente?",
            "¿Comprarías si fuera barato?",
            "¿Qué opinas de nuestra marca?",
          ],
          "Los hechos pasados pesan más que las intenciones.",
        ),
        opcion(
          "De estas propuestas de valor, la más sólida es",
          "Reparamos tu nevera el mismo día o no pagas la visita",
          [
            "Calidad y servicio garantizados",
            "Somos líderes en el sector",
            "Tu mejor opción siempre",
          ],
          "Es concreta, se puede comprobar y no la firma cualquiera.",
        ),
        opcion(
          "Una modista atiende sola y dispone de tres horas a la semana. Conviene",
          "un canal bien atendido y su ficha en el mapa",
          ["cinco redes a la vez", "un blog diario", "una campaña nacional"],
          "El plan debe caber en el tiempo disponible.",
        ),
        opcion(
          "Compraste una lista de 5.000 correos. El principal problema es que",
          "esas personas no dieron permiso y la ley y las plataformas lo castigan",
          ["son muy pocos", "hay que ordenarlos por apellido", "no caben en la hoja"],
          "Se escribe a quienes aceptaron recibir mensajes, y deben poder darse de baja.",
        ),
        opcion(
          "Con 200.000 pesos en anuncios llegaron 8 compras. El costo por compra fue",
          "25.000 pesos",
          ["8.000 pesos", "16.000 pesos", "200.000 pesos"],
          "200.000 dividido entre 8.",
        ),
        opcion(
          "Cada compra deja 18.000 de ganancia y conseguirla cuesta 25.000. Entonces",
          "cada venta por ese canal pierde 7.000, salvo que el cliente vuelva",
          ["conviene duplicar el gasto", "el anuncio es rentable", "falta diseño"],
          "Vender más por ese camino aumenta la pérdida si no hay recompra.",
        ),
        opcion(
          "¿Cuál es una meta bien escrita?",
          "Recibir 30 reservas por WhatsApp antes del 15 de abril",
          ["Crecer mucho", "Ser virales", "Mejorar la presencia"],
          "Tiene número, medio y plazo.",
        ),
        vf(
          "Si en una semana cambias el texto, la foto y el público, sabrás cuál de los tres mejoró el resultado.",
          false,
          "Con tres cambios juntos no se puede atribuir la mejora.",
        ),
        opcion(
          "La página recibe muchas visitas y nadie escribe. Lo primero que revisas es",
          "si está claro qué se ofrece y cómo contactar",
          ["cuántos seguidores hay", "el logo", "el horario del dueño"],
          "La gente llega; lo que falla es el paso siguiente.",
        ),
        opcion(
          "Una persona busca «cerrajero abierto ahora» en el celular. El canal que más pesa es",
          "la ficha del negocio en el mapa, con horario al día",
          ["un correo mensual", "un video de diez minutos", "un blog"],
          "Hay una necesidad inmediata y local.",
        ),
      ],
    },
  },
});
