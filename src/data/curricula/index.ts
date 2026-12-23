import type { ProgramCurriculum } from "@/data/curriculum-types";
import { javascriptVariables } from "@/data/presentations/javascript-variables";
import { buildCurriculum, type ModuleSpec } from "./build";

/**
 * Temarios de carrera enviados por los propietarios el 22/12/2026 (propuesta curricular inicial).
 * Se cargan tal como llegaron: módulos y temas. Las etapas reparten los módulos en orden y se
 * pueden reorganizar desde el panel cuando exista la base de datos.
 */

// Los módulos de base se reutilizan en Full Stack con IA: primero fundamentos, JavaScript y DOM.
// Cada tema lleva «archivo#clase» para tomar su material de src/data/classes.
const fullStackBase: ModuleSpec[] = [
  {
    title: "Introducción al desarrollo web",
    topics: [
      ["Funcionamiento de Internet", "html-desde-cero#Qué pasa cuando abres una página"],
      ["Navegadores y servidores", "carrera-frontend#Navegadores y servidores"],
      ["HTML", "html-desde-cero#Estructura mínima de un documento HTML"],
      ["Estructura de documentos", "html-desde-cero#Títulos, párrafos y énfasis"],
      [
        "Etiquetas semánticas",
        "html-desde-cero#Etiquetas semánticas: header, main, section, footer",
      ],
      ["Formularios", "html-desde-cero#Campos de formulario y etiquetas"],
    ],
  },
  {
    title: "Diseño y desarrollo frontend",
    topics: [
      ["CSS", "carrera-frontend#CSS"],
      ["Selectores", "carrera-frontend#Selectores"],
      ["Flexbox", "carrera-frontend#Flexbox"],
      ["Grid", "carrera-frontend#Grid"],
      ["Responsive Design", "carrera-frontend#Responsive Design"],
      ["Bootstrap", "carrera-frontend#Bootstrap"],
      ["Sass", "carrera-frontend#Sass"],
      ["Accesibilidad", "html-desde-cero#Revisión de accesibilidad con el teclado"],
    ],
  },
  {
    title: "Fundamentos de programación",
    topics: [
      ["Algoritmos", "carrera-programacion#Algoritmos"],
      ["Variables", "javascript-desde-cero#Variables con let y const"],
      ["Constantes", "carrera-programacion#Constantes"],
      ["Tipos de datos", "javascript-desde-cero#Tipos de datos y operadores"],
      ["Operadores", "carrera-programacion#Operadores"],
      ["Condicionales", "javascript-desde-cero#Condicionales: if, else y switch"],
      ["Bucles", "javascript-desde-cero#Bucles: for y while"],
      ["Funciones", "javascript-desde-cero#Funciones y parámetros"],
      ["Arrays", "javascript-desde-cero#Arrays y objetos"],
      ["Objetos", "carrera-programacion#Objetos"],
      ["Resolución de problemas", "carrera-programacion#Resolución de problemas"],
    ],
  },
  {
    title: "JavaScript en el navegador",
    topics: [
      ["DOM", "javascript-desde-cero#Seleccionar elementos del DOM"],
      ["Manipulación de elementos", "carrera-programacion#Manipulación de elementos"],
      ["Eventos", "javascript-desde-cero#Eventos: clic, teclado y envío"],
      ["Formularios", "carrera-programacion#Formularios en JavaScript"],
      ["Validaciones", "javascript-desde-cero#Validar un formulario"],
      ["LocalStorage", "javascript-desde-cero#Guardar datos con localStorage"],
      ["JSON", "carrera-programacion#JSON"],
      ["Fetch", "carrera-programacion#Fetch"],
      ["APIs", "carrera-programacion#APIs"],
    ],
  },
  {
    title: "Git y GitHub",
    topics: [
      ["Repositorios", "carrera-git#Repositorios"],
      ["Commits", "carrera-git#Commits"],
      ["Branches", "carrera-git#Branches"],
      ["Merge", "carrera-git#Merge"],
      ["Pull requests", "carrera-git#Pull requests"],
      ["GitHub Pages", "carrera-git#GitHub Pages"],
      ["Trabajo colaborativo", "carrera-git#Trabajo colaborativo"],
    ],
  },
  {
    title: "React",
    topics: [
      ["Componentes", "carrera-react#Pensar en componentes"],
      ["JSX", "react-fundamentos#JSX: HTML dentro de JavaScript"],
      ["Props", "react-fundamentos#Componentes y props"],
      ["State", "react-fundamentos#useState: datos que cambian"],
      ["Hooks", "carrera-react#Hooks"],
      ["Formularios", "react-fundamentos#Eventos y formularios controlados"],
      ["React Router", "react-fundamentos#Navegación entre páginas con React Router"],
      ["Consumo de APIs", "react-fundamentos#useEffect y consumo de una API"],
      ["Arquitectura de componentes", "carrera-react#Arquitectura de componentes"],
    ],
  },
  {
    title: "Backend",
    topics: [
      ["Node.js", "carrera-backend#Node.js"],
      ["Express", "carrera-backend#Express"],
      ["APIs REST", "carrera-backend#APIs REST"],
      ["Middleware", "carrera-backend#Middleware"],
      ["Validaciones", "carrera-backend#Validaciones en el servidor"],
      ["Autenticación", "carrera-backend#Autenticación"],
      ["Autorización", "carrera-backend#Autorización"],
    ],
  },
  {
    title: "Bases de datos",
    topics: [
      ["Modelo relacional", "sql-desde-cero#Tablas, filas, columnas y claves"],
      ["MySQL", "carrera-backend#MySQL"],
      ["SQL", "sql-desde-cero#SELECT y WHERE"],
      ["Relaciones", "sql-desde-cero#JOIN entre tablas"],
      ["Consultas", "sql-desde-cero#Funciones de agregación y GROUP BY"],
      ["CRUD", "sql-desde-cero#INSERT, UPDATE y DELETE con cuidado"],
      ["Neon como alternativa PostgreSQL", "carrera-backend#Neon como alternativa PostgreSQL"],
    ],
  },
];

