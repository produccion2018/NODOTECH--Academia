import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué es un asistente de IA y qué no es": {
    uses: [
      [
        "El teclado del celular",
        "Sugiere la palabra que sigue. Un asistente hace algo parecido, a gran escala.",
      ],
      ["Un compañero muy leído", "Habla de todo, pero a veces se equivoca con seguridad."],
      ["Una biblioteca", "Ahí el libro existe. El asistente puede citar uno que no existe."],
    ],
    think: [
      [
        "Le preguntas lo mismo dos veces y responde distinto. ¿Está dañado?",
        "No. Arma el texto palabra por palabra y puede elegir otro camino. Por eso no es una fuente exacta.",
      ],
      [
        "¿Le preguntarías a qué hora cierra hoy la farmacia de tu barrio?",
        "Mejor llama o busca su página. Es un dato local y de hoy, justo lo que un asistente puede inventar.",
      ],
    ],
  },
  "Primer uso: conversación, historial y ajustes": {
    uses: [
      ["Un chat con un amigo", "Se acuerda de lo que dijiste hace un minuto."],
      ["Un cuaderno por materia", "Una conversación por tema te ayuda a encontrar todo."],
      ["Hablar en voz baja", "El chat temporal no queda en tu historial."],
    ],
    think: [
      [
        "Llevas una hora hablando de cocina y ahora quieres ayuda con una carta. ¿Sigues ahí?",
        "Abre una conversación nueva. Lo anterior influye en la respuesta y puede mezclar los temas.",
      ],
      [
        "Recibes un código de acceso que no pediste. ¿Qué significa?",
        "Que alguien puede tener tu contraseña. No compartas el código y cámbiala.",
      ],
    ],
  },
  "Contexto, objetivo y formato de la respuesta": {
    uses: [
      ["Pedir un corte de pelo", "«Corto» no basta: muestras una foto."],
      ["Encargar una torta", "Dices para cuántos, de qué sabor y para qué día."],
      ["Dar una dirección", "Con un punto de referencia llegan más rápido."],
    ],
    think: [
      [
        "«Escríbeme algo para mi negocio». ¿Qué le falta?",
        "Casi todo: qué negocio, para quién, qué quieres lograr y cómo lo necesitas. Sin eso, la respuesta será general.",
      ],
      [
        "¿Cómo le muestras el tono que quieres?",
        "Pega un ejemplo escrito por ti y pide que lo siga. Un ejemplo explica más que tres adjetivos.",
      ],
    ],
  },
  "Iterar: corregir y pedir mejoras": {
    uses: [
      ["Un sastre", "Toma la medida, prueba y ajusta hasta que queda."],
      ["Una receta de familia", "La primera vez quedó salada; la segunda, mejor."],
      ["Editar una foto", "Cambias el brillo sin volver a tomarla."],
    ],
    think: [
      [
        "La respuesta te quedó larga y formal. ¿Qué escribes?",
        "Algo concreto: «Déjalo en 80 palabras y háblame de tú». «Hazlo mejor» no dice qué cambiar.",
      ],
      [
        "Después de seis correcciones cada versión sale peor. ¿Qué haces?",
        "Empieza de nuevo con una instrucción completa que incluya lo que aprendiste en el camino.",
      ],
    ],
  },
  "Resumir, explicar y estudiar con IA": {
    uses: [
      ["Un entrenador", "Te corrige la postura, pero las flexiones las haces tú."],
      ["Explicarle a un niño", "Si puedes decirlo sencillo, lo entendiste."],
      ["Tarjetas de estudio", "Te preguntan antes de mostrarte la respuesta."],
    ],
    think: [
      [
        "Le pides un resumen de un libro sin pegar el texto. ¿Qué riesgo corres?",
        "Que complete con lo que recuerda o inventa. Pega el fragmento y pide que use solo eso.",
      ],
      [
        "¿Qué te enseña más: que te dé la respuesta o que te haga preguntas?",
        "Que te pregunte. Recordar cuesta, y ese esfuerzo es el que deja algo en la memoria.",
      ],
    ],
  },
  "Verificar datos y detectar errores": {
    uses: [
      ["Revisar el vuelto", "Confías, pero cuentas."],
      ["Una noticia por chat", "Antes de reenviarla, buscas quién la publicó."],
      ["Una receta médica", "La cantidad se confirma siempre con quien sabe."],
    ],
    think: [
      [
        "La respuesta trae una cita con autor y año. ¿Ya es confiable?",
        "No. Busca la publicación y abre el texto. Un asistente puede armar una cita que suena real y no existe.",
      ],
      [
        "Un texto tiene diez datos y poco tiempo para revisarlos. ¿Por cuáles empiezas?",
        "Por los que harían daño si están mal: cifras, fechas, nombres, leyes y todo lo de salud o dinero.",
      ],
    ],
  },
  "Privacidad: qué no compartir": {
    uses: [
      ["Una postal", "La puede leer cualquiera que la tenga en la mano."],
      ["Hablar en un ascensor", "Hay cosas que se dicen en otro lugar."],
      ["Tapar los nombres", "Muestras el caso sin mostrar a la persona."],
    ],
    think: [
      [
        "Quieres ayuda con una carta sobre la salud de tu mamá. ¿Cómo la pides?",
        "Cambia el nombre y quita documento, dirección y clínica. La ayuda será igual de buena sin esos datos.",
      ],
      [
        "Borraste el nombre de un cliente, pero dejaste su cargo y su empresa. ¿Es anónimo?",
        "No del todo. Si hay una sola persona con ese cargo, se sabe quién es. Cambia también esos detalles.",
      ],
    ],
  },
};

export default rhythms;
