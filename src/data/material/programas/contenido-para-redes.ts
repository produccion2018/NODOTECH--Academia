import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "celular",
    hello:
      "Vas a terminar con un mes completo resuelto: doce piezas listas y un calendario que de verdad puedas cumplir.",
    hook: [
      "«¿Qué publico hoy?» es la pregunta equivocada",
      "Quien se la hace cada mañana termina agotado y publica lo primero que encuentra. Con pilares y calendario, esa decisión se toma una vez al mes.",
    ],
    firstWeek: [
      "Elige la cuenta: tuya, de un negocio o de un proyecto, con permiso",
      "Mira sus últimas veinte publicaciones y anota cuáles tuvieron respuestas",
      "Escribe para qué existe esa cuenta en una frase",
      "Graba un video de diez segundos junto a una ventana, solo para probar",
    ],
    ai: "Úsala para proponer ángulos o acortar un texto. Las fotos, las historias y la voz salen de ti: una cuenta que suena igual a todas no se recuerda.",
    doubts: [
      ["¿Necesito una cámara buena?", "No. Todo se graba con el celular"],
      [
        "¿Debo salir en cámara?",
        "Solo si quieres. Manos, objetos y pantalla también cuentan historias",
      ],
      [
        "¿Cuánto hay que publicar?",
        "Lo que puedas sostener. Tres por semana bien hechas es un buen comienzo",
      ],
    ],
    closing:
      "No borres lo que publicaste antes. Lo vas a usar en la primera clase para descubrir qué funcionaba sin que te dieras cuenta.",
  },
  intro: {
    photo: "aplicaciones",
    lead: "Crear contenido es servirle de algo a alguien, con una idea por pieza y una voz reconocible.",
    ideas: [
      [
        "De objetivo a pieza",
        {
          kind: "flujo",
          steps: [
            "Objetivo de la cuenta",
            "Tres o cuatro pilares",
            "Ideas de cada pilar",
            "Calendario",
            "Pieza",
          ],
        },
      ],
      [
        "Una cuenta de ejemplo: vivero de barrio",
        {
          kind: "tabla",
          headers: ["Pilar", "Idea"],
          rows: [
            ["Enseñar", "Por qué se ponen amarillas las hojas"],
            ["Mostrar", "Cómo llega una planta desde la montaña"],
            ["Responder", "Dudas que dejan los clientes"],
            ["Vender", "Cuatro plantas para poca luz, con precio"],
          ],
        },
      ],
    ],
    tools: [
      ["Celular", "Fotos y videos"],
      ["Editor de diseño con plantillas", "Piezas con el mismo estilo"],
      ["Editor de video en el celular", "Cortar, poner subtítulos y ajustar el sonido"],
      ["Hoja de cálculo", "Calendario y seguimiento"],
    ],
    closing:
      "Ten a mano una nota en el celular llamada «ideas». Cada pregunta que te hagan esta semana es una pieza futura.",
  },
  project: {
    brief:
      "Una cuenta necesita un mes de contenido y tú se lo entregas terminado: calendario, doce piezas producidas y la forma de saber si sirvieron. Nada de borradores: cada pieza debe poder publicarse tal como está.",
    requirements: [
      "Objetivo, público y tono en media página",
      "Entre tres y cuatro pilares, todos presentes en el mes",
      "Doce piezas: al menos tres videos cortos y tres carruseles",
      "Texto, llamada a la acción y descripción de imagen en cada una",
      "Lista de música, fotos y tipografías con su licencia",
      "Métrica prevista para cada pieza",
    ],
    deliverables: [
      "Calendario del mes",
      "Carpeta con las doce piezas en su tamaño final",
      "Tabla de permisos y licencias",
    ],
    criteria: [
      "Se nota que son de la misma cuenta",
      "Cada una tiene una idea clara en los primeros segundos o en la primera imagen",
      "Los videos se entienden sin sonido",
      "No aparece nadie sin autorización",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Calendario y primeras seis piezas",
      objective: "Comprobar el estilo y el ritmo con la mitad del mes antes de producir el resto.",
      steps: [
        "Completa el calendario de las cuatro semanas, con pilar, formato e idea.",
        "Produce seis piezas de al menos dos formatos distintos.",
        "Anota cuánto tardaste en cada una.",
        "Muéstraselas a dos personas del público y pregúntales qué entendieron.",
      ],
      deliverable: "Calendario completo, seis piezas y el tiempo que tomó cada una",
      criteria: [
        "Los pilares están repartidos",
        "El estilo es constante",
        "El tiempo registrado permite sostener el plan",
      ],
      feedback:
        "Si una pieza tomó más del doble que las demás, simplifica su formato antes de hacer las otras seis. El calendario tiene que sobrevivir a una semana difícil.",
      days: 14,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "calendario",
      lead: "Decides para qué existe la cuenta, de qué habla y cuándo, todo antes de diseñar.",
      why: [
        "Sin pilares, cada publicación empieza de cero",
        "Los pilares no limitan: te quitan de encima la mitad de las decisiones y hacen que la gente sepa a qué viene.",
      ],
      ideas: [
        [
          "La misma noticia, dos voces",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Cercana",
                items: ["«Mañana abrimos más tarde: nos vamos a vacunar a los gatos del local»"],
              },
              { title: "Formal", items: ["«Mañana iniciaremos la atención a las 10:00 a. m.»"] },
            ],
          },
          "Ninguna es mejor. Lo que confunde es cambiar de una a otra cada semana.",
        ],
        [
          "Un calendario realista",
          {
            kind: "tabla",
            headers: ["Día", "Pilar", "Formato", "Tiempo"],
            rows: [
              ["Martes", "Enseñar", "Carrusel", "90 min"],
              ["Jueves", "Mostrar", "Video corto", "60 min"],
              ["Sábado", "Vender", "Foto y texto", "30 min"],
            ],
          },
        ],
      ],
      before: ["Elegiste la cuenta y tienes permiso", "Revisaste sus publicaciones anteriores"],
      project: "Escribes la estrategia de media página y el calendario del mes.",
      check: [
        "¿Qué ganaría alguien al seguir esta cuenta?",
        "¿Qué tema dejarías fuera aunque te guste?",
        "¿Qué harás la semana que no tengas tiempo?",
      ],
      guide: {
        title: "Doce ideas con dueño",
        objective: "llenar el mes con ideas que sirvan al objetivo.",
        minutes: 75,
        steps: [
          "Escribe el objetivo y tres palabras que describan el tono. Agrega una frase que la cuenta nunca diría.",
          "Define los pilares y escribe seis ideas para cada uno.",
          "Elige doce y pásalas al calendario, alternando pilares.",
          "Calcula el tiempo de producción de cada semana.",
          "Deja dos piezas «de reserva» que se puedan publicar cualquier día.",
        ],
        deliverable: "Media página de estrategia y calendario con doce ideas",
        criteria: [
          "Ningún pilar ocupa más de la mitad del mes",
          "Cada idea cabe en una frase",
          "El tiempo semanal es posible",
        ],
        feedback:
          "Si te cuesta llegar a seis ideas en un pilar, es demasiado estrecho o no le interesa a tu público: cámbialo.",
      },
    },
    "modulo-2": {
      photo: "video",
      lead: "Escribes, diseñas y grabas piezas que se entienden en un vistazo.",
      why: [
        "Tienes un segundo",
        "La gente pasa el dedo sin leer. La primera línea, la primera imagen o el primer gesto deciden si se queda.",
      ],
      ideas: [
        [
          "Empezar por lo interesante",
          {
            kind: "comparacion",
            columns: [
              { title: "Se pierde", items: ["«Hola a todos, hoy les voy a hablar de…»"] },
              { title: "Se queda", items: ["«Tu planta no necesita más agua. Mira la raíz»"] },
            ],
          },
        ],
        [
          "Un video corto, cuatro partes",
          {
            kind: "flujo",
            steps: ["Gancho: 2 s", "Problema: 5 s", "Solución mostrada: 15 s", "Qué hacer: 3 s"],
          },
          "Graba en vertical, con la luz de frente y con subtítulos.",
        ],
      ],
      before: ["Tu calendario está completo", "Probaste grabar cerca de una ventana"],
      project: "Produces las primeras seis piezas y las entregas junto con el calendario.",
      check: [
        "¿Se entiende tu video con el sonido apagado?",
        "¿Qué licencia tiene la música que usaste?",
        "¿Qué le pide tu texto a quien lo lee?",
      ],
      guide: {
        title: "Una idea, tres formatos",
        objective: "producir rápido sin repetir la misma pieza.",
        minutes: 120,
        needs: ["Celular cargado", "Una plantilla con los colores de la cuenta"],
        steps: [
          "Elige una idea de tu calendario.",
          "Escribe cinco primeras líneas distintas y quédate con la más concreta.",
          "Haz un carrusel de cinco láminas: una idea por lámina.",
          "Graba un video de menos de 30 segundos con las cuatro partes y agrégale subtítulos.",
          "Escribe el texto de una foto con la misma idea y su descripción para quien no puede verla.",
        ],
        deliverable: "Un carrusel, un video y una foto con texto",
        criteria: [
          "Cada formato aporta algo distinto",
          "El video funciona sin sonido",
          "Las letras se leen en un celular",
        ],
        feedback:
          "Si el video se siente largo, corta los dos primeros segundos y las pausas: casi siempre alcanza.",
      },
    },
    "modulo-3": {
      photo: "radio",
      lead: "Publicas en buen momento, miras los números correctos y ajustas el mes siguiente.",
      why: [
        "Los «me gusta» no pagan ni enseñan",
        "Una pieza con pocos corazones y cuarenta guardados puede ser la mejor del mes. Depende de para qué la hiciste.",
      ],
      ideas: [
        [
          "La métrica según la intención",
          {
            kind: "tabla",
            headers: ["Querías", "Mira"],
            rows: [
              ["Que te conozcan", "Cuentas alcanzadas"],
              ["Enseñar algo útil", "Guardados y compartidos"],
              ["Conversar", "Comentarios con contenido"],
              ["Vender", "Clics, mensajes y pedidos"],
            ],
          },
        ],
        [
          "Aprender de cada mes",
          {
            kind: "flujo",
            steps: [
              "Tres mejores",
              "Tres peores",
              "¿Qué tienen en común?",
              "Un cambio para probar",
            ],
          },
        ],
      ],
      before: ["Seis piezas están corregidas", "Sabes qué esperabas de cada una"],
      project: "Terminas las doce piezas y asignas a cada una la métrica con la que se juzgará.",
      check: [
        "¿A qué hora está conectado tu público, según tus propios datos?",
        "¿Qué diferencia hay entre alcance e impresiones?",
        "¿Qué cambiarías el próximo mes y cómo sabrás si sirvió?",
      ],
      guide: {
        title: "Lectura de una cuenta",
        objective: "sacar conclusiones con datos y no con impresiones.",
        minutes: 60,
        steps: [
          "Reúne los datos de las últimas diez publicaciones de tu cuenta. Si es nueva, usa la tabla de práctica de la clase.",
          "Calcula la interacción de cada una dividiendo interacciones entre alcance.",
          "Ordénalas y busca qué comparten las tres primeras.",
          "Escribe una hipótesis para el mes siguiente: «si hago esto, espero esto».",
          "Asigna a tus doce piezas su métrica y el día en que la mirarás.",
        ],
        deliverable:
          "Tabla con la interacción calculada, tu hipótesis y las métricas de las doce piezas",
        criteria: [
          "El cálculo es correcto",
          "La hipótesis cambia una sola cosa",
          "Cada métrica corresponde al objetivo de su pieza",
        ],
        feedback:
          "Si dos piezas con alcances muy distintos te parecen iguales, compara porcentajes y no cantidades.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Contenido para redes",
      questions: [
        opcion(
          "¿Cuál es un objetivo útil para la cuenta de un taller de bicicletas?",
          "Recibir cinco reservas de mantenimiento por semana desde los mensajes",
          ["Tener una cuenta bonita", "Publicar todos los días", "Conseguir seguidores"],
          "Se conecta con el negocio y se puede comprobar.",
        ),
        opcion(
          "Un pilar de contenido es",
          "un tema al que la cuenta vuelve con regularidad",
          ["un color de la marca", "una publicación fijada", "un horario"],
          "Los pilares ordenan de qué se habla.",
        ),
        opcion(
          "En un mes hubo diez piezas de venta y dos de otro tipo. Lo más probable es que",
          "la gente deje de prestar atención porque solo se le pide comprar",
          ["suban las ventas al triple", "la red cierre la cuenta", "mejore el tono"],
          "Un equilibrio entre pilares sostiene el interés.",
        ),
        opcion(
          "¿Cuál primera línea retiene mejor?",
          "Dejé de lavar así mis tenis y duran el doble",
          [
            "Hola, espero que estén bien",
            "En el video de hoy",
            "Somos una empresa con experiencia",
          ],
          "Plantea algo concreto que se quiere entender.",
        ),
        vf(
          "Una canción de moda se puede usar en el video de cualquier negocio porque la aplicación la ofrece.",
          false,
          "Las cuentas comerciales tienen catálogos y permisos distintos: hay que revisar la licencia.",
        ),
        opcion(
          "Un video se graba con la ventana detrás de la persona. El resultado será",
          "la cara oscura",
          ["mejor sonido", "más nitidez", "un fondo desenfocado"],
          "La luz principal debe quedar de frente.",
        ),
        opcion(
          "Un carrusel educativo tuvo pocos «me gusta» y muchos guardados. Entonces",
          "cumplió: la gente quiere volver a consultarlo",
          ["fue un fracaso", "hay que borrarlo", "le faltó música"],
          "Guardar indica utilidad.",
        ),
        opcion(
          "Una pieza alcanzó 2.000 cuentas y tuvo 100 interacciones. Su interacción sobre alcance es",
          "5 %",
          ["20 %", "0,5 %", "50 %"],
          "100 dividido entre 2.000.",
        ),
        opcion(
          "Para elegir a qué hora publicar, lo mejor es",
          "mirar cuándo están activos tus seguidores y probar",
          ["copiar una lista de internet", "publicar de madrugada", "hacerlo siempre a las 12"],
          "Cada público tiene su ritmo.",
        ),
        opcion(
          "En la foto de un evento se ve claramente a un niño. Antes de publicarla hace falta",
          "autorización de sus responsables",
          ["un filtro", "etiquetar el lugar", "bajar la resolución"],
          "La imagen de un menor exige permiso de quien lo representa.",
        ),
      ],
    },
  },
});
