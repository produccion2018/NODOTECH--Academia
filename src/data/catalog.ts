export type Lesson = {
  id: string;
  title: string;
  duration: string;
  content: string;
  activity: string;
};

export type CourseModule = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Course = {
  slug: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  hours: number;
  summary: string;
  description: string;
  image: string;
  programSlug?: string;
  /** "propuesta": temario de referencia a revisar por los propietarios; "pendiente": aún sin temario. */
  syllabusStatus: "propuesta" | "pendiente";
  featured?: boolean;
  skills: string[];
  modules: CourseModule[];
};

export type Program = {
  slug: string;
  title: string;
  shortTitle: string;
  area: string;
  duration: string;
  level: string;
  summary: string;
  objective: string;
  image: string;
  competencies: string[];
  courseSlugs: string[];
};

const images = {
  code: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
  web: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=85",
  data: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
  marketing: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
  social: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1400&q=85",
  security: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85",
  design: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1400&q=85",
  ai: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",
};

function modulesFor(
  courseTitle: string,
  summary: string,
  groups: Array<{ title: string; lessons: Array<[string, string]> }>,
): CourseModule[] {
  return groups.map((group, moduleIndex) => ({
    id: `modulo-${moduleIndex + 1}`,
    title: group.title,
    lessons: group.lessons.map(([title, duration], lessonIndex) => ({
      id: `clase-${moduleIndex + 1}-${lessonIndex + 1}`,
      title,
      duration,
      content: `En esta clase de ${courseTitle} estudiarás ${title.toLowerCase()}. Partiremos de una explicación sencilla, revisaremos un ejemplo y relacionaremos cada decisión con un caso práctico. ${summary} El objetivo es que puedas explicar lo aprendido con tus propias palabras y aplicarlo sin depender de instrucciones memorizadas.`,
      activity: `Actividad práctica: crea un ejemplo breve sobre “${title}”, explica qué decisiones tomaste y comparte qué fue lo más difícil de resolver.`,
    })),
  }));
}