const fullStack = buildCurriculum({
  programSlug: "desarrollo-full-stack",
  proposedDuration: "18 meses",
  stageCount: 3,
  modules: [
    ...fullStackBase,
    {
      title: "Seguridad y buenas prácticas",
      topics: [
        ["Variables de entorno", "carrera-seguridad-web#Variables de entorno en desarrollo"],
        ["Protección de credenciales", "carrera-seguridad-web#Protección de credenciales"],
        ["Validación de entradas", "carrera-seguridad-web#Validación de entradas"],
        ["CORS", "carrera-seguridad-web#CORS"],
        ["Manejo de errores", "carrera-seguridad-web#Manejo de errores"],
        ["Seguridad de APIs", "carrera-seguridad-web#Seguridad de APIs"],
      ],
    },
    {
      title: "Despliegue y producción",
      topics: [
        ["Vercel", "carrera-despliegue#Vercel"],
        ["Render", "carrera-despliegue#Render"],
        ["Configuración de dominios", "carrera-despliegue#Configuración de dominios"],
        ["Variables de entorno", "carrera-despliegue#Variables de entorno en producción"],
        ["Resend", "carrera-despliegue#Resend"],
        ["Cloudinary", "carrera-despliegue#Cloudinary"],
        ["Publicación de proyectos", "carrera-despliegue#Publicación de proyectos"],
      ],
    },
  ],
  finalProject: {
    title: "Proyecto integrador",
    steps: [
      "Planificación",
      "Diseño",
      "Frontend",
      "Backend",
      "Base de datos",
      "Seguridad",
      "Despliegue",
      "Presentación final",
    ],
  },
});

