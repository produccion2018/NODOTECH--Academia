export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "aprender-ia-sin-perder-criterio",
    title: "Aprender con IA sin entregarle nuestro criterio",
    excerpt: "La inteligencia artificial puede acompañar el estudio, pero la comprensión sigue necesitando preguntas, práctica y verificación.",
    category: "Inteligencia artificial",
    date: "2026-12-10",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Una herramienta de inteligencia artificial puede explicar un concepto de varias maneras, proponer ejercicios o ayudarnos a ordenar una idea. Eso la convierte en una compañera de práctica, no en una fuente que siempre tiene la razón.",
      "Antes de aceptar una respuesta, conviene hacer tres preguntas: ¿qué evidencia la respalda?, ¿qué información pudo faltar en mi instrucción?, ¿puedo comprobarla con una fuente confiable? Este pequeño ritual transforma el uso de IA en una oportunidad para pensar mejor.",
      "En NODOTECH promovemos un uso responsable: no compartir datos personales, revisar los resultados y reconocer cuándo necesitamos la mirada de otra persona. La tecnología aporta velocidad; el criterio aporta dirección.",
    ],
  },
  {
    slug: "primer-portafolio-digital",
    title: "Tu primer portafolio digital puede empezar con un proyecto pequeño",
    excerpt: "No necesitas una colección enorme: necesitas un proyecto que explique qué problema resolviste y qué aprendiste.",
    category: "Desarrollo profesional",
    date: "2026-12-04",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Un portafolio útil no es una vitrina de pantallas bonitas. Es una conversación sobre tu manera de resolver problemas. Una página para un emprendimiento local, un tablero con datos abiertos o un prototipo de servicio pueden ser un comienzo valioso.",
      "Documenta el punto de partida, las decisiones que tomaste y el resultado. Si algo no funcionó, también cuéntalo: la capacidad de aprender de una prueba dice mucho más que una imagen sin contexto.",
      "Elige un proyecto que puedas terminar. La constancia para cerrar una primera versión abre el camino para mejorarla con nuevas habilidades.",
    ],
  },
  {
    slug: "habitos-seguridad-digital",
    title: "Cinco hábitos de seguridad digital para empezar hoy",
    excerpt: "Contraseñas únicas, verificación en dos pasos y una pausa antes de hacer clic pueden evitar muchos problemas.",
    category: "Seguridad digital",
    date: "2026-11-26",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85",
    content: [
      "La seguridad digital comienza con hábitos sencillos. Usa una contraseña diferente para cada cuenta importante y guarda tus claves en un gestor confiable en lugar de repetirlas o enviarlas por mensajes.",
      "Activa la verificación en dos pasos, mantén tus dispositivos actualizados y haz copias de respaldo de los archivos que no puedes perder. Estas medidas reducen tanto el riesgo como el impacto de un incidente.",
      "Ante un mensaje urgente que pide datos o dinero, detente. Comprueba al remitente por otro canal y evita abrir enlaces hasta confirmar que la solicitud es legítima.",
    ],
  },
  {
    slug: "cartagena-talento-digital",
    title: "Talento digital en Cartagena: aprender desde lo cotidiano",
    excerpt: "Las habilidades digitales tienen más sentido cuando responden a necesidades cercanas y proyectos de nuestra propia ciudad.",
    category: "Comunidad",
    date: "2026-11-18",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Aprender tecnología no exige empezar por una gran empresa o por una idea lejana. Un comercio del barrio, una organización comunitaria o un proyecto familiar pueden plantear retos reales de organización, comunicación y análisis.",
      "Esos contextos permiten practicar con propósito: crear un catálogo, ordenar una base de contactos, diseñar una campaña o proteger la información de clientes.",
      "NODOTECH nace para acercar esas oportunidades a residentes de Cartagena con formación gratuita y proyectos que puedan crecer paso a paso.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
