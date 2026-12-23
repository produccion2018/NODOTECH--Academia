/**
 * Temarios de los 13 cursos publicados (propuesta curricular del 22/12/2026, en revisión).
 * Cada curso resuelve una necesidad concreta y tiene objetivo, requisitos y proyecto propios;
 * no es una versión recortada de una carrera. Se pueden cambiar desde el panel cuando exista
 * la base de datos. Duración total y horas se conservan del catálogo publicado.
 */

export type CourseSyllabus = {
  objective: string;
  prerequisites: string[];
  modules: Array<{ title: string; lessons: Array<[title: string, duration: string]> }>;
  project?: string;
};

export const courseSyllabi: Record<string, CourseSyllabus> = {
  "html-desde-cero": {
    objective:
      "Publicar una página personal bien estructurada, accesible y lista para darle estilo con CSS.",
    prerequisites: ["Manejo básico del computador y del navegador", "No necesitas saber programar"],
    modules: [
      {
        title: "Cómo funciona la web",
        lessons: [
          ["Qué pasa cuando abres una página", "25 min"],
          ["Herramientas: editor de código y navegador", "30 min"],
          ["Estructura mínima de un documento HTML", "30 min"],
        ],
      },
      {
        title: "Contenido con significado",
        lessons: [
          ["Títulos, párrafos y énfasis", "25 min"],
          ["Enlaces e imágenes con texto alternativo", "30 min"],
          ["Listas y tablas", "30 min"],
          ["Etiquetas semánticas: header, main, section, footer", "35 min"],
        ],
      },
      {
        title: "Formularios y accesibilidad",
        lessons: [
          ["Campos de formulario y etiquetas", "35 min"],
          ["Validación nativa del navegador", "30 min"],
          ["Revisión de accesibilidad con el teclado", "30 min"],
        ],
      },
    ],
    project:
      "Página personal con presentación, enlaces a tus trabajos y un formulario de contacto.",
  },
  "javascript-desde-cero": {
    objective:
      "Escribir programas sencillos en JavaScript y hacer que una página responda a lo que hace la persona.",
    prerequisites: ["HTML básico (o el curso HTML desde cero)"],
    modules: [
      {
        title: "Primeros pasos",
        lessons: [
          ["Qué es JavaScript y dónde se ejecuta", "25 min"],
          ["Variables con let y const", "35 min"],
          ["Tipos de datos y operadores", "35 min"],
          ["Null, undefined, BigInt y Symbol", "30 min"],
          ["Operadores de asignación, lógicos y ternario", "30 min"],
        ],
      },
      {
        title: "Lógica de programación",
        lessons: [
          ["Condicionales: if, else y switch", "35 min"],
          ["Bucles: for y while", "35 min"],
          ["Ciclos do...while, anidados, break y continue", "35 min"],
          ["Funciones y parámetros", "40 min"],
          ["Alcance, hoisting y formas de escribir una función", "35 min"],
        ],
      },
      {
        title: "Trabajar con datos",
        lessons: [
          ["Arrays y objetos", "40 min"],
          ["Métodos de arrays: agregar, buscar y transformar", "45 min"],
          ["Objetos por dentro: métodos, anidados y desestructuración", "40 min"],
          ["Métodos de texto y de números", "35 min"],
          ["JSON, errores con try/catch y depuración", "40 min"],
        ],
      },
      {
        title: "JavaScript en la página",
        lessons: [
          ["Seleccionar elementos del DOM", "35 min"],
          ["Crear, cambiar y quitar elementos del DOM", "40 min"],
          ["Eventos: clic, teclado y envío", "40 min"],
          ["Validar un formulario", "40 min"],
          ["Guardar datos con localStorage", "35 min"],
        ],
      },
      {
        title: "JavaScript moderno",
        lessons: [
          ["Clases: moldes para crear objetos", "40 min"],
          ["Módulos: repartir el código en archivos", "30 min"],
          ["Promesas, async/await y fetch", "45 min"],
        ],
      },
    ],
    project:
      "Lista de tareas que agrega, marca y borra tareas, y las recuerda al recargar la página.",
  },
  "react-fundamentos": {
    objective:
      "Construir una interfaz con componentes de React que muestra datos y responde a la persona.",
    prerequisites: ["JavaScript: funciones, arrays y objetos", "HTML y CSS básicos"],
    modules: [
      {
        title: "Pensar en componentes",
        lessons: [
          ["Por qué React y cómo crear un proyecto", "35 min"],
          ["JSX: HTML dentro de JavaScript", "35 min"],
          ["Componentes y props", "40 min"],
        ],
      },
      {
        title: "Estado e interacción",
        lessons: [
          ["useState: datos que cambian", "40 min"],
          ["Eventos y formularios controlados", "40 min"],
          ["Listas y claves", "35 min"],
        ],
      },
      {
        title: "Datos y navegación",
        lessons: [
          ["useEffect y consumo de una API", "45 min"],
          ["Estados de carga y error", "35 min"],
          ["Navegación entre páginas con React Router", "40 min"],
        ],
      },
    ],
    project: "Buscador que consulta una API pública y muestra resultados con su página de detalle.",
  },
  "chatgpt-desde-cero": {
    objective:
      "Usar ChatGPT para estudiar y trabajar con instrucciones claras, revisando lo que responde.",
    prerequisites: ["Cuenta de correo para registrarte en la herramienta"],
    modules: [
      {
        title: "Conocer la herramienta",
        lessons: [
          ["Qué es un asistente de IA y qué no es", "25 min"],
          ["Primer uso: conversación, historial y ajustes", "25 min"],
        ],
      },
      {
        title: "Pedir bien",
        lessons: [
          ["Contexto, objetivo y formato de la respuesta", "30 min"],
          ["Iterar: corregir y pedir mejoras", "30 min"],
          ["Resumir, explicar y estudiar con IA", "30 min"],
        ],
      },
      {
        title: "Usar con criterio",
        lessons: [
          ["Verificar datos y detectar errores", "30 min"],
          ["Privacidad: qué no compartir", "25 min"],
        ],
      },
    ],
    project:
      "Guía de estudio de un tema a elección, con las instrucciones usadas y las correcciones hechas.",
  },
  "automatizacion-sin-codigo": {
    objective:
      "Automatizar una tarea repetitiva de estudio o trabajo conectando herramientas sin programar.",
    prerequisites: ["Manejo de correo y hojas de cálculo en línea"],
    modules: [
      {
        title: "Detectar qué automatizar",
        lessons: [
          ["Tareas repetitivas y su costo de tiempo", "25 min"],
          ["Disparadores, acciones y datos", "30 min"],
        ],
      },
      {
        title: "Construir el flujo",
        lessons: [
          ["Primer flujo: formulario a hoja de cálculo", "40 min"],
          ["Avisos por correo y condiciones", "35 min"],
          ["Pruebas y manejo de errores", "35 min"],
        ],
      },
      {
        title: "Mantener y cuidar",
        lessons: [
          ["Documentar el flujo para otras personas", "25 min"],
          ["Permisos y datos personales", "25 min"],
        ],
      },
    ],
    project:
      "Flujo que recibe solicitudes desde un formulario, las registra y avisa a la persona responsable.",
  },
  "excel-basico": {
    objective: "Organizar datos de trabajo en Excel y obtener totales y resúmenes confiables.",
    prerequisites: ["Manejo básico del computador"],
    modules: [
      {
        title: "Ordenar la información",
        lessons: [
          ["Libro, hojas, celdas y rangos", "25 min"],
          ["Formato de números, fechas y tablas", "30 min"],
          ["Ordenar y filtrar", "25 min"],
        ],
      },
      {
        title: "Fórmulas que ahorran tiempo",
        lessons: [
          ["Operaciones y referencias relativas y absolutas", "35 min"],
          ["SUMA, PROMEDIO, CONTAR y SI", "35 min"],
          ["BUSCARX para cruzar datos", "35 min"],
        ],
      },
      {
        title: "Resumir",
        lessons: [
          ["Tablas dinámicas", "35 min"],
          ["Gráficos simples", "25 min"],
        ],
      },
    ],
    project: "Control de gastos o de inventario con totales por categoría y un resumen mensual.",
  },
  "visualizacion-de-datos": {
    objective: "Elegir y construir gráficos que respondan una pregunta sin distorsionar los datos.",
    prerequisites: ["Excel básico (o el curso Excel básico para el trabajo)"],
    modules: [
      {
        title: "De la pregunta al gráfico",
        lessons: [
          ["Qué pregunta responde un gráfico", "25 min"],
          ["Barras, líneas, dispersión y cuándo usar cada uno", "35 min"],
        ],
      },
      {
        title: "Diseño honesto",
        lessons: [
          ["Ejes, escalas y comparaciones justas", "30 min"],
          ["Color con propósito y accesible", "30 min"],
          ["Títulos y etiquetas que explican", "25 min"],
        ],
      },
      {
        title: "Tableros",
        lessons: [
          ["Indicadores clave", "30 min"],
          ["Un tablero en Power BI desde cero", "45 min"],
          ["Contar la historia de los datos", "30 min"],
        ],
      },
    ],
    project:
      "Tablero de una página con tres indicadores y una conclusión escrita a partir de un conjunto de datos abierto.",
  },
  "sql-desde-cero": {
    objective: "Consultar una base de datos con SQL para responder preguntas concretas.",
    prerequisites: ["Manejo básico de hojas de cálculo"],
    modules: [
      {
        title: "Bases de datos relacionales",
        lessons: [
          ["Tablas, filas, columnas y claves", "30 min"],
          ["Preparar el entorno y cargar datos de práctica", "30 min"],
        ],
      },
      {
        title: "Consultar",
        lessons: [
          ["SELECT y WHERE", "35 min"],
          ["ORDER BY y LIMIT", "25 min"],
          ["Funciones de agregación y GROUP BY", "40 min"],
        ],
      },
      {
        title: "Relacionar y modificar",
        lessons: [
          ["JOIN entre tablas", "40 min"],
          ["INSERT, UPDATE y DELETE con cuidado", "35 min"],
          ["Buenas prácticas y errores frecuentes", "30 min"],
        ],
      },
    ],
    project:
      "Informe con diez consultas que responden preguntas de negocio sobre una base de ventas.",
  },
  "marketing-digital-fundamentos": {
    objective: "Armar un plan de marketing digital simple para un emprendimiento o proyecto real.",
    prerequisites: ["Ninguno"],
    modules: [
      {
        title: "Entender a quién le hablas",
        lessons: [
          ["Qué es el marketing digital", "25 min"],
          ["Público objetivo y buyer persona", "35 min"],
          ["Propuesta de valor", "30 min"],
        ],
      },
      {
        title: "Canales",
        lessons: [
          ["Sitio web y SEO básico", "35 min"],
          ["Redes sociales y contenido", "30 min"],
          ["Correo electrónico", "25 min"],
          ["Publicidad paga: cómo funciona", "30 min"],
        ],
      },
      {
        title: "Medir",
        lessons: [
          ["Objetivos e indicadores", "30 min"],
          ["Leer resultados y ajustar", "30 min"],
        ],
      },
    ],
    project: "Plan de un mes para un negocio local: público, mensajes, canales e indicadores.",
  },
  "contenido-para-redes": {
    objective: "Planificar y producir un mes de publicaciones coherentes para una cuenta real.",
    prerequisites: ["Celular con cámara", "Cuenta en al menos una red social"],
    modules: [
      {
        title: "Estrategia",
        lessons: [
          ["Objetivo de la cuenta y tono de voz", "25 min"],
          ["Pilares de contenido", "30 min"],
          ["Calendario editorial", "30 min"],
        ],
      },
      {
        title: "Producción",
        lessons: [
          ["Textos que se leen: copywriting básico", "30 min"],
          ["Diseño de piezas con plantillas", "35 min"],
          ["Videos cortos con el celular", "40 min"],
        ],
      },
      {
        title: "Publicar y aprender",
        lessons: [
          ["Mejores momentos y formatos por red", "25 min"],
          ["Métricas que importan", "30 min"],
        ],
      },
    ],
    project: "Calendario de un mes con doce piezas listas para publicar.",
  },
  "ciberseguridad-desde-cero": {
    objective: "Proteger tus cuentas, dispositivos y datos de los ataques más comunes.",
    prerequisites: ["Ninguno"],
    modules: [
      {
        title: "Riesgos cotidianos",
        lessons: [
          ["Qué buscan los atacantes", "25 min"],
          ["Phishing: cómo reconocerlo", "35 min"],
          ["Ingeniería social", "30 min"],
        ],
      },
      {
        title: "Cuentas seguras",
        lessons: [
          ["Contraseñas fuertes y gestor de contraseñas", "35 min"],
          ["Verificación en dos pasos", "30 min"],
        ],
      },
      {
        title: "Dispositivos y datos",
        lessons: [
          ["Actualizaciones y antivirus", "25 min"],
          ["Malware: reconocerlo y contenerlo", "35 min"],
          ["Redes wifi públicas", "25 min"],
          ["Copias de seguridad", "30 min"],
          ["Qué hacer si te hackean una cuenta", "30 min"],
        ],
      },
    ],
    project: "Plan de seguridad personal aplicado a tus propias cuentas y dispositivos.",
  },
  "introduccion-ux-ui": {
    objective:
      "Diseñar y probar el prototipo de una pantalla a partir de las necesidades de quien la usa.",
    prerequisites: ["Ninguno"],
    modules: [
      {
        title: "Experiencia de usuario",
        lessons: [
          ["Qué es UX y qué es UI", "25 min"],
          ["Entrevistas y observación", "35 min"],
          ["Problema y objetivo del diseño", "30 min"],
        ],
      },
      {
        title: "De la idea a la pantalla",
        lessons: [
          ["Flujos y arquitectura de información", "35 min"],
          ["Wireframes en papel y en Figma", "40 min"],
          ["Tipografía, color y espaciado", "35 min"],
        ],
      },
      {
        title: "Probar",
        lessons: [
          ["Prototipo navegable", "40 min"],
          ["Prueba de usabilidad con cinco personas", "35 min"],
          ["Accesibilidad básica", "30 min"],
        ],
      },
    ],
    project:
      "Prototipo navegable de una app sencilla, con los hallazgos de una prueba de usabilidad.",
  },
  "redes-fundamentos": {
    objective:
      "Entender cómo viaja la información por una red y resolver problemas comunes de conexión.",
    prerequisites: ["Manejo básico del computador"],
    modules: [
      {
        title: "Cómo se conectan los equipos",
        lessons: [
          ["Qué es una red: LAN, WAN e Internet", "25 min"],
          ["Router, switch y punto de acceso", "30 min"],
          ["Cables y wifi", "25 min"],
          ["Modelo OSI: siete capas para encontrar una falla", "35 min"],
        ],
      },
      {
        title: "Direcciones y servicios",
        lessons: [
          ["Direcciones IP y máscara de red", "40 min"],
          ["Subredes: dividir una red con sentido", "45 min"],
          ["DHCP: direcciones automáticas", "25 min"],
          ["DNS: de nombres a direcciones", "30 min"],
        ],
      },
      {
        title: "Diagnóstico",
        lessons: [
          ["Comandos ping, ipconfig y tracert", "35 min"],
          ["Resolver fallas de conexión paso a paso", "35 min"],
          ["Seguridad básica del router", "30 min"],
        ],
      },
    ],
    project: "Diagrama y configuración documentada de la red de una casa o una oficina pequeña.",
  },
};
