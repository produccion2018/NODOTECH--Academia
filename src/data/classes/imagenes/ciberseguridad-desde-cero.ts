// Generado por scripts/imagenes/generar.ts a partir de fichas/ciberseguridad-desde-cero.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué buscan los atacantes": {
    src: "/material/ciberseguridad-desde-cero/que-buscan-los-atacantes.svg",
    title: "Amenaza, vulnerabilidad y activo",
    note: "No puedes eliminar la amenaza. Sí puedes cerrar la vulnerabilidad.",
    alt: "Esquema de conexiones. Amenaza: alguien que prueba claves robadas lleva a Vulnerabilidad: usas la misma clave en todo (aprovecha). Vulnerabilidad: usas la misma clave en todo lleva a Activo: tu correo (llega a)",
  },
  "Phishing: cómo reconocerlo": {
    src: "/material/ciberseguridad-desde-cero/phishing-como-reconocerlo.svg",
    title: "Las señales de un mensaje falso",
    note: "Ante la duda, no toques el enlace. Entra por la aplicación o escribe tú la dirección.",
    alt: "Pantalla de celular comentada, Mensaje de texto. De: 310 000 0000: Un banco no escribe desde un celular cualquiera. Su cuenta será BLOQUEADA en 1 hora.: Urgencia para que no pienses. Ingrese a banco-seguro.ejemplo.net: El dominio no es el del banco. Verificar mi clave: Nunca te piden la clave",
  },
  "Ingeniería social": {
    src: "/material/ciberseguridad-desde-cero/ingenieria-social.svg",
    title: "Cómo suena un pretexto",
    note: "Corta y llama al número que ya tenías guardado. Una persona real lo va a entender.",
    alt: "Pantalla de celular comentada, Número desconocido. Mamá, cambié de número.: Suplantación: usa a alguien que quieres. Tuve un problema y no puedo hablar.: Te impide comprobar por voz. Envíame $ 300.000 ya, es urgente.: Plata y prisa juntas. ¿Cuál es nuestra palabra de seguridad?: La pregunta que lo desarma",
  },
  "Contraseñas fuertes y gestor de contraseñas": {
    src: "/material/ciberseguridad-desde-cero/contrasenas-fuertes-y-gestor-de-contrasenas.svg",
    title: "Qué pasa si roban una clave",
    note: "Memoriza una sola frase larga, la del gestor, y deja que él invente las demás.",
    alt: "Dos versiones lado a lado, Una clave para todo, Gestor de contraseñas. Correo: Cartagena2024. Banco: Cartagena2024. Tienda: Cartagena2024. Roban la tienda y entran a todo. Correo: una, larga y al azar. Banco: otra distinta. Tienda: otra distinta. Roban la tienda y solo pierdes esa",
  },
  "Verificación en dos pasos": {
    src: "/material/ciberseguridad-desde-cero/verificacion-en-dos-pasos.svg",
    title: "De menos a más protección",
    note: "Cualquiera es mejor que ninguna. Guarda los códigos de respaldo en papel.",
    alt: "Capas. Código por SMS: Sirve, pero alguien puede apoderarse de tu línea. Aplicación de autenticación: El código nace en tu celular y cambia cada 30 segundos. Llave de seguridad o passkey: Comprueba el sitio: no funciona en una página falsa",
  },
  "Actualizaciones y antivirus": {
    src: "/material/ciberseguridad-desde-cero/actualizaciones-y-antivirus.svg",
    title: "La carrera entre el parche y el ataque",
    note: "Activa las actualizaciones automáticas y reinicia cuando el equipo lo pida.",
    alt: "Línea de tiempo. Día 0: Alguien descubre una falla en el sistema. Parche: El fabricante publica la corrección. Después: Los atacantes estudian el parche y buscan equipos sin actualizar. Tú actualizas: La puerta queda cerrada. Fin de soporte: Ya no habrá más parches: es hora de cambiar de versión.",
  },
  "Redes wifi públicas": {
    src: "/material/ciberseguridad-desde-cero/redes-wifi-publicas.svg",
    title: "Dos redes con casi el mismo nombre",
    note: "Para el banco, usa los datos de tu celular. HTTPS protege el contenido, no tu descuido.",
    alt: "Esquema de conexiones. Tu celular lleva a Cafe-Central (la del local). Tu celular lleva a Cafe-Central-Gratis (red gemela). Cafe-Central lleva a Internet. Cafe-Central-Gratis lleva a Alguien que mira y registra",
  },
  "Copias de seguridad": {
    src: "/material/ciberseguridad-desde-cero/copias-de-seguridad.svg",
    title: "La regla 3-2-1",
    note: "Una copia sin probar no cuenta. Restaura un archivo cada mes para comprobarla.",
    alt: "Esquema de conexiones. 1: el original, en tu equipo lleva a 2: disco externo desconectado (otro tipo de medio). 1: el original, en tu equipo lleva a 3: otra copia fuera de casa (otro lugar)",
  },
  "Qué hacer si te hackean una cuenta": {
    src: "/material/ciberseguridad-desde-cero/que-hacer-si-te-hackean-una-cuenta.svg",
    title: "La primera hora",
    note: "Haz todo desde un equipo limpio y anota la hora de cada paso.",
    alt: "Línea de tiempo. Minuto 0: Cambia la clave desde otro equipo. Minuto 5: Cierra todas las sesiones activas. Minuto 10: Activa la verificación en dos pasos y revisa el correo de recuperación. Minuto 20: Guarda capturas: son la evidencia. Minuto 30: Avisa a tus contactos y, si hay plata, al banco.",
  },
  "Malware: reconocerlo y contenerlo": {
    src: "/material/ciberseguridad-desde-cero/malware-reconocerlo-y-contenerlo.svg",
    title: "Cómo se ve cada uno",
    note: "Lo primero es aislar: quita el wifi o el cable. No apagues si alguien va a investigar.",
    alt: "Dos versiones lado a lado, Troyano, Ransomware. Factura_marzo.pdf.exe. Parece un documento y es un programa. Se hace pasar por algo útil. Mira la extensión completa. Tus archivos están cifrados. Pagar para recuperarlos. Pagar no garantiza nada. Se sale con una copia de seguridad",
  },
};

export default imagenes;
