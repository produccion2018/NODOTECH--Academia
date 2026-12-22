import type { ProgramCurriculum } from "@/data/curriculum-types";
import { javascriptVariables } from "@/data/presentations/javascript-variables";
import { buildCurriculum } from "./build";

/**
 * Temarios de carrera enviados por los propietarios el 22/12/2026 (propuesta curricular inicial).
 * Se cargan tal como llegaron: módulos y temas. Las etapas reparten los módulos en orden y se
 * pueden reorganizar desde el panel cuando exista la base de datos.
 */

const fullStack = buildCurriculum({
  programSlug: "desarrollo-full-stack",
  proposedDuration: "18 meses",
  stageCount: 3,
  modules: [
    { title: "Introducción al desarrollo web", topics: ["Funcionamiento de Internet", "Navegadores y servidores", "HTML", "Estructura de documentos", "Etiquetas semánticas", "Formularios"] },
    { title: "Diseño y desarrollo frontend", topics: ["CSS", "Selectores", "Flexbox", "Grid", "Responsive Design", "Bootstrap", "Sass", "Accesibilidad"] },
    {
      title: "Fundamentos de programación",
      topics: ["Algoritmos", "Variables", "Constantes", "Tipos de datos", "Operadores", "Condicionales", "Bucles", "Funciones", "Arrays", "Objetos", "Resolución de problemas"],
    },
    { title: "JavaScript en el navegador", topics: ["DOM", "Manipulación de elementos", "Eventos", "Formularios", "Validaciones", "LocalStorage", "JSON", "Fetch", "APIs"] },
    { title: "Git y GitHub", topics: ["Repositorios", "Commits", "Branches", "Merge", "Pull requests", "GitHub Pages", "Trabajo colaborativo"] },
    { title: "React", topics: ["Componentes", "JSX", "Props", "State", "Hooks", "Formularios", "React Router", "Consumo de APIs", "Arquitectura de componentes"] },
    { title: "Backend", topics: ["Node.js", "Express", "APIs REST", "Middleware", "Validaciones", "Autenticación", "Autorización"] },
    { title: "Bases de datos", topics: ["Modelo relacional", "MySQL", "SQL", "Relaciones", "Consultas", "CRUD", "Neon como alternativa PostgreSQL"] },
    {
      title: "Seguridad y buenas prácticas",
      topics: ["Variables de entorno", "Protección de credenciales", "Validación de entradas", "CORS", "Manejo de errores", "Seguridad de APIs"],
    },
    {
      title: "Despliegue y producción",
      topics: ["Vercel", "Render", "Configuración de dominios", "Variables de entorno", "Resend", "Cloudinary", "Publicación de proyectos"],
    },
  ],
  finalProject: {
    title: "Proyecto integrador",
    steps: ["Planificación", "Diseño", "Frontend", "Backend", "Base de datos", "Seguridad", "Despliegue", "Presentación final"],
  },
});

// Los módulos de Full Stack se reutilizan: primero fundamentos, JavaScript y DOM; después la IA.
const fullStackBase = [
  { title: "Introducción al desarrollo web", topics: ["Funcionamiento de Internet", "Navegadores y servidores", "HTML", "Estructura de documentos", "Etiquetas semánticas", "Formularios"] },
  { title: "Diseño y desarrollo frontend", topics: ["CSS", "Selectores", "Flexbox", "Grid", "Responsive Design", "Bootstrap", "Sass", "Accesibilidad"] },
  {
    title: "Fundamentos de programación",
    topics: ["Algoritmos", "Variables", "Constantes", "Tipos de datos", "Operadores", "Condicionales", "Bucles", "Funciones", "Arrays", "Objetos", "Resolución de problemas"],
  },
  { title: "JavaScript en el navegador", topics: ["DOM", "Manipulación de elementos", "Eventos", "Formularios", "Validaciones", "LocalStorage", "JSON", "Fetch", "APIs"] },
  { title: "Git y GitHub", topics: ["Repositorios", "Commits", "Branches", "Merge", "Pull requests", "GitHub Pages", "Trabajo colaborativo"] },
  { title: "React", topics: ["Componentes", "JSX", "Props", "State", "Hooks", "Formularios", "React Router", "Consumo de APIs", "Arquitectura de componentes"] },
  { title: "Backend", topics: ["Node.js", "Express", "APIs REST", "Middleware", "Validaciones", "Autenticación", "Autorización"] },
  { title: "Bases de datos", topics: ["Modelo relacional", "MySQL", "SQL", "Relaciones", "Consultas", "CRUD", "Neon como alternativa PostgreSQL"] },
];

const fullStackIa = buildCurriculum({
  programSlug: "desarrollo-full-stack-ia",
  proposedDuration: "18 meses",
  stageCount: 3,
  modules: [
    ...fullStackBase,
    ...[
      "Fundamentos de inteligencia artificial",
      "Funcionamiento de los modelos generativos",
      "Uso profesional de ChatGPT",
      "Uso de Claude",
      "Ingeniería de prompts",
      "Contexto e instrucciones",
      "Uso de IA para investigar y resolver problemas",
      "Desarrollo asistido por IA",
      "Lovable",
      "Base44",
      "Construcción de interfaces mediante IA",
      "Integración de APIs de inteligencia artificial",
      "Automatizaciones con n8n",
      "Webhooks",
      "Integración de formularios y bases de datos",
      "Agentes de IA",
      "Automatización de WhatsApp mediante proveedores autorizados",
      "Seguridad y privacidad en aplicaciones con IA",
      "Pruebas y verificación de código generado",
    ].map((title) => ({ title })),
  ],
  finalProject: { title: "Proyecto integrador: aplicación web con IA y automatización", steps: [] },
});

