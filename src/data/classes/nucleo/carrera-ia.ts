import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué es la IA y dónde ya la usas": {
    what: [
      "¿Qué es la inteligencia artificial?",
      "Son programas que hacen tareas como reconocer, predecir o redactar, a partir de reglas o de ejemplos.",
    ],
    how: [
      "¿Cómo aprende un modelo?",
      "Se reúnen muchos ejemplos",
      "El modelo ajusta sus números",
      "Se prueba con casos nuevos",
      "Se corrige lo que falla",
    ],
    why: [
      "¿Por qué entenderla antes de usarla?",
      "Porque así sabes qué esperar: encuentra patrones, no verdades, y repite los sesgos de sus ejemplos.",
    ],
  },
  "Cómo genera texto un modelo": {
    what: [
      "¿Qué hace un modelo de lenguaje?",
      "Calcula qué fragmento de texto suele seguir, uno tras otro, según lo que leyó al entrenarse.",
    ],
    how: [
      "¿Cómo llega a una respuesta?",
      "Parte tu texto en tokens",
      "Calcula cuál puede seguir",
      "Elige uno y repite",
      "Se detiene al terminar",
    ],
    why: [
      "¿Por qué a veces inventa?",
      "Porque busca un texto probable, no uno comprobado. Por eso puede sonar seguro y estar equivocado.",
    ],
  },
  "Trabajar con Claude": {
    what: [
      "¿Qué es Claude?",
      "Es el asistente de IA de la empresa Anthropic: conversa, lee documentos y crea textos o código.",
    ],
    how: [
      "¿Cómo se trabaja con él?",
      "Abre un proyecto para tu tema",
      "Sube los documentos",
      "Pide con objetivo y formato",
      "Revisa y corrige el resultado",
    ],
    why: [
      "¿Por qué usar proyectos?",
      "Porque las instrucciones y los archivos quedan guardados y no los repites en cada conversación.",
    ],
  },
  "Técnicas de prompts": {
    what: [
      "¿Qué es una técnica de prompt?",
      "Es una forma probada de pedir que da resultados más parejos, como mostrar ejemplos o dividir en pasos.",
    ],
    how: [
      "¿Cómo se aplica?",
      "Muestra dos ejemplos buenos",
      "Divide el encargo en pasos",
      "Guarda la plantilla",
      "Compárala con varios casos",
    ],
    why: [
      "¿Por qué no pedir y ya?",
      "Porque un resultado bueno puede ser suerte. Con método obtienes uno parecido cada vez.",
    ],
  },
  "Dar contexto a un asistente": {
    what: [
      "¿Qué es el contexto?",
      "Es todo lo que el asistente tiene a la vista al responder: tus instrucciones, los documentos y la conversación.",
    ],
    how: [
      "¿Cómo se le da?",
      "Fija lo permanente",
      "Agrega solo los documentos útiles",
      "Escribe el pedido de hoy",
      "Quita lo que ya no sirve",
    ],
    why: [
      "¿Por qué no darle todo?",
      "Porque con demasiado material pierde lo importante, igual que una persona con cien páginas y cinco minutos.",
    ],
  },
  "Investigar con IA": {
    what: [
      "¿Qué es investigar con IA?",
      "Es usarla para encontrar y ordenar fuentes, y leerlas tú antes de afirmar algo.",
    ],
    how: [
      "¿Cómo se hace?",
      "Convierte el tema en preguntas",
      "Pide fuentes con enlace",
      "Abre y evalúa cada una",
      "Sintetiza con tus palabras",
    ],
    why: [
      "¿Por qué abrir las fuentes?",
      "Porque el resumen puede cambiar una cifra o citar algo que no existe. La fuente es la que responde por el dato.",
    ],
  },
  "Programar con asistentes de IA": {
    what: [
      "¿Qué es un asistente de código?",
      "Es una herramienta que propone, explica o modifica código a partir de lo que le pides.",
    ],
    how: [
      "¿Cómo se usa sin perder el control?",
      "Escribe qué quieres y qué no tocar",
      "Pide un cambio pequeño",
      "Lee el diff línea por línea",
      "Prueba antes de aceptar",
    ],
    why: [
      "¿Por qué aprender a programar igual?",
      "Porque tú respondes por ese código. Si no lo entiendes, no puedes ver el error ni defender tu trabajo.",
    ],
  },
  Lovable: {
    what: [
      "¿Qué es Lovable?",
      "Es una herramienta que crea aplicaciones web a partir de lo que le describes conversando.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Escribe media página con la idea",
      "Pide una sola función",
      "Prueba y ajusta en pasos cortos",
      "Conecta GitHub para guardar el código",
    ],
    why: [
      "¿Por qué ir por partes?",
      "Porque cada pedido gasta créditos, y un cambio pequeño se revisa y se deshace sin perder lo demás.",
    ],
  },
  Base44: {
    what: [
      "¿Qué es Base44?",
      "Es una plataforma que arma la aplicación, la base de datos y el ingreso de usuarios en un mismo lugar.",
    ],
    how: [
      "¿Cómo se construye ahí?",
      "Define las entidades y sus campos",
      "Pide las pantallas",
      "Ajusta los permisos",
      "Prueba con dos cuentas",
    ],
    why: [
      "¿Por qué pensar en los datos primero?",
      "Porque la pantalla se cambia en un minuto. Una entidad mal pensada obliga a rehacer lo que ya usa la gente.",
    ],
  },
  "Interfaces con IA": {
    what: [
      "¿Qué aporta la IA a una interfaz?",
      "Propone versiones rápidas de una pantalla. La dirección de diseño la pones tú.",
    ],
    how: [
      "¿Cómo se consigue coherencia?",
      "Define colores, letras y tono",
      "Pide pantalla por pantalla",
      "Exige vacío, carga y error",
      "Revisa contraste y teclado",
    ],
    why: [
      "¿Por qué no aceptar la primera?",
      "Porque suele parecerse a todas las demás y olvidar los estados que la persona encuentra en la vida real.",
    ],
  },
  "Conectar un modelo a tu aplicación": {
    what: [
      "¿Qué es conectar un modelo?",
      "Es que tu aplicación le envíe una petición a un modelo de IA y use la respuesta.",
    ],
    how: [
      "¿Cómo se conecta?",
      "Guarda la clave en el servidor",
      "Envía instrucciones y datos",
      "Pide una salida con estructura",
      "Pon límite de gasto y de tiempo",
    ],
    why: [
      "¿Por qué pasar por el servidor?",
      "Porque una clave en el navegador la puede copiar cualquiera, y la cuenta la pagas tú.",
    ],
  },
  "Primer flujo en n8n": {
    what: [
      "¿Qué es n8n?",
      "Es una herramienta para unir servicios con nodos: cada nodo recibe datos, hace algo y los pasa.",
    ],
    how: [
      "¿Cómo se arma un flujo?",
      "Elige el nodo que lo inicia",
      "Agrega una acción",
      "Usa expresiones para tomar los datos",
      "Ejecuta y mira cada paso",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque automatizas viendo el camino de los datos, y si algo falla sabes en qué nodo quedó.",
    ],
  },
  Webhooks: {
    what: [
      "¿Qué es un webhook?",
      "Es una dirección que recibe un aviso en el momento en que algo pasa en otro sistema.",
    ],
    how: [
      "¿Cómo se usa?",
      "Crea la dirección en tu flujo",
      "Regístrala en el otro servicio",
      "Comprueba la firma",
      "Responde rápido y procesa después",
    ],
    why: [
      "¿Por qué no preguntar cada minuto?",
      "Porque gastas consultas para oír «nada nuevo». Con el webhook te avisan una vez, cuando ocurre.",
    ],
  },
  "Del formulario a la base de datos": {
    what: [
      "¿Qué es un mapa de campos?",
      "Es la tabla que dice a qué columna de la base va cada respuesta del formulario.",
    ],
    how: [
      "¿Cómo se guarda bien?",
      "Escribe el mapa",
      "Limpia y valida",
      "Busca si la persona ya existe",
      "Crea o actualiza su registro",
    ],
    why: [
      "¿Por qué buscar antes de guardar?",
      "Porque la gente envía dos veces. Sin una clave única tendrías a la misma persona repetida.",
    ],
  },
  "Agentes de IA": {
    what: [
      "¿Qué es un agente de IA?",
      "Es un programa que usa un modelo para decidir el siguiente paso y herramientas para realizarlo.",
    ],
    how: [
      "¿Cómo trabaja?",
      "Recibe un objetivo",
      "Elige una herramienta",
      "Observa el resultado",
      "Repite o pide aprobación",
    ],
    why: [
      "¿Por qué ponerle límites?",
      "Porque actúa, no solo opina. Lo que no se puede deshacer debe aprobarlo una persona.",
    ],
  },
  "WhatsApp con proveedores autorizados": {
    what: [
      "¿Qué es la plataforma de WhatsApp Business?",
      "Es la vía oficial para que un sistema envíe y reciba mensajes de WhatsApp de una empresa.",
    ],
    how: [
      "¿Cómo se conecta?",
      "Elige un proveedor autorizado",
      "Verifica el negocio y el número",
      "Crea y aprueba plantillas",
      "Ofrece hablar con una persona",
    ],
    why: [
      "¿Por qué no usar atajos?",
      "Porque las herramientas no oficiales incumplen las condiciones, y puedes perder el número de tu negocio.",
    ],
  },
  "Seguridad en aplicaciones con IA": {
    what: [
      "¿Qué es una inyección de instrucciones?",
      "Es un texto que intenta que el modelo obedezca a otra persona y no a quien lo configuró.",
    ],
    how: [
      "¿Cómo se limita el daño?",
      "Trata todo texto externo como dato",
      "Dale los permisos mínimos",
      "Pide aprobación para lo delicado",
      "Registra y prepara cómo apagarlo",
    ],
    why: [
      "¿Por qué no basta una instrucción?",
      "Porque el modelo lee órdenes y datos en el mismo texto. La barrera firme va fuera de él.",
    ],
  },
  "Probar código generado": {
    what: [
      "¿Qué es probar código generado?",
      "Es comprobar que hace lo pedido, también con datos raros, antes de usarlo.",
    ],
    how: [
      "¿Cómo se prueba?",
      "Léelo y explica qué hace",
      "Prueba el caso normal y los casos borde",
      "Verifica que los paquetes existan",
      "Escribe una prueba automática",
    ],
    why: [
      "¿Por qué si parece correcto?",
      "Porque el código generado casi siempre se ve bien. Lo que falla suele ser el caso que nadie mencionó.",
    ],
  },
  "Generar imágenes con IA": {
    what: [
      "¿Qué es una descripción visual?",
      "Es decir con palabras qué se ve: sujeto, lugar, luz, encuadre y estilo.",
    ],
    how: [
      "¿Cómo se llega a una buena imagen?",
      "Describe lo esencial",
      "Genera varias opciones",
      "Cambia una cosa por vez",
      "Revisa manos, textos y detalles",
    ],
    why: [
      "¿Por qué revisar y avisar?",
      "Porque la imagen puede mostrar algo falso con aspecto real, y quien la ve merece saber cómo se hizo.",
    ],
  },
  "Generar video con IA": {
    what: [
      "¿Qué es un plano?",
      "Es una toma continua, y es la unidad con la que se planea un video hecho con IA.",
    ],
    how: [
      "¿Cómo se arma el video?",
      "Escribe el guion por planos",
      "Genera cada plano corto",
      "Cuida que personaje y luz coincidan",
      "Edita y agrega sonido",
    ],
    why: [
      "¿Por qué trabajar por planos?",
      "Porque si uno sale mal repites cinco segundos, no el video completo.",
    ],
  },
  "Productividad con IA": {
    what: [
      "¿Qué es una tarea candidata?",
      "Es un trabajo frecuente, con pasos claros, cuyo resultado puedes revisar rápido.",
    ],
    how: [
      "¿Cómo se incorpora la IA?",
      "Anota tus tareas de una semana",
      "Elige una candidata",
      "Prueba y suma el tiempo de revisar",
      "Quédate con lo que sí ahorra",
    ],
    why: [
      "¿Por qué medir la revisión?",
      "Porque una respuesta en un minuto que tardas veinte en corregir no te ahorró nada.",
    ],
  },
  "Usar una API sin programar": {
    what: [
      "¿Qué es una API?",
      "Es la puerta por la que un programa le pide datos o acciones a otro, con reglas escritas.",
    ],
    how: [
      "¿Cómo se usa desde un flujo?",
      "Lee la documentación",
      "Pon dirección y método en el nodo HTTP",
      "Guarda el token como credencial",
      "Revisa el código de respuesta",
    ],
    why: [
      "¿Por qué aprenderla?",
      "Porque te conecta con servicios que no tienen un botón listo en tu herramienta.",
    ],
  },
  "Automatización en la empresa": {
    what: [
      "¿Qué se automatiza en una empresa?",
      "Procesos que se repiten, tienen reglas claras y hoy consumen tiempo de personas.",
    ],
    how: [
      "¿Cómo se elige el primero?",
      "Dibuja el proceso actual",
      "Calcula tiempo y errores",
      "Haz una prueba piloto",
      "Compara costo y beneficio",
    ],
    why: [
      "¿Por qué incluir a quien hace la tarea?",
      "Porque conoce las excepciones que nadie escribió, y sin su confianza el flujo termina abandonado.",
    ],
  },
  "Tokens, ventana de contexto y alucinaciones": {
    what: [
      "¿Qué es un token?",
      "Es el fragmento de texto con el que trabaja el modelo: a veces una palabra, a veces un pedazo.",
    ],
    how: [
      "¿Cómo influye en lo que pides?",
      "Lo que escribes y lo que recibes suma",
      "La ventana tiene un tope",
      "Lo que queda fuera no se tiene en cuenta",
      "Divide los textos largos",
    ],
    why: [
      "¿Por qué te debe importar?",
      "Porque explica dos cosas: por qué en una charla larga olvida el comienzo y por qué se cobra por uso.",
    ],
  },
  "JSON y datos entre pasos de un flujo": {
    what: [
      "¿Qué es JSON?",
      "Es un texto que guarda datos con nombre, para que un sistema se los entregue a otro.",
    ],
    how: [
      "¿Cómo se llega a un dato?",
      "Identifica llaves y corchetes",
      "Sigue la ruta, como `cliente.nombre`",
      "Cuenta las listas desde cero",
      "Prevé el dato que falta",
    ],
    why: [
      "¿Por qué aparece en todos los flujos?",
      "Porque es el idioma común entre pasos. Si lees JSON, sabes qué recibe y qué entrega cada nodo.",
    ],
  },
  "Credenciales y autenticación en tus flujos": {
    what: [
      "¿Qué es una credencial?",
      "Es lo que demuestra ante un servicio que tu flujo tiene permiso: una clave, un token o un acceso OAuth.",
    ],
    how: [
      "¿Cómo se guarda?",
      "Créala con el permiso mínimo",
      "Guárdala en el gestor de la herramienta",
      "Nunca la escribas en un nodo",
      "Cámbiala cada cierto tiempo",
    ],
    why: [
      "¿Por qué tanto cuidado?",
      "Porque quien la tenga actúa como si fuera tú, sin conocer tu contraseña.",
    ],
  },
  "Editar imágenes con Nano Banana": {
    what: [
      "¿Qué es Nano Banana?",
      "Es el nombre con el que se conoce la edición de imágenes de Gemini, de Google: cambias una foto con instrucciones.",
    ],
    how: [
      "¿Cómo se edita?",
      "Sube una foto que puedas usar",
      "Di qué cambia y qué se queda igual",
      "Ajusta en pasos cortos",
      "Compara con la original",
    ],
    why: [
      "¿Por qué decir qué no debe cambiar?",
      "Porque el modelo rehace la imagen, y sin esa indicación puede alterar el producto o la cara.",
    ],
  },
};

export default cores;