const fullStackIa = buildCurriculum({
  programSlug: "desarrollo-full-stack-ia",
  proposedDuration: "18 meses",
  stageCount: 3,
  modules: [
    ...fullStackBase,
    {
      title: "Fundamentos de inteligencia artificial",
      topics: [
        ["Qué es la IA y dónde ya la usas", "carrera-ia#Qué es la IA y dónde ya la usas"],
        [
          "Qué es un asistente de IA y qué no es",
          "chatgpt-desde-cero#Qué es un asistente de IA y qué no es",
        ],
      ],
    },
    {
      title: "Funcionamiento de los modelos generativos",
      topics: [["Cómo genera texto un modelo", "carrera-ia#Cómo genera texto un modelo"]],
    },
    {
      title: "Uso profesional de ChatGPT",
      topics: [
        [
          "Primer uso: conversación, historial y ajustes",
          "chatgpt-desde-cero#Primer uso: conversación, historial y ajustes",
        ],
        [
          "Resumir, explicar y estudiar con IA",
          "chatgpt-desde-cero#Resumir, explicar y estudiar con IA",
        ],
      ],
    },
    { title: "Uso de Claude", topics: [["Trabajar con Claude", "carrera-ia#Trabajar con Claude"]] },
    {
      title: "Ingeniería de prompts",
      topics: [
        [
          "Contexto, objetivo y formato de la respuesta",
          "chatgpt-desde-cero#Contexto, objetivo y formato de la respuesta",
        ],
        ["Iterar: corregir y pedir mejoras", "chatgpt-desde-cero#Iterar: corregir y pedir mejoras"],
        ["Técnicas de prompts", "carrera-ia#Técnicas de prompts"],
      ],
    },
    {
      title: "Contexto e instrucciones",
      topics: [["Dar contexto a un asistente", "carrera-ia#Dar contexto a un asistente"]],
    },
    {
      title: "Uso de IA para investigar y resolver problemas",
      topics: [
        ["Investigar con IA", "carrera-ia#Investigar con IA"],
        [
          "Verificar datos y detectar errores",
          "chatgpt-desde-cero#Verificar datos y detectar errores",
        ],
      ],
    },
    {
      title: "Desarrollo asistido por IA",
      topics: [["Programar con asistentes de IA", "carrera-ia#Programar con asistentes de IA"]],
    },
    { title: "Lovable", topics: [["Lovable", "carrera-ia#Lovable"]] },
    { title: "Base44", topics: [["Base44", "carrera-ia#Base44"]] },
    {
      title: "Construcción de interfaces mediante IA",
      topics: [["Interfaces con IA", "carrera-ia#Interfaces con IA"]],
    },
    {
      title: "Integración de APIs de inteligencia artificial",
      topics: [
        ["Conectar un modelo a tu aplicación", "carrera-ia#Conectar un modelo a tu aplicación"],
      ],
    },
    {
      title: "Automatizaciones con n8n",
      topics: [
        [
          "Disparadores, acciones y datos",
          "automatizacion-sin-codigo#Disparadores, acciones y datos",
        ],
        ["Primer flujo en n8n", "carrera-ia#Primer flujo en n8n"],
        ["Pruebas y manejo de errores", "automatizacion-sin-codigo#Pruebas y manejo de errores"],
      ],
    },
    { title: "Webhooks", topics: [["Webhooks", "carrera-ia#Webhooks"]] },
    {
      title: "Integración de formularios y bases de datos",
      topics: [
        [
          "Primer flujo: formulario a hoja de cálculo",
          "automatizacion-sin-codigo#Primer flujo: formulario a hoja de cálculo",
        ],
        ["Del formulario a la base de datos", "carrera-ia#Del formulario a la base de datos"],
      ],
    },
    { title: "Agentes de IA", topics: [["Agentes de IA", "carrera-ia#Agentes de IA"]] },
    {
      title: "Automatización de WhatsApp mediante proveedores autorizados",
      topics: [
        ["WhatsApp con proveedores autorizados", "carrera-ia#WhatsApp con proveedores autorizados"],
      ],
    },
    {
      title: "Seguridad y privacidad en aplicaciones con IA",
      topics: [
        ["Privacidad: qué no compartir", "chatgpt-desde-cero#Privacidad: qué no compartir"],
        ["Seguridad en aplicaciones con IA", "carrera-ia#Seguridad en aplicaciones con IA"],
      ],
    },
    {
      title: "Pruebas y verificación de código generado",
      topics: [["Probar código generado", "carrera-ia#Probar código generado"]],
    },
  ],
  finalProject: { title: "Proyecto integrador: aplicación web con IA y automatización", steps: [] },
});

