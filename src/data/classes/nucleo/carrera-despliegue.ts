import type { ClassCores } from "../complete";

const cores: ClassCores = {
  Vercel: {
    what: [
      "¿Qué es Vercel?",
      "Es un servicio que publica tu sitio en Internet cada vez que subes cambios al repositorio.",
    ],
    how: [
      "¿Cómo se publica?",
      "Conecta el repositorio",
      "Carga las variables",
      "Revisa la vista previa",
      "Une a `main` para publicar",
    ],
    why: [
      "¿Por qué usar vistas previas?",
      "Porque ves el cambio funcionando en un enlace aparte antes de que lo vean tus usuarios.",
    ],
  },
  Render: {
    what: [
      "¿Qué es Render?",
      "Es un servicio que mantiene encendido tu servidor para que responda desde Internet.",
    ],
    how: [
      "¿Cómo se despliega una API?",
      "Crea un servicio web",
      "Define cómo instalar y arrancar",
      "Escucha en el puerto que te dan",
      "Configura la revisión de salud",
    ],
    why: [
      "¿Por qué tarda la primera vez?",
      "Porque en el plan gratuito el servicio se duerme sin visitas, y la primera petición lo despierta.",
    ],
  },
  "Configuración de dominios": {
    what: [
      "¿Qué es un dominio?",
      "Es el nombre que la gente escribe para llegar a tu sitio, y se paga cada año.",
    ],
    how: [
      "¿Cómo se conecta?",
      "Cómpralo en un registrador",
      "Agrégalo en tu hosting",
      "Copia los registros DNS",
      "Espera y comprueba el HTTPS",
    ],
    why: [
      "¿Por qué cuidar la renovación?",
      "Porque si vence, pierdes el sitio y el correo, y otra persona puede registrarlo.",
    ],
  },
  "Variables de entorno en producción": {
    what: [
      "¿Qué es un entorno?",
      "Es cada lugar donde corre tu aplicación: tu equipo, la vista previa y producción.",
    ],
    how: [
      "¿Cómo se configuran las variables?",
      "Carga un valor por entorno",
      "Distingue compilación de ejecución",
      "Vuelve a desplegar tras cambiarlas",
      "Comprueba que la app arranque",
    ],
    why: [
      "¿Por qué valores distintos?",
      "Porque una prueba no debe escribir en la base de datos real ni enviar correos a clientes.",
    ],
  },
  Resend: {
    what: [
      "¿Qué es Resend?",
      "Es un servicio para enviar correos desde tu aplicación, como la confirmación de un registro.",
    ],
    how: [
      "¿Cómo se usa?",
      "Verifica tu dominio",
      "Guarda la clave en el servidor",
      "Envía desde una función",
      "Revisa si llegó o rebotó",
    ],
    why: [
      "¿Por qué verificar el dominio?",
      "Porque SPF y DKIM le demuestran al correo de destino que eres tú. Sin eso, terminas en spam.",
    ],
  },
  Cloudinary: {
    what: [
      "¿Qué es Cloudinary?",
      "Es un servicio que guarda tus imágenes y las entrega en el tamaño y formato que pidas.",
    ],
    how: [
      "¿Cómo se usa?",
      "Sube la imagen con una carga firmada",
      "Guarda su identificador",
      "Pide el ancho en la dirección",
      "Organiza en carpetas",
    ],
    why: [
      "¿Por qué no servir la foto original?",
      "Porque una foto de 5 MB en un celular tarda y gasta datos para verse igual que una de 100 KB.",
    ],
  },
  "Publicación de proyectos": {
    what: [
      "¿Cuándo está listo un proyecto?",
      "Cuando otra persona lo abre, entiende qué hace y completa la tarea principal sin tu ayuda.",
    ],
    how: [
      "¿Cómo se cierra?",
      "Recorre la lista de revisión",
      "Mide con Lighthouse",
      "Escribe el README",
      "Prepara una demostración corta",
    ],
    why: [
      "¿Por qué seguir después de publicar?",
      "Porque los errores reales aparecen con usuarios reales, y alguien tiene que verlos.",
    ],
  },
};

export default cores;
