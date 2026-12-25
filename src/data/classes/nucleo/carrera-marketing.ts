import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Investigación de mercados": {
    what: [
      "¿Qué es investigar un mercado?",
      "Es reunir información sobre personas, competidores y precios antes de decidir.",
    ],
    how: [
      "¿Cómo se hace?",
      "Escribe la decisión que debes tomar",
      "Busca datos ya publicados",
      "Entrevista a posibles clientes",
      "Compara a la competencia",
    ],
    why: [
      "¿Por qué hacerlo antes de vender?",
      "Porque una semana de preguntas cuesta menos que un mes de producto que nadie pidió.",
    ],
  },
  "Segmentar el público": {
    what: [
      "¿Qué es segmentar?",
      "Es dividir al público en grupos que necesitan o hacen cosas distintas.",
    ],
    how: [
      "¿Cómo se eligen los segmentos?",
      "Agrupa por comportamiento o necesidad",
      "Mira tamaño y acceso",
      "Elige uno para empezar",
      "Adapta el mensaje",
    ],
    why: [
      "¿Por qué no hablarle a todo el mundo?",
      "Porque el mensaje que sirve para todos no le habla a nadie en particular.",
    ],
  },
  "Estrategia digital": {
    what: [
      "¿Qué es una estrategia digital?",
      "Es la decisión de a quién llegar, con qué propuesta y por qué canales, para lograr un objetivo.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Diagnostica dónde estás",
      "Fija un objetivo con número y fecha",
      "Elige pocos canales",
      "Resúmela en una página",
    ],
    why: [
      "¿Por qué antes de publicar?",
      "Porque publicar es una táctica. Sin estrategia haces mucho y no sabes si te acercas a algo.",
    ],
  },
  "SEO: palabras clave y contenido": {
    what: [
      "¿Qué es el SEO?",
      "Es mejorar tu página para que aparezca cuando alguien busca lo que ofreces, sin pagar por cada clic.",
    ],
    how: [
      "¿Cómo se trabaja?",
      "Averigua qué escribe la gente",
      "Entiende qué quiere resolver",
      "Responde mejor que los demás",
      "Mide clics y posición",
    ],
    why: [
      "¿Por qué toma tiempo?",
      "Porque el buscador debe encontrarte, compararte y confiar. A cambio, la visita sigue llegando después.",
    ],
  },
  "Google Ads: campaña de búsqueda": {
    what: [
      "¿Qué es una campaña de búsqueda?",
      "Es un anuncio que aparece cuando alguien escribe en Google las palabras que elegiste.",
    ],
    how: [
      "¿Cómo se arma?",
      "Agrupa palabras por intención",
      "Escribe un anuncio para cada grupo",
      "Excluye búsquedas que no sirven",
      "Fija un tope diario",
    ],
    why: [
      "¿Por qué excluir palabras?",
      "Porque sin eso pagas clics de quien busca «gratis» o «empleo», no de quien quiere comprar.",
    ],
  },
  "Meta Ads: campaña paso a paso": {
    what: [
      "¿Qué tiene una campaña de Meta?",
      "Tres niveles: la campaña define el objetivo, el conjunto define público y presupuesto, y el anuncio es lo que se ve.",
    ],
    how: [
      "¿Cómo se crea?",
      "Elige el objetivo",
      "Define público, lugar y gasto",
      "Prepara varias piezas",
      "Espera datos antes de cambiar",
    ],
    why: [
      "¿Por qué importa el objetivo?",
      "Porque la plataforma busca a quien suele hacer eso. Si pides «me gusta», traerá «me gusta», no ventas.",
    ],
  },
  "Correos automáticos y segmentos": {
    what: [
      "¿Qué es una secuencia de correos?",
      "Es una serie de mensajes que se envían solos después de una acción, como suscribirse.",
    ],
    how: [
      "¿Cómo se construye?",
      "Pide permiso claro",
      "Escribe la bienvenida",
      "Separa por interés",
      "Deja visible cómo darse de baja",
    ],
    why: [
      "¿Por qué cuidar la lista?",
      "Porque si la gente te marca como spam, tus correos dejan de llegar también a quienes sí los quieren.",
    ],
  },
  "Analítica con Google Analytics": {
    what: [
      "¿Qué mide Google Analytics?",
      "Mide qué hacen las personas en tu sitio: de dónde llegan, qué ven y qué acciones completan.",
    ],
    how: [
      "¿Cómo se prepara?",
      "Escribe qué quieres saber",
      "Marca los eventos clave",
      "Etiqueta los enlaces con UTM",
      "Revisa que los datos lleguen",
    ],
    why: [
      "¿Por qué planear antes de instalar?",
      "Porque lo que no mediste hoy no se puede recuperar mañana.",
    ],
  },
  "Conversión y página de destino": {
    what: [
      "¿Qué es una página de destino?",
      "Es la página a la que llega quien hace clic, pensada para que complete una sola acción.",
    ],
    how: [
      "¿Cómo se mejora?",
      "Repite la promesa del anuncio",
      "Deja un solo botón principal",
      "Quita campos que no uses",
      "Prueba un cambio a la vez",
    ],
    why: [
      "¿Por qué una sola acción?",
      "Porque cada opción de más es una salida, y ya pagaste por traer a esa persona.",
    ],
  },
  "Planear una campaña completa": {
    what: [
      "¿Qué es una campaña?",
      "Es un conjunto de piezas con una idea, un objetivo y un tiempo definidos.",
    ],
    how: [
      "¿Cómo se planea?",
      "Escribe el brief",
      "Elige un concepto",
      "Reparte piezas, fechas y presupuesto",
      "Cierra con lo aprendido",
    ],
    why: [
      "¿Por qué empezar por el brief?",
      "Porque pone de acuerdo a todos antes de diseñar, y evita rehacer piezas a última hora.",
    ],
  },
  "Marca y branding": {
    what: [
      "¿Qué es una marca?",
      "Es lo que la gente espera y recuerda de ti. El logo es solo una de sus señales.",
    ],
    how: [
      "¿Cómo se construye?",
      "Decide por qué quieres ser elegido",
      "Define cómo te ves y cómo hablas",
      "Escríbelo en una guía corta",
      "Cúmplelo en cada contacto",
    ],
    why: [
      "¿Por qué ser coherente?",
      "Porque la confianza nace de repetir. Si cada vez pareces otro, empiezas de cero.",
    ],
  },
  "El embudo: dónde se pierde la gente": {
    what: [
      "¿Qué es un embudo?",
      "Es el recorrido desde que alguien te conoce hasta que compra, contado paso por paso.",
    ],
    how: [
      "¿Cómo se encuentra la fuga?",
      "Escribe las etapas",
      "Cuenta cuántas personas pasan",
      "Calcula la tasa de cada paso",
      "Trabaja en la peor",
    ],
    why: [
      "¿Por qué no traer más gente y listo?",
      "Porque si la fuga está en el pago, traer más visitas solo multiplica a los que se van.",
    ],
  },
  "Presupuesto de una campaña": {
    what: [
      "¿Qué incluye el presupuesto de una campaña?",
      "La pauta, y también las piezas, las herramientas y las horas de trabajo.",
    ],
    how: [
      "¿Cómo se calcula?",
      "Averigua el margen de cada venta",
      "Define cuánto puedes pagar por cliente",
      "Reparte y guarda una reserva",
      "Revisa el gasto cada semana",
    ],
    why: [
      "¿Por qué partir del margen?",
      "Porque puedes vender mucho y perder plata si cada cliente cuesta más de lo que deja.",
    ],
  },
  "Informe de resultados que se entiende": {
    what: [
      "¿Qué es un buen informe?",
      "Es una página que dice qué pasó, por qué y qué harás ahora.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Piensa quién lo va a leer",
      "Elige tres números y compáralos",
      "Explica la causa probable",
      "Termina con una recomendación",
    ],
    why: [
      "¿Por qué no mandar todas las métricas?",
      "Porque quien decide necesita entender en un minuto, y cuarenta cifras esconden la que importa.",
    ],
  },
  "Posicionamiento: el lugar que ocupas en la mente": {
    what: [
      "¿Qué es el posicionamiento?",
      "Es el lugar que ocupas en la mente de la gente cuando te compara con otros.",
    ],
    how: [
      "¿Cómo se define?",
      "Pregunta cómo te ven hoy",
      "Dibuja el mapa con tus competidores",
      "Busca un espacio valioso y libre",
      "Escríbelo y demuéstralo",
    ],
    why: [
      "¿Por qué no basta decirlo?",
      "Porque la posición la da la gente. Tú solo puedes proponerla y cumplirla.",
    ],
  },
  "SEM: cuándo pagar por aparecer en el buscador": {
    what: [
      "¿Qué es el SEM?",
      "Es pagar para aparecer en los resultados del buscador, normalmente por cada clic.",
    ],
    how: [
      "¿Cómo se decide si conviene?",
      "Estima clics y costo",
      "Calcula cuántos comprarían",
      "Compara con tu margen",
      "Prueba con poco dinero",
    ],
    why: [
      "¿Por qué combinarlo con SEO?",
      "Porque uno te muestra hoy mientras pagas, y el otro tarda pero sigue trayendo visitas.",
    ],
  },
};

export default cores;