export const programs: Program[] = [
  {
    slug: "desarrollo-full-stack",
    title: "Desarrollo Full Stack",
    shortTitle: "Full Stack",
    area: "Programación",
    duration: "18 meses",
    level: "Desde cero",
    summary: "Construye aplicaciones web completas: interfaz, servidor, datos y despliegue.",
    objective: "Desarrollar las habilidades para convertir una necesidad real en una aplicación web funcional, desde la estructura visual hasta la lógica, los datos y la publicación.",
    image: images.code,
    competencies: ["Estructurar interfaces web accesibles", "Programar con JavaScript, TypeScript y React", "Construir APIs con Node.js y bases de datos", "Versionar el trabajo con Git y GitHub"],
    courseSlugs: ["html-css-bootstrap", "javascript-typescript", "git-github", "react-frontend", "nodejs-backend", "apis-bases-de-datos", "mysql-sql"],
  },
  {
    slug: "inteligencia-artificial-automatizacion",
    title: "Inteligencia Artificial y Automatización",
    shortTitle: "IA y Automatización",
    area: "Inteligencia artificial",
    duration: "9 meses",
    level: "Desde cero",
    summary: "Aplica herramientas de IA y automatización para resolver tareas y mejorar procesos.",
    objective: "Evaluar oportunidades de automatización y crear flujos y agentes que combinen criterio humano, datos y herramientas de inteligencia artificial.",
    image: images.ai,
    competencies: ["Escribir instrucciones efectivas", "Verificar respuestas de IA", "Automatizar procesos con n8n y Make", "Construir agentes de IA"],
    courseSlugs: ["ia-aplicada", "chatgpt-claude-gemini", "ingenieria-de-prompts", "automatizaciones-n8n-make", "agentes-de-ia", "lovable-base44", "python"],
  },
  {
    slug: "redes-infraestructura-ciberseguridad",
    title: "Redes, Infraestructura y Ciberseguridad",
    shortTitle: "Redes y Ciberseguridad",
    area: "Seguridad",
    duration: "12 meses",
    level: "Desde cero",
    summary: "Comprende cómo funcionan redes y sistemas, y aplica prácticas para protegerlos.",
    objective: "Desarrollar criterios para instalar, diagnosticar y proteger redes, equipos e información.",
    image: images.security,
    competencies: ["Configurar y diagnosticar redes", "Administrar Windows y Linux", "Identificar riesgos y fraudes", "Responder ante incidentes"],
    courseSlugs: ["redes-informaticas", "windows-linux", "fundamentos-ciberseguridad"],
  },
  {
    slug: "ciencia-datos-business-intelligence",
    title: "Ciencia de Datos y Business Intelligence",
    shortTitle: "Datos y BI",
    area: "Datos",
    duration: "10 meses",
    level: "Desde cero",
    summary: "Organiza información, consulta bases de datos y crea tableros para tomar mejores decisiones.",
    objective: "Transformar datos en información clara y útil, desde la consulta hasta el tablero.",
    image: images.data,
    competencies: ["Consultar bases de datos con SQL", "Analizar datos con Python", "Crear tableros con Excel y Power BI", "Comunicar conclusiones con evidencia"],
    courseSlugs: ["excel-power-bi", "mysql-sql", "python"],
  },
  {
    slug: "cloud-computing-devops",
    title: "Cloud Computing y DevOps",
    shortTitle: "Cloud y DevOps",
    area: "Infraestructura",
    duration: "A definir",
    level: "Desde cero",
    summary: "Publica y opera aplicaciones en la nube con control de versiones y despliegues ordenados.",
    objective: "Llevar una aplicación desde el repositorio hasta un entorno en la nube, con despliegues repetibles.",
    image: images.code,
    competencies: ["Versionar con Git y GitHub", "Administrar servidores Linux", "Desplegar en la nube", "Publicar en Vercel y Render"],
    courseSlugs: ["git-github", "windows-linux", "cloud-computing-despliegues", "vercel-render"],
  },
  {
    slug: "marketing-digital-community-management",
    title: "Marketing Digital y Community Management",
    shortTitle: "Marketing Digital",
    area: "Marketing",
    duration: "9 meses",
    level: "Desde cero",
    summary: "Diseña estrategias de posicionamiento, campañas y comunidades para proyectos digitales.",
    objective: "Planificar acciones de marketing con objetivos claros, audiencias definidas y resultados medibles.",
    image: images.marketing,
    competencies: ["Investigar audiencias", "Posicionar con SEO", "Crear campañas en Google y Meta", "Gestionar comunidades"],
    courseSlugs: ["seo-marketing-digital", "google-ads-meta-ads", "gestion-redes-sociales", "excel-power-bi"],
  },
  {
    slug: "comunicacion-digital-redes-sociales",
    title: "Comunicación Digital y Gestión de Redes Sociales",
    shortTitle: "Comunicación Digital",
    area: "Comunicación digital",
    duration: "6 meses",
    level: "Desde cero",
    summary: "Gestiona la comunicación de una marca en redes con criterio profesional.",
    objective: "Administrar la presencia digital de una marca con una voz coherente, escucha activa y medición de resultados.",
    image: images.social,
    competencies: ["Construir calendarios editoriales", "Redactar para distintas redes", "Atender comunidades", "Analizar el desempeño del contenido"],
    courseSlugs: ["gestion-redes-sociales", "seo-marketing-digital", "google-ads-meta-ads"],
  },
  {
    slug: "ux-ui-experiencia-digital",
    title: "UX/UI y Experiencia Digital",
    shortTitle: "UX/UI",
    area: "Diseño",
    duration: "9 meses",
    level: "Desde cero",
    summary: "Diseña experiencias digitales claras, accesibles y centradas en las personas.",
    objective: "Investigar necesidades y convertirlas en prototipos navegables que puedan probarse y mejorarse.",
    image: images.design,
    competencies: ["Investigar necesidades de usuarios", "Crear wireframes y prototipos", "Aplicar jerarquía visual", "Evaluar accesibilidad"],
    courseSlugs: ["diseno-ux-ui", "html-css-bootstrap"],
  },
];