const iaAutomatizacion = buildCurriculum({
  programSlug: "inteligencia-artificial-automatizacion",
  proposedDuration: "9 meses",
  stageCount: 2,
  modules: [
    {
      title: "Fundamentos de IA",
      topics: [
        ["Qué es la IA y dónde ya la usas", "carrera-ia#Qué es la IA y dónde ya la usas"],
        [
          "Qué es un asistente de IA y qué no es",
          "chatgpt-desde-cero#Qué es un asistente de IA y qué no es",
        ],
      ],
    },
    {
      title: "IA generativa",
      topics: [["Cómo genera texto un modelo", "carrera-ia#Cómo genera texto un modelo"]],
    },
    {
      title: "ChatGPT",
      topics: [
        [
          "Primer uso: conversación, historial y ajustes",
          "chatgpt-desde-cero#Primer uso: conversación, historial y ajustes",
        ],
        [
          "Resumir, explicar y estudiar con IA",
          "chatgpt-desde-cero#Resumir, explicar y estudiar con IA",
        ],
      ],
    },
    { title: "Claude", topics: [["Trabajar con Claude", "carrera-ia#Trabajar con Claude"]] },
    {
      title: "Prompts",
      topics: [
        [
          "Contexto, objetivo y formato de la respuesta",
          "chatgpt-desde-cero#Contexto, objetivo y formato de la respuesta",
        ],
        ["Iterar: corregir y pedir mejoras", "chatgpt-desde-cero#Iterar: corregir y pedir mejoras"],
        ["Técnicas de prompts", "carrera-ia#Técnicas de prompts"],
        ["Dar contexto a un asistente", "carrera-ia#Dar contexto a un asistente"],
      ],
    },
    {
      title: "Generación de imágenes",
      topics: [["Generar imágenes con IA", "carrera-ia#Generar imágenes con IA"]],
    },
    {
      title: "Generación de video",
      topics: [["Generar video con IA", "carrera-ia#Generar video con IA"]],
    },
    {
      title: "Herramientas de productividad",
      topics: [
        ["Productividad con IA", "carrera-ia#Productividad con IA"],
        ["Investigar con IA", "carrera-ia#Investigar con IA"],
        [
          "Verificar datos y detectar errores",
          "chatgpt-desde-cero#Verificar datos y detectar errores",
        ],
      ],
    },
    {
      title: "Automatización de procesos",
      topics: [
        [
          "Tareas repetitivas y su costo de tiempo",
          "automatizacion-sin-codigo#Tareas repetitivas y su costo de tiempo",
        ],
        [
          "Disparadores, acciones y datos",
          "automatizacion-sin-codigo#Disparadores, acciones y datos",
        ],
        [
          "Avisos por correo y condiciones",
          "automatizacion-sin-codigo#Avisos por correo y condiciones",
        ],
      ],
    },
    {
      title: "n8n",
      topics: [
        ["Primer flujo en n8n", "carrera-ia#Primer flujo en n8n"],
        ["Pruebas y manejo de errores", "automatizacion-sin-codigo#Pruebas y manejo de errores"],
      ],
    },
    { title: "Webhooks", topics: [["Webhooks", "carrera-ia#Webhooks"]] },
    {
      title: "APIs",
      topics: [["Usar una API sin programar", "carrera-ia#Usar una API sin programar"]],
    },
    {
      title: "Integraciones",
      topics: [
        [
          "Primer flujo: formulario a hoja de cálculo",
          "automatizacion-sin-codigo#Primer flujo: formulario a hoja de cálculo",
        ],
        ["Del formulario a la base de datos", "carrera-ia#Del formulario a la base de datos"],
        ["WhatsApp con proveedores autorizados", "carrera-ia#WhatsApp con proveedores autorizados"],
      ],
    },
    { title: "Agentes de IA", topics: [["Agentes de IA", "carrera-ia#Agentes de IA"]] },
    {
      title: "Automatización empresarial",
      topics: [
        [
          "Documentar el flujo para otras personas",
          "automatizacion-sin-codigo#Documentar el flujo para otras personas",
        ],
        ["Automatización en la empresa", "carrera-ia#Automatización en la empresa"],
      ],
    },
    {
      title: "Seguridad",
      topics: [
        ["Privacidad: qué no compartir", "chatgpt-desde-cero#Privacidad: qué no compartir"],
        ["Permisos y datos personales", "automatizacion-sin-codigo#Permisos y datos personales"],
        ["Seguridad en aplicaciones con IA", "carrera-ia#Seguridad en aplicaciones con IA"],
      ],
    },
  ],
  finalProject: { title: "Proyecto final", steps: [] },
});

