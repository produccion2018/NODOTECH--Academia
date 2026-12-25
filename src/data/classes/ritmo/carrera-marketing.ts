import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Investigación de mercados": {
    uses: [
      ["Antes de abrir una heladería", "Miras cuánta gente pasa y cuántas hay cerca."],
      ["Preguntar en la fila", "Los clientes te cuentan gratis lo que buscas pagar."],
      ["Mirar el plato del vecino", "La competencia también enseña."],
    ],
    think: [
      [
        "«¿Verdad que te gustaría un café mejor?». ¿Qué problema tiene la pregunta?",
        "Empuja la respuesta. Pregunta «¿Qué tomas en la mañana y dónde lo compras?».",
      ],
      [
        "Encuestaste a 30 amigos y todos comprarían. ¿Abres el negocio?",
        "Todavía no: te quieren y no pagan nada por decir que sí. Prueba con desconocidos y con una venta real.",
      ],
    ],
  },
  "Segmentar el público": {
    uses: [
      ["Tallas de ropa", "No haces una sola para todo el mundo."],
      ["Mesas en un restaurante", "Familias, parejas y oficinistas piden cosas distintas."],
      ["Repartir volantes", "Mejor cien en la puerta correcta que mil en la calle."],
    ],
    think: [
      [
        "Un grupo tiene el problema que resuelves, pero son 40 personas en el país. ¿Lo eliges?",
        "Depende de cuánto paga cada una. Un segmento debe alcanzar para sostener el negocio.",
      ],
      [
        "¿Mostrarías un anuncio que diga «Sabemos que tienes deudas»?",
        "No. Usar un dato sensible asusta y puede violar las normas. Habla de la solución, no de su situación.",
      ],
    ],
  },
  "Estrategia digital": {
    uses: [
      ["Un viaje en carro", "Destino, ruta y gasolina antes de prender el motor."],
      ["Un equipo de fútbol", "Un canal ataca, otro defiende y otro reparte."],
      ["Una hoja en la nevera", "Si el plan cabe ahí, todos lo recuerdan."],
    ],
    think: [
      [
        "El plan dice «estar en todas las redes». ¿Es una estrategia?",
        "No, es una lista de tareas. Una estrategia dice qué quieres lograr, con quién y qué vas a dejar de hacer.",
      ],
      [
        "Tienes muchas visitas y ningún contacto. ¿En qué parte del recorrido trabajas?",
        "En la que convierte visitas en contactos: la oferta y el formulario. Traer más visitas no lo resuelve.",
      ],
    ],
  },
  "SEO: palabras clave y contenido": {
    uses: [
      ["Una pregunta en la calle", "«¿Dónde queda…?» no es lo mismo que «¿cuánto vale…?»."],
      ["Un librero que aconseja", "Te da el libro que resuelve tu duda."],
      ["Un local con la puerta trabada", "Si no abre rápido, siguen de largo."],
    ],
    think: [
      [
        "Alguien busca «cómo quitar manchas de vino». ¿Le muestras tu página de venta?",
        "Mejor una guía que lo resuelva. Quiere aprender ahora; ahí puedes mencionar tu producto.",
      ],
      [
        "Repetiste «zapatos baratos» 40 veces en una página. ¿Ayuda?",
        "No. Se lee mal y los buscadores lo notan. Escribe para la persona y responde bien su pregunta.",
      ],
    ],
  },
  "Google Ads: campaña de búsqueda": {
    uses: [
      ["Páginas amarillas", "Apareces justo cuando alguien te busca."],
      ["Un colador para el arroz", "Las palabras negativas sacan lo que no sirve."],
      ["Un tope en la tarjeta", "Decides cuánto puedes gastar al día."],
    ],
    think: [
      [
        "Vendes cursos pagos y te llegan clics de «curso gratis». ¿Qué agregas?",
        "«Gratis» como palabra negativa. Así dejas de pagar por quien no busca lo que ofreces.",
      ],
      [
        "Tu anuncio habla de tortas de boda y lleva a la página de inicio. ¿Qué pasa?",
        "La persona no encuentra lo prometido y se va, pero el clic ya lo pagaste. Llévala a las tortas de boda.",
      ],
    ],
  },
  "Meta Ads: campaña paso a paso": {
    uses: [
      ["Tres cajones", "El objetivo arriba, el público en el medio y la pieza abajo."],
      ["Un afiche en movimiento", "Tiene un segundo para que alguien frene."],
      ["Una semilla", "Si la desentierras cada día, no crece."],
    ],
    think: [
      [
        "Quieres ventas y elegiste el objetivo «Interacción». ¿Qué vas a recibir?",
        "Personas que reaccionan y comentan. La plataforma busca lo que le pides: elige ventas.",
      ],
      [
        "El mismo grupo ya vio tu anuncio ocho veces. ¿Qué haces?",
        "Cambia la pieza o amplía el público. Si se cansa de verte, cada resultado cuesta más.",
      ],
    ],
  },
  "Correos automáticos y segmentos": {
    uses: [
      ["La bienvenida de un hotel", "Llega cuando entras, no una semana después."],
      ["Una carta con tu nombre", "Habla de lo que compraste, no de todo el catálogo."],
      ["Una puerta de salida", "Si no la encuentran, se van dando un portazo."],
    ],
    think: [
      [
        "Alguien compró ayer y hoy recibe «¿Por qué no has comprado?». ¿Qué faltó?",
        "Sacarlo de esa secuencia al comprar. Un flujo necesita condición de entrada y también de salida.",
      ],
      [
        "Hay 400 personas que no abren nada desde hace un año. ¿Las conservas?",
        "Escríbeles una última vez y, si no responden, retíralas. Dañan la entrega de los demás correos.",
      ],
    ],
  },
  "Analítica con Google Analytics": {
    uses: [
      ["Las cámaras de una tienda", "Ves por dónde entran y dónde se detienen."],
      ["Un contador en la puerta", "Cuenta personas que entran, no las que compran."],
      ["Una encuesta con permiso", "Preguntas antes de anotar."],
    ],
    think: [
      [
        "¿Mides todo lo que se pueda medir?",
        "No. Primero escribe qué decisiones vas a tomar. Después mide lo que ayude a tomarlas.",
      ],
      [
        "Analytics dice 100 ventas y tu sistema de pagos, 112. ¿A cuál le crees?",
        "Al de pagos. Analytics pierde visitas de quien no acepta cookies o las bloquea. Úsalo para ver tendencias.",
      ],
    ],
  },
  "Conversión y página de destino": {
    uses: [
      ["Un pasillo sin puertas", "Solo se puede ir hacia adelante."],
      ["Una fila larga", "Cada paso de más hace que alguien se devuelva."],
      ["Un vendedor que escucha", "Responde la duda antes de cobrar."],
    ],
    think: [
      [
        "Tu formulario pide 12 datos para enviar una guía. ¿Qué quitas?",
        "Todo lo que no necesitas para enviarla. Con el correo basta; lo demás se pregunta después.",
      ],
      [
        "Cambiaste título, foto y botón, y subieron las ventas. ¿Qué aprendiste?",
        "Que algo funcionó, pero no qué. Prueba un cambio a la vez, con suficientes visitas.",
      ],
    ],
  },
  "Planear una campaña completa": {
    uses: [
      ["Una boda", "Hay lista, fecha, presupuesto y alguien a cargo."],
      ["Una misma canción", "La oyes en la radio, en la tienda y en el carro."],
      ["La foto del final", "Sin mirar cómo salió, repites los errores."],
    ],
    think: [
      [
        "El cliente pide «algo creativo». ¿Qué preguntas antes de crear?",
        "Qué debe pasar después de verlo, quién lo verá y qué quiere que recuerde. Eso es el brief.",
      ],
      [
        "La campaña empieza el lunes y las piezas llegan el lunes. ¿Qué falló?",
        "El calendario. Cuenta hacia atrás e incluye tiempo para revisar, corregir y aprobar.",
      ],
    ],
  },
  "Marca y branding": {
    uses: [
      ["La reputación en el barrio", "Es lo que dicen de ti cuando no estás."],
      ["Una persona vestida de otra", "Si cambia cada día, nadie la reconoce."],
      ["Un silbido conocido", "Sabes quién llegó sin verlo."],
    ],
    think: [
      [
        "Ya tienes logotipo. ¿Ya tienes marca?",
        "No. El logo es la firma. La marca es lo que la gente espera de ti cada vez que te elige.",
      ],
      [
        "Prometes atención cercana y respondes con textos copiados. ¿Qué gana?",
        "Lo que haces. La experiencia pesa más que el eslogan.",
      ],
    ],
  },
  "El embudo: dónde se pierde la gente": {
    uses: [
      ["Una tubería con goteras", "Sale menos agua de la que entra."],
      ["Una carrera de obstáculos", "En cada valla se queda alguien."],
      ["Una fiesta", "Invitas a cien, llegan cuarenta y bailan veinte."],
    ],
    think: [
      [
        "De 1.000 visitas, 100 agregan al carrito y 5 pagan. ¿Dónde está la mayor pérdida por mejorar?",
        "En el pago: se va 95 de cada 100 que ya querían comprar. Revisa costos de envío y pasos.",
      ],
      [
        "Mejoras un paso que usan 10 personas al mes. ¿Fue buena elección?",
        "Difícilmente. Prioriza donde haya muchas personas y una caída grande.",
      ],
    ],
  },
  "Presupuesto de una campaña": {
    uses: [
      ["Un viaje", "El pasaje no es todo: hay comida, taxi y hotel."],
      ["Una alcancía aparte", "Guardas algo para lo que no esperabas."],
      ["Probar un plato nuevo", "Primero una porción, no cien."],
    ],
    think: [
      [
        "Vendes a 80.000 y te cuesta 50.000. ¿Cuánto es lo máximo por conseguir esa venta?",
        "Menos de 30.000. Con 30.000 no ganas nada, y todavía faltan los demás gastos.",
      ],
      [
        "Gastaste el 80 % del dinero en la primera semana del mes. ¿Qué te faltó?",
        "Repartirlo y mirarlo con frecuencia. Un tope diario y una revisión semanal lo evitan.",
      ],
    ],
  },
  "Informe de resultados que se entiende": {
    uses: [
      ["El boletín del colegio", "La nota sola no dice qué hay que estudiar."],
      ["Un noticiero corto", "Primero lo que pasó y después los detalles."],
      ["Una receta médica", "Termina con lo que debes hacer."],
    ],
    think: [
      [
        "«Tuvimos 50.000 impresiones». ¿Qué preguntaría el dueño del negocio?",
        "«¿Y eso es bueno?». Compáralo con el mes anterior y con la meta, y di qué significa para las ventas.",
      ],
      [
        "El mes salió mal. ¿Lo cuentas al final?",
        "No. Dilo al comienzo, con la causa probable y lo que propones. Esconderlo quita más confianza que el resultado.",
      ],
    ],
  },
  "Posicionamiento: el lugar que ocupas en la mente": {
    uses: [
      ["Un cajón mental", "«La de los envíos rápidos»: con eso te guardan."],
      ["El barrio de los muebles", "Vas allá porque sabes qué hay."],
      ["Una silla ocupada", "Si otro ya está en ese lugar, busca una libre."],
    ],
    think: [
      [
        "«Somos los mejores, los más baratos y los más rápidos». ¿Qué recuerda la gente?",
        "Nada. Escoge un solo lugar, el que puedas demostrar y le importe a tu cliente.",
      ],
      [
        "Tú crees que te eligen por calidad y ellos dicen que por cercanía. ¿Cuál es tu posición?",
        "La de ellos. El posicionamiento vive en la mente del cliente, no en tu presentación.",
      ],
    ],
  },
  "SEM: cuándo pagar por aparecer en el buscador": {
    uses: [
      ["Alquilar o construir", "Pagar te da un lugar hoy; el SEO lo construye con meses."],
      ["Un taxi y una bicicleta", "Uno llega ya; la otra cuesta menos cada día."],
      ["Un puesto en la feria", "Al terminar la feria, el puesto desaparece."],
    ],
    think: [
      [
        "Abres un negocio la próxima semana y nadie te conoce. ¿SEO o anuncios?",
        "Anuncios para empezar, mientras construyes el SEO. Lo segundo tarda meses.",
      ],
      [
        "Ya sales de primero al buscar tu marca. ¿Pagas por esa misma búsqueda?",
        "Pruébalo: a veces protege de la competencia y a veces pagas por quien igual iba a entrar.",
      ],
    ],
  },
};

export default rhythms;
