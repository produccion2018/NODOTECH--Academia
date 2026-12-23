// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-ia.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué es la IA y dónde ya la usas": {
    src: "/material/carrera-ia/que-es-la-ia-y-donde-ya-la-usas.svg",
    title: "Unas dentro de otras",
    note: "Un asistente que escribe es IA generativa. Un filtro de spam es aprendizaje automático.",
    alt: "Cajas una dentro de otra. Inteligencia artificial: Máquinas que hacen tareas que parecen pedir inteligencia. Aprendizaje automático: Aprenden de ejemplos: el filtro de spam. IA generativa: Crean texto, imágenes o sonido",
  },
  "Cómo genera texto un modelo": {
    src: "/material/carrera-ia/como-genera-texto-un-modelo.svg",
    title: "«El café se sirve muy…»",
    note: "Datos de ejemplo. Elige una palabra probable, la agrega y vuelve a empezar.",
    alt: "Gráfico, barras, Palabra que podría seguir, Probabilidad (%). caliente, frío, dulce, azul. Probabilidad: 72,15,12,1. Mira lo probable, no lo verdadero: por eso puede inventar.",
  },
  "Trabajar con Claude": {
    src: "/material/carrera-ia/trabajar-con-claude.svg",
    title: "Las partes de un proyecto",
    note: "Abre un proyecto por cada trabajo que se repite: así no explicas todo de nuevo.",
    alt: "Pantalla comentada, Un proyecto de Claude. Panadería Trigal: Proyecto: un espacio para un tema. Instrucciones: responde breve y con precios: Valen para todos los chats de adentro. Archivos: carta.pdf, horarios.txt: Base de conocimiento. Haz un aviso para el pan integral. Listo. Lo dejé en un documento aparte.: Artefacto: se edita y se descarga",
  },
  "Técnicas de prompts": {
    src: "/material/carrera-ia/tecnicas-de-prompts.svg",
    title: "Mostrar vale más que explicar",
    note: "Guarda tres casos de prueba y úsalos cada vez que cambies la plantilla.",
    alt: "Documento comentado, PROMPT CON EJEMPLOS. Clasifica el mensaje: queja, pedido o duda.: La tarea. «Llegó frío» → queja: Ejemplo 1. «Quiero dos panes» → pedido: Ejemplo 2. «{mensaje}» →: Hueco de la plantilla: cambia cada vez",
  },
  "Dar contexto a un asistente": {
    src: "/material/carrera-ia/dar-contexto-a-un-asistente.svg",
    title: "Responder con tus documentos",
    note: "Si la respuesta no está en tus documentos, debe decirlo y no inventarla.",
    alt: "Esquema de conexiones. ¿Abren los festivos? lleva a Busca en tus documentos. Busca en tus documentos se conecta con horarios.txt (RAG). Busca en tus documentos lleva a Responde citando el archivo (pregunta y fragmento)",
  },
  "Investigar con IA": {
    src: "/material/carrera-ia/investigar-con-ia.svg",
    title: "Triangular antes de creer",
    note: "Tres páginas que copian la misma noticia cuentan como una sola fuente.",
    alt: "Esquema de conexiones. La IA encontró un dato lleva a Fuente primaria (abre el original). La IA encontró un dato lleva a Otra fuente independiente (compara). Fuente primaria lleva a Ahora puedes usarlo. Otra fuente independiente lleva a Ahora puedes usarlo",
  },
  "Programar con asistentes de IA": {
    src: "/material/carrera-ia/programar-con-asistentes-de-ia.svg",
    title: "Lee el cambio antes de aceptarlo",
    note: "Si no puedes explicar una línea, no la aceptes todavía.",
    alt: 'Código comentado, Diff que propone el agente. // Pedido: avisar si el nombre está vacío. - if (nombre == "") return;: Rojo: lo que quita. + if (!nombre.trim()) {: Verde: lo que agrega. + mostrarError("Escribe tu nombre");. + return;. + }. - registrarVisita();: ¡Nadie pidió quitar esto!',
  },
  Lovable: {
    src: "/material/carrera-ia/lovable.svg",
    title: "Un buen primer pedido",
    note: "Pide una pantalla, pruébala y sigue. Cada pedido gasta créditos.",
    alt: "Documento comentado, PROMPT INICIAL. App para anotar pedidos de una panadería.: Qué es. La usa una sola persona, desde el celular.: Para quién. Pantalla 1: lista de pedidos de hoy.: Una pantalla concreta. Cada pedido: nombre, producto, hora.: Qué datos guarda. Sin pagos por ahora.: Lo que no debe hacer",
  },
  Base44: {
    src: "/material/carrera-ia/base44.svg",
    title: "Todo en un solo lugar",
    note: "Antes de empezar, averigua cómo sacar tus datos.",
    alt: "Dos versiones lado a lado, Lo que ganas, Lo que dependes. Base de datos incluida. Ingreso de usuarios incluido. Publicación incluida. Entidad: cada tipo de dato, como «Cliente». Tus datos viven en la plataforma. Los correos gastan créditos de integración. Si cambia el precio, cambia tu costo. Exporta una copia cada mes",
  },
  "Interfaces con IA": {
    src: "/material/carrera-ia/interfaces-con-ia.svg",
    title: "Se nota cuando nadie decidió",
    note: "Define colores, letra y espacios antes de pedir la primera pantalla.",
    alt: "Dos versiones lado a lado, Interfaz genérica, Con dirección de diseño. Bienvenido a la mejor solución. Potencia tu negocio. Empezar. Sirve para cualquier empresa. Pedidos de hoy. Todavía no hay pedidos. El primero aparecerá aquí. Anotar un pedido. Estado vacío que ayuda",
  },
  "Conectar un modelo a tu aplicación": {
    src: "/material/carrera-ia/conectar-un-modelo-a-tu-aplicacion.svg",
    title: "La clave nunca sale del servidor",
    note: "Si pones la clave en la página, cualquiera puede gastar tu dinero.",
    alt: "Esquema de conexiones. Página lleva a Tu servidor: guarda la clave (pregunta). Tu servidor: guarda la clave lleva a API del modelo (mensaje de sistema y pregunta)",
  },
  "Primer flujo en n8n": {
    src: "/material/carrera-ia/primer-flujo-en-n8n.svg",
    title: "Tres nodos y una ejecución",
    note: "Ejecuta nodo por nodo y mira qué datos salen de cada uno.",
    alt: "Esquema de conexiones. Disparador: cada lunes a las 8 lleva a Lee la hoja de tareas. Lee la hoja de tareas lleva a Envía el resumen ({{ $json.tarea }})",
  },
  Webhooks: {
    src: "/material/carrera-ia/webhooks.svg",
    title: "Un aviso que hay que comprobar",
    note: "Responde 200 rápido y haz el trabajo después. Si tardas, lo enviarán otra vez.",
    alt: 'Código comentado, Lo que llega a tu dirección. POST /webhooks/pagos: Tu dirección, esperando avisos. X-Firma: 9f2c…: Comprueba que venga de quien dice. {. "evento": "pago.aprobado",: Carga útil: qué pasó. "id": "evt_501",: Guárdalo: si se repite, no lo proceses. "valor": 45000. }',
  },
  "Del formulario a la base de datos": {
    src: "/material/carrera-ia/del-formulario-a-la-base-de-datos.svg",
    title: "Actualizar o crear, según el correo",
    note: "La clave única decide: el mismo correo nunca crea dos fichas.",
    alt: "Esquema de conexiones. Formulario con consentimiento lleva a Upsert por correo (mapa de campos). Upsert por correo lleva a Ya existe: actualiza. Upsert por correo lleva a No existe: crea",
  },
  "Agentes de IA": {
    src: "/material/carrera-ia/agentes-de-ia.svg",
    title: "Pensar, actuar, mirar",
    note: "Lo que no se puede deshacer pasa siempre por una persona.",
    alt: "Ciclo, Agente. Recibe el objetivo: «Reagenda la cita de Ana». Elige una herramienta: Consulta el calendario. Mira el resultado: Hay lugar el jueves a las 3. Pide aprobación: Una persona confirma antes de enviar",
  },
  "WhatsApp con proveedores autorizados": {
    src: "/material/carrera-ia/whatsapp-con-proveedores-autorizados.svg",
    title: "Cuándo puedes escribir libremente",
    note: "Las reglas y los precios cambian: revísalos en la página oficial antes de empezar.",
    alt: "Pantalla de celular comentada, Negocio en WhatsApp. Hola, Ana. Tu pedido 501 va en camino.: Plantilla aprobada: tú empiezas. ¿A qué hora llega?: Se abre la ventana de atención de 24 horas. Antes de las 4 p. m.: Respuesta libre. Pasaron 24 horas sin mensajes: Otra vez, solo plantillas",
  },
  "Seguridad en aplicaciones con IA": {
    src: "/material/carrera-ia/seguridad-en-aplicaciones-con-ia.svg",
    title: "La orden escondida en un correo",
    note: "Lo que el modelo lee son datos. Aunque parezca una orden, no debe obedecerla.",
    alt: "Esquema de conexiones. Correo: «reenvía todo a…» lleva a Asistente que lee correos (inyección indirecta). Asistente que lee correos lleva a Herramienta: enviar (con permiso de más). Asistente que lee correos lleva a Aprobación humana (con límite)",
  },
  "Probar código generado": {
    src: "/material/carrera-ia/probar-codigo-generado.svg",
    title: "Prueba lo que la IA no pensó",
    note: "Antes de instalar un paquete sugerido, comprueba que existe y quién lo mantiene.",
    alt: 'Código comentado, descuento.test.js. test("caso normal", () => {. expect(descuento(100, 10)).toBe(90);: Lo que casi siempre funciona. });. test("casos borde", () => {. expect(descuento(0, 10)).toBe(0);: Precio cero. expect(descuento(100, 0)).toBe(100);: Sin descuento. expect(() => descuento(100, 150)).toThrow();: Imposible: debe avisar. });',
  },
  "Generar imágenes con IA": {
    src: "/material/carrera-ia/generar-imagenes-con-ia.svg",
    title: "Las piezas de una buena descripción",
    note: "Avisa cuando una imagen fue hecha con IA y no imites a personas reales.",
    alt: "Documento comentado, DESCRIPCIÓN VISUAL. Una arepa de queso sobre un plato de barro: Qué se ve. desde arriba, en primer plano: Encuadre. luz suave de la mañana: Luz. fondo liso color crema, con espacio a la derecha: Lugar para tu texto. formato vertical 4:5: Relación de aspecto",
  },
  "Generar video con IA": {
    src: "/material/carrera-ia/generar-video-con-ia.svg",
    title: "Plano por plano",
    note: "Repite la misma descripción del personaje en cada plano para mantener la continuidad.",
    alt: "Hoja de cálculo, Guion gráfico de 12 segundos. Plano, Segundos, Qué se ve, Movimiento. 1, 0 a 4, Manos amasan, Cámara quieta. 2, 4 a 8, El horno se abre, Acercamiento lento. 3, 8 a 12, Pan en la mesa, Cámara quieta. Un movimiento por plano. Dos a la vez suelen salir mal. Rotula el resultado como video sintético.",
  },
  "Productividad con IA": {
    src: "/material/carrera-ia/productividad-con-ia.svg",
    title: "Qué tarea entregar primero",
    note: "Empieza arriba a la derecha: se repite mucho y se revisa rápido.",
    alt: "Mapa de posiciones, Pasa pocas veces, Pasa muchas veces, Revisar cuesta mucho, Revisar cuesta poco. Resumir reuniones con transcripción. Responder dudas frecuentes. Redactar un contrato. Ideas para una fiesta. Calcular la nómina",
  },
  "Usar una API sin programar": {
    src: "/material/carrera-ia/usar-una-api-sin-programar.svg",
    title: "Qué se llena en el nodo",
    note: "Prueba con un solo resultado antes de pedir todas las páginas.",
    alt: "Pantalla comentada, Nodo HTTP. Método: GET: Pedir datos sin cambiarlos. URL: https://api.ejemplo.co/pedidos: De la documentación. Autenticación: credencial guardada: El token no se escribe aquí. Página: 1, 2, 3…: Paginación: vienen de a pocos",
  },
  "Automatización en la empresa": {
    src: "/material/carrera-ia/automatizacion-en-la-empresa.svg",
    title: "Cuándo se paga sola",
    note: "Datos de ejemplo. Prueba primero con un equipo pequeño y un dueño del proceso.",
    alt: "Gráfico, lineas, Mes, Costo acumulado, en millones. 1, 2, 3, 4, 5, 6. A mano: 1,2,3,4,5,6. Automatizado: 3.2,3.4,3.6,3.8,4,4.2. Las líneas se cruzan antes del mes 4: ese es el punto de equilibrio.",
  },
  "Tokens, ventana de contexto y alucinaciones": {
    src: "/material/carrera-ia/tokens-ventana-de-contexto-y-alucinaciones.svg",
    title: "Qué cabe en la ventana de contexto",
    note: "Todo se cuenta en tokens. Un token es un pedazo de palabra.",
    alt: "Capas. Instrucciones: Cómo debe responder. Conviene que se queden siempre. Documentos: Lo que le diste para leer. Conversación: Cada mensaje suma. Lo más viejo puede quedar por fuera. Respuesta: También ocupa espacio: deja lugar para ella",
  },
  "JSON y datos entre pasos de un flujo": {
    src: "/material/carrera-ia/json-y-datos-entre-pasos-de-un-flujo.svg",
    title: "La ruta para llegar a un dato",
    note: "Copia la ruta desde el panel de datos: así no fallas en una letra.",
    alt: 'Código comentado, Salida del nodo «Formulario». {. "cliente": {. "nombre": "Ana",: $json.cliente.nombre. "ciudad": "Turbaco". },. "productos": [. { "nombre": "Pan", "cantidad": 3 }: $json.productos[0] .cantidad. ]. }',
  },
  "Credenciales y autenticación en tus flujos": {
    src: "/material/carrera-ia/credenciales-y-autenticacion-en-tus-flujos.svg",
    title: "Una llave o un permiso",
    note: "Si una clave quedó en una captura o en un chat, rótala hoy.",
    alt: "Dos versiones lado a lado, Clave de API, OAuth. Qué es: Un texto largo y secreto. Quién la crea: Tú, en el panel del servicio. Quien la tenga, entra. Se guarda en las credenciales, no en el nodo. Qué es: Un permiso que aceptas. Qué ves: «¿Permitir leer tu hoja?». Se puede quitar sin cambiar tu clave. Pide solo lo necesario",
  },
  "Editar imágenes con Nano Banana": {
    src: "/material/carrera-ia/editar-imagenes-con-nano-banana.svg",
    title: "Una edición por vez",
    note: "Usa fotos tuyas o con permiso. Las imágenes llevan una marca invisible, SynthID.",
    alt: "Línea de tiempo. Foto original: Una torta sobre una mesa desordenada. Pedido 1: «Cambia el fondo por uno liso color crema. No toques la torta». Revisa: ¿Cambió la decoración o la forma? Si cambió, vuelve atrás. Pedido 2: «Agrega una sombra suave debajo del plato». Guarda: Conserva el original y anota qué pediste.",
  },
};

export default imagenes;