const iaAutomatizacion = buildCurriculum({
  programSlug: "inteligencia-artificial-automatizacion",
  proposedDuration: "9 meses",
  stageCount: 2,
  modules: [
    "Fundamentos de IA",
    "IA generativa",
    "ChatGPT",
    "Claude",
    "Prompts",
    "Generación de imágenes",
    "Generación de video",
    "Herramientas de productividad",
    "Automatización de procesos",
    "n8n",
    "Webhooks",
    "APIs",
    "Integraciones",
    "Agentes de IA",
    "Automatización empresarial",
    "Seguridad",
  ].map((title) => ({ title })),
  finalProject: { title: "Proyecto final", steps: [] },
});

const marketing = buildCurriculum({
  programSlug: "marketing-digital",
  proposedDuration: "9 meses",
  stageCount: 2,
  modules: [
    "Fundamentos de marketing",
    "Investigación de mercados",
    "Público objetivo",
    "Buyer persona",
    "Propuesta de valor",
    "Estrategia digital",
    "SEO",
    "SEM",
    "Google Ads",
    "Meta Ads",
    "Marketing de contenidos",
    "Email marketing",
    "Analítica digital",
    "Conversión",
    "Campañas",
  ].map((title) => ({ title })),
  finalProject: { title: "Proyecto final", steps: [] },
});

const comunidad = buildCurriculum({
  programSlug: "community-manager",
  proposedDuration: "6 meses",
  stageCount: 1,
  modules: [
    "Introducción a redes sociales",
    "Instagram",
    "Facebook",
    "TikTok",
    "YouTube",
    "Estrategia de contenido",
    "Calendario editorial",
    "Copywriting",
    "Diseño de publicaciones",
    "Edición de videos cortos",
    "Reels y Shorts",
    "Gestión de comunidades",
    "Atención al cliente",
    "Métricas",
    "Crisis y reputación digital",
  ].map((title) => ({ title })),
  finalProject: { title: "Proyecto final", steps: [] },
});

const datos = buildCurriculum({
  programSlug: "analisis-datos-herramientas-digitales",
  proposedDuration: "10 meses",
  stageCount: 2,
  modules: [
    "Fundamentos de datos",
    "Excel",
    "Fórmulas",
    "Funciones",
    "Tablas dinámicas",
    "Limpieza de datos",
    "SQL",
    "Bases de datos",
    "Visualización",
    "Power BI",
    "Dashboards",
    "Indicadores",
    "Análisis e interpretación",
  ].map((title) => ({ title })),
  finalProject: { title: "Proyecto final", steps: [] },
});

const ciberseguridad = buildCurriculum({
  programSlug: "ciberseguridad-seguridad-informatica",
  proposedDuration: "12 meses",
  stageCount: 2,
  modules: [
    "Fundamentos de informática",
    "Sistemas operativos",
    "Windows",
    "Linux",
    "Redes",
    "TCP/IP",
    "DNS",
    "DHCP",
    "Direccionamiento IP",
    "Seguridad de redes",
    "Seguridad de cuentas",
    "Contraseñas y MFA",
    "Phishing",
    "Ingeniería social",
    "Protección de datos",
    "Copias de seguridad",
    "Gestión de vulnerabilidades",
    "Laboratorios controlados",
    "Respuesta a incidentes",
  ].map((title) => ({ title })),
  finalProject: { title: "Proyecto final", steps: [] },
});

const uxui = buildCurriculum({
  programSlug: "diseno-ux-ui",
  proposedDuration: "9 meses",
  stageCount: 2,
  modules: [
    "Fundamentos de diseño",
    "Experiencia de usuario",
    "Interfaz de usuario",
    "Investigación",
    "Personas",
    "User journeys",
    "Arquitectura de información",
    "Wireframes",
    "Prototipos",
    "Diseño responsive",
    "Tipografía",
    "Color",
    "Accesibilidad",
    "Sistemas de diseño",
    "Figma",
    "Pruebas de usabilidad",
  ].map((title) => ({ title })),
  finalProject: { title: "Proyecto final", steps: [] },
});

// Material previo cargado hasta ahora.
attachPresentation(fullStack, "Variables", javascriptVariables);

function attachPresentation(curriculum: ProgramCurriculum, classTitle: string, presentation: NonNullable<ProgramCurriculum["stages"][number]["modules"][number]["units"][number]["classes"][number]["presentation"]>) {
  for (const stage of curriculum.stages)
    for (const mod of stage.modules)
      for (const unit of mod.units)
        for (const item of unit.classes) if (item.title === classTitle && !item.presentation) item.presentation = presentation;
}

export const programCurricula: ProgramCurriculum[] = [fullStack, fullStackIa, iaAutomatizacion, marketing, comunidad, datos, ciberseguridad, uxui];

export function getProgramCurriculum(programSlug: string) {
  return programCurricula.find((c) => c.programSlug === programSlug);
}
