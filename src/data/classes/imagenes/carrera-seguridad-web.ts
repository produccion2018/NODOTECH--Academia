// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-seguridad-web.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Variables de entorno en desarrollo": {
    src: "/material/carrera-seguridad-web/variables-de-entorno-en-desarrollo.svg",
    title: "Uno es secreto y el otro es la plantilla",
    note: "Si .env no está en .gitignore, agrégalo antes del primer commit.",
    alt: "Dos versiones lado a lado, .env, .env.example. DATABASE_URL: el valor real. PUERTO: 3000. No se sube a Git. Cada quien tiene el suyo. DATABASE_URL: (vacío). PUERTO: 3000. Sí se sube a Git. Dice qué variables hacen falta",
  },
  "Protección de credenciales": {
    src: "/material/carrera-seguridad-web/proteccion-de-credenciales.svg",
    title: "Se subió una clave a GitHub",
    note: "Borrarla del código no alcanza: sigue en el historial.",
    alt: "Línea de tiempo. Primero: Rota la clave: crea una nueva y anula la vieja. Después: Cambia la clave en el servidor y prueba. Revisa: Mira el registro de uso: ¿alguien la aprovechó? Reduce: Dale a la nueva el menor alcance posible. Evita: Guarda las claves en un gestor de secretos.",
  },
  "Validación de entradas": {
    src: "/material/carrera-seguridad-web/validacion-de-entradas.svg",
    title: "Cada destino se protege distinto",
    note: "No existe un «limpiar todo»: se protege según a dónde va el texto.",
    alt: "Hoja de cálculo, El mismo texto escrito en cuatro lugares. Destino, Peligro, Protección. Consulta SQL, Inyección, Parámetros. Página HTML, Código ajeno (XSS), Escapar. Lista de opciones, Valor inesperado, Lista permitida. Página completa, Script de otro sitio, CSP",
  },
  CORS: {
    src: "/material/carrera-seguridad-web/cors.svg",
    title: "Quién pone la regla y quién la hace cumplir",
    note: "CORS protege a quien navega. No reemplaza la autenticación de tu API.",
    alt: "Esquema de conexiones. Página en tienda.co lleva a Navegador (fetch con PUT). Navegador lleva a API en api.co (petición previa: OPTIONS)",
  },
  "Manejo de errores": {
    src: "/material/carrera-seguridad-web/manejo-de-errores.svg",
    title: "Dos mensajes para el mismo error",
    note: "El código de referencia une los dos: con él encuentras el detalle en segundos.",
    alt: "Dos versiones lado a lado, Lo que ve la persona, Lo que queda en el registro. No pudimos guardar. Tus datos siguen aquí. Intenta en un minuto. Referencia: 7F3A. Reintentar. id: 7F3A. ruta: POST /pedidos. causa: tiempo de espera de la base. Sin claves ni datos personales",
  },
  "Seguridad de APIs": {
    src: "/material/carrera-seguridad-web/seguridad-de-apis.svg",
    title: "Defensa en profundidad",
    note: "Si una capa falla, la siguiente todavía protege.",
    alt: "Capas. HTTPS: Nadie lee el mensaje en el camino. Límite de uso: Frena miles de intentos por minuto. Autenticación: ¿Quién eres? Autorización: ¿Puedes ver este dato? Respuesta justa: Devuelve solo los campos necesarios. Registro: Queda huella de lo que pasó",
  },
};

export default imagenes;
