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
    slug: "desarrollo-full-stack-ia",
    title: "Desarrollo Full Stack con Inteligencia Artificial",
    shortTitle: "Desarrollo Full Stack + IA",
    area: "Programación",
    duration: "18 meses",
    level: "Desde cero",
    summary: "Construye aplicaciones web completas y aprende a incorporar inteligencia artificial en soluciones útiles.",
    objective: "Desarrollar las habilidades necesarias para convertir una necesidad real en una aplicación web funcional, desde la estructura visual hasta la lógica, los datos y el despliegue.",
    image: images.code,
    competencies: ["Estructurar interfaces web accesibles", "Programar con JavaScript y React", "Trabajar con bases de datos y APIs", "Usar IA como apoyo al desarrollo"],
    courseSlugs: ["html-desde-cero", "javascript-desde-cero", "react-fundamentos", "frontend-con-ia", "bases-de-datos-para-aplicaciones", "chatgpt-desde-cero"],
  },
  {
    slug: "marketing-digital",
    title: "Marketing Digital",
    shortTitle: "Marketing Digital",
    area: "Marketing",
    duration: "9 meses",
    level: "Desde cero",
    summary: "Diseña estrategias de comunicación, contenido y medición para proyectos y negocios digitales.",
    objective: "Planificar acciones de marketing con objetivos claros, audiencias definidas y resultados que puedan medirse y mejorarse.",
    image: images.marketing,
    competencies: ["Investigar audiencias", "Crear planes de contenido", "Interpretar métricas", "Plantear campañas responsables"],
    courseSlugs: ["marketing-digital-fundamentos", "contenido-para-redes", "excel-basico"],
  },
  {
    slug: "community-manager",
    title: "Community Manager y Gestión de Redes Sociales",
    shortTitle: "Community Manager",
    area: "Comunicación digital",
    duration: "6 meses",
    level: "Desde cero",
    summary: "Gestiona comunidades, conversaciones y calendarios de contenido con criterio profesional.",
    objective: "Administrar la presencia digital de una marca con una voz coherente, escucha activa y protocolos de respuesta.",
    image: images.social,
    competencies: ["Construir calendarios editoriales", "Redactar para distintas redes", "Atender comunidades", "Analizar el desempeño del contenido"],
    courseSlugs: ["contenido-para-redes", "marketing-digital-fundamentos", "chatgpt-desde-cero"],
  },
  {
    slug: "inteligencia-artificial-automatizacion",
    title: "Inteligencia Artificial y Automatización",
    shortTitle: "IA y Automatización",
    area: "Inteligencia artificial",
    duration: "9 meses",
    level: "Desde cero",
    summary: "Aplica herramientas de IA y automatización para resolver tareas y mejorar procesos cotidianos.",
    objective: "Evaluar oportunidades de automatización y crear flujos de trabajo que combinen criterio humano, datos y herramientas de inteligencia artificial.",
    image: images.ai,
    competencies: ["Escribir instrucciones efectivas", "Verificar respuestas de IA", "Mapear procesos automatizables", "Proteger datos sensibles"],
    courseSlugs: ["chatgpt-desde-cero", "claude-desde-cero", "automatizacion-sin-codigo", "automatizacion-con-n8n", "excel-basico"],
  },
  {
    slug: "analisis-datos-herramientas-digitales",
    title: "Análisis de Datos y Herramientas Digitales",
    shortTitle: "Análisis de Datos",
    area: "Datos",
    duration: "10 meses",
    level: "Desde cero",
    summary: "Organiza información, crea tableros y comunica hallazgos para tomar mejores decisiones.",
    objective: "Transformar datos desordenados en información clara, útil y visualmente comprensible para distintos públicos.",
    image: images.data,
    competencies: ["Limpiar bases de datos", "Usar fórmulas y tablas dinámicas", "Crear visualizaciones", "Comunicar conclusiones con evidencia"],
    courseSlugs: ["excel-basico", "visualizacion-de-datos", "sql-desde-cero"],
  },
  {
    slug: "ciberseguridad-seguridad-informatica",
    title: "Ciberseguridad y Seguridad Informática",
    shortTitle: "Ciberseguridad",
    area: "Seguridad",
    duration: "12 meses",
    level: "Desde cero",
    summary: "Reconoce riesgos digitales y aplica prácticas para proteger personas, equipos e información.",
    objective: "Desarrollar criterios de prevención y respuesta ante riesgos digitales comunes, con énfasis en hábitos seguros y protección de datos.",
    image: images.security,
    competencies: ["Identificar señales de fraude", "Configurar accesos seguros", "Evaluar riesgos básicos", "Responder ante incidentes"],
    courseSlugs: ["ciberseguridad-desde-cero", "redes-fundamentos"],
  },
  {
    slug: "diseno-ux-ui",
    title: "Diseño UX/UI y Experiencia Digital",
    shortTitle: "Diseño UX/UI",
    area: "Diseño",
    duration: "9 meses",
    level: "Desde cero",
    summary: "Diseña experiencias digitales claras, accesibles y centradas en las personas.",
    objective: "Investigar necesidades y convertirlas en prototipos navegables que puedan probarse, discutirse y mejorarse.",
    image: images.design,
    competencies: ["Investigar necesidades de usuarios", "Crear wireframes y prototipos", "Aplicar jerarquía visual", "Evaluar accesibilidad"],
    courseSlugs: ["introduccion-ux-ui", "html-desde-cero", "chatgpt-desde-cero"],
  },
  {
    slug: "ai-product-builder",
    title: "AI Product Builder: productos digitales con IA",
    shortTitle: "AI Product Builder",
    area: "Inteligencia artificial",
    duration: "6 meses",
    level: "Desde cero",
    summary: "Diseña, construye y lanza productos digitales sencillos usando asistentes de IA y herramientas sin código.",
    objective: "Convertir una idea en un producto digital que funcione: entender a las personas que lo usarán, prototiparlo, construirlo con apoyo de IA, automatizar sus tareas y medir si resuelve el problema.",
    image: images.ai,
    competencies: ["Detectar problemas que vale la pena resolver", "Prototipar y validar con usuarios", "Construir con asistentes de IA y revisar el resultado", "Automatizar procesos con n8n"],
    courseSlugs: ["chatgpt-desde-cero", "claude-desde-cero", "introduccion-ux-ui", "frontend-con-ia", "automatizacion-con-n8n", "producto-digital-con-ia"],
  },
  {
    slug: "forward-deployed-engineer",
    title: "Forward Deployed Engineer: IA aplicada en empresas",
    shortTitle: "Forward Deployed Engineer",
    area: "Programación",
    duration: "12 meses",
    level: "Intermedio",
    summary: "Programa con Python y JavaScript, conecta sistemas y lleva soluciones de IA al trabajo diario de un cliente.",
    objective: "Formar perfiles técnicos que trabajan junto al cliente: entienden su proceso, integran datos y servicios, construyen la solución con IA y la dejan funcionando y documentada.",
    image: images.code,
    competencies: ["Programar en Python y JavaScript", "Integrar APIs, datos y modelos de IA", "Entender el problema del cliente antes de construir", "Desplegar, documentar y dar soporte"],
    courseSlugs: ["python-desde-cero", "javascript-desde-cero", "bases-de-datos-para-aplicaciones", "claude-desde-cero", "automatizacion-con-n8n", "integraciones-de-ia"],
  },
  {
    slug: "desarrollo-frontend-react",
    title: "Desarrollo Frontend con React",
    shortTitle: "Frontend React",
    area: "Programación",
    duration: "7 meses",
    level: "Desde cero",
    summary: "Construye interfaces web modernas con HTML, JavaScript y React, y aprende a trabajar con asistentes de IA.",
    objective: "Desarrollar sitios y aplicaciones web accesibles y rápidas, desde la maqueta hasta una interfaz React publicada.",
    image: images.web,
    competencies: ["Maquetar interfaces accesibles", "Programar con JavaScript", "Construir aplicaciones con React", "Revisar código generado con IA"],
    courseSlugs: ["html-desde-cero", "javascript-desde-cero", "introduccion-ux-ui", "react-fundamentos", "frontend-con-ia"],
  },
  {
    slug: "desarrollo-backend",
    title: "Desarrollo Backend",
    shortTitle: "Desarrollo Backend",
    area: "Programación",
    duration: "10 meses",
    level: "Intermedio",
    summary: "Crea servidores, APIs y bases de datos que sostienen una aplicación, con Node.js, SQL y servicios de IA.",
    objective: "Diseñar y construir la parte del servidor de una aplicación: datos, reglas, seguridad, integraciones y despliegue.",
    image: images.code,
    competencies: ["Programar servidores con Node.js", "Diseñar APIs", "Modelar y consultar bases de datos", "Integrar servicios de IA"],
    courseSlugs: ["javascript-desde-cero", "node-js-apis", "sql-desde-cero", "bases-de-datos-para-aplicaciones", "integraciones-de-ia"],
  },
  {
    slug: "desarrollo-de-aplicaciones",
    title: "Desarrollo de Aplicaciones Móviles",
    shortTitle: "Apps móviles",
    area: "Programación",
    duration: "10 meses",
    level: "Desde cero",
    summary: "Crea aplicaciones para Android y iPhone con React Native, conectadas a datos reales.",
    objective: "Llevar una idea a una aplicación móvil funcional: pantallas, navegación, datos y publicación en tiendas.",
    image: images.code,
    competencies: ["Programar con JavaScript y React", "Construir apps con React Native", "Conectar la app con una base de datos", "Publicar una app"],
    courseSlugs: ["javascript-desde-cero", "react-fundamentos", "apps-moviles-react-native", "bases-de-datos-para-aplicaciones", "frontend-con-ia"],
  },
  {
    slug: "ai-marketing",
    title: "AI Marketing: marketing con inteligencia artificial",
    shortTitle: "AI Marketing",
    area: "Marketing",
    duration: "6 meses",
    level: "Desde cero",
    summary: "Planifica, crea y mide campañas digitales usando herramientas de IA y automatizaciones.",
    objective: "Usar la inteligencia artificial para investigar audiencias, producir contenido, automatizar campañas y medir resultados con criterio.",
    image: images.marketing,
    competencies: ["Planificar campañas digitales", "Crear contenido con apoyo de IA", "Automatizar tareas de marketing", "Medir y optimizar resultados"],
    courseSlugs: ["marketing-digital-fundamentos", "contenido-para-redes", "chatgpt-desde-cero", "marketing-con-ia", "automatizacion-con-n8n"],
  },
  {
    slug: "product-marketing",
    title: "Product Marketing",
    shortTitle: "Product Marketing",
    area: "Marketing",
    duration: "8 meses",
    level: "Desde cero",
    summary: "Aprende a posicionar, lanzar y hacer crecer productos digitales entendiendo a las personas que los usan.",
    objective: "Conectar el producto con su mercado: investigación, propuesta de valor, lanzamiento, métricas y crecimiento.",
    image: images.marketing,
    competencies: ["Investigar usuarios y mercado", "Definir posicionamiento y mensajes", "Planificar lanzamientos", "Analizar métricas de producto"],
    courseSlugs: ["marketing-digital-fundamentos", "product-marketing", "introduccion-ux-ui", "visualizacion-de-datos", "producto-digital-con-ia"],
  },
];

