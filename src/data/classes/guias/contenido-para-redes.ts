import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Objetivo de la cuenta y tono de voz": {
    opening:
      "Lunes, un chiste. Martes, una oferta en mayúsculas. Miércoles, una frase de un filósofo. ¿Quién habla en esa cuenta? Nadie. Hoy le damos una sola voz.",
    demo: [
      [
        'Tabla de "así decimos" y "así no"',
        '"Con gusto te ayudo" sí. "Estimado usuario" no. Con cinco pares, cualquiera del equipo puede escribir como la cuenta.',
      ],
      [
        "Perfil mostrado cinco segundos",
        'Lo tapo y pregunto de qué trata. "¿Decoración?" Era un vivero. Cambio la primera línea.',
      ],
    ],
    realCase:
      "Tu tía se ríe duro en los cumpleaños y habla bajito en un velorio. Es la misma tía. Voz es quién eres; tono es dónde estás.",
    closing:
      "Para qué existe, para quién y cómo habla. Con eso claro, cada publicación siguiente cuesta la mitad.",
    mistakes: [
      ["Escribir una biografía poética", "Di qué ofreces, dónde y cómo pedirlo"],
      ["Bromear en un reclamo", "Cambia el tono; la voz se mantiene"],
      ["Copiar la voz de una marca famosa", "Usa palabras que dirías en el mostrador"],
    ],
    practices: [
      "Fija tres publicaciones que te presenten",
      "Lee en voz alta lo que escribes",
      "Revisa el perfil como si no lo conocieras",
    ],
    activity: {
      objective: "Definir propósito y voz de la cuenta que usarás en el curso.",
      minutes: 70,
      resources: ["Un negocio, proyecto o tema", "Una persona para la prueba"],
      criteria: [
        "La frase de propósito dice para quién y para qué",
        "Cada rasgo tiene límite",
        "Hay respuesta a un elogio y a un reclamo",
      ],
      deliverable: "Perfil, voz, tabla y resultado de la prueba.",
      feedback:
        "Compara tus dos respuestas, la del elogio y la del reclamo. ¿Se nota que habla la misma persona en dos momentos?",
    },
    review: [
      [
        "¿Qué debe decir una biografía de negocio?",
        "Qué ofrece, para quién y cómo contactarlo",
        "Una frase famosa",
        "Solo emojis",
        "La fecha de creación",
      ],
      [
        "¿Qué es la voz de una cuenta?",
        "Su personalidad constante al comunicar",
        "El audio de los videos",
        "El volumen",
        "El horario",
      ],
      {
        open: "¿Por qué definir el propósito antes de publicar?",
        expected:
          "Porque permite decidir qué temas entran, cuáles no y cómo saber si la cuenta sirve.",
      },
    ],
    reviewMode: "practica",
  },
  "Pilares de contenido": {
    opening:
      'Domingo, nueve de la noche. "¿Y mañana qué publico?" Si esa pregunta te persigue, no te falta creatividad: te falta un banco.',
    demo: [
      [
        "Tres columnas con porcentajes",
        "Cuidados, plantas de la semana, historias de clientes. Todo lo que se me ocurra va en una. Lo que no cabe, no va.",
      ],
      [
        "Una pregunta, seis ángulos",
        '"¿Cada cuánto riego?" La convierto en error común, mito, comparación, paso a paso, historia y lista. Seis piezas de una sola duda.',
      ],
    ],
    realCase:
      'Con pollo haces sudado, sánduche, arroz y sopa. El que dice "otra vez pollo" no es que le falten pollos.',
    closing:
      "Pocos pilares con propósito, preguntas reales como materia prima y muchos ángulos por tema.",
    mistakes: [
      ["Tener ocho pilares", "Tres a cinco se pueden sostener"],
      ['Que un pilar sea "ventas"', "Dale un tema que le interese a la persona"],
      ["Reutilizar contenido ajeno", "Reutiliza el tuyo; lo de otros se cita con permiso"],
    ],
    practices: [
      "Anota cada pregunta que recibas",
      "Marca las ideas que duran un año",
      "Deja a la vista las que necesitan permiso",
    ],
    activity: {
      objective: "Crear un banco de treinta ideas ordenadas por pilares.",
      minutes: 90,
      resources: ["Hoja de cálculo", "Preguntas reales de clientes"],
      criteria: [
        "Los pilares tienen propósito y porcentaje",
        "Diez ideas vienen de preguntas reales",
        "Un tema tiene seis ángulos",
      ],
      deliverable: "Banco de ideas y pilar descartado con razón.",
      feedback:
        "Filtra tu banco por fuente. Si casi todo salió de tu cabeza, pasa una tarde detrás del mostrador con una libreta.",
    },
    review: [
      [
        "¿Qué es un pilar de contenido?",
        "Un tema estable que da identidad a la cuenta",
        "Una publicación fija",
        "Una columna de la hoja",
        "Un anuncio",
      ],
      [
        "¿Cuál es la fuente de ideas más cercana?",
        "Lo que preguntan los clientes",
        "Las tendencias mundiales",
        "La competencia",
        "El azar",
      ],
      {
        open: "¿Qué quiere decir contenido perenne?",
        expected: "Que sigue siendo útil mucho tiempo después de publicado.",
      },
    ],
    reviewMode: "practica",
  },
  "Calendario editorial": {
    opening:
      "Prometiste un video diario. Cada uno toma tres horas. Tienes cinco horas a la semana. El calendario ya fracasó y todavía es domingo.",
    demo: [
      [
        "Horas disponibles contra horas necesarias",
        "Sumo de verdad: guion, grabar, editar, responder. Me da para dos piezas buenas. Dos es un plan; siete era un deseo.",
      ],
      [
        "Columna de estado",
        'Idea, en producción, listo, publicado. Miro el jueves y dice "idea". Lo sé hoy, no el jueves.',
      ],
    ],
    realCase:
      "Las señoras que hacen tamales no hacen uno diario. Un día arman cien. Trabajar por tandas es eso, y se ensucia la cocina una sola vez.",
    closing: "Frecuencia que aguante una mala semana, tandas, espacios libres y un botón de pausa.",
    mistakes: [
      ["Llenar cada casilla del mes", "Deja espacio para lo inesperado"],
      ["Celebrar todos los días mundiales", "Escoge los que tengan que ver contigo"],
      ["Dejar corriendo lo programado en una emergencia", "Pausa y revisa"],
    ],
    practices: [
      "Agrupa tareas parecidas",
      "Anota de quién depende cada pieza",
      "Revisa el tono antes de publicar lo programado",
    ],
    activity: {
      objective: "Armar un calendario mensual que puedas cumplir.",
      minutes: 80,
      resources: ["Tu banco de ideas", "Hoja de cálculo o calendario"],
      criteria: [
        "Doce piezas según los porcentajes",
        "La frecuencia corresponde a tus horas",
        "Hay dos espacios libres y plan de pausa",
      ],
      deliverable: "Calendario de cuatro semanas con lista de revisión.",
      feedback:
        "Resta una semana por gripa o por trabajo. ¿El calendario sobrevive? Si no, baja una pieza y duerme tranquilo.",
    },
    review: [
      [
        "¿Qué es trabajar por tandas?",
        "Hacer juntas las tareas iguales de varias piezas",
        "Publicar todo el mismo día",
        "Contratar a varios",
        "Repetir una pieza",
      ],
      [
        "¿Qué se calcula antes de decidir la frecuencia?",
        "El tiempo que toma cada formato y las horas disponibles",
        "Los seguidores",
        "Los días festivos",
        "El clima",
      ],
      {
        open: "¿Qué incluye un plan de pausa?",
        expected:
          "Quién detiene lo programado, en qué casos y qué se revisa antes de volver a publicar.",
      },
    ],
    reviewMode: "practica",
  },
  "Textos que se leen: copywriting básico": {
    opening:
      '"En nuestra empresa, con más de quince años de experiencia, nos complace…" Ya se fue. Tenías dos segundos y los gastaste en carraspear.',
    demo: [
      [
        "Primera línea tachada tres veces",
        'Borro el saludo, borro la presentación. En la tercera línea estaba el gancho: "Tu planta no se muere de sed; se está ahogando".',
      ],
      [
        '"Excelente calidad" convertido en prueba',
        '¿Cómo lo sé? "Si llega con una hoja dañada, te mando otra." Eso sí lo puede creer alguien.',
      ],
    ],
    realCase:
      'Nadie empieza un chisme por "hace varios años existía una familia". Empieza por "¿supiste quién se casó?". Ya sabes hacer ganchos.',
    closing:
      "Lo interesante primero, una estructura simple, una sola acción y tijera. Y que cada promesa sea verdad.",
    mistakes: [
      ["Un gancho que la publicación no cumple", "Entrega lo prometido o cambia el gancho"],
      ["Tres llamados a la acción", "Deja uno"],
      ["Olvidar el texto alternativo", "Describe la imagen para quien no la ve"],
    ],
    practices: [
      "Escribe diez ganchos y quédate con uno",
      "Reduce un tercio al editar",
      "Escribe etiquetas con mayúsculas internas",
    ],
    activity: {
      objective: "Escribir seis textos completos, claros y verdaderos.",
      minutes: 90,
      resources: ["Tu calendario y tu tabla de voz"],
      criteria: [
        "Hay cuatro tipos de gancho",
        "Dos usan problema, agravante y solución",
        "Un texto muestra el antes y el después",
      ],
      deliverable: "Seis textos con alternativo y diez ganchos.",
      feedback:
        "Lee solo las primeras líneas de los seis, seguidas. ¿Con cuál seguirías leyendo? Reescribe el que nadie escogería.",
    },
    review: [
      [
        "¿Qué es un gancho?",
        "La primera frase que da razones para seguir leyendo",
        "El precio",
        "La firma",
        "Una etiqueta",
      ],
      [
        "¿Qué significan las letras P y S en la fórmula PAS?",
        "Problema y solución",
        "Precio y servicio",
        "Publicación y seguidores",
        "Persona y sitio",
      ],
      {
        open: "¿Cómo se escribe un buen llamado a la acción?",
        expected:
          "Con un verbo y una sola acción concreta que la persona pueda hacer en ese momento.",
      },
    ],
    reviewMode: "practica",
  },
  "Diseño de piezas con plantillas": {
    opening:
      "Siete letras distintas, cuatro colores nuevos cada semana y una foto con marca de agua ajena. Tu cuenta parece un periódico mural. Pongamos orden.",
    demo: [
      [
        "Prueba de la uña",
        "Reduzco la pieza al tamaño de una uña. ¿Se lee el titular? No. Agrando una cosa y achico otra, no agrando todo.",
      ],
      [
        "Cuatro plantillas en fila",
        "Consejo, producto, cliente, portada. Mismas letras, mismo margen. Solo cambia lo de adentro. Mañana tardo diez minutos.",
      ],
    ],
    realCase:
      "Los buses de una misma ruta son del mismo color para que los reconozcas de lejos. Nadie los repinta cada lunes por creatividad.",
    closing:
      "Un sistema pequeño, jerarquía clara, contraste y licencias en regla. La creatividad va en la idea.",
    mistakes: [
      ["Meter el texto completo en la imagen", "Titular en la pieza; lo demás en la descripción"],
      ["Bajar imágenes del buscador", "Usa propias o con licencia, y anótala"],
      ["Letra blanca sobre foto clara", "Pon una capa oscura o cambia la foto"],
    ],
    practices: [
      "Dos letras y tres colores",
      "Revisa siempre en el celular",
      "Una idea por lámina de carrusel",
    ],
    activity: {
      objective: "Crear plantillas propias y un carrusel que se lea en el celular.",
      minutes: 110,
      resources: ["Canva, Figma u otra herramienta", "Dos personas"],
      criteria: [
        "Las cuatro plantillas comparten sistema",
        "El carrusel tiene de cinco a siete láminas",
        "Cada imagen tiene origen y licencia",
      ],
      deliverable: "Plantillas, carrusel corregido y registro de licencias.",
      feedback:
        "Lo primero que leyeron tus dos personas es, en la práctica, tu titular. ¿Era ese el que querías?",
    },
    review: [
      [
        "¿Qué es la jerarquía visual?",
        "El orden en que se ven los elementos según su importancia",
        "El cargo del diseñador",
        "El número de láminas",
        "El tipo de archivo",
      ],
      [
        "¿Qué ventaja da una plantilla?",
        "Rapidez y coherencia entre piezas",
        "Más colores",
        "Evitar escribir",
        "Más seguidores garantizados",
      ],
      {
        open: "¿Qué se anota de una imagen que no es tuya?",
        expected: "De dónde salió, qué permite su licencia y si exige mencionar al autor.",
      },
    ],
    reviewMode: "practica",
  },
  "Videos cortos con el celular": {
    opening:
      "No necesitas cámara. Necesitas una ventana, un lugar sin eco y saber qué vas a decir. Lo último es lo que casi nadie prepara.",
    demo: [
      [
        "La misma toma en tres lugares",
        "Ventana a mi espalda: soy una sombra. Ventana de frente: ahí estoy. Moverme fue gratis.",
      ],
      [
        "Guion en dos columnas",
        'A un lado lo que digo, al otro lo que se ve. Digo "mete el dedo en la tierra" y se ve el dedo. No mi cara contándolo.',
      ],
    ],
    realCase:
      'Un chef de televisión no dice "la cebolla debe quedar así" mirando a la cámara. Se inclina y te muestra la olla.',
    closing:
      "Guion corto, luz de frente, sonido limpio, planos de detalle, subtítulos revisados y permiso de quien sale.",
    mistakes: [
      ['Empezar con "hola, amigos"', "Empieza mostrando el resultado o el problema"],
      ["Grabar todo en una sola toma", "Una toma por frase"],
      ["Usar cualquier canción en una cuenta de negocio", "Revisa si se permite el uso comercial"],
    ],
    practices: [
      "Limpia el lente",
      "Graba diez segundos de prueba y óyelos",
      "Muestra las manos si no quieres salir",
    ],
    activity: {
      objective: "Producir un video vertical de treinta segundos claro con y sin sonido.",
      minutes: 150,
      resources: ["Celular", "Una ventana", "Editor gratuito"],
      criteria: [
        "El guion tiene máximo 80 palabras",
        "Hay cuatro planos de detalle",
        "Se entiende sin sonido y sin imagen",
      ],
      deliverable: "Guion, video y dos cosas que harías distinto.",
      feedback:
        "Las dos cosas que harías distinto son el guion del siguiente. Escríbelas ya, antes de que se te olviden.",
    },
    review: [
      [
        "¿Qué es un plano de detalle?",
        "Una toma cercana de lo que se explica",
        "El primer segundo",
        "Un texto",
        "Un filtro",
      ],
      [
        "¿Qué afecta más la calidad percibida de un video sencillo?",
        "Un sonido claro",
        "El precio del celular",
        "Los efectos",
        "La duración larga",
      ],
      {
        open: "¿Por qué usar subtítulos?",
        expected:
          "Porque muchas personas ven sin sonido o no oyen, y ayudan a entender nombres y cifras.",
      },
    ],
    reviewMode: "practica",
  },
  "Mejores momentos y formatos por red": {
    opening:
      '"El mejor horario es el martes a las 7:15." ¿Para quién? Porque tus clientes son panaderos y a esa hora llevan cuatro horas trabajando.',
    demo: [
      [
        "Tabla de dos horarios, cuatro semanas",
        "Mismo formato, mismo tipo de tema, solo cambia la hora. Al final comparo guardados y mensajes, no corazones.",
      ],
      [
        "Una idea, tres versiones",
        "En video la muestro, en carrusel la explico, en historia pregunto. La idea viaja; la forma se cambia de ropa.",
      ],
    ],
    realCase:
      "No cuentas igual una noticia por teléfono, en una nota pegada a la nevera y en la mesa del comedor. Y es la misma noticia.",
    closing:
      "Tus datos antes que los consejos generales, cada formato con su trabajo y adaptar en vez de pegar.",
    mistakes: [
      ["Publicar con la marca de agua de otra red", "Exporta la versión original"],
      ["Cambiar hora, tema y formato a la vez", "Prueba una sola variable"],
      ["Comprar seguidores", "No compran, no conversan y dañan tus datos"],
    ],
    practices: [
      "Consulta las medidas en la ayuda oficial",
      "Compara al menos cuatro semanas",
      "Responde en la primera hora si puedes",
    ],
    activity: {
      objective: "Adaptar una idea a tres formatos y diseñar una prueba de horario.",
      minutes: 80,
      resources: ["Tu calendario", "Ayuda oficial de una red"],
      criteria: [
        "Cada versión explica qué cambió",
        "La prueba mantiene igual lo demás",
        "Las medidas tienen fecha de consulta",
      ],
      deliverable: "Tres versiones, prueba y calendario actualizado.",
      feedback:
        "Pon las tres versiones juntas. Si solo cambió el tamaño, es la misma pieza recortada: vuelve a preguntarte qué se hace en cada formato.",
    },
    review: [
      [
        "¿Qué se compara en una prueba de horario?",
        "El mismo tipo de contenido en dos horas distintas",
        "Dos redes",
        "Dos marcas",
        "Dos meses con temas diferentes",
      ],
      [
        "¿Dónde se consultan las medidas actuales de un formato?",
        "En la ayuda oficial de la red",
        "En un video viejo",
        "En un comentario",
        "En la memoria",
      ],
      {
        open: "¿Qué quiere decir adaptar una idea a otra red?",
        expected:
          "Cambiar inicio, duración, proporción, texto y acción según cómo se usa ese espacio.",
      },
    ],
    reviewMode: "practica",
  },
  "Métricas que importan": {
    opening:
      "Un video tuyo llegó a veinte mil personas. Cero pedidos. Otro llegó a trescientas y te escribieron nueve. ¿Cuál fue el bueno?",
    demo: [
      [
        "Dos piezas y una división",
        "Interacciones entre alcance. La pequeña tiene una tasa cuatro veces mayor. El número grande hacía mucho ruido.",
      ],
      [
        "Informe con tres hallazgos y tres decisiones",
        'A cada hallazgo le exijo un "por eso". Si no lo tiene, sale de la página.',
      ],
    ],
    realCase:
      "En una fiesta, que todos te miren no es lo mismo que alguien se siente a conversar contigo. Depende de a qué fuiste.",
    closing:
      "La métrica depende del trabajo de la pieza, se compara con las suyas y termina en una decisión. Con esto entregas un mes completo.",
    mistakes: [
      ["Decidir por una publicación viral", "Busca lo que se repite en varias"],
      ["Comparar un video con una historia", "Compara el mismo formato"],
      ["Inventar números para el informe", "Rotúlalos como ejemplo"],
    ],
    practices: [
      "Registra siempre el mismo día",
      "Lee también los comentarios",
      "Escribe la medida de éxito antes de publicar",
    ],
    activity: {
      objective: "Cerrar el curso con un mes de contenido listo y medible.",
      minutes: 300,
      resources: ["Calendario, plantillas y textos del curso"],
      criteria: [
        "Doce piezas completas",
        "Cuatro diseñadas y una en video",
        "Tres hallazgos llevan a tres decisiones",
      ],
      deliverable: "Calendario final, piezas, permisos y lectura de práctica.",
      feedback:
        "Escoge la pieza que te daría más vergüenza publicar. Averigua por qué y corrige eso antes de entregar.",
    },
    review: [
      [
        "¿Qué es el alcance?",
        "La cantidad de personas distintas que vieron la pieza",
        "Las veces que se mostró",
        "Los comentarios",
        "Las ventas",
      ],
      [
        "¿Qué señal muestra interés más fuerte en comprar?",
        "Un mensaje preguntando cómo pedir",
        "Un me gusta",
        "Una vista de dos segundos",
        "Un seguidor nuevo",
      ],
      {
        open: "¿Cómo se calcula una tasa de interacción por alcance?",
        expected:
          "Se dividen las interacciones entre las personas alcanzadas y se multiplica por cien.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
