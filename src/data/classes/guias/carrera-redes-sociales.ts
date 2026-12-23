import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "El trabajo de community manager": {
    opening:
      '"¿Me manejas las redes? Es solo publicar." Tres semanas después respondes mensajes un domingo a las once de la noche. Nadie mintió. Tampoco nadie escribió nada.',
    demo: [
      [
        "Acuerdo con dos columnas",
        'Incluye, no incluye. "Responder de lunes a viernes, de 8 a 5." Esa línea vale más que cualquier plantilla.',
      ],
      [
        "Semana con horas reales",
        "Sumo planear, producir, responder y medir. Son catorce horas, no cinco. Ahora sí puedo ponerle precio.",
      ],
    ],
    realCase:
      "Un pintor no arranca sin saber cuántas paredes, cuántas manos y quién compra la pintura. No es desconfianza: es que quiere volver a ese barrio.",
    closing:
      "Escuchar, planear, publicar, conversar y medir. Con acuerdo, accesos propios y horario. Cuidarte también es parte del oficio.",
    mistakes: [
      ["Usar la contraseña personal del dueño", "Pide acceso con tu propio usuario"],
      ["Cobrar por número de publicaciones sin contar las horas", "Calcula todo el trabajo"],
      ['Aceptar "lo que vaya saliendo"', "Escribe qué cuesta aparte"],
    ],
    practices: [
      "Entrega accesos y archivos al terminar",
      "Define quién aprueba y en cuánto tiempo",
      "Ten un canal para lo urgente",
    ],
    activity: {
      objective: "Preparar un acuerdo de servicio realista.",
      minutes: 100,
      resources: ["Un negocio cercano", "Alguien que haga de cliente"],
      criteria: [
        "Hay observaciones de tres días",
        "El acuerdo cabe en una página",
        "El precio sale de las horas",
      ],
      deliverable: "Acuerdo, semana de trabajo y lo que ajustaste.",
      feedback:
        "En la práctica, ¿cuánto tardaste en decir que sí al domingo? Ensaya otra vez hasta poder explicar la alternativa sin disculparte.",
    },
    review: [
      [
        "¿Qué tareas incluye el oficio además de publicar?",
        "Escuchar, responder, moderar y medir",
        "Reparar celulares",
        "Llevar la contabilidad",
        "Fabricar el producto",
      ],
      [
        "¿Qué es un acceso delegado?",
        "Entrar con tu usuario y permisos asignados",
        "Usar la clave del dueño",
        "Una cuenta falsa",
        "Un código compartido",
      ],
      {
        open: "¿Qué se devuelve al terminar un contrato?",
        expected: "Accesos, archivos, calendario y pendientes, y se retiran los permisos propios.",
      },
    ],
    reviewMode: "practica",
  },
  "Instagram para marcas": {
    opening:
      'Entras al perfil de una tienda de bicicletas. Dice "pasión sobre ruedas". ¿Venden, reparan, alquilan? No sé. Me fui. Y sí necesitaba un repuesto.',
    demo: [
      [
        "Antes y después de una biografía",
        '"Pasión sobre ruedas" pasa a "Reparamos tu bici en 24 horas, Laureles. Escríbenos". Tres datos y una puerta.',
      ],
      [
        "Carrusel de siete láminas",
        "Portada con la pregunta, cinco con una idea y la última con qué hacer. En la sexta pongo cuándo no aplica: eso genera confianza.",
      ],
    ],
    realCase:
      "La vitrina de una panadería te hace entrar, el mostrador te atiende y la servilleta con el teléfono te hace volver. Perfil, mensajes y destacadas.",
    closing:
      "Un perfil que informa, un formato para cada trabajo y conversaciones contestadas. Los corazones no llenan la caja.",
    mistakes: [
      ["Usar treinta etiquetas sin relación", "Pocas y que describan la pieza"],
      ["Hacer del carrusel un libro", "Una idea por lámina"],
      ["Responder con un emoji a quien pregunta precio", "Da el dato y el siguiente paso"],
    ],
    practices: [
      "Ordena las destacadas por preguntas frecuentes",
      "Escribe las palabras que la gente busca",
      "Invita a responder en las historias",
    ],
    activity: {
      objective: "Renovar un perfil y comprobar que se entiende mejor.",
      minutes: 110,
      resources: ["Una cuenta propia o autorizada", "Tres personas"],
      criteria: [
        "La prueba se hizo antes y después",
        "El carrusel incluye una excepción honesta",
        "Las historias invitan a contestar",
      ],
      deliverable: "Antes, después y respuestas de las personas.",
      feedback:
        "Si después del cambio aún dudaron, mira la foto de perfil y el nombre. A veces el problema está antes de la biografía.",
    },
    review: [
      [
        "¿Para qué sirven las historias destacadas?",
        "Para dejar a mano información que se consulta seguido",
        "Para esconder errores",
        "Para vender anuncios",
        "Para bloquear",
      ],
      [
        "¿Qué formato permite explicar paso a paso con calma?",
        "El carrusel",
        "Una historia",
        "El nombre",
        "La foto de perfil",
      ],
      {
        open: "¿Qué tres cosas debe entender alguien en cinco segundos de perfil?",
        expected: "Qué ofreces, para quién o dónde, y cómo contactarte.",
      },
    ],
    reviewMode: "practica",
  },
  "Facebook: páginas y grupos": {
    opening:
      'Tu grupo de compraventa tiene doce mil miembros y todos gritan "vendo". Nadie compra. Un grupo sin conversación es una pared llena de avisos.',
    demo: [
      [
        "Regla con ejemplo",
        '"Respeto" no le dice nada a nadie. "Ventas solo los viernes, con precio y foto" se puede cumplir y se puede hacer cumplir.',
      ],
      [
        'Mensaje de "tu página será eliminada"',
        "Mal dominio, afán y pide la clave. No toco nada. Entro por mi cuenta y no hay ningún aviso.",
      ],
    ],
    realCase:
      "La junta de acción comunal funciona cuando hay hora, tema y alguien que da la palabra. Con todos hablando a la vez, gana el que grita.",
    closing:
      "Página para el negocio, grupo para la gente, reglas con ejemplos y más de una persona con llaves.",
    mistakes: [
      ["Usar un perfil personal como negocio", "Crea una página"],
      ["Un solo administrador", "Ten dos de confianza, con doble verificación"],
      ["Nombrar el grupo como tu marca", "Nómbralo por lo que une a la gente"],
    ],
    practices: [
      "Pregunta algo al ingresar",
      "Explica cada vez que borres algo",
      "Agradece a quien ayuda",
    ],
    activity: {
      objective: "Diseñar una comunidad local con reglas y moderación.",
      minutes: 100,
      resources: ["Tres grupos para observar"],
      criteria: [
        "Cinco reglas tienen ejemplo",
        "Dos semanas de actividad donde hablan los miembros",
        "Hay respuesta para venta, pelea y rumor",
      ],
      deliverable: "Documento de la comunidad.",
      feedback:
        "Revisa tu plan de dos semanas: ¿cuántas veces hablas tú y cuántas ellos? Si ganas tú, es una página con otro nombre.",
    },
    review: [
      [
        "¿Para qué sirve un grupo que no da una página?",
        "Para que los miembros conversen entre sí",
        "Para pautar",
        "Para tener horario",
        "Para vender más caro",
      ],
      [
        "¿Cómo reconoces un aviso falso de Facebook?",
        "Pide la clave con urgencia desde un enlace extraño",
        "Llega de día",
        "Tiene tu nombre",
        "Es corto",
      ],
      {
        open: "¿Qué se hace ante un rumor de salud en el grupo?",
        expected:
          "Pedir fuente, retirar lo peligroso con explicación y compartir información oficial.",
      },
    ],
    reviewMode: "practica",
  },
  "TikTok: ideas y tendencias": {
    opening:
      '"Hoy les voy a enseñar a hacer arroz." Se fueron. "Tu arroz se pega por esto." Se quedaron. Es el mismo arroz.',
    demo: [
      [
        "Gráfica de retención con una caída",
        "A los dos segundos se va casi toda la gente. No es el tema: es mi introducción. Corto cuatro segundos y vuelvo a probar.",
      ],
      [
        "Veinte preguntas y tres escogidas",
        "Vienen de comentarios y del mostrador. No inventé ninguna. Ya sé que le importan a alguien.",
      ],
    ],
    realCase:
      "Un vendedor de cuchillos en la plaza no se presenta. Corta un tomate en el aire y después habla.",
    closing:
      "Preguntas reales, resultado al comienzo, formato que se repite y mirar dónde se van. Las tendencias, solo si te quedan bien.",
    mistakes: [
      ["Prometer algo en el gancho y no mostrarlo", "Cumple o cambia la frase"],
      ["Subirse a toda tendencia", "Pregunta qué aporta a tu tema"],
      ["Usar música popular en una cuenta de empresa", "Revisa la biblioteca comercial"],
    ],
    practices: [
      "Muestra el final al principio",
      "Un episodio, una idea",
      "Corta silencios y saludos",
    ],
    activity: {
      objective: "Crear una serie de tres episodios y mejorarla con lo que muestra la gente.",
      minutes: 180,
      resources: ["Celular", "Cinco personas"],
      criteria: [
        "Las ideas salen de preguntas reales",
        "Los tres comparten formato",
        "Hay registro del segundo en que pierden interés",
      ],
      deliverable: "Guiones, videos y lista de lo que cortaste.",
      feedback:
        "Mira qué fue lo que más te dolió cortar. Suele ser lo que más te gustaba a ti y menos necesitaba quien mira.",
    },
    review: [
      [
        "¿Qué es la retención?",
        "La parte de la gente que sigue viendo en cada momento",
        "Los seguidores",
        "El tiempo de edición",
        "Las veces compartido",
      ],
      [
        "¿Qué hace reconocible a una serie?",
        "Un formato que se repite con temas nuevos",
        "El mismo video",
        "Una canción famosa",
        "La duración máxima",
      ],
      {
        open: "¿Cómo decides si una tendencia te sirve?",
        expected:
          "Si se entiende con tu tema, aporta algo a tu público y no obliga a decir o usar algo que no puedes.",
      },
    ],
    reviewMode: "practica",
  },
  "YouTube: canal, títulos y miniaturas": {
    opening:
      "En otras redes, tu video vive dos días. En YouTube, alguien puede encontrar el mes entrante, o en tres años, el que subiste hoy. Eso cambia qué vale la pena grabar.",
    demo: [
      [
        "Tres miniaturas en tamaño de uña",
        "La que tiene seis palabras no se lee. La de una mano con la pieza rota, sí. El título dice qué; la imagen dice por qué mirar.",
      ],
      [
        "Clics altos y salida rápida",
        "Entraron con una promesa y encontraron otra cosa. No cambio el video: cambio el título para que diga la verdad.",
      ],
    ],
    realCase:
      "En una biblioteca, el lomo del libro te hace sacarlo y la primera página te hace llevarlo. Si el lomo miente, vuelve al estante.",
    closing:
      "Una promesa de canal, título y miniatura antes del guion, videos que duren y nada de premios por suscribirse.",
    mistakes: [
      ["Pensar la miniatura al final", "Decídela antes de grabar"],
      ['Escribir "Video 14" como título', "Di qué va a poder hacer quien lo vea"],
      ["Ofrecer regalos por suscripciones", "Incumple las políticas"],
    ],
    practices: [
      "Muestra pronto que cumplirás",
      "Pon capítulos y materiales",
      "Advierte los riesgos de lo que enseñas",
    ],
    activity: {
      objective: "Planear un canal y grabar un primer minuto que cumpla su promesa.",
      minutes: 180,
      resources: ["Celular", "Cinco personas para votar"],
      criteria: [
        "La promesa cabe en una frase",
        "Las miniaturas se votaron en pequeño",
        "Los primeros 60 segundos cumplen el título",
      ],
      deliverable: "Votación, guion, descripción y fragmento.",
      feedback:
        "Muéstrale a alguien solo tu primer minuto y pregunta qué espera del resto. Si acierta, tu promesa funciona.",
    },
    review: [
      [
        "¿Qué es la tasa de clics de una miniatura?",
        "La parte de quienes la vieron y entraron",
        "El total de vistas",
        "Los suscriptores",
        "La duración",
      ],
      [
        "¿Para qué sirven los capítulos?",
        "Para que la persona llegue a la parte que necesita",
        "Para pagar menos",
        "Para ocultar partes",
        "Para subir el volumen",
      ],
      {
        open: "¿Por qué se leen juntas la tasa de clics y la duración vista?",
        expected: "Porque la primera dice si la promesa atrae y la segunda si el video la cumple.",
      },
    ],
    reviewMode: "practica",
  },
  "Editar videos cortos": {
    opening:
      "Tienes cuatro minutos de grabación, una transición de estrellitas y ninguna historia. Quita las estrellitas. Escribe tres frases. Ahora sí, editemos.",
    demo: [
      [
        "Orden de trabajo en la línea de tiempo",
        "Primero la historia, luego cortes, después sonido, al final texto. Las transiciones, si sobra algo que decir.",
      ],
      [
        "Corte en J",
        "Se oye la olla antes de verla. Medio segundo. Nadie lo nota y todos lo sienten.",
      ],
    ],
    realCase:
      "El que esculpe madera no agrega: quita lo que no es caballo. Editar es buscar el caballo.",
    closing:
      "Tres frases, cortes, sonido, texto y exportar. Guarda la versión sin efectos: suele ser la mejor.",
    mistakes: [
      ["Tapar un mal sonido con música", "Graba mejor o repite la frase"],
      ["Poner texto donde la aplicación pone botones", "Respeta la zona segura"],
      ["Publicar subtítulos sin leer", "Revisa nombres, números y tildes"],
    ],
    practices: [
      "Corta en el movimiento",
      "Quita respiraciones largas",
      "Mira el resultado en un celular distinto",
    ],
    activity: {
      objective: "Convertir minutos de grabación en veinte segundos con sentido.",
      minutes: 150,
      resources: ["Celular con editor", "Dos personas"],
      criteria: [
        "La historia se escribió antes de editar",
        "Hay tres tomas de apoyo y un corte en J",
        "Lista de lo quitado con razón",
      ],
      deliverable: "Versión sin efectos, final y lista de cortes.",
      feedback:
        "Muestra las dos versiones sin decir cuál es cuál. Si prefieren la que no tiene efectos, ya sabes cuánto tiempo te vas a ahorrar.",
    },
    review: [
      [
        "¿Qué es una toma de apoyo?",
        "Imagen adicional que ilustra lo que se dice",
        "La cámara de repuesto",
        "El audio",
        "El título",
      ],
      [
        "¿Qué se ajusta antes que los efectos?",
        "La historia y el sonido",
        "El filtro",
        "La portada",
        "La música de moda",
      ],
      {
        open: "¿Qué es la zona segura en un video vertical?",
        expected:
          "El área central donde textos y rostros no quedan tapados por botones ni descripciones.",
      },
    ],
    reviewMode: "practica",
  },
  "Cuidar una comunidad": {
    opening:
      'Preguntas "¿cómo están?" y te contestan tres de ochocientos. No es que no te quieran. Es que esa pregunta no se puede contestar.',
    demo: [
      [
        "Pregunta abierta contra pregunta fácil",
        '"¿Qué opinan de las plantas?" Silencio. "¿Cuál fue la primera que se te murió?" Treinta comentarios y una terapia colectiva.',
      ],
      [
        "Escala de moderación",
        "Aviso, borrar explicando, pausa, salida. Aplico el paso dos a mi mejor cliente. Si no lo hago, la regla era de mentira.",
      ],
    ],
    realCase:
      "En las novenas hay quien reza duro, quien reparte buñuelos y quien solo escucha desde la puerta. Los tres vinieron. Los tres cuentan.",
    closing:
      "Preguntas contestables, rituales, reglas parejas y reconocimiento. Una comunidad existe cuando se responden entre ellos.",
    mistakes: [
      ["Contestar tú todas las preguntas", "Espera un poco e invita a quien sabe"],
      ["Borrar críticas respetuosas", "Contéstalas; son información gratis"],
      ["Tolerar al que compra mucho", "Las reglas son para todos"],
    ],
    practices: [
      "Agradece por nombre, si la persona está de acuerdo",
      "Repite el ritual el mismo día",
      "Lleva lo que dice la gente a quien decide",
    ],
    activity: {
      objective: "Diseñar cuatro semanas de participación y moderación.",
      minutes: 150,
      resources: ["Un grupo existente, con autorización"],
      criteria: [
        "Observaste una semana antes de proponer",
        "Hay dos rituales y una escala",
        "Aplicaste la escala a cinco casos",
      ],
      deliverable: "Plan, resultados sin nombres y un ajuste.",
      feedback:
        "Cuenta cuántas respuestas fueron entre miembros, sin ti en medio. Ese es el número que quieres ver crecer.",
    },
    review: [
      [
        "¿Qué es un ritual de comunidad?",
        "Una actividad que se repite y la gente espera",
        "Una regla secreta",
        "Un premio",
        "Una publicidad",
      ],
      [
        "¿Qué se hace primero si publican datos privados de alguien?",
        "Retirarlos de inmediato",
        "Pedir opiniones",
        "Esperar al lunes",
        "Compartirlos con aviso",
      ],
      {
        open: "¿Por qué explicar una moderación?",
        expected:
          "Porque ayuda a entender la regla, evita rumores y demuestra que se aplica igual a todos.",
      },
    ],
    reviewMode: "practica",
  },
  "Atención al cliente en redes": {
    opening:
      '"Lamentamos los inconvenientes causados, estimado usuario." ¿Alguna vez esa frase te calmó? A mí tampoco. Hoy escribimos algo que sí.',
    demo: [
      [
        "Respuesta en cuatro partes",
        'Reconozco, asumo, digo el paso y digo cuándo. "Tienes razón, tu pedido debía llegar ayer. Ya lo busco y te escribo antes de las 3."',
      ],
      [
        "Las 2:55 y sin noticias",
        'Escribo igual: "Todavía no lo tengo; te cuento a las 5". Lo que rompe la confianza es el silencio.',
      ],
    ],
    realCase:
      'En la sala de urgencias, la espera se vuelve otra cuando alguien sale y dice "el doctor lo ve en veinte minutos". El dolor es el mismo.',
    closing:
      "Empatía concreta, un paso y una hora. Lo privado en privado, lo importante primero y el hilo público, cerrado.",
    mistakes: [
      ["Pedir la cédula en un comentario", "Lleva los datos al mensaje privado"],
      ["Copiar la misma respuesta a todos", "Adapta la primera línea"],
      ["Discutir quién tiene la razón", "Resuelve y revisa los hechos después"],
    ],
    practices: [
      "Ordena por gravedad, no por llegada",
      "Escala con todo el contexto",
      "Pausa antes de contestar un insulto",
    ],
    activity: {
      objective: "Crear respuestas humanas para reclamos reales.",
      minutes: 100,
      resources: ["Ocho reclamos públicos sin nombres", "Página de la SIC", "Un compañero"],
      criteria: [
        "El orden de prioridad está explicado",
        "Cuatro casos tienen versión pública y privada",
        "Consultaste el derecho que aplica",
      ],
      deliverable: "Banco de respuestas con versiones y cambios.",
      feedback:
        'Pídele a tu "cliente molesto" que te diga en qué frase se calmó un poco. Esa es la que debes conservar.',
    },
    review: [
      [
        "¿Qué cuatro partes tiene una buena respuesta a un reclamo?",
        "Reconocer, asumir, decir el paso y el plazo",
        "Saludo, eslogan, firma y emoji",
        "Excusa, culpa, ley y cierre",
        "Precio, oferta, enlace y adiós",
      ],
      [
        "¿Qué se responde en privado?",
        "Lo que incluya datos personales o del pedido",
        "Todo",
        "Nada",
        "Los elogios",
      ],
      {
        open: "¿Qué información lleva un caso escalado?",
        expected:
          "Qué pasó, desde cuándo, qué se prometió, qué se ha hecho, qué se necesita y para cuándo.",
      },
    ],
    reviewMode: "practica",
  },
  "Crisis y reputación": {
    opening:
      "Diez comentarios enojados. ¿Es una crisis? Depende. ¿Alguien puede salir lastimado? ¿Crece? ¿Es cierto? Tres preguntas antes de correr en círculos.",
    demo: [
      [
        "Primera hora con reloj",
        "Pausar lo programado, reunir hechos, avisar al vocero y publicar una frase honesta. No sé todo, pero digo qué estoy haciendo.",
      ],
      [
        "Comunicado falso con mi logotipo",
        "Publico el original en mis canales, aclaro qué es falso y denuncio. No comparto la imagen falsa: la haría más grande.",
      ],
    ],
    realCase:
      "Los pilotos tienen la lista de emergencia pegada en la cabina. No porque sea difícil, sino porque con miedo se olvida lo fácil.",
    closing:
      "Distinguir, pausar, decir la verdad que tienes, cuidar a las personas y aprender. El plan se escribe cuando todo está en calma.",
    summary: [
      "No toda queja es una crisis: mira el daño y la velocidad.",
      "En la primera hora se pausa lo programado y se reúnen los hechos.",
      "Se responde con lo que se sabe, lo que falta y cuándo habrá noticias.",
    ],
    mistakes: [
      ["Borrar comentarios para que no crezca", "Lo hace crecer"],
      ["Especular para llenar el silencio", "Di qué sabes, qué no y cuándo volverás"],
      ["Tres voceros con tres versiones", "Uno solo"],
    ],
    practices: [
      "Guarda capturas con hora",
      "Prepara una plantilla de primera declaración",
      "Haz un simulacro al año",
    ],
    activity: {
      objective: "Ensayar una crisis y completar el proyecto final de la carrera.",
      minutes: 600,
      resources: ["Tu organización del proyecto", "Dos personas para el simulacro"],
      criteria: [
        "Tres situaciones clasificadas",
        "El simulacro tiene decisiones con hora",
        "La entrega final está completa y dice qué es simulado",
      ],
      deliverable: "Plan de crisis y proyecto final, con presentación de diez minutos.",
      feedback:
        "Lee tu primera declaración como si fueras la persona afectada. ¿Habla de ella o habla de la empresa?",
    },
    review: [
      [
        "¿Qué se pausa primero en una crisis?",
        "Las publicaciones programadas",
        "Las respuestas a afectados",
        "El correo",
        "Los sueldos",
      ],
      [
        "¿Qué convierte un reclamo en una crisis?",
        "Que haya riesgo para personas o que crezca y amenace la confianza",
        "Que use mayúsculas",
        "Que llegue de noche",
        "Que sea de un cliente nuevo",
      ],
      {
        open: "¿Qué se revisa después de una crisis?",
        expected:
          "Qué la causó, qué funcionó, qué se demoró y qué cambiará, con responsable y fecha.",
      },
    ],
    reviewMode: "practica",
  },
  "Informe mensual de redes sociales": {
    opening:
      '"Este mes sumamos 1.240 seguidores." Aplausos. "¿Y las inscripciones?" Silencio. El informe contestó una pregunta que nadie hizo.',
    demo: [
      [
        "Hoja con las mismas columnas de siempre",
        "Mismo día, mismas medidas. Si cambio la forma de contar, ya no puedo comparar con el mes pasado.",
      ],
      [
        "Veinte comentarios por tema",
        "Doce preguntan la dirección. No necesito una campaña: necesito poner la dirección.",
      ],
    ],
    realCase:
      "Un buen informe se parece a la conversación con el mecánico: qué encontró, qué arregló y qué toca vigilar. No te lee el manual del carro.",
    closing:
      "Objetivo primero, comparación justa, comentarios leídos y tres propuestas ya redactadas para el mes que viene.",
    summary: [
      "Los datos se recogen siempre igual y el mismo día.",
      "Se comparan periodos y formatos parecidos.",
      "Los comentarios explican lo que los números no dicen.",
    ],
    mistakes: [
      ["Sumar vistas de dos redes", "Cada una cuenta distinto; preséntalas aparte"],
      ["Mostrar solo las mejores piezas", "Compara también las peores"],
      ["Concluir con cuatro publicaciones", "Habla de pistas y vuelve a probar"],
    ],
    practices: [
      "Escribe la fórmula de cada tasa",
      "Usa comentarios sin nombres",
      "Termina en mantener, dejar y probar",
    ],
    activity: {
      objective: "Presentar un informe mensual que termine en decisiones.",
      minutes: 110,
      resources: ["Datos de una cuenta autorizada o públicos"],
      criteria: [
        "Hay diez publicaciones registradas",
        "Veinte comentarios clasificados",
        "Tres publicaciones nuevas están redactadas",
      ],
      deliverable: "Hoja de datos e informe.",
      feedback:
        'Mira tu lista de "dejar". Si está vacía, el próximo mes tendrá las mismas horas y más trabajo.',
    },
    review: [
      [
        "¿Qué va primero en el informe mensual?",
        "El avance del objetivo de la cuenta",
        "Los seguidores nuevos",
        "La mejor foto",
        "El calendario",
      ],
      [
        "¿Para qué clasificar comentarios por tema?",
        "Para descubrir qué necesita o pregunta la gente",
        "Para borrarlos",
        "Para copiarlos",
        "Para contarlos dos veces",
      ],
      {
        open: "¿Qué hace justa la comparación entre publicaciones?",
        expected:
          "Usar el mismo formato, periodo y forma de medir, y mirar tasas además de totales.",
      },
    ],
    reviewMode: "practica",
  },
  "Programar publicaciones sin perder el control": {
    opening:
      'Son las ocho de la noche, hay sirenas en toda la ciudad y tu cuenta acaba de publicar: "¡Prende la fiesta!". Tú estabas cenando. La publicación, no.',
    demo: [
      [
        "Tablero con seis estados",
        'Muevo la pieza de "borrador" a "revisión" y pongo un nombre al lado. Si no hay nombre, nadie la revisó.',
      ],
      [
        "El botón de pausa cronometrado",
        'Me escriben "pausa". Abro la cola, detengo, aviso. Cuarenta segundos. La primera vez me tomó seis minutos porque no recordaba dónde estaba.',
      ],
    ],
    realCase:
      "Dejar el arroz en bajo y salir a la tienda está bien. Salir de viaje, no. Programar es dejar el arroz en bajo: alguien tiene que volver.",
    closing:
      "Una pieza, un estado, una lista de revisión, alguien que responda y dos personas que sepan pausar. Lo programado también se cuida.",
    summary: [
      "Cada pieza pasa por borrador, revisión, aprobación y programación.",
      "Antes de programar se revisan cuenta, fecha, enlace y texto.",
      "Ante una emergencia, alguien debe saber cómo pausar todo.",
    ],
    mistakes: [
      ["Programar un mes entero y olvidarlo", "Revisa la cola cada semana"],
      ["Confiar en la hora del computador", "Comprueba la zona horaria de la cuenta"],
      ["Conectar herramientas sin mirar permisos", "Revisa qué pueden hacer y cómo se retiran"],
    ],
    practices: [
      "Abre cada enlace antes de aprobar",
      "Programa a horas en que alguien atienda",
      "Ensaya la pausa cada dos meses",
    ],
    activity: {
      objective: "Preparar una semana programada y comprobar que la puedes detener.",
      minutes: 90,
      resources: ["Cinco piezas", "Una cuenta propia o una tabla", "Alguien que dé la señal"],
      criteria: [
        "Cada pieza tiene estado y responsable",
        "Se corrigieron dos errores reales",
        "El simulacro tiene tiempo medido",
      ],
      deliverable: "Cola de la semana, lista de revisión y resultado del simulacro.",
      feedback:
        "Tu tiempo de pausa es un buen indicador. Si pasó de dos minutos, el problema casi siempre es de accesos: resuélvelo hoy, no el día de la emergencia.",
    },
    review: [
      [
        "¿Qué es la cola de publicación?",
        "Las piezas aprobadas que esperan su fecha",
        "La fila de clientes",
        "Los comentarios sin leer",
        "Una lista de seguidores",
      ],
      [
        "¿Quién debería poder pausar lo programado?",
        "Al menos dos personas con acceso",
        "Cualquier seguidor",
        "Nadie",
        "Solo quien diseñó",
      ],
      {
        open: "¿Qué se comprueba en un enlace antes de programar?",
        expected:
          "Que abra, que lleve al lugar correcto en el celular y que lo que promete la pieza esté allí.",
      },
    ],
    reviewMode: "practica",
  },
  "Reputación digital: escuchar lo que dicen de ti": {
    opening:
      "Búscate en internet. No tú: tu negocio, desde el celular de otra persona. ¿El horario es el correcto? ¿Quién contestó aquella queja de enero? Exacto. Nadie.",
    demo: [
      [
        "Primera página en ventana privada",
        "Voy de arriba abajo. Primer resultado, horario del año pasado. Ahí ya perdimos a alguien que llegó y encontró cerrado.",
      ],
      [
        "Respuesta defensiva contra respuesta útil",
        '"Eso no fue así." Lo borro. "Tienes razón, ese día nadie quedó en el teléfono; ya hay turno fijo." La lee uno; la entienden cien.',
      ],
    ],
    realCase:
      "En un pueblo todos saben quién arregla bien los zapatos. Nadie leyó un anuncio. Escucharon a la tía. Las reseñas son la tía de todo el mundo.",
    closing:
      "Búscate como desconocido, agrupa lo que se repite, arregla la operación, contesta para el que viene detrás y nunca compres estrellas.",
    summary: [
      "Tu reputación es lo que otros encuentran y cuentan de ti.",
      "Las menciones se agrupan por tema para ver qué se repite.",
      "Las reseñas se responden con respeto y jamás se compran.",
    ],
    mistakes: [
      ["Responder solo las reseñas malas", "Agradece también las buenas, con detalle"],
      ["Tratar cinco quejas iguales como cinco casos sueltos", "Busca la causa"],
      ["Discutir en público", "Contesta una vez y ofrece un canal privado"],
    ],
    practices: [
      "Haz la auditoría el mismo día cada mes",
      "Guarda fecha y fuente",
      "Pide opinión a todos por igual",
    ],
    activity: {
      objective: "Auditar una reputación y proponer un cambio de fondo.",
      minutes: 100,
      resources: ["Un negocio con reseñas públicas", "Hoja de cálculo"],
      criteria: [
        "Veinte reseñas clasificadas",
        "Las respuestas no revelan datos",
        "El cambio propuesto es de operación",
      ],
      deliverable: "Auditoría, tres respuestas y dos alertas.",
      feedback:
        "Lee tu respuesta a la reseña mala como si fueras el próximo cliente. ¿Llevarías a tu perro ahí? Ajusta hasta que la respuesta sea sí.",
    },
    review: [
      [
        "¿Qué es la escucha digital?",
        "Revisar con método lo que se dice en público sobre una marca",
        "Grabar llamadas",
        "Leer mensajes privados",
        "Poner música en la página",
      ],
      [
        "¿Qué se hace con una reseña claramente falsa?",
        "Guardar evidencia y reportarla en la plataforma",
        "Publicar quién la escribió",
        "Contestar con insultos",
        "Escribir diez a favor",
      ],
      {
        open: "¿Cómo diferencias una anécdota de un problema?",
        expected:
          "Por la repetición: varias menciones del mismo tema en poco tiempo indican una causa que se debe corregir.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
