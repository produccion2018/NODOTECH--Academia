// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-despliegue.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  Vercel: {
    src: "/material/carrera-despliegue/vercel.svg",
    title: "De un cambio a una dirección",
    note: "La vista previa se revisa antes de unir. Si algo sale mal, se vuelve al despliegue anterior.",
    alt: "Esquema de conexiones. Subes una rama lleva a Vercel compila (git push). Vercel compila lleva a Vista previa con su enlace (rama). Vercel compila lleva a Producción (main)",
  },
  Render: {
    src: "/material/carrera-despliegue/render.svg",
    title: "La primera visita del día",
    note: "En planes que se duermen, la primera visita espera. Las siguientes no.",
    alt: "Línea de tiempo. Sin visitas: El servicio se apaga para ahorrar. Llega alguien: Arranque en frío: el servidor se enciende. Revisión de salud: Render consulta /salud y espera un 200. Listo: Responde esta visita y las que siguen con rapidez.",
  },
  "Configuración de dominios": {
    src: "/material/carrera-despliegue/configuracion-de-dominios.svg",
    title: "Qué dice cada registro",
    note: "Un TTL bajo antes de un cambio hace que se note más rápido.",
    alt: "Hoja de cálculo, Registros DNS de ejemplo.co. Tipo, Nombre, Valor, Para qué. A, @, 203.0.113.10, El dominio principal. CNAME, www, sitio.ejemplo.net, El dominio con www. TXT, @, verificacion=abc123, Probar que es tuyo. MX, @, correo.ejemplo.net, Recibir correo. El dominio se compra en el registrador. Los registros le dicen a dónde apuntar.",
  },
  "Variables de entorno en producción": {
    src: "/material/carrera-despliegue/variables-de-entorno-en-produccion.svg",
    title: "Cuándo se lee cada una",
    note: "Todo lo que llega al navegador es público, aunque se llame «secreto».",
    alt: "Dos versiones lado a lado, Variable de compilación, Variable de ejecución. VITE_URL_API. Se copia dentro del código al compilar. No pongas secretos: cualquiera la ve. Si cambia, hay que compilar de nuevo. DATABASE_URL. La lee el servidor cuando corre. Aquí sí van los secretos. No viaja al navegador",
  },
  Resend: {
    src: "/material/carrera-despliegue/resend.svg",
    title: "Lo que revisa el correo que recibe",
    note: "Si SPF y DKIM no están bien, tu correo puede terminar en spam.",
    alt: "Esquema de conexiones. Tu servidor: inscripción lista lleva a Resend envía. Resend envía lleva a SPF: ¿puede enviar por ti? Resend envía lleva a DKIM: ¿la firma es real?",
  },
  Cloudinary: {
    src: "/material/carrera-despliegue/cloudinary.svg",
    title: "La dirección es la instrucción",
    note: "Pide el tamaño que vas a mostrar: una foto de 4000 px en un celular es plata perdida.",
    alt: "Código comentado, Una dirección que transforma la imagen. https://res.cloudinary.com/mi-cuenta/. image/upload/. w_600,c_fill/: 600 px de ancho, recortada. q_auto,f_auto/: Calidad y formato según el navegador. cursos/portada.jpg: Identificador público",
  },
  "Publicación de proyectos": {
    src: "/material/carrera-despliegue/publicacion-de-proyectos.svg",
    title: "La última revisión",
    note: "Pide a alguien que lo abra en su celular mientras miras en silencio.",
    alt: "Documento comentado, ANTES DE COMPARTIR EL ENLACE. La tarea principal funciona: Producto mínimo: una cosa, bien hecha. Lighthouse sin alertas graves: Rendimiento y accesibilidad. Llegan los avisos de error: Seguimiento después de publicar. El README explica el problema: Tu caso de estudio. Quedan datos de prueba: Esto se arregla primero",
  },
};

export default imagenes;
