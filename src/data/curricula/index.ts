import type { ProgramCurriculum } from "@/data/curriculum-types";
import { javascriptVariables } from "@/data/presentations/javascript-variables";
import { buildCurriculum, type ModuleSpec } from "./build";

/**
 * Temarios de carrera enviados por los propietarios el 22/12/2026 (propuesta curricular inicial).
 * Se cargan tal como llegaron: módulos y temas. Las etapas reparten los módulos en orden y se
 * pueden reorganizar desde el panel cuando exista la base de datos.
 */

// Full Stack con IA reutiliza algunos de estos módulos con baseModule().
// Cada tema lleva «archivo#clase» para tomar su material de src/data/classes.
const fullStackBase: ModuleSpec[] = [
  {
    title: "Introducción al desarrollo web",
    topics: [
      ["Funcionamiento de Internet", "html-desde-cero#Qué pasa cuando abres una página"],
      ["Navegadores y servidores", "carrera-frontend#Navegadores y servidores"],
      ["HTML", "html-desde-cero#Estructura mínima de un documento HTML"],
      [
        "Herramientas: editor de código y navegador",
        "html-desde-cero#Herramientas: editor de código y navegador",
      ],
      ["Estructura de documentos", "html-desde-cero#Títulos, párrafos y énfasis"],
      ["Enlaces e imágenes", "html-desde-cero#Enlaces e imágenes con texto alternativo"],
      ["Listas y tablas", "html-desde-cero#Listas y tablas"],
      [
        "Etiquetas semánticas",
        "html-desde-cero#Etiquetas semánticas: header, main, section, footer",
      ],
      ["Formularios", "html-desde-cero#Campos de formulario y etiquetas"],
      ["Validación nativa del navegador", "html-desde-cero#Validación nativa del navegador"],
    ],
  },
  {
    title: "Diseño y desarrollo frontend",
    topics: [
      ["CSS", "carrera-frontend#CSS"],
      ["Selectores", "carrera-frontend#Selectores"],
      ["Modelo de caja", "carrera-frontend#Modelo de caja"],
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
      [
        "Qué es JavaScript y dónde se ejecuta",
        "javascript-desde-cero#Qué es JavaScript y dónde se ejecuta",
      ],
      ["Variables", "javascript-desde-cero#Variables con let y const"],
      ["Constantes", "carrera-programacion#Constantes"],
      ["Tipos de datos", "javascript-desde-cero#Tipos de datos y operadores"],
      [
        "Null, undefined, BigInt y Symbol",
        "javascript-desde-cero#Null, undefined, BigInt y Symbol",
      ],
      ["Operadores", "carrera-programacion#Operadores"],
      ["Condicionales", "javascript-desde-cero#Condicionales: if, else y switch"],
      ["Bucles", "javascript-desde-cero#Bucles: for y while"],
      [
        "Ciclos do...while, anidados, break y continue",
        "javascript-desde-cero#Ciclos do...while, anidados, break y continue",
      ],
      ["Funciones", "javascript-desde-cero#Funciones y parámetros"],
      [
        "Alcance, hoisting y funciones flecha",
        "javascript-desde-cero#Alcance, hoisting y formas de escribir una función",
      ],
      ["Arrays", "javascript-desde-cero#Arrays y objetos"],
      [
        "Métodos de arrays",
        "javascript-desde-cero#Métodos de arrays: agregar, buscar y transformar",
      ],
      ["Objetos", "carrera-programacion#Objetos"],
      ["Métodos de texto y de números", "javascript-desde-cero#Métodos de texto y de números"],
      ["Resolución de problemas", "carrera-programacion#Resolución de problemas"],
      [
        "Errores, try/catch y depuración",
        "javascript-desde-cero#JSON, errores con try/catch y depuración",
      ],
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
      ["Promesas y async/await", "javascript-desde-cero#Promesas, async/await y fetch"],
      ["Fetch", "carrera-programacion#Fetch"],
      ["APIs", "carrera-programacion#APIs"],
      ["Clases", "javascript-desde-cero#Clases: moldes para crear objetos"],
      ["Módulos", "javascript-desde-cero#Módulos: repartir el código en archivos"],
      ["TypeScript", "carrera-programacion#TypeScript: tipos que avisan antes"],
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
      ["Listas y claves", "react-fundamentos#Listas y claves"],
      ["React Router", "react-fundamentos#Navegación entre páginas con React Router"],
      ["Consumo de APIs", "react-fundamentos#useEffect y consumo de una API"],
      ["Estados de carga y error", "react-fundamentos#Estados de carga y error"],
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
      ["Ordenar y limitar resultados", "sql-desde-cero#ORDER BY y LIMIT"],
      ["Relaciones", "sql-desde-cero#JOIN entre tablas"],
      ["Consultas", "sql-desde-cero#Funciones de agregación y GROUP BY"],
      ["CRUD", "sql-desde-cero#INSERT, UPDATE y DELETE con cuidado"],
      ["Neon como alternativa PostgreSQL", "carrera-backend#Neon como alternativa PostgreSQL"],
    ],
  },
];