const marketing = buildCurriculum({
  programSlug: "marketing-digital",
  proposedDuration: "9 meses",
  stageCount: 2,
  modules: [
    {
      title: "Fundamentos de marketing",
      topics: [
        [
          "Qué es el marketing digital",
          "marketing-digital-fundamentos#Qué es el marketing digital",
        ],
      ],
    },
    {
      title: "Investigación de mercados",
      topics: [["Investigación de mercados", "carrera-marketing#Investigación de mercados"]],
    },
    {
      title: "Público objetivo",
      topics: [["Segmentar el público", "carrera-marketing#Segmentar el público"]],
    },
    {
      title: "Buyer persona",
      topics: [
        [
          "Del público objetivo al buyer persona",
          "marketing-digital-fundamentos#Público objetivo y buyer persona",
        ],
      ],
    },
    {
      title: "Propuesta de valor",
      topics: [["Propuesta de valor", "marketing-digital-fundamentos#Propuesta de valor"]],
    },
    {
      title: "Estrategia digital",
      topics: [
        ["Estrategia digital", "carrera-marketing#Estrategia digital"],
        ["Objetivos e indicadores", "marketing-digital-fundamentos#Objetivos e indicadores"],
      ],
    },
    {
      title: "SEO",
      topics: [
        ["Sitio web y SEO básico", "marketing-digital-fundamentos#Sitio web y SEO básico"],
        ["SEO: palabras clave y contenido", "carrera-marketing#SEO: palabras clave y contenido"],
      ],
    },
    {
      title: "SEM",
      topics: [
        [
          "Publicidad paga: cómo funciona",
          "marketing-digital-fundamentos#Publicidad paga: cómo funciona",
        ],
      ],
    },
    {
      title: "Google Ads",
      topics: [
        ["Google Ads: campaña de búsqueda", "carrera-marketing#Google Ads: campaña de búsqueda"],
      ],
    },
    {
      title: "Meta Ads",
      topics: [
        ["Meta Ads: campaña paso a paso", "carrera-marketing#Meta Ads: campaña paso a paso"],
      ],
    },
    {
      title: "Marketing de contenidos",
      topics: [
        ["Redes sociales y contenido", "marketing-digital-fundamentos#Redes sociales y contenido"],
        ["Pilares de contenido", "contenido-para-redes#Pilares de contenido"],
        [
          "Textos que se leen: copywriting básico",
          "contenido-para-redes#Textos que se leen: copywriting básico",
        ],
      ],
    },
    {
      title: "Email marketing",
      topics: [
        ["Correo electrónico", "marketing-digital-fundamentos#Correo electrónico"],
        ["Correos automáticos y segmentos", "carrera-marketing#Correos automáticos y segmentos"],
      ],
    },
    {
      title: "Analítica digital",
      topics: [
        ["Analítica con Google Analytics", "carrera-marketing#Analítica con Google Analytics"],
        ["Leer resultados y ajustar", "marketing-digital-fundamentos#Leer resultados y ajustar"],
      ],
    },
    {
      title: "Conversión",
      topics: [
        ["Conversión y página de destino", "carrera-marketing#Conversión y página de destino"],
      ],
    },
    {
      title: "Campañas",
      topics: [["Planear una campaña completa", "carrera-marketing#Planear una campaña completa"]],
    },
  ],
  finalProject: { title: "Proyecto final", steps: [] },
});

const comunidad = buildCurriculum({
  programSlug: "community-manager",
  proposedDuration: "6 meses",
  stageCount: 1,
  modules: [
    {
      title: "Introducción a redes sociales",
      topics: [
        [
          "El trabajo de community manager",
          "carrera-redes-sociales#El trabajo de community manager",
        ],
        [
          "Objetivo de la cuenta y tono de voz",
          "contenido-para-redes#Objetivo de la cuenta y tono de voz",
        ],
      ],
    },
    {
      title: "Instagram",
      topics: [["Instagram para marcas", "carrera-redes-sociales#Instagram para marcas"]],
    },
    {
      title: "Facebook",
      topics: [["Facebook: páginas y grupos", "carrera-redes-sociales#Facebook: páginas y grupos"]],
    },
    {
      title: "TikTok",
      topics: [["TikTok: ideas y tendencias", "carrera-redes-sociales#TikTok: ideas y tendencias"]],
    },
    {
      title: "YouTube",
      topics: [
        [
          "YouTube: canal, títulos y miniaturas",
          "carrera-redes-sociales#YouTube: canal, títulos y miniaturas",
        ],
      ],
    },
    {
      title: "Estrategia de contenido",
      topics: [
        ["Pilares de contenido", "contenido-para-redes#Pilares de contenido"],
        [
          "Mejores momentos y formatos por red",
          "contenido-para-redes#Mejores momentos y formatos por red",
        ],
      ],
    },
    {
      title: "Calendario editorial",
      topics: [["Calendario editorial", "contenido-para-redes#Calendario editorial"]],
    },
    {
      title: "Copywriting",
      topics: [
        [
          "Textos que se leen: copywriting básico",
          "contenido-para-redes#Textos que se leen: copywriting básico",
        ],
      ],
    },
    {
      title: "Diseño de publicaciones",
      topics: [
        ["Diseño de piezas con plantillas", "contenido-para-redes#Diseño de piezas con plantillas"],
      ],
    },
    {
      title: "Edición de videos cortos",
      topics: [["Editar videos cortos", "carrera-redes-sociales#Editar videos cortos"]],
    },
    {
      title: "Reels y Shorts",
      topics: [
        ["Videos cortos con el celular", "contenido-para-redes#Videos cortos con el celular"],
      ],
    },
    {
      title: "Gestión de comunidades",
      topics: [["Cuidar una comunidad", "carrera-redes-sociales#Cuidar una comunidad"]],
    },
    {
      title: "Atención al cliente",
      topics: [
        ["Atención al cliente en redes", "carrera-redes-sociales#Atención al cliente en redes"],
      ],
    },
    {
      title: "Métricas",
      topics: [["Métricas que importan", "contenido-para-redes#Métricas que importan"]],
    },
    {
      title: "Crisis y reputación digital",
      topics: [["Crisis y reputación", "carrera-redes-sociales#Crisis y reputación"]],
    },
  ],
  finalProject: { title: "Proyecto final", steps: [] },
});

