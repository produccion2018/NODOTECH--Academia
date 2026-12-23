// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-backend.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Node.js": {
    src: "/material/carrera-backend/node-js.svg",
    title: "Lo que crea cada orden",
    note: "Elige una versión LTS: recibe correcciones por más tiempo.",
    alt: "Terminal comentada, Un proyecto de Node. $ node --version: Confirma que está instalado. $ npm init -y: Crea package.json. $ npm install express: Agrega una dependencia. node_modules/: Lo descargado: no se sube a Git. package-lock.json: Las versiones exactas: sí se sube. $ node servidor.js: Enciende tu programa",
  },
  Express: {
    src: "/material/carrera-backend/express.svg",
    title: "De la dirección a la función",
    note: "Las rutas fijas van antes que las que llevan parámetro.",
    alt: 'Código comentado, servidor.js. const app = express();. app.get("/cursos", listar);: Ruta exacta. app.get("/cursos/:id", ver);: :id queda en req.params.id. app.use("/admin", adminRouter);: Router: un grupo de rutas aparte. app.listen(3000);: Escucha en el puerto 3000',
  },
  "APIs REST": {
    src: "/material/carrera-backend/apis-rest.svg",
    title: "La misma dirección, cinco intenciones",
    note: "Idempotente: repetirla deja todo igual. POST no lo es, por eso puede duplicar.",
    alt: "Hoja de cálculo, Un solo recurso: /cursos. Método, Dirección, Qué hace, Respuesta, ¿Repetible? GET, /cursos, Lista, 200, sí. GET, /cursos/7, Trae uno, 200 o 404, sí. POST, /cursos, Crea, 201, no. PUT, /cursos/7, Reemplaza, 200, sí. DELETE, /cursos/7, Borra, 204, sí",
  },
  Middleware: {
    src: "/material/carrera-backend/middleware.svg",
    title: "Una fila de puestos de control",
    note: "El manejador de errores va al final y recibe cuatro parámetros.",
    alt: "Esquema de conexiones. Petición lleva a Limitador. Limitador lleva a Sesión (next()). Sesión lleva a Tu ruta (next()). Tu ruta lleva a Manejador de errores (next(error))",
  },
  "Validaciones en el servidor": {
    src: "/material/carrera-backend/validaciones-en-el-servidor.svg",
    title: "Tres filtros antes de guardar",
    note: "El navegador ayuda a la persona. El servidor protege los datos.",
    alt: "Esquema de conexiones. Llega: « ANA@Ejemplo.co » lleva a Normaliza: ana@ejemplo.co. Normaliza: ana@ejemplo.co lleva a Esquema: ¿es un correo? Esquema: ¿es un correo? lleva a Regla: ¿ya está inscrita? (sí). Regla: ¿ya está inscrita? lleva a Guarda (no)",
  },
  Autenticación: {
    src: "/material/carrera-backend/autenticacion.svg",
    title: "Qué se guarda de tu contraseña",
    note: "Nadie, ni quien administra la base, debería poder leer una contraseña.",
    alt: "Esquema de conexiones. Escribes la clave lleva a Hash con sal. Hash con sal lleva a Se guarda solo el hash (compara). Hash con sal lleva a Sesión: cookie HttpOnly (si coincide)",
  },
  Autorización: {
    src: "/material/carrera-backend/autorizacion.svg",
    title: "Cambiar un número en la dirección",
    note: "Preguntar quién eres no basta: hay que preguntar si esa nota es tuya.",
    alt: "Esquema de conexiones. Ana pide /notas/8 lleva a ¿La nota 8 es de Ana? ¿La nota 8 es de Ana? lleva a Muestra la nota (sí). ¿La nota 8 es de Ana? lleva a 403 o 404: no la muestra (no (sin esto: IDOR))",
  },
  MySQL: {
    src: "/material/carrera-backend/mysql.svg",
    title: "Un conjunto de conexiones listas",
    note: "Abrir una conexión por visita agota el servidor. Se toman prestadas y se devuelven.",
    alt: "Esquema de conexiones. Tu aplicación lleva a Conjunto de 10 conexiones (pide una). Conjunto de 10 conexiones lleva a MySQL (WHERE correo = ?). Conjunto de 10 conexiones lleva a Índice por correo (busca sin leer todo)",
  },
  "Neon como alternativa PostgreSQL": {
    src: "/material/carrera-backend/neon-como-alternativa-postgresql.svg",
    title: "Una cadena de conexión, por partes",
    note: "Cada cambio de tablas va en una migración con nombre y fecha.",
    alt: "Código comentado, .env (nunca se sube a Git). postgresql://: El tipo de base. usuario:clave: Credenciales: son secretas. @ep-ejemplo.aws.neon.tech: El servidor. /academia: El nombre de la base. ?sslmode=require: Obliga a cifrar la conexión",
  },
};

export default imagenes;
