import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Variables de entorno en desarrollo": {
    what: [
      "¿Qué es una variable de entorno?",
      "Es un valor que vive fuera del código y cambia según dónde corre la aplicación.",
    ],
    how: [
      "¿Cómo se usa en tu equipo?",
      "Escríbela en `.env`",
      "Agrega `.env` a `.gitignore`",
      "Publica solo `.env.example`",
      "Comprueba que exista al arrancar",
    ],
    why: [
      "¿Por qué no escribir el valor en el código?",
      "Porque el código se comparte y queda en el historial. Un secreto subido una vez ya no es secreto.",
    ],
  },
  "Protección de credenciales": {
    what: [
      "¿Qué es un secreto?",
      "Es un dato que da acceso: una contraseña, un token o una clave de API.",
    ],
    how: [
      "¿Cómo se protege?",
      "Guárdalo en un gestor",
      "Entrégalo solo a quien lo usa",
      "Cámbialo cada cierto tiempo",
      "Si se filtra, anúlalo primero",
    ],
    why: [
      "¿Por qué anular antes de borrar?",
      "Porque borrar el archivo no borra las copias. Lo único que cierra la puerta es que la clave deje de servir.",
    ],
  },
  "Validación de entradas": {
    what: [
      "¿Qué es validar una entrada?",
      "Es comprobar que lo recibido tiene la forma y los valores que esperas antes de usarlo.",
    ],
    how: [
      "¿Cómo se hace?",
      "Define qué aceptas",
      "Rechaza lo demás",
      "Usa consultas con parámetros",
      "Escapa el texto al mostrarlo",
    ],
    why: [
      "¿Por qué desconfiar de todo?",
      "Porque un campo de texto puede traer código. Si lo tratas como dato, no se ejecuta.",
    ],
  },
  CORS: {
    what: [
      "¿Qué es CORS?",
      "Es el permiso que da un servidor para que una página de otro origen lea sus respuestas.",
    ],
    how: [
      "¿Cómo se configura?",
      "Mira qué origen hace el pedido",
      "Autoriza solo ese origen",
      "Permite los métodos necesarios",
      "Revisa la petición previa",
    ],
    why: [
      "¿Por qué el error sale en el navegador?",
      "Porque es él quien aplica la regla. No reemplaza el ingreso ni los permisos: otros programas no la usan.",
    ],
  },
  "Manejo de errores": {
    what: [
      "¿Qué es manejar un error?",
      "Es decidir qué hace la aplicación cuando algo falla, en lugar de dejar que se caiga.",
    ],
    how: [
      "¿Cómo se maneja?",
      "Separa lo esperado de lo inesperado",
      "Muestra un mensaje que ayude",
      "Registra el detalle en el servidor",
      "Reintenta solo lo temporal",
    ],
    why: [
      "¿Por qué no mostrar el error completo?",
      "Porque a la persona no le sirve y a un atacante sí: revela rutas, versiones y tablas.",
    ],
  },
  "Seguridad de APIs": {
    what: ["¿Qué expone una API?", "Todo lo que responde, aunque la pantalla no lo muestre."],
    how: [
      "¿Cómo se revisa?",
      "Lista cada ruta y quién la usa",
      "Devuelve solo los campos necesarios",
      "Limita la cantidad de pedidos",
      "Actualiza las dependencias",
    ],
    why: [
      "¿Por qué mirar la respuesta y no la pantalla?",
      "Porque cualquiera puede abrir la pestaña Red y leer los datos que tú solo ocultaste a la vista.",
    ],
  },
};

export default cores;