const datos = buildCurriculum({
  programSlug: "analisis-datos-herramientas-digitales",
  proposedDuration: "10 meses",
  stageCount: 2,
  modules: [
    {
      title: "Fundamentos de datos",
      topics: [
        [
          "Qué es un dato y qué puede responder",
          "carrera-datos#Qué es un dato y qué puede responder",
        ],
      ],
    },
    {
      title: "Excel",
      topics: [
        ["Libro, hojas, celdas y rangos", "excel-basico#Libro, hojas, celdas y rangos"],
        ["Formato de números, fechas y tablas", "excel-basico#Formato de números, fechas y tablas"],
        ["Ordenar y filtrar", "excel-basico#Ordenar y filtrar"],
      ],
    },
    {
      title: "Fórmulas",
      topics: [
        [
          "Operaciones y referencias relativas y absolutas",
          "excel-basico#Operaciones y referencias relativas y absolutas",
        ],
      ],
    },
    {
      title: "Funciones",
      topics: [
        ["SUMA, PROMEDIO, CONTAR y SI", "excel-basico#SUMA, PROMEDIO, CONTAR y SI"],
        ["BUSCARX para cruzar datos", "excel-basico#BUSCARX para cruzar datos"],
      ],
    },
    {
      title: "Tablas dinámicas",
      topics: [
        ["Tablas dinámicas", "excel-basico#Tablas dinámicas"],
        ["Gráficos simples", "excel-basico#Gráficos simples"],
      ],
    },
    {
      title: "Limpieza de datos",
      topics: [
        ["Limpiar datos en Excel", "carrera-datos#Limpiar datos en Excel"],
        [
          "Power Query: limpiar una vez, repetir siempre",
          "carrera-datos#Power Query: limpiar una vez, repetir siempre",
        ],
      ],
    },
    {
      title: "SQL",
      topics: [
        [
          "Preparar el entorno y cargar datos de práctica",
          "sql-desde-cero#Preparar el entorno y cargar datos de práctica",
        ],
        ["SELECT y WHERE", "sql-desde-cero#SELECT y WHERE"],
        ["ORDER BY y LIMIT", "sql-desde-cero#ORDER BY y LIMIT"],
        ["Funciones de agregación y GROUP BY", "sql-desde-cero#Funciones de agregación y GROUP BY"],
      ],
    },
    {
      title: "Bases de datos",
      topics: [
        ["Tablas, filas, columnas y claves", "sql-desde-cero#Tablas, filas, columnas y claves"],
        ["JOIN entre tablas", "sql-desde-cero#JOIN entre tablas"],
        [
          "Buenas prácticas y errores frecuentes",
          "sql-desde-cero#Buenas prácticas y errores frecuentes",
        ],
      ],
    },
    {
      title: "Visualización",
      topics: [
        [
          "Qué pregunta responde un gráfico",
          "visualizacion-de-datos#Qué pregunta responde un gráfico",
        ],
        [
          "Barras, líneas, dispersión y cuándo usar cada uno",
          "visualizacion-de-datos#Barras, líneas, dispersión y cuándo usar cada uno",
        ],
        [
          "Ejes, escalas y comparaciones justas",
          "visualizacion-de-datos#Ejes, escalas y comparaciones justas",
        ],
        [
          "Color con propósito y accesible",
          "visualizacion-de-datos#Color con propósito y accesible",
        ],
        [
          "Títulos y etiquetas que explican",
          "visualizacion-de-datos#Títulos y etiquetas que explican",
        ],
      ],
    },
    {
      title: "Power BI",
      topics: [
        [
          "Un tablero en Power BI desde cero",
          "visualizacion-de-datos#Un tablero en Power BI desde cero",
        ],
        ["Modelo y medidas en Power BI", "carrera-datos#Modelo y medidas en Power BI"],
      ],
    },
    {
      title: "Dashboards",
      topics: [
        ["Diseñar un dashboard que se use", "carrera-datos#Diseñar un dashboard que se use"],
      ],
    },
    {
      title: "Indicadores",
      topics: [["Indicadores clave", "visualizacion-de-datos#Indicadores clave"]],
    },
    {
      title: "Análisis e interpretación",
      topics: [
        ["Analizar sin engañarse", "carrera-datos#Analizar sin engañarse"],
        [
          "Contar la historia de los datos",
          "visualizacion-de-datos#Contar la historia de los datos",
        ],
        ["Del análisis a la recomendación", "carrera-datos#Del análisis a la recomendación"],
      ],
    },
  ],
  finalProject: { title: "Proyecto final", steps: [] },
});