export const courses: Course[] = [
  {
    slug: "html-css-bootstrap",
    title: "HTML, CSS y Bootstrap",
    category: "Programación frontend",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Estructura y diseña páginas web con HTML semántico, CSS y Bootstrap.",
    description: "Estructura y diseña páginas web con HTML semántico, CSS y Bootstrap.",
    image: images.web,
    programSlug: "desarrollo-full-stack",
    featured: true,
    syllabusStatus: "propuesta",
    skills: ["HTML semántico", "CSS", "Bootstrap"],
    modules: modulesFor("HTML, CSS y Bootstrap", "Comprenderás cómo la estructura facilita la lectura y el acceso al contenido.", [
      { title: "Fundamentos de la web", lessons: [["Cómo funciona una página web", "25 min"], ["Estructura de un documento HTML", "30 min"], ["Texto, títulos y párrafos", "20 min"]] },
      { title: "Contenido y participación", lessons: [["Enlaces e imágenes", "25 min"], ["Listas y tablas", "25 min"], ["Formularios y validación básica", "35 min"]] },
    ]),
  },
  {
    slug: "javascript-typescript",
    title: "JavaScript y TypeScript",
    category: "Programación frontend",
    level: "Principiante",
    duration: "6 semanas",
    hours: 18,
    summary: "Aprende lógica de programación, interacción con el navegador y tipado con TypeScript.",
    description: "Aprende lógica de programación, interacción con el navegador y tipado con TypeScript.",
    image: images.web,
    programSlug: "desarrollo-full-stack",
    featured: true,
    syllabusStatus: "propuesta",
    skills: ["Lógica de programación", "DOM", "TypeScript"],
    modules: modulesFor("JavaScript y TypeScript", "Practicarás cómo dividir un problema en instrucciones claras y comprobables.", [
      { title: "Pensamiento lógico", lessons: [["Variables y tipos de datos", "30 min"], ["Condiciones y decisiones", "30 min"], ["Ciclos y repetición", "30 min"]] },
      { title: "Interactividad", lessons: [["Funciones reutilizables", "30 min"], ["Arreglos y objetos", "35 min"], ["Eventos en el navegador", "35 min"]] },
    ]),
  },
  {
    slug: "python",
    title: "Python",
    category: "Programación backend",
    level: "Principiante",
    duration: "8 semanas",
    hours: 24,
    summary: "Programa con Python: datos, decisiones, funciones, archivos y pequeños programas útiles.",
    description: "Programa con Python: datos, decisiones, funciones, archivos y pequeños programas útiles.",
    image: images.code,
    programSlug: "ciencia-datos-business-intelligence",
    syllabusStatus: "propuesta",
    skills: ["Python", "Lógica", "Archivos y datos"],
    modules: modulesFor("Python", "Escribirás programas cortos que resuelven tareas reales, entendiendo cada línea.", [
      { title: "Primeros programas", lessons: [["Instalar Python y escribir el primer programa", "25 min"], ["Variables y tipos de datos", "30 min"], ["Condiciones", "30 min"]] },
      { title: "Repetir y organizar", lessons: [["Bucles for y while", "35 min"], ["Funciones", "35 min"], ["Listas y diccionarios", "35 min"]] },
      { title: "Programas útiles", lessons: [["Leer y escribir archivos", "30 min"], ["Usar librerías", "30 min"], ["Proyecto: automatizar una tarea", "45 min"]] },
    ]),
  },
  {
    slug: "react-frontend",
    title: "React y desarrollo frontend",
    category: "Programación frontend",
    level: "Intermedio",
    duration: "6 semanas",
    hours: 18,
    summary: "Construye interfaces por componentes y administra el estado de una aplicación moderna.",
    description: "Construye interfaces por componentes y administra el estado de una aplicación moderna.",
    image: images.web,
    programSlug: "desarrollo-full-stack",
    syllabusStatus: "propuesta",
    skills: ["Componentes", "Propiedades", "Estado"],
    modules: modulesFor("React y desarrollo frontend", "Relacionarás cada componente con una responsabilidad concreta de la interfaz.", [
      { title: "Componentes", lessons: [["Pensar en componentes", "30 min"], ["Propiedades y composición", "35 min"], ["Renderizado de listas", "30 min"]] },
      { title: "Estado e interacción", lessons: [["Estado local", "35 min"], ["Formularios controlados", "35 min"], ["Pequeña aplicación final", "45 min"]] },
    ]),
  },
  {
    slug: "nodejs-backend",
    title: "Node.js y desarrollo backend",
    category: "Programación backend",
    level: "Intermedio",
    duration: "6 semanas",
    hours: 18,
    summary: "Construye un servidor con Node.js y una API que guarda y entrega datos.",
    description: "Construye un servidor con Node.js y una API que guarda y entrega datos.",
    image: images.code,
    programSlug: "desarrollo-full-stack",
    syllabusStatus: "propuesta",
    skills: ["Node.js", "APIs REST", "Autenticación"],
    modules: modulesFor("Node.js y desarrollo backend", "Entenderás qué pasa entre que alguien toca un botón y la aplicación responde.", [
      { title: "Primer servidor", lessons: [["Qué hace un servidor", "25 min"], ["Node.js y npm", "30 min"], ["Rutas y respuestas", "35 min"]] },
      { title: "Una API completa", lessons: [["Validar datos", "30 min"], ["Conectar una base de datos", "35 min"], ["Autenticación y errores", "40 min"]] },
    ]),
  },
  {
    slug: "apis-bases-de-datos",
    title: "APIs y bases de datos",
    category: "Programación backend",
    level: "Intermedio",
    duration: "5 semanas",
    hours: 15,
    summary: "Diseña tablas, relaciones y APIs para los datos de una aplicación web.",
    description: "Diseña tablas, relaciones y APIs para los datos de una aplicación web.",
    image: images.code,
    programSlug: "desarrollo-full-stack",
    syllabusStatus: "propuesta",
    skills: ["Modelado", "APIs", "Relaciones"],
    modules: modulesFor("APIs y bases de datos", "Pensarás los datos de una aplicación antes de escribir la primera tabla.", [
      { title: "Diseñar los datos", lessons: [["Qué guarda una aplicación", "25 min"], ["Tablas y tipos de datos", "30 min"], ["Relaciones entre tablas", "35 min"]] },
      { title: "Usar la base de datos", lessons: [["Consultas para una aplicación", "35 min"], ["Permisos y seguridad de los datos", "30 min"], ["Respaldos y cambios de estructura", "30 min"]] },
    ]),
  },
  {
    slug: "mysql-sql",
    title: "MySQL y SQL",
    category: "Datos y productividad",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Consulta bases de datos con selección, filtros y agrupaciones.",
    description: "Consulta bases de datos con selección, filtros y agrupaciones.",
    image: images.data,
    programSlug: "ciencia-datos-business-intelligence",
    syllabusStatus: "propuesta",
    skills: ["SELECT", "Filtros", "Agrupaciones"],
    modules: modulesFor("MySQL y SQL", "Practicarás cómo traducir una pregunta a una consulta precisa.", [
      { title: "Consultar", lessons: [["Tablas, filas y columnas", "20 min"], ["SELECT y WHERE", "30 min"], ["Orden y límites", "20 min"]] },
      { title: "Resumir", lessons: [["Funciones de agregación", "30 min"], ["GROUP BY", "30 min"], ["Consulta final", "40 min"]] },
    ]),
  },
  {
    slug: "git-github",
    title: "Git y GitHub",
    category: "Programación",
    level: "Principiante",
    duration: "A definir",
    hours: 0,
    summary: "Versiona tu código y colabora en proyectos con Git y GitHub.",
    description: "Versiona tu código y colabora en proyectos con Git y GitHub.",
    image: images.code,
    programSlug: "desarrollo-full-stack",
    syllabusStatus: "pendiente",
    skills: ["Git", "GitHub", "Colaboración"],
    modules: [],
  },
  {
    slug: "ia-aplicada",
    title: "Inteligencia artificial aplicada",
    category: "Inteligencia artificial",
    level: "Principiante",
    duration: "A definir",
    hours: 0,
    summary: "Usa la inteligencia artificial para resolver tareas reales de estudio y trabajo.",
    description: "Usa la inteligencia artificial para resolver tareas reales de estudio y trabajo.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    syllabusStatus: "pendiente",
    skills: ["Casos de uso", "Criterio", "Privacidad"],
    modules: [],
  },
  {
    slug: "chatgpt-claude-gemini",
    title: "ChatGPT, Claude y Gemini",
    category: "Inteligencia artificial",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Trabaja con asistentes de IA con instrucciones claras, revisión de resultados y cuidado de la información.",
    description: "Trabaja con asistentes de IA con instrucciones claras, revisión de resultados y cuidado de la información.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    featured: true,
    syllabusStatus: "propuesta",
    skills: ["Prompts", "Verificación", "Privacidad"],
    modules: modulesFor("ChatGPT, Claude y Gemini", "Aprenderás que una respuesta convincente también necesita revisión y contexto.", [
      { title: "Conversar con propósito", lessons: [["Qué puede y qué no puede hacer la IA", "20 min"], ["Contexto, tarea y formato", "25 min"], ["Iterar una instrucción", "20 min"]] },
      { title: "Uso responsable", lessons: [["Verificar datos y fuentes", "25 min"], ["Proteger información privada", "20 min"], ["Crear tu guía de prompts", "30 min"]] },
      { title: "Primeros pasos con Claude", lessons: [["Qué es Claude y para qué sirve", "20 min"], ["Dar contexto y objetivo", "25 min"], ["Trabajar con documentos", "25 min"]] },
      { title: "Trabajo práctico", lessons: [["Resumir y comparar información", "25 min"], ["Pedir código y revisarlo", "30 min"], ["Tu flujo de trabajo con IA", "30 min"]] },
    ]),
  },
  {
    slug: "ingenieria-de-prompts",
    title: "Ingeniería de prompts",
    category: "Inteligencia artificial",
    level: "Intermedio",
    duration: "A definir",
    hours: 0,
    summary: "Diseña instrucciones precisas y reutilizables para obtener resultados confiables de la IA.",
    description: "Diseña instrucciones precisas y reutilizables para obtener resultados confiables de la IA.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    syllabusStatus: "pendiente",
    skills: ["Prompts", "Evaluación", "Plantillas"],
    modules: [],
  },
  {
    slug: "automatizaciones-n8n-make",
    title: "Automatizaciones con n8n y Make",
    category: "Inteligencia artificial",
    level: "Intermedio",
    duration: "4 semanas",
    hours: 12,
    summary: "Construye flujos que conectan formularios, hojas de cálculo, correo y asistentes de IA.",
    description: "Construye flujos que conectan formularios, hojas de cálculo, correo y asistentes de IA.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    syllabusStatus: "propuesta",
    skills: ["n8n", "Make", "Integraciones"],
    modules: modulesFor("Automatizaciones con n8n y Make", "Construirás flujos pequeños que resuelven tareas reales y se pueden mantener.", [
      { title: "Fundamentos de n8n", lessons: [["Nodos, disparadores y ejecuciones", "25 min"], ["Tu primer flujo", "30 min"], ["Datos entre nodos", "30 min"]] },
      { title: "Flujos útiles", lessons: [["Formularios y hojas de cálculo", "30 min"], ["Webhooks y avisos", "30 min"], ["Sumar un asistente de IA al flujo", "35 min"]] },
    ]),
  },
  {
    slug: "agentes-de-ia",
    title: "Agentes de inteligencia artificial",
    category: "Inteligencia artificial",
    level: "Intermedio",
    duration: "A definir",
    hours: 0,
    summary: "Construye agentes de IA que usan herramientas y datos para completar tareas.",
    description: "Construye agentes de IA que usan herramientas y datos para completar tareas.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    syllabusStatus: "pendiente",
    skills: ["Agentes", "Herramientas", "Supervisión"],
    modules: [],
  },
  {
    slug: "lovable-base44",
    title: "Lovable y Base44",
    category: "Inteligencia artificial",
    level: "Principiante",
    duration: "A definir",
    hours: 0,
    summary: "Crea aplicaciones con plataformas de desarrollo asistido por IA y revisa lo que generan.",
    description: "Crea aplicaciones con plataformas de desarrollo asistido por IA y revisa lo que generan.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    syllabusStatus: "pendiente",
    skills: ["Lovable", "Base44", "Prototipos"],
    modules: [],
  },
  {
    slug: "diseno-ux-ui",
    title: "Diseño UX/UI",
    category: "Diseño digital",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Investiga necesidades, dibuja wireframes y evalúa la claridad de una experiencia digital.",
    description: "Investiga necesidades, dibuja wireframes y evalúa la claridad de una experiencia digital.",
    image: images.design,
    programSlug: "ux-ui-experiencia-digital",
    syllabusStatus: "propuesta",
    skills: ["Investigación", "Wireframes", "Accesibilidad"],
    modules: modulesFor("Diseño UX/UI", "Tomarás decisiones visuales a partir de necesidades observadas y no de gustos personales.", [
      { title: "Comprender", lessons: [["Personas y contextos", "25 min"], ["Entrevistas y observación", "30 min"], ["Arquitectura de información", "30 min"]] },
      { title: "Prototipar y probar", lessons: [["Wireframes de baja fidelidad", "30 min"], ["Jerarquía y accesibilidad", "30 min"], ["Prueba con usuarios", "35 min"]] },
    ]),
  },
  {
    slug: "seo-marketing-digital",
    title: "SEO y marketing digital",
    category: "Marketing y contenidos",
    level: "Principiante",
    duration: "4 semanas",
    hours: 10,
    summary: "Define audiencias, objetivos, posicionamiento y métricas para una presencia digital con propósito.",
    description: "Define audiencias, objetivos, posicionamiento y métricas para una presencia digital con propósito.",
    image: images.marketing,
    programSlug: "marketing-digital-community-management",
    syllabusStatus: "propuesta",
    skills: ["Audiencias", "SEO", "Métricas"],
    modules: modulesFor("SEO y marketing digital", "Relacionarás cada acción con una necesidad de la audiencia y un objetivo medible.", [
      { title: "Estrategia", lessons: [["Escuchar a la audiencia", "25 min"], ["Propuesta de valor", "30 min"], ["Objetivos y canales", "25 min"]] },
      { title: "Acción y medición", lessons: [["Mensajes y llamados a la acción", "25 min"], ["Métricas útiles", "25 min"], ["Plan de campaña", "40 min"]] },
    ]),
  },
  {
    slug: "google-ads-meta-ads",
    title: "Google Ads y Meta Ads",
    category: "Marketing y contenidos",
    level: "Intermedio",
    duration: "A definir",
    hours: 0,
    summary: "Planifica, publica y mide campañas pagas en Google y Meta.",
    description: "Planifica, publica y mide campañas pagas en Google y Meta.",
    image: images.marketing,
    programSlug: "marketing-digital-community-management",
    syllabusStatus: "pendiente",
    skills: ["Google Ads", "Meta Ads", "Medición"],
    modules: [],
  },
  {
    slug: "gestion-redes-sociales",
    title: "Gestión de redes sociales",
    category: "Marketing y contenidos",
    level: "Principiante",
    duration: "3 semanas",
    hours: 8,
    summary: "Planifica publicaciones, adapta el mensaje y gestiona comunidades con un calendario sostenible.",
    description: "Planifica publicaciones, adapta el mensaje y gestiona comunidades con un calendario sostenible.",
    image: images.marketing,
    programSlug: "comunicacion-digital-redes-sociales",
    syllabusStatus: "propuesta",
    skills: ["Calendario editorial", "Copywriting", "Comunidad"],
    modules: modulesFor("Gestión de redes sociales", "Aprenderás a adaptar una idea sin perder coherencia ni claridad.", [
      { title: "Ideas con intención", lessons: [["Pilares de contenido", "25 min"], ["Formatos y narrativas", "25 min"], ["Escritura para redes", "25 min"]] },
      { title: "Publicar y aprender", lessons: [["Calendario editorial", "30 min"], ["Conversación con la comunidad", "20 min"], ["Revisión de resultados", "25 min"]] },
    ]),
  },
  {
    slug: "excel-power-bi",
    title: "Excel y Power BI",
    category: "Datos y productividad",
    level: "Principiante",
    duration: "7 semanas",
    hours: 19,
    summary: "Organiza información con hojas de cálculo y construye tableros que comunican resultados.",
    description: "Organiza información con hojas de cálculo y construye tableros que comunican resultados.",
    image: images.data,
    programSlug: "ciencia-datos-business-intelligence",
    featured: true,
    syllabusStatus: "propuesta",
    skills: ["Fórmulas", "Tablas dinámicas", "Tableros"],
    modules: modulesFor("Excel y Power BI", "Trabajarás con datos ordenados para evitar errores y facilitar el análisis.", [
      { title: "Ordenar la información", lessons: [["Filas, columnas y formatos", "25 min"], ["Referencias y fórmulas", "30 min"], ["Funciones esenciales", "35 min"]] },
      { title: "Presentar resultados", lessons: [["Ordenar y filtrar", "20 min"], ["Tablas dinámicas iniciales", "35 min"], ["Gráficos que sí comunican", "25 min"]] },
      { title: "Leer antes de dibujar", lessons: [["Preguntas y audiencias", "25 min"], ["Tipos de gráficos", "30 min"], ["Escalas y comparaciones", "25 min"]] },
      { title: "Contar el hallazgo", lessons: [["Color con intención", "20 min"], ["Títulos que explican", "20 min"], ["Tablero final", "40 min"]] },
    ]),
  },
  {
    slug: "redes-informaticas",
    title: "Redes informáticas",
    category: "Seguridad y redes",
    level: "Principiante",
    duration: "4 semanas",
    hours: 10,
    summary: "Comprende cómo se conectan los dispositivos y cómo diagnosticar problemas de red.",
    description: "Comprende cómo se conectan los dispositivos y cómo diagnosticar problemas de red.",
    image: images.security,
    programSlug: "redes-infraestructura-ciberseguridad",
    syllabusStatus: "propuesta",
    skills: ["TCP/IP", "DNS", "Diagnóstico"],
    modules: modulesFor("Redes informáticas", "Usarás ejemplos cotidianos para comprender el recorrido de la información.", [
      { title: "Conectar dispositivos", lessons: [["Qué es una red", "20 min"], ["Direcciones IP", "30 min"], ["DNS y servicios", "25 min"]] },
      { title: "Diagnosticar", lessons: [["Herramientas básicas", "30 min"], ["Problemas frecuentes", "25 min"], ["Mapa de una red", "35 min"]] },
    ]),
  },
  {
    slug: "windows-linux",
    title: "Windows y Linux",
    category: "Seguridad y redes",
    level: "Principiante",
    duration: "A definir",
    hours: 0,
    summary: "Administra sistemas operativos Windows y Linux para el trabajo técnico.",
    description: "Administra sistemas operativos Windows y Linux para el trabajo técnico.",
    image: images.security,
    programSlug: "redes-infraestructura-ciberseguridad",
    syllabusStatus: "pendiente",
    skills: ["Windows", "Linux", "Terminal"],
    modules: [],
  },
  {
    slug: "fundamentos-ciberseguridad",
    title: "Fundamentos de ciberseguridad",
    category: "Seguridad y redes",
    level: "Principiante",
    duration: "4 semanas",
    hours: 10,
    summary: "Protege cuentas, reconoce fraudes y adopta hábitos digitales más seguros.",
    description: "Protege cuentas, reconoce fraudes y adopta hábitos digitales más seguros.",
    image: images.security,
    programSlug: "redes-infraestructura-ciberseguridad",
    syllabusStatus: "propuesta",
    skills: ["Contraseñas", "Phishing", "Respaldo"],
    modules: modulesFor("Fundamentos de ciberseguridad", "Aprenderás a prevenir antes de tener que responder a un incidente.", [
      { title: "Proteger el acceso", lessons: [["Contraseñas y gestores", "25 min"], ["Verificación en dos pasos", "20 min"], ["Dispositivos y actualizaciones", "25 min"]] },
      { title: "Reconocer riesgos", lessons: [["Señales de phishing", "30 min"], ["Respaldos y recuperación", "25 min"], ["Plan ante un incidente", "30 min"]] },
    ]),
  },
  {
    slug: "cloud-computing-despliegues",
    title: "Cloud Computing y despliegues",
    category: "Infraestructura",
    level: "Intermedio",
    duration: "A definir",
    hours: 0,
    summary: "Publica aplicaciones en la nube y entiende sus servicios, costos y riesgos.",
    description: "Publica aplicaciones en la nube y entiende sus servicios, costos y riesgos.",
    image: images.code,
    programSlug: "cloud-computing-devops",
    syllabusStatus: "pendiente",
    skills: ["Nube", "Despliegues", "Monitoreo"],
    modules: [],
  },
  {
    slug: "vercel-render",
    title: "Vercel y Render",
    category: "Infraestructura",
    level: "Principiante",
    duration: "A definir",
    hours: 0,
    summary: "Publica sitios y servicios en Vercel y Render desde un repositorio de GitHub.",
    description: "Publica sitios y servicios en Vercel y Render desde un repositorio de GitHub.",
    image: images.code,
    programSlug: "cloud-computing-devops",
    syllabusStatus: "pendiente",
    skills: ["Vercel", "Render", "Variables de entorno"],
    modules: [],
  },
];

export const courseCategories = [...new Set(courses.map((course) => course.category))];

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getCoursesForProgram(program: Program) {
  return program.courseSlugs.map((slug) => getCourse(slug)).filter((course): course is Course => Boolean(course));
}

export function getCatalogItem(type: string | undefined, slug: string | undefined) {
  if (type === "program" && slug) {
    const program = getProgram(slug);
    return program ? { type, slug: program.slug, title: program.title } : undefined;
  }
  if (slug) {
    const course = getCourse(slug);
    return course ? { type: "course", slug: course.slug, title: course.title } : undefined;
  }
  return undefined;
}

export function countCourseLessons(course: Course) {
  return course.modules.reduce((total, module) => total + module.lessons.length, 0);
}