export const courses: Course[] = [
  {
    slug: "html-desde-cero",
    title: "HTML desde cero",
    category: "Programación frontend",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Aprende a estructurar páginas web con contenido semántico, formularios y buenas prácticas de accesibilidad.",
    description: "Un recorrido práctico por el lenguaje que da estructura a la web. Terminarás con una página personal organizada y lista para continuar con CSS.",
    image: images.web,
    programSlug: "desarrollo-full-stack-ia",
    featured: true,
    skills: ["Etiquetas semánticas", "Formularios", "Accesibilidad"],
    modules: modulesFor("HTML desde cero", "Comprenderás cómo la estructura facilita la lectura y el acceso al contenido.", [
      { title: "Fundamentos de la web", lessons: [["Cómo funciona una página web", "25 min"], ["Estructura de un documento HTML", "30 min"], ["Texto, títulos y párrafos", "20 min"]] },
      { title: "Contenido y participación", lessons: [["Enlaces e imágenes", "25 min"], ["Listas y tablas", "25 min"], ["Formularios y validación básica", "35 min"]] },
    ]),
  },
  {
    slug: "javascript-desde-cero",
    title: "JavaScript desde cero",
    category: "Programación frontend",
    level: "Principiante",
    duration: "6 semanas",
    hours: 18,
    summary: "Da tus primeros pasos en programación con variables, condiciones, funciones y manipulación del navegador.",
    description: "Aprende la lógica necesaria para crear interacciones y resolver problemas paso a paso con JavaScript.",
    image: images.code,
    programSlug: "desarrollo-full-stack-ia",
    featured: true,
    skills: ["Lógica de programación", "Funciones", "DOM"],
    modules: modulesFor("JavaScript desde cero", "Practicarás cómo dividir un problema en instrucciones claras y comprobables.", [
      { title: "Pensamiento lógico", lessons: [["Variables y tipos de datos", "30 min"], ["Condiciones y decisiones", "30 min"], ["Ciclos y repetición", "30 min"]] },
      { title: "Interactividad", lessons: [["Funciones reutilizables", "30 min"], ["Arreglos y objetos", "35 min"], ["Eventos en el navegador", "35 min"]] },
    ]),
  },
  {
    slug: "react-fundamentos",
    title: "React: fundamentos",
    category: "Programación frontend",
    level: "Intermedio",
    duration: "6 semanas",
    hours: 18,
    summary: "Construye interfaces por componentes y administra el estado de una aplicación moderna.",
    description: "Convierte tus conocimientos de JavaScript en interfaces reutilizables con React.",
    image: images.code,
    programSlug: "desarrollo-full-stack-ia",
    skills: ["Componentes", "Propiedades", "Estado"],
    modules: modulesFor("React: fundamentos", "Relacionarás cada componente con una responsabilidad concreta de la interfaz.", [
      { title: "Componentes", lessons: [["Pensar en componentes", "30 min"], ["Propiedades y composición", "35 min"], ["Renderizado de listas", "30 min"]] },
      { title: "Estado e interacción", lessons: [["Estado local", "35 min"], ["Formularios controlados", "35 min"], ["Pequeña aplicación final", "45 min"]] },
    ]),
  },
  {
    slug: "chatgpt-desde-cero",
    title: "ChatGPT desde cero",
    category: "Inteligencia artificial",
    level: "Principiante",
    duration: "2 semanas",
    hours: 6,
    summary: "Usa asistentes de IA con instrucciones claras, verificación de resultados y cuidado de la información.",
    description: "Aprende a conversar con herramientas de IA para estudiar, idear y trabajar sin renunciar al criterio humano.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    featured: true,
    skills: ["Prompts", "Verificación", "Privacidad"],
    modules: modulesFor("ChatGPT desde cero", "Aprenderás que una respuesta convincente también necesita revisión y contexto.", [
      { title: "Conversar con propósito", lessons: [["Qué puede y qué no puede hacer la IA", "20 min"], ["Contexto, tarea y formato", "25 min"], ["Iterar una instrucción", "20 min"]] },
      { title: "Uso responsable", lessons: [["Verificar datos y fuentes", "25 min"], ["Proteger información privada", "20 min"], ["Crear tu guía de prompts", "30 min"]] },
    ]),
  },
  {
    slug: "automatizacion-sin-codigo",
    title: "Automatización sin código",
    category: "Inteligencia artificial",
    level: "Principiante",
    duration: "3 semanas",
    hours: 8,
    summary: "Detecta tareas repetitivas y diseña flujos que conecten formularios, hojas de cálculo y avisos.",
    description: "Una introducción práctica al pensamiento de automatización antes de elegir cualquier herramienta.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    skills: ["Mapas de proceso", "Disparadores", "Control de errores"],
    modules: modulesFor("Automatización sin código", "Diseñarás procesos comprensibles antes de conectar herramientas.", [
      { title: "Preparar el proceso", lessons: [["Detectar una tarea repetitiva", "25 min"], ["Dibujar entradas y salidas", "25 min"], ["Elegir un disparador", "20 min"]] },
      { title: "Construir con control", lessons: [["Conectar acciones", "30 min"], ["Probar casos inesperados", "25 min"], ["Documentar el flujo", "20 min"]] },
    ]),
  },
  {
    slug: "excel-basico",
    title: "Excel básico para el trabajo",
    category: "Datos y productividad",
    level: "Principiante",
    duration: "3 semanas",
    hours: 9,
    summary: "Organiza información, utiliza fórmulas y presenta resultados con hojas de cálculo claras.",
    description: "Desde tablas ordenadas hasta indicadores sencillos para el estudio y el trabajo.",
    image: images.data,
    programSlug: "analisis-datos-herramientas-digitales",
    featured: true,
    skills: ["Fórmulas", "Tablas", "Gráficos"],
    modules: modulesFor("Excel básico para el trabajo", "Trabajarás con datos ordenados para evitar errores y facilitar el análisis.", [
      { title: "Ordenar la información", lessons: [["Filas, columnas y formatos", "25 min"], ["Referencias y fórmulas", "30 min"], ["Funciones esenciales", "35 min"]] },
      { title: "Presentar resultados", lessons: [["Ordenar y filtrar", "20 min"], ["Tablas dinámicas iniciales", "35 min"], ["Gráficos que sí comunican", "25 min"]] },
    ]),
  },
  {
    slug: "visualizacion-de-datos",
    title: "Visualización de datos",
    category: "Datos y productividad",
    level: "Intermedio",
    duration: "4 semanas",
    hours: 10,
    summary: "Elige gráficos adecuados y construye relatos visuales que faciliten la comprensión.",
    description: "Convierte resultados numéricos en mensajes visuales honestos y fáciles de explorar.",
    image: images.data,
    programSlug: "analisis-datos-herramientas-digitales",
    skills: ["Elección de gráficos", "Jerarquía", "Narrativa"],
    modules: modulesFor("Visualización de datos", "Cada gráfico responderá una pregunta concreta sin exagerar los resultados.", [
      { title: "Leer antes de dibujar", lessons: [["Preguntas y audiencias", "25 min"], ["Tipos de gráficos", "30 min"], ["Escalas y comparaciones", "25 min"]] },
      { title: "Contar el hallazgo", lessons: [["Color con intención", "20 min"], ["Títulos que explican", "20 min"], ["Tablero final", "40 min"]] },
    ]),
  },
  {
    slug: "sql-desde-cero",
    title: "SQL desde cero",
    category: "Datos y productividad",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Consulta bases de datos y obtiene respuestas usando selección, filtros y agrupaciones.",
    description: "Una introducción a las consultas SQL basada en preguntas cotidianas sobre conjuntos de datos.",
    image: images.data,
    programSlug: "analisis-datos-herramientas-digitales",
    skills: ["SELECT", "Filtros", "Agrupaciones"],
    modules: modulesFor("SQL desde cero", "Practicarás cómo traducir una pregunta a una consulta precisa.", [
      { title: "Consultar", lessons: [["Tablas, filas y columnas", "20 min"], ["SELECT y WHERE", "30 min"], ["Orden y límites", "20 min"]] },
      { title: "Resumir", lessons: [["Funciones de agregación", "30 min"], ["GROUP BY", "30 min"], ["Consulta final", "40 min"]] },
    ]),
  },
  {
    slug: "marketing-digital-fundamentos",
    title: "Fundamentos de marketing digital",
    category: "Marketing y contenidos",
    level: "Principiante",
    duration: "4 semanas",
    hours: 10,
    summary: "Define audiencias, objetivos, mensajes y métricas para una presencia digital con propósito.",
    description: "Una base estratégica para promocionar ideas y proyectos sin perseguir tendencias a ciegas.",
    image: images.marketing,
    programSlug: "marketing-digital",
    skills: ["Audiencias", "Objetivos", "Métricas"],
    modules: modulesFor("Fundamentos de marketing digital", "Relacionarás cada acción con una necesidad de la audiencia y un objetivo medible.", [
      { title: "Estrategia", lessons: [["Escuchar a la audiencia", "25 min"], ["Propuesta de valor", "30 min"], ["Objetivos y canales", "25 min"]] },
      { title: "Acción y medición", lessons: [["Mensajes y llamados a la acción", "25 min"], ["Métricas útiles", "25 min"], ["Plan de campaña", "40 min"]] },
    ]),
  },
  {
    slug: "contenido-para-redes",
    title: "Contenido para redes sociales",
    category: "Marketing y contenidos",
    level: "Principiante",
    duration: "3 semanas",
    hours: 8,
    summary: "Planifica publicaciones útiles, adapta el mensaje y construye un calendario sostenible.",
    description: "Crea contenido con intención y una voz coherente para distintos formatos y comunidades.",
    image: images.social,
    programSlug: "community-manager",
    skills: ["Calendario editorial", "Copywriting", "Análisis"],
    modules: modulesFor("Contenido para redes sociales", "Aprenderás a adaptar una idea sin perder coherencia ni claridad.", [
      { title: "Ideas con intención", lessons: [["Pilares de contenido", "25 min"], ["Formatos y narrativas", "25 min"], ["Escritura para redes", "25 min"]] },
      { title: "Publicar y aprender", lessons: [["Calendario editorial", "30 min"], ["Conversación con la comunidad", "20 min"], ["Revisión de resultados", "25 min"]] },
    ]),
  },
  {
    slug: "ciberseguridad-desde-cero",
    title: "Ciberseguridad desde cero",
    category: "Seguridad y redes",
    level: "Principiante",
    duration: "4 semanas",
    hours: 10,
    summary: "Protege tus cuentas, reconoce fraudes y adopta hábitos digitales más seguros.",
    description: "Conceptos esenciales para reducir riesgos en la vida personal y en entornos de trabajo.",
    image: images.security,
    programSlug: "ciberseguridad-seguridad-informatica",
    skills: ["Contraseñas", "Phishing", "Respaldo"],
    modules: modulesFor("Ciberseguridad desde cero", "Aprenderás a prevenir antes de tener que responder a un incidente.", [
      { title: "Proteger el acceso", lessons: [["Contraseñas y gestores", "25 min"], ["Verificación en dos pasos", "20 min"], ["Dispositivos y actualizaciones", "25 min"]] },
      { title: "Reconocer riesgos", lessons: [["Señales de phishing", "30 min"], ["Respaldos y recuperación", "25 min"], ["Plan ante un incidente", "30 min"]] },
    ]),
  },
  {
    slug: "introduccion-ux-ui",
    title: "Introducción a UX/UI",
    category: "Diseño digital",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Investiga necesidades, dibuja wireframes y evalúa la claridad de una experiencia digital.",
    description: "Un recorrido inicial por el diseño centrado en las personas y la creación de prototipos.",
    image: images.design,
    programSlug: "diseno-ux-ui",
    skills: ["Investigación", "Wireframes", "Accesibilidad"],
    modules: modulesFor("Introducción a UX/UI", "Tomarás decisiones visuales a partir de necesidades observadas y no de gustos personales.", [
      { title: "Comprender", lessons: [["Personas y contextos", "25 min"], ["Entrevistas y observación", "30 min"], ["Arquitectura de información", "30 min"]] },
      { title: "Prototipar y probar", lessons: [["Wireframes de baja fidelidad", "30 min"], ["Jerarquía y accesibilidad", "30 min"], ["Prueba con usuarios", "35 min"]] },
    ]),
  },
  {
    slug: "redes-fundamentos",
    title: "Redes: fundamentos",
    category: "Seguridad y redes",
    level: "Principiante",
    duration: "4 semanas",
    hours: 10,
    summary: "Comprende cómo se conectan los dispositivos y cómo diagnosticar problemas básicos de red.",
    description: "Los conceptos necesarios para entender direcciones, conexiones y servicios de red.",
    image: images.security,
    programSlug: "ciberseguridad-seguridad-informatica",
    skills: ["TCP/IP", "DNS", "Diagnóstico"],
    modules: modulesFor("Redes: fundamentos", "Usarás ejemplos cotidianos para comprender el recorrido de la información.", [
      { title: "Conectar dispositivos", lessons: [["Qué es una red", "20 min"], ["Direcciones IP", "30 min"], ["DNS y servicios", "25 min"]] },
      { title: "Diagnosticar", lessons: [["Herramientas básicas", "30 min"], ["Problemas frecuentes", "25 min"], ["Mapa de una red", "35 min"]] },
    ]),
  },
  {
    slug: "node-js-apis",
    title: "Node.js y APIs",
    category: "Programación backend",
    level: "Intermedio",
    duration: "6 semanas",
    hours: 18,
    summary: "Construye un servidor con Node.js y una API que guarda y entrega datos a una aplicación.",
    description: "Aprende cómo funciona el lado del servidor: rutas, datos, validaciones, autenticación y errores.",
    image: images.code,
    programSlug: "desarrollo-backend",
    skills: ["Node.js", "APIs REST", "Autenticación"],
    modules: modulesFor("Node.js y APIs", "Entenderás qué pasa entre que alguien toca un botón y la aplicación responde.", [
      { title: "Primer servidor", lessons: [["Qué hace un servidor", "25 min"], ["Node.js y npm", "30 min"], ["Rutas y respuestas", "35 min"]] },
      { title: "Una API completa", lessons: [["Validar datos", "30 min"], ["Conectar una base de datos", "35 min"], ["Autenticación y errores", "40 min"]] },
    ]),
  },
  {
    slug: "apps-moviles-react-native",
    title: "Apps móviles con React Native",
    category: "Programación frontend",
    level: "Intermedio",
    duration: "8 semanas",
    hours: 24,
    summary: "Crea una aplicación para Android y iPhone con React Native, desde las pantallas hasta la publicación.",
    description: "Usa lo que sabes de React para construir apps móviles con navegación, datos y notificaciones.",
    image: images.web,
    programSlug: "desarrollo-de-aplicaciones",
    skills: ["React Native", "Navegación", "Publicación"],
    modules: modulesFor("Apps móviles con React Native", "Construirás una app pequeña que funciona en el teléfono de verdad.", [
      { title: "Pantallas y componentes", lessons: [["Preparar el entorno", "30 min"], ["Componentes móviles", "35 min"], ["Estilos y diseño adaptable", "30 min"]] },
      { title: "App completa", lessons: [["Navegación entre pantallas", "35 min"], ["Datos y almacenamiento", "35 min"], ["Probar y publicar la app", "40 min"]] },
    ]),
  },
  {
    slug: "marketing-con-ia",
    title: "Marketing con IA",
    category: "Marketing y contenidos",
    level: "Principiante",
    duration: "4 semanas",
    hours: 12,
    summary: "Usa la IA para investigar audiencias, crear piezas y medir campañas, sin perder la voz de la marca.",
    description: "Herramientas y criterios para que la IA acelere el trabajo de marketing sin reemplazar el pensamiento estratégico.",
    image: images.marketing,
    programSlug: "ai-marketing",
    skills: ["Investigación con IA", "Contenido", "Medición"],
    modules: modulesFor("Marketing con IA", "Aprenderás a usar la IA como asistente del equipo de marketing.", [
      { title: "Planificar con IA", lessons: [["Investigar la audiencia", "25 min"], ["Definir mensajes y tono", "25 min"], ["Plan de campaña", "30 min"]] },
      { title: "Crear y medir", lessons: [["Textos e imágenes con IA", "30 min"], ["Automatizar publicaciones", "30 min"], ["Leer resultados y ajustar", "30 min"]] },
    ]),
  },
  {
    slug: "product-marketing",
    title: "Product Marketing",
    category: "Marketing y contenidos",
    level: "Intermedio",
    duration: "5 semanas",
    hours: 15,
    summary: "Posiciona un producto digital, prepara su lanzamiento y mide si está creciendo.",
    description: "El puente entre el producto y el mercado: a quién le sirve, cómo se cuenta y cómo se mide.",
    image: images.marketing,
    programSlug: "product-marketing",
    skills: ["Posicionamiento", "Lanzamientos", "Métricas de producto"],
    modules: modulesFor("Product Marketing", "Tomarás decisiones de marketing a partir de lo que necesitan las personas.", [
      { title: "Entender el mercado", lessons: [["Usuarios y problemas", "25 min"], ["Competencia y diferenciación", "30 min"], ["Propuesta de valor", "30 min"]] },
      { title: "Lanzar y crecer", lessons: [["Plan de lanzamiento", "30 min"], ["Mensajes por canal", "25 min"], ["Métricas de adopción", "30 min"]] },
    ]),
  },
  {
    slug: "python-desde-cero",
    title: "Python desde cero",
    category: "Programación backend",
    level: "Principiante",
    duration: "8 semanas",
    hours: 24,
    summary: "Aprende a programar con Python: datos, decisiones, funciones, archivos y pequeños programas útiles.",
    description: "El lenguaje más usado en datos e inteligencia artificial, explicado desde la primera línea y con ejercicios en cada clase.",
    image: images.code,
    programSlug: "forward-deployed-engineer",
    featured: true,
    skills: ["Python", "Lógica", "Archivos y datos"],
    modules: modulesFor("Python desde cero", "Escribirás programas cortos que resuelven tareas reales, entendiendo cada línea.", [
      { title: "Primeros programas", lessons: [["Instalar Python y escribir el primer programa", "25 min"], ["Variables y tipos de datos", "30 min"], ["Condiciones", "30 min"]] },
      { title: "Repetir y organizar", lessons: [["Bucles for y while", "35 min"], ["Funciones", "35 min"], ["Listas y diccionarios", "35 min"]] },
      { title: "Programas útiles", lessons: [["Leer y escribir archivos", "30 min"], ["Usar librerías", "30 min"], ["Proyecto: automatizar una tarea", "45 min"]] },
    ]),
  },
  {
    slug: "producto-digital-con-ia",
    title: "Producto digital con IA",
    category: "Inteligencia artificial",
    level: "Intermedio",
    duration: "5 semanas",
    hours: 15,
    summary: "Lleva una idea a un producto mínimo: problema, prototipo, construcción con IA, lanzamiento y métricas.",
    description: "El proyecto integrador de la ruta AI Product Builder: un producto pequeño, publicado y probado con personas reales.",
    image: images.ai,
    programSlug: "ai-product-builder",
    skills: ["Producto mínimo", "Validación", "Métricas"],
    modules: modulesFor("Producto digital con IA", "Decidirás qué construir a partir de evidencia y no de suposiciones.", [
      { title: "Definir el producto", lessons: [["Encontrar un problema real", "30 min"], ["Definir el producto mínimo", "30 min"], ["Prototipo y prueba rápida", "35 min"]] },
      { title: "Construir y lanzar", lessons: [["Construir con asistentes de IA", "40 min"], ["Publicar y conseguir primeros usuarios", "30 min"], ["Medir y decidir el siguiente paso", "30 min"]] },
    ]),
  },
  {
    slug: "integraciones-de-ia",
    title: "Integraciones de IA para empresas",
    category: "Programación backend",
    level: "Avanzado",
    duration: "6 semanas",
    hours: 18,
    summary: "Conecta modelos de IA con APIs, datos y procesos de una empresa, y deja la solución funcionando.",
    description: "El proyecto integrador de la ruta Forward Deployed Engineer: entender el caso del cliente, integrar y desplegar.",
    image: images.code,
    programSlug: "forward-deployed-engineer",
    skills: ["APIs", "Despliegue", "Documentación"],
    modules: modulesFor("Integraciones de IA para empresas", "Trabajarás sobre un caso de cliente, desde el diagnóstico hasta la entrega.", [
      { title: "Entender al cliente", lessons: [["Diagnóstico del proceso", "30 min"], ["Consumir una API", "35 min"], ["Llamar a un modelo de IA desde código", "35 min"]] },
      { title: "Entregar la solución", lessons: [["Conectar datos de la empresa", "35 min"], ["Desplegar y monitorear", "35 min"], ["Documentar y capacitar al equipo", "30 min"]] },
    ]),
  },
  {
    slug: "claude-desde-cero",
    title: "Claude desde cero",
    category: "Inteligencia artificial",
    level: "Principiante",
    duration: "2 semanas",
    hours: 6,
    summary: "Trabaja con Claude para estudiar, escribir y resolver tareas, con instrucciones claras y revisión de cada resultado.",
    description: "Aprende a darle contexto a un asistente de IA, trabajar con documentos y revisar lo que responde antes de usarlo.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    skills: ["Contexto", "Documentos", "Revisión"],
    modules: modulesFor("Claude desde cero", "Aprenderás a pedir con precisión y a revisar con criterio propio.", [
      { title: "Primeros pasos", lessons: [["Qué es Claude y para qué sirve", "20 min"], ["Dar contexto y objetivo", "25 min"], ["Trabajar con documentos", "25 min"]] },
      { title: "Trabajo práctico", lessons: [["Resumir y comparar información", "25 min"], ["Pedir código y revisarlo", "30 min"], ["Tu flujo de trabajo con IA", "30 min"]] },
    ]),
  },
  {
    slug: "automatizacion-con-n8n",
    title: "Automatización con n8n",
    category: "Inteligencia artificial",
    level: "Intermedio",
    duration: "4 semanas",
    hours: 12,
    summary: "Construye flujos en n8n que conectan formularios, hojas de cálculo, correo y asistentes de IA.",
    description: "Pasa del mapa de un proceso a un flujo que funciona, con pruebas, manejo de errores y documentación.",
    image: images.ai,
    programSlug: "inteligencia-artificial-automatizacion",
    skills: ["n8n", "Webhooks", "Integraciones"],
    modules: modulesFor("Automatización con n8n", "Construirás flujos pequeños que resuelven tareas reales y se pueden mantener.", [
      { title: "Fundamentos de n8n", lessons: [["Nodos, disparadores y ejecuciones", "25 min"], ["Tu primer flujo", "30 min"], ["Datos entre nodos", "30 min"]] },
      { title: "Flujos útiles", lessons: [["Formularios y hojas de cálculo", "30 min"], ["Webhooks y avisos", "30 min"], ["Sumar un asistente de IA al flujo", "35 min"]] },
    ]),
  },
  {
    slug: "frontend-con-ia",
    title: "Desarrollo frontend con IA",
    category: "Programación frontend",
    level: "Intermedio",
    duration: "6 semanas",
    hours: 18,
    summary: "Construye interfaces con asistentes de IA sabiendo qué pedir, cómo revisar el código y cuándo no aceptarlo.",
    description: "Para quienes ya conocen HTML y JavaScript: usa la IA como herramienta de trabajo sin perder el control del código.",
    image: images.web,
    programSlug: "desarrollo-full-stack-ia",
    skills: ["Revisión de código", "Componentes", "Depuración"],
    modules: modulesFor("Desarrollo frontend con IA", "Usarás la IA para avanzar más rápido, pero cada línea la tendrás que entender y probar.", [
      { title: "Trabajar con un asistente", lessons: [["Describir una interfaz para la IA", "30 min"], ["Leer y corregir código generado", "35 min"], ["Depurar errores con ayuda", "30 min"]] },
      { title: "Proyecto guiado", lessons: [["Planificar los componentes", "30 min"], ["Construir y probar la interfaz", "40 min"], ["Publicar el proyecto", "35 min"]] },
    ]),
  },
  {
    slug: "bases-de-datos-para-aplicaciones",
    title: "Bases de datos para aplicaciones",
    category: "Datos y productividad",
    level: "Intermedio",
    duration: "5 semanas",
    hours: 15,
    summary: "Diseña tablas, relaciones y consultas para guardar los datos de una aplicación web.",
    description: "Del modelo de datos a las consultas que usa una aplicación: tablas, relaciones, permisos y respaldos.",
    image: images.data,
    programSlug: "desarrollo-full-stack-ia",
    skills: ["Modelado", "SQL", "Relaciones"],
    modules: modulesFor("Bases de datos para aplicaciones", "Pensarás los datos de una aplicación antes de escribir la primera tabla.", [
      { title: "Diseñar los datos", lessons: [["Qué guarda una aplicación", "25 min"], ["Tablas y tipos de datos", "30 min"], ["Relaciones entre tablas", "35 min"]] },
      { title: "Usar la base de datos", lessons: [["Consultas para una aplicación", "35 min"], ["Permisos y seguridad de los datos", "30 min"], ["Respaldos y cambios de estructura", "30 min"]] },
    ]),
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