const ciberseguridad = buildCurriculum({
  programSlug: "ciberseguridad-seguridad-informatica",
  proposedDuration: "12 meses",
  stageCount: 2,
  modules: [
    {
      title: "Fundamentos de informática",
      topics: [
        ["Cómo funciona un computador", "carrera-ciberseguridad#Cómo funciona un computador"],
      ],
    },
    {
      title: "Sistemas operativos",
      topics: [
        ["Qué hace un sistema operativo", "carrera-ciberseguridad#Qué hace un sistema operativo"],
      ],
    },
    {
      title: "Windows",
      topics: [
        ["Asegurar un equipo con Windows", "carrera-ciberseguridad#Asegurar un equipo con Windows"],
      ],
    },
    {
      title: "Linux",
      topics: [["Primeros pasos en Linux", "carrera-ciberseguridad#Primeros pasos en Linux"]],
    },
    {
      title: "Redes",
      topics: [
        [
          "Qué es una red: LAN, WAN e Internet",
          "redes-fundamentos#Qué es una red: LAN, WAN e Internet",
        ],
        ["Router, switch y punto de acceso", "redes-fundamentos#Router, switch y punto de acceso"],
        ["Cables y wifi", "redes-fundamentos#Cables y wifi"],
      ],
    },
    {
      title: "TCP/IP",
      topics: [
        [
          "TCP/IP: capas, puertos y paquetes",
          "carrera-ciberseguridad#TCP/IP: capas, puertos y paquetes",
        ],
        [
          "Comandos ping, ipconfig y tracert",
          "redes-fundamentos#Comandos ping, ipconfig y tracert",
        ],
      ],
    },
    {
      title: "DNS",
      topics: [
        ["DNS: de nombres a direcciones", "redes-fundamentos#DNS: de nombres a direcciones"],
      ],
    },
    {
      title: "DHCP",
      topics: [
        ["DHCP: direcciones automáticas", "redes-fundamentos#DHCP: direcciones automáticas"],
      ],
    },
    {
      title: "Direccionamiento IP",
      topics: [
        ["Direcciones IP y máscara de red", "redes-fundamentos#Direcciones IP y máscara de red"],
      ],
    },
    {
      title: "Seguridad de redes",
      topics: [
        ["Seguridad básica del router", "redes-fundamentos#Seguridad básica del router"],
        ["Redes wifi públicas", "ciberseguridad-desde-cero#Redes wifi públicas"],
        ["Cortafuegos y segmentación", "carrera-ciberseguridad#Cortafuegos y segmentación"],
      ],
    },
    {
      title: "Seguridad de cuentas",
      topics: [
        ["Qué buscan los atacantes", "ciberseguridad-desde-cero#Qué buscan los atacantes"],
        [
          "Qué hacer si te hackean una cuenta",
          "ciberseguridad-desde-cero#Qué hacer si te hackean una cuenta",
        ],
      ],
    },
    {
      title: "Contraseñas y MFA",
      topics: [
        [
          "Contraseñas fuertes y gestor de contraseñas",
          "ciberseguridad-desde-cero#Contraseñas fuertes y gestor de contraseñas",
        ],
        ["Verificación en dos pasos", "ciberseguridad-desde-cero#Verificación en dos pasos"],
      ],
    },
    {
      title: "Phishing",
      topics: [
        ["Phishing: cómo reconocerlo", "ciberseguridad-desde-cero#Phishing: cómo reconocerlo"],
      ],
    },
    {
      title: "Ingeniería social",
      topics: [["Ingeniería social", "ciberseguridad-desde-cero#Ingeniería social"]],
    },
    {
      title: "Protección de datos",
      topics: [["Cifrado y datos personales", "carrera-ciberseguridad#Cifrado y datos personales"]],
    },
    {
      title: "Copias de seguridad",
      topics: [["Copias de seguridad", "ciberseguridad-desde-cero#Copias de seguridad"]],
    },
    {
      title: "Gestión de vulnerabilidades",
      topics: [
        ["Actualizaciones y antivirus", "ciberseguridad-desde-cero#Actualizaciones y antivirus"],
        ["Gestión de vulnerabilidades", "carrera-ciberseguridad#Gestión de vulnerabilidades"],
      ],
    },
    {
      title: "Laboratorios controlados",
      topics: [["Laboratorio propio y ética", "carrera-ciberseguridad#Laboratorio propio y ética"]],
    },
    {
      title: "Respuesta a incidentes",
      topics: [["Respuesta a incidentes", "carrera-ciberseguridad#Respuesta a incidentes"]],
    },
  ],
  finalProject: { title: "Proyecto final", steps: [] },
});