/** Módulo de la base que otra carrera reutiliza sin cambios. */
function baseModule(title: string): ModuleSpec {
  const found = fullStackBase.find((mod) => mod.title === title);
  if (!found) throw new Error(`No existe el módulo base «${title}»`);
  return found;
}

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

// Orden pedido por los propietarios el 23/12/2026: primero programación sin IA, después IA aplicada.
const fullStackIa = buildCurriculum({
  programSlug: "desarrollo-full-stack-ia",
  proposedDuration: "18 meses",
  stageCount: 3,
  modules: [
    {
      title: "Fundamentos de computación y programación",
      topics: [
        ["Cómo funciona un computador", "carrera-ciberseguridad#Cómo funciona un computador"],
        ["Funcionamiento de Internet", "html-desde-cero#Qué pasa cuando abres una página"],
        ["Navegadores y servidores", "carrera-frontend#Navegadores y servidores"],
        ["Algoritmos", "carrera-programacion#Algoritmos"],
      ],
    },
    {
      title: "HTML y CSS",
      topics: [
        [
          "Herramientas: editor de código y navegador",
          "html-desde-cero#Herramientas: editor de código y navegador",
        ],
        ["HTML", "html-desde-cero#Estructura mínima de un documento HTML"],
        ["Estructura de documentos", "html-desde-cero#Títulos, párrafos y énfasis"],
        ["Enlaces e imágenes", "html-desde-cero#Enlaces e imágenes con texto alternativo"],
        ["Listas y tablas", "html-desde-cero#Listas y tablas"],
        [
          "Etiquetas semánticas",
          "html-desde-cero#Etiquetas semánticas: header, main, section, footer",
        ],
        ["Formularios", "html-desde-cero#Campos de formulario y etiquetas"],
        ["Validación nativa del navegador", "html-desde-cero#Validación nativa del navegador"],
        ["CSS", "carrera-frontend#CSS"],
        ["Selectores", "carrera-frontend#Selectores"],
        ["Modelo de caja", "carrera-frontend#Modelo de caja"],
        ["Flexbox", "carrera-frontend#Flexbox"],
        ["Grid", "carrera-frontend#Grid"],
        ["Responsive Design", "carrera-frontend#Responsive Design"],
        ["Bootstrap", "carrera-frontend#Bootstrap"],
        ["Sass", "carrera-frontend#Sass"],
        ["Accesibilidad", "html-desde-cero#Revisión de accesibilidad con el teclado"],
      ],
    },
    {
      title: "JavaScript sin inteligencia artificial",
      topics: [
        [
          "Qué es JavaScript y dónde se ejecuta",
          "javascript-desde-cero#Qué es JavaScript y dónde se ejecuta",
        ],
        ["Tipos de datos", "javascript-desde-cero#Tipos de datos y operadores"],
        [
          "Null, undefined, BigInt y Symbol",
          "javascript-desde-cero#Null, undefined, BigInt y Symbol",
        ],
        ["Operadores", "carrera-programacion#Operadores"],
      ],
    },
    {
      title: "Lógica, variables, constantes, condicionales, ciclos y funciones",
      topics: [
        ["Variables", "javascript-desde-cero#Variables con let y const"],
        ["Constantes", "carrera-programacion#Constantes"],
        ["Condicionales", "javascript-desde-cero#Condicionales: if, else y switch"],
        ["Ciclos", "javascript-desde-cero#Bucles: for y while"],
        [
          "Ciclos do...while, anidados, break y continue",
          "javascript-desde-cero#Ciclos do...while, anidados, break y continue",
        ],
        ["Funciones", "javascript-desde-cero#Funciones y parámetros"],
        [
          "Alcance, hoisting y funciones flecha",
          "javascript-desde-cero#Alcance, hoisting y formas de escribir una función",
        ],
        ["Resolución de problemas", "carrera-programacion#Resolución de problemas"],
      ],
    },
    {
      title: "Arrays y objetos",
      topics: [
        ["Arrays", "javascript-desde-cero#Arrays y objetos"],
        [
          "Métodos de arrays",
          "javascript-desde-cero#Métodos de arrays: agregar, buscar y transformar",
        ],
        ["Objetos", "carrera-programacion#Objetos"],
        ["Métodos de texto y de números", "javascript-desde-cero#Métodos de texto y de números"],
        [
          "Errores, try/catch y depuración",
          "javascript-desde-cero#JSON, errores con try/catch y depuración",
        ],
        ["Clases", "javascript-desde-cero#Clases: moldes para crear objetos"],
      ],
    },
    {
      title: "DOM y JavaScript en el navegador",
      topics: [
        ["DOM", "javascript-desde-cero#Seleccionar elementos del DOM"],
        ["Manipulación de elementos", "carrera-programacion#Manipulación de elementos"],
        ["Eventos", "javascript-desde-cero#Eventos: clic, teclado y envío"],
        ["Formularios en JavaScript", "carrera-programacion#Formularios en JavaScript"],
        ["Validaciones", "javascript-desde-cero#Validar un formulario"],
        ["LocalStorage", "javascript-desde-cero#Guardar datos con localStorage"],
        ["JSON", "carrera-programacion#JSON"],
        ["Promesas y async/await", "javascript-desde-cero#Promesas, async/await y fetch"],
        ["Fetch", "carrera-programacion#Fetch"],
        ["APIs", "carrera-programacion#APIs"],
        ["Módulos", "javascript-desde-cero#Módulos: repartir el código en archivos"],
      ],
    },
    {
      title: "Fundamentos de inteligencia artificial",
      topics: [["Qué es la IA y dónde ya la usas", "carrera-ia#Qué es la IA y dónde ya la usas"]],
    },
    {
      title: "Qué es un modelo de lenguaje",
      topics: [
        ["Cómo genera texto un modelo", "carrera-ia#Cómo genera texto un modelo"],
        [
          "Tokens, ventana de contexto y alucinaciones",
          "carrera-ia#Tokens, ventana de contexto y alucinaciones",
        ],
      ],
    },
    {
      title: "ChatGPT",
      topics: [
        [
          "Qué es un asistente de IA y qué no es",
          "chatgpt-desde-cero#Qué es un asistente de IA y qué no es",
        ],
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
      title: "Contexto, instrucciones y restricciones",
      topics: [
        ["Dar contexto a un asistente", "carrera-ia#Dar contexto a un asistente"],
        ["Privacidad: qué no compartir", "chatgpt-desde-cero#Privacidad: qué no compartir"],
      ],
    },
    {
      title: "Verificación de resultados",
      topics: [
        ["Investigar con IA", "carrera-ia#Investigar con IA"],
        [
          "Verificar datos y detectar errores",
          "chatgpt-desde-cero#Verificar datos y detectar errores",
        ],
      ],
    },
    { title: "Lovable", topics: [["Lovable", "carrera-ia#Lovable"]] },
    { title: "Base44", topics: [["Base44", "carrera-ia#Base44"]] },
    {
      title: "Generación de imágenes",
      topics: [
        ["Generar imágenes con IA", "carrera-ia#Generar imágenes con IA"],
        ["Editar imágenes con Nano Banana", "carrera-ia#Editar imágenes con Nano Banana"],
      ],
    },
    {
      title: "Integración de IA en proyectos",
      topics: [
        ["Programar con asistentes de IA", "carrera-ia#Programar con asistentes de IA"],
        ["Interfaces con IA", "carrera-ia#Interfaces con IA"],
      ],
    },
    baseModule("Git y GitHub"),
    {
      title: "TypeScript",
      topics: [["TypeScript", "carrera-programacion#TypeScript: tipos que avisan antes"]],
    },
    baseModule("React"),
    baseModule("Backend"),
    baseModule("Bases de datos"),
    {
      title: "Publicación de aplicaciones",
      topics: [
        [
          "Variables de entorno en desarrollo",
          "carrera-seguridad-web#Variables de entorno en desarrollo",
        ],
        ["Vercel", "carrera-despliegue#Vercel"],
        ["Render", "carrera-despliegue#Render"],
      ],
    },
    {
      title: "APIs y automatizaciones",
      topics: [
        ["Conectar un modelo a tu aplicación", "carrera-ia#Conectar un modelo a tu aplicación"],
        [
          "Disparadores, acciones y datos",
          "automatizacion-sin-codigo#Disparadores, acciones y datos",
        ],
        ["JSON y datos entre pasos de un flujo", "carrera-ia#JSON y datos entre pasos de un flujo"],
        ["Primer flujo en n8n", "carrera-ia#Primer flujo en n8n"],
        [
          "Credenciales y autenticación en tus flujos",
          "carrera-ia#Credenciales y autenticación en tus flujos",
        ],
        ["Pruebas y manejo de errores", "automatizacion-sin-codigo#Pruebas y manejo de errores"],
        ["Webhooks", "carrera-ia#Webhooks"],
        [
          "Primer flujo: formulario a hoja de cálculo",
          "automatizacion-sin-codigo#Primer flujo: formulario a hoja de cálculo",
        ],
        ["Del formulario a la base de datos", "carrera-ia#Del formulario a la base de datos"],
        ["Agentes de IA", "carrera-ia#Agentes de IA"],
        ["WhatsApp con proveedores autorizados", "carrera-ia#WhatsApp con proveedores autorizados"],
      ],
    },
    {
      title: "Seguridad y evaluación de código generado",
      topics: [
        ["Seguridad en aplicaciones con IA", "carrera-ia#Seguridad en aplicaciones con IA"],
        ["Protección de credenciales", "carrera-seguridad-web#Protección de credenciales"],
        ["Validación de entradas", "carrera-seguridad-web#Validación de entradas"],
        ["Probar código generado", "carrera-ia#Probar código generado"],
      ],
    },
  ],
  finalProject: {
    title: "Proyecto integrador: aplicación web con IA y automatización",
    steps: [
      "Problema y personas que lo tienen",
      "Diseño de pantallas y datos",
      "Base programada sin IA y explicada",
      "Función con IA, con límites y verificación",
      "Automatización conectada",
      "Pruebas y revisión del código generado",
      "Publicación en vista previa",
      "Defensa individual del código",
    ],
  },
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
      topics: [
        ["Cómo genera texto un modelo", "carrera-ia#Cómo genera texto un modelo"],
        [
          "Tokens, ventana de contexto y alucinaciones",
          "carrera-ia#Tokens, ventana de contexto y alucinaciones",
        ],
      ],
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
      topics: [
        ["Generar imágenes con IA", "carrera-ia#Generar imágenes con IA"],
        ["Editar imágenes con Nano Banana", "carrera-ia#Editar imágenes con Nano Banana"],
      ],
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
        ["JSON y datos entre pasos de un flujo", "carrera-ia#JSON y datos entre pasos de un flujo"],
        [
          "Credenciales y autenticación en tus flujos",
          "carrera-ia#Credenciales y autenticación en tus flujos",
        ],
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
  finalProject: {
    title: "Proyecto final",
    steps: [
      "Proceso real y tiempo que consume",
      "Diseño del flujo y de sus datos",
      "Construcción en n8n",
      "Asistente de IA con instrucciones y límites",
      "Pruebas con casos completos, incompletos y raros",
      "Permisos, privacidad y plan ante fallas",
      "Manual para otra persona",
      "Demostración con medición antes y después",
    ],
  },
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
      title: "Marca y branding",
      topics: [
        ["Marca y branding", "carrera-marketing#Marca y branding"],
        [
          "Posicionamiento: el lugar que ocupas en la mente",
          "carrera-marketing#Posicionamiento: el lugar que ocupas en la mente",
        ],
      ],
    },
    {
      title: "Estrategia digital",
      topics: [
        ["Estrategia digital", "carrera-marketing#Estrategia digital"],
        [
          "El embudo: dónde se pierde la gente",
          "carrera-marketing#El embudo: dónde se pierde la gente",
        ],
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
          "SEM: cuándo pagar por aparecer en el buscador",
          "carrera-marketing#SEM: cuándo pagar por aparecer en el buscador",
        ],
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
        ["Calendario editorial", "contenido-para-redes#Calendario editorial"],
        [
          "Textos que se leen: copywriting básico",
          "contenido-para-redes#Textos que se leen: copywriting básico",
        ],
        ["Diseño de piezas con plantillas", "contenido-para-redes#Diseño de piezas con plantillas"],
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
      topics: [
        ["Planear una campaña completa", "carrera-marketing#Planear una campaña completa"],
        ["Presupuesto de una campaña", "carrera-marketing#Presupuesto de una campaña"],
        [
          "Informe de resultados que se entiende",
          "carrera-marketing#Informe de resultados que se entiende",
        ],
      ],
    },
  ],
  finalProject: {
    title: "Proyecto final",
    steps: [
      "Diagnóstico del negocio y su mercado",
      "Público, propuesta de valor y marca",
      "Embudo, objetivos e indicadores",
      "Plan de canales y contenidos",
      "Presupuesto y reglas de parada",
      "Piezas y página de destino",
      "Simulación o campaña pequeña",
      "Informe y recomendaciones",
    ],
  },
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
          "Público objetivo y buyer persona",
          "marketing-digital-fundamentos#Público objetivo y buyer persona",
        ],
        [
          "Mejores momentos y formatos por red",
          "contenido-para-redes#Mejores momentos y formatos por red",
        ],
      ],
    },
    {
      title: "Calendario editorial",
      topics: [
        ["Calendario editorial", "contenido-para-redes#Calendario editorial"],
        [
          "Programar publicaciones sin perder el control",
          "carrera-redes-sociales#Programar publicaciones sin perder el control",
        ],
      ],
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
      topics: [
        ["Métricas que importan", "contenido-para-redes#Métricas que importan"],
        [
          "Informe mensual de redes sociales",
          "carrera-redes-sociales#Informe mensual de redes sociales",
        ],
      ],
    },
    {
      title: "Campañas y publicidad en redes",
      topics: [
        ["Meta Ads: campaña paso a paso", "carrera-marketing#Meta Ads: campaña paso a paso"],
        ["Presupuesto de una campaña", "carrera-marketing#Presupuesto de una campaña"],
      ],
    },
    {
      title: "Crisis y reputación digital",
      topics: [
        [
          "Reputación digital: escuchar lo que dicen de ti",
          "carrera-redes-sociales#Reputación digital: escuchar lo que dicen de ti",
        ],
        ["Crisis y reputación", "carrera-redes-sociales#Crisis y reputación"],
      ],
    },
  ],
  finalProject: {
    title: "Proyecto final",
    steps: [
      "Diagnóstico de la cuenta",
      "Objetivo, público y tono",
      "Pilares y calendario de un mes",
      "Doce piezas producidas",
      "Protocolo de atención y moderación",
      "Plan de crisis",
      "Informe del mes y propuesta",
    ],
  },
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
        ["Variables y tipos de datos", "carrera-datos#Variables y tipos de datos"],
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
        ["Archivos CSV sin sorpresas", "carrera-datos#Archivos CSV sin sorpresas"],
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
      title: "Python para datos",
      topics: [
        ["Python para datos: primeros pasos", "carrera-datos#Python para datos: primeros pasos"],
        ["Pandas: tablas con código", "carrera-datos#Pandas: tablas con código"],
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
  finalProject: {
    title: "Proyecto final",
    steps: [
      "Pregunta que ayuda a decidir",
      "Fuente y diccionario de datos",
      "Limpieza documentada",
      "Consultas en SQL",
      "Análisis en Excel o Python",
      "Tablero con indicadores",
      "Conclusiones, límites y recomendación",
      "Presentación a quien decide",
    ],
  },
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
      topics: [
        ["Primeros pasos en Linux", "carrera-ciberseguridad#Primeros pasos en Linux"],
        [
          "Usuarios y permisos: cada quien con su llave",
          "carrera-ciberseguridad#Usuarios y permisos: cada quien con su llave",
        ],
      ],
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
        [
          "Modelo OSI: siete capas para encontrar una falla",
          "redes-fundamentos#Modelo OSI: siete capas para encontrar una falla",
        ],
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
        [
          "Subredes: dividir una red con sentido",
          "redes-fundamentos#Subredes: dividir una red con sentido",
        ],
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
      title: "Malware",
      topics: [
        [
          "Malware: reconocerlo y contenerlo",
          "ciberseguridad-desde-cero#Malware: reconocerlo y contenerlo",
        ],
      ],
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
      title: "Seguridad web",
      topics: [
        ["Seguridad web desde la defensa", "carrera-ciberseguridad#Seguridad web desde la defensa"],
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
  finalProject: {
    title: "Proyecto final",
    steps: [
      "Inventario de activos y datos",
      "Mapa de red y subredes",
      "Revisión de cuentas, equipos y copias",
      "Laboratorio propio y autorizado",
      "Hallazgos ordenados por riesgo",
      "Correcciones aplicadas y comprobadas",
      "Plan de respuesta a incidentes",
      "Informe para personas no técnicas",
    ],
  },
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
      topics: [
        ["Qué es UX y qué es UI", "introduccion-ux-ui#Qué es UX y qué es UI"],
        [
          "Usabilidad: que se pueda usar sin pensar",
          "carrera-ux#Usabilidad: que se pueda usar sin pensar",
        ],
        ["Diseño centrado en las personas", "carrera-ux#Diseño centrado en las personas"],
      ],
    },
    {
      title: "Interfaz de usuario",
      topics: [
        ["Tipografía, color y espaciado", "introduccion-ux-ui#Tipografía, color y espaciado"],
        ["Grillas y espaciado", "carrera-ux#Grillas y espaciado"],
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
        ["Entrega a desarrollo (handoff)", "carrera-ux#Entrega a desarrollo (handoff)"],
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
  finalProject: {
    title: "Proyecto final",
    steps: [
      "Investigación con personas",
      "Problema, personas y recorrido",
      "Arquitectura y wireframes",
      "Sistema visual y componentes",
      "Prototipo para celular y escritorio",
      "Prueba de usabilidad y cambios",
      "Entrega a desarrollo",
      "Caso para el portafolio",
    ],
  },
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