const uxui = buildCurriculum({
  programSlug: "diseno-ux-ui",
  proposedDuration: "9 meses",
  stageCount: 2,
  modules: [
    {
      title: "Fundamentos de diseño",
      topics: [
        ["Jerarquía, alineación y contraste", "carrera-ux#Jerarquía, alineación y contraste"],
      ],
    },
    {
      title: "Experiencia de usuario",
      topics: [["Qué es UX y qué es UI", "introduccion-ux-ui#Qué es UX y qué es UI"]],
    },
    {
      title: "Interfaz de usuario",
      topics: [
        ["Tipografía, color y espaciado", "introduccion-ux-ui#Tipografía, color y espaciado"],
        [
          "Componentes y estados de una interfaz",
          "carrera-ux#Componentes y estados de una interfaz",
        ],
      ],
    },
    {
      title: "Investigación",
      topics: [
        ["Entrevistas y observación", "introduccion-ux-ui#Entrevistas y observación"],
        ["Problema y objetivo del diseño", "introduccion-ux-ui#Problema y objetivo del diseño"],
      ],
    },
    {
      title: "Personas",
      topics: [["Personas basadas en evidencia", "carrera-ux#Personas basadas en evidencia"]],
    },
    {
      title: "User journeys",
      topics: [["Mapa del recorrido del usuario", "carrera-ux#Mapa del recorrido del usuario"]],
    },
    {
      title: "Arquitectura de información",
      topics: [
        [
          "Flujos y arquitectura de información",
          "introduccion-ux-ui#Flujos y arquitectura de información",
        ],
      ],
    },
    {
      title: "Wireframes",
      topics: [
        ["Wireframes en papel y en Figma", "introduccion-ux-ui#Wireframes en papel y en Figma"],
      ],
    },
    {
      title: "Prototipos",
      topics: [["Prototipo navegable", "introduccion-ux-ui#Prototipo navegable"]],
    },
    {
      title: "Diseño responsive",
      topics: [["Diseñar para varias pantallas", "carrera-ux#Diseñar para varias pantallas"]],
    },
    {
      title: "Tipografía",
      topics: [["Tipografía para pantallas", "carrera-ux#Tipografía para pantallas"]],
    },
    { title: "Color", topics: [["Color en interfaces", "carrera-ux#Color en interfaces"]] },
    {
      title: "Accesibilidad",
      topics: [["Accesibilidad básica", "introduccion-ux-ui#Accesibilidad básica"]],
    },
    {
      title: "Sistemas de diseño",
      topics: [["Sistemas de diseño", "carrera-ux#Sistemas de diseño"]],
    },
    {
      title: "Figma",
      topics: [
        [
          "Figma: auto layout, componentes y entrega",
          "carrera-ux#Figma: auto layout, componentes y entrega",
        ],
      ],
    },
    {
      title: "Pruebas de usabilidad",
      topics: [
        [
          "Prueba de usabilidad con cinco personas",
          "introduccion-ux-ui#Prueba de usabilidad con cinco personas",
        ],
        ["Contar tu caso de diseño", "carrera-ux#Contar tu caso de diseño"],
      ],
    },
  ],
  finalProject: { title: "Proyecto final", steps: [] },
});

// Material previo cargado hasta ahora.
attachPresentation(fullStack, "Variables", javascriptVariables);

function attachPresentation(
  curriculum: ProgramCurriculum,
  classTitle: string,
  presentation: NonNullable<
    ProgramCurriculum["stages"][number]["modules"][number]["units"][number]["classes"][number]["presentation"]
  >,
) {
  for (const stage of curriculum.stages)
    for (const mod of stage.modules)
      for (const unit of mod.units)
        for (const item of unit.classes)
          if (item.title === classTitle && !item.presentation) item.presentation = presentation;
}

export const programCurricula: ProgramCurriculum[] = [
  fullStack,
  fullStackIa,
  iaAutomatizacion,
  marketing,
  comunidad,
  datos,
  ciberseguridad,
  uxui,
];

export function getProgramCurriculum(programSlug: string) {
  return programCurricula.find((c) => c.programSlug === programSlug);
}
