import type { PublishStatus } from "./curriculum-types";

/**
 * Textos de la ficha de cada carrera y de cada curso publicado (23/12/2026).
 *
 * Son una propuesta académica en revisión por los propietarios. La duración, el nivel y las horas
 * de los cursos están en catalog.ts. De dónde sale cada duración: docs/propietarios/duraciones.md.
 */
export const fichasStatus: PublishStatus = "en revisión";

export type ProgramDetails = {
  /** Para quién es. */
  entryProfile: string;
  /** Qué podrá hacer quien termina. No promete empleo ni título. */
  graduateProfile: string;
  requirements: string[];
  competencies: string[];
  /** Qué se logra en cada etapa, en el mismo orden del temario. */
  stageGoals: string[];
  finalProject: string;
  /** Condiciones propias de la carrera; se suman a `completionRules`. */
  completion: string[];
};

export type CourseDetails = {
  entryProfile: string;
  outcomes: string[];
  /** Condiciones propias del curso; se suman a `completionRules`. */
  approval: string[];
};

/** Reglas comunes que la plataforma comprueba antes de permitir la solicitud del certificado. */
export const completionRules = [
  "Hacer el repaso de la clase anterior antes de empezar una clase nueva, cuando la clase lo tenga activo.",
  "Aprobar la evaluación de las clases que la tienen, con nota mínima de 3,0 sobre 5,0.",
  "Entregar el trabajo final individual y recibir su aprobación.",
];

export const certification =
  "Certificado de finalización emitido por NODOTECH, con código de verificación pública. No es un título oficial ni una acreditación profesional.";

/**
 * Horas estimadas de una carrera: 30 minutos por clase para presentación, video, evaluación y
 * repaso, más el tiempo previsto de la actividad de cada clase y de la guía de cada módulo. No
 * incluye preentregas, parciales ni proyecto final. Las horas de los cursos (catalog.ts) se
 * calculan igual; la prueba fichas.test.tsx vuelve a calcular todas.
 */
export const minutesPerClass = 30;
export const programEstimatedHours: Record<string, number> = {
  "desarrollo-full-stack": 184,
  "desarrollo-full-stack-ia": 253,
  "inteligencia-artificial-automatizacion": 90,
  "marketing-digital": 107,
  "community-manager": 91,
  "analisis-datos-herramientas-digitales": 92,
  "ciberseguridad-seguridad-informatica": 86,
  "diseno-ux-ui": 113,
};

export const programDetails: Record<string, ProgramDetails> = {
  "desarrollo-full-stack": {
    entryProfile:
      "Personas que quieren construir sitios y aplicaciones y parten de cero. Sirve si te gusta entender cómo funcionan las cosas, tienes paciencia para buscar un error y puedes practicar varias veces por semana.",
    graduateProfile:
      "Podrás tomar una necesidad concreta, convertirla en pantallas, programar la interfaz y el servidor, guardar los datos, cuidar los accesos y publicar la aplicación. También sabrás explicar tu código y trabajar con otras personas en un repositorio.",
    requirements: [
      "Un computador donde puedas instalar programas gratuitos",
      "Manejo básico de archivos, carpetas y navegador",
      "Constancia para escribir código a mano: no hace falta saber programar",
    ],
    competencies: [
      "Maquetar páginas accesibles que se adaptan a celulares y computadores",
      "Resolver problemas con variables, condicionales, ciclos, funciones y estructuras de datos",
      "Construir interfaces con JavaScript, TypeScript y React",
      "Diseñar bases de datos y consultarlas con SQL",
      "Crear APIs con Node.js que validen lo que reciben",
      "Proteger cuentas, permisos y datos de quienes usan la aplicación",
      "Llevar el historial del proyecto con Git y GitHub y publicarlo",
    ],
    stageGoals: [
      "Entender la web, maquetar páginas y programar con JavaScript hasta hacerlas interactivas.",
      "Organizar proyectos con Git, construir interfaces con React y crear el servidor y la base de datos.",
      "Proteger la aplicación, publicarla y presentar el proyecto integrador.",
    ],
    finalProject:
      "Una aplicación web para una necesidad real, con interfaz, servidor, base de datos, control de accesos y versión publicada. La entregas con su repositorio y la explicas tú: qué hace cada parte y por qué la resolviste así.",
    completion: [
      "Defender el proyecto integrador explicando el código propio y modificando una parte cuando se te pida.",
    ],
  },
  "desarrollo-full-stack-ia": {
    entryProfile:
      "Personas que quieren programar aplicaciones y también usar inteligencia artificial con criterio. Parte de cero y exige aceptar una regla: al comienzo se programa sin IA, para poder juzgar después lo que ella propone.",
    graduateProfile:
      "Podrás construir una aplicación web completa y decidir dónde ayuda la IA y dónde estorba. Sabrás pedir, revisar, probar y corregir código generado, conectar modelos y automatizaciones, y proteger claves y datos personales.",
    requirements: [
      "Un computador donde puedas instalar programas gratuitos",
      "Manejo básico de archivos, carpetas y navegador",
      "Una cuenta de correo para registrarte en las herramientas de la carrera",
      "Disposición para resolver sin IA los ejercicios que lo indiquen",
    ],
    competencies: [
      "Programar en JavaScript y TypeScript sin depender de un asistente",
      "Maquetar interfaces accesibles y construirlas con React",
      "Explicar qué puede y qué no puede hacer un modelo de lenguaje",
      "Escribir instrucciones con contexto, restricciones y criterios de aceptación",
      "Verificar, probar y corregir código generado antes de usarlo",
      "Integrar modelos, APIs y automatizaciones en una aplicación",
      "Versionar, proteger y publicar el proyecto",
    ],
    stageGoals: [
      "Programar por tu cuenta: computación, HTML, CSS y JavaScript sin IA, y después conocer cómo funciona un modelo de lenguaje.",
      "Usar asistentes y constructores con criterio, verificar sus resultados e integrarlos en proyectos con control de versiones.",
      "Construir la aplicación completa con TypeScript, React, servidor y datos, y revisar la seguridad del código generado.",
    ],
    finalProject:
      "Una aplicación web con una base programada por ti, una función con IA que tenga límites y verificación, y una automatización conectada. Entregas el repositorio, el registro de qué pediste a la IA y qué corregiste, y la defiendes de forma individual.",
    completion: [
      "Presentar el registro de uso de IA del proyecto: qué se pidió, qué se aceptó, qué se corrigió y por qué.",
      "Defender el código sin asistencia, incluida una modificación en el momento.",
    ],
  },
  "inteligencia-artificial-automatizacion": {
    entryProfile:
      "Personas que trabajan con correos, documentos, hojas de cálculo o clientes y quieren ahorrar tareas repetidas. No hace falta programar; sí conviene conocer de cerca un proceso real para mejorarlo.",
    graduateProfile:
      "Podrás encontrar tareas que vale la pena automatizar, construir flujos que se puedan mantener, usar asistentes de IA con instrucciones y límites, y comprobar si de verdad se ahorró tiempo sin poner datos en riesgo.",
    requirements: [
      "Computador con conexión a internet",
      "Manejo de correo y de hojas de cálculo sencillas",
      "Una cuenta de correo para registrarte en las herramientas",
    ],
    competencies: [
      "Explicar cómo genera respuestas un modelo y por qué puede equivocarse",
      "Escribir instrucciones reutilizables para ChatGPT, Claude y otras herramientas",
      "Producir imágenes, videos y documentos respetando derechos y personas",
      "Dibujar un proceso y elegir qué parte automatizar",
      "Construir flujos en n8n con disparadores, webhooks y APIs",
      "Diseñar agentes con permisos limitados y revisión humana",
      "Medir el resultado y preparar un plan para cuando algo falle",
    ],
    stageGoals: [
      "Entender la IA generativa y usar sus herramientas con instrucciones claras, verificación y cuidado de los datos.",
      "Convertir procesos reales en flujos automáticos, conectarlos con otros servicios y mantenerlos seguros.",
    ],
    finalProject:
      "La automatización de un proceso real de una organización o de tu propio trabajo, con un asistente de IA, pruebas de casos raros, manual para otra persona y comparación del tiempo antes y después.",
    completion: [
      "Mostrar el flujo funcionando con un caso normal, uno incompleto y uno que falla.",
      "Entregar un manual con el que otra persona pueda detenerlo y volver a ponerlo en marcha.",
    ],
  },
  "marketing-digital": {
    entryProfile:
      "Personas con un emprendimiento, que apoyan un negocio o que quieren aprender a comunicar y vender por canales digitales. Sirve si te interesa escuchar a los clientes y no te asustan las cuentas sencillas.",
    graduateProfile:
      "Podrás investigar un mercado, escoger un público, definir una propuesta y planear una campaña con canales, piezas, presupuesto e indicadores. Sabrás leer los resultados y decir con honestidad qué funcionó.",
    requirements: [
      "Computador o celular con internet; para anuncios y analítica conviene un computador",
      "Un negocio, proyecto o causa cercana con la que puedas practicar",
      "No se exige invertir dinero: las campañas se pueden simular",
    ],
    competencies: [
      "Reunir evidencia del mercado con datos públicos, entrevistas y pruebas pequeñas",
      "Segmentar un público y escribir una propuesta de valor comprobable",
      "Construir una marca coherente y una estrategia con prioridades",
      "Mejorar páginas para buscadores y para la conversión",
      "Planear campañas en Google Ads y Meta Ads con reglas de parada",
      "Diseñar contenidos y correos que respeten el consentimiento",
      "Calcular costos y márgenes e informar resultados para decidir",
    ],
    stageGoals: [
      "Conocer el mercado y el público, definir la propuesta y la marca, y escribir una estrategia que se encuentre en buscadores.",
      "Planear anuncios, contenidos y correos, medir lo que ocurre y mejorar una campaña completa.",
    ],
    finalProject:
      "Una campaña completa para una organización de tu ciudad: diagnóstico, estrategia, piezas, página de destino, presupuesto, medición e informe. Puede ser una campaña pequeña o una simulación, siempre que se diga cuál fue.",
    completion: [
      "Sustentar el presupuesto y la meta con cuentas visibles.",
      "Rotular con claridad qué cifras son reales y cuáles estimadas o simuladas.",
    ],
  },
  "community-manager": {
    entryProfile:
      "Personas que disfrutan escribir, conversar y crear contenido, y quieren manejar cuentas de un negocio, una organización o un proyecto propio con método y límites claros.",
    graduateProfile:
      "Podrás planear y producir contenido para varias redes, atender a la gente con respeto, moderar una comunidad, reaccionar ante una crisis y entregar un informe mensual que ayude a decidir.",
    requirements: [
      "Celular con cámara y conexión a internet",
      "Una cuenta propia o autorizada para practicar",
      "Buena disposición para escribir y revisar ortografía",
    ],
    competencies: [
      "Definir objetivo, público, voz y pilares de una cuenta",
      "Planear un calendario que se pueda sostener",
      "Escribir textos y diseñar piezas legibles y accesibles",
      "Grabar y editar videos verticales con el celular",
      "Adaptar una idea a Instagram, Facebook, TikTok y YouTube",
      "Atender reclamos y moderar con reglas parejas",
      "Preparar un plan de crisis y un informe de resultados",
    ],
    stageGoals: [
      "Recorrer el oficio completo: estrategia, producción para cada red, trato con la comunidad, medición y manejo de crisis.",
    ],
    finalProject:
      "Un mes de gestión de una cuenta real o autorizada: diagnóstico, calendario, doce piezas producidas, protocolo de atención, plan de crisis e informe con propuesta para el mes siguiente.",
    completion: [
      "Contar con autorización del dueño de la cuenta y de las personas que aparecen en las piezas.",
    ],
  },
  "analisis-datos-herramientas-digitales": {
    entryProfile:
      "Personas que manejan listas, ventas, inventarios, encuestas o registros y quieren sacarles respuestas. No hace falta saber estadística ni programar; sí tener curiosidad por revisar si un número tiene sentido.",
    graduateProfile:
      "Podrás recibir una tabla desordenada, limpiarla dejando registro, consultarla con Excel, SQL o Python, construir un tablero y explicar qué dicen los datos, qué no dicen y qué conviene hacer.",
    requirements: [
      "Computador con una hoja de cálculo; Power BI Desktop se instala en Windows",
      "Operaciones básicas: porcentajes, promedios y reglas de tres",
      "Manejo básico de archivos y navegador",
    ],
    competencies: [
      "Convertir una duda en una pregunta que los datos puedan responder",
      "Limpiar y documentar una base sin perder el original",
      "Usar fórmulas, funciones y tablas dinámicas",
      "Consultar y relacionar tablas con SQL",
      "Automatizar análisis sencillos con Python y pandas",
      "Construir tableros en Power BI con indicadores bien definidos",
      "Presentar conclusiones con límites y una recomendación",
    ],
    stageGoals: [
      "Preparar datos confiables y responder preguntas con Excel y SQL.",
      "Trabajar con bases relacionadas y Python, visualizar en tableros e interpretar con cuidado.",
    ],
    finalProject:
      "Un análisis de principio a fin sobre una pregunta de tu entorno: fuente, limpieza documentada, consultas, tablero y presentación de diez minutos para la persona que tiene que decidir.",
    completion: [
      "Entregar los pasos para que otra persona llegue al mismo resultado.",
      "Proteger o anonimizar los datos personales antes de compartir.",
    ],
  },
  "ciberseguridad-seguridad-informatica": {
    entryProfile:
      "Personas que quieren proteger equipos, cuentas e información en su casa, su trabajo o una organización pequeña. Se empieza por lo básico de computadores y redes. Todo es defensivo: se practica solo en equipos propios o autorizados.",
    graduateProfile:
      "Podrás revisar cuentas, equipos y redes, ordenar los riesgos por importancia, aplicar correcciones, preparar copias que funcionen y coordinar una respuesta ante un incidente. Sabrás hasta dónde llega tu autorización.",
    requirements: [
      "Un computador propio donde puedas crear una máquina virtual",
      "Manejo básico del computador; no hace falta saber de redes",
      "Aceptar las reglas de práctica: nunca probar en sistemas ajenos sin permiso escrito",
    ],
    competencies: [
      "Administrar usuarios, permisos y actualizaciones en Windows y Linux",
      "Explicar y diagnosticar una red: IP, máscara, DNS y DHCP",
      "Proteger cuentas con contraseñas únicas y varios factores",
      "Reconocer phishing, ingeniería social y programas maliciosos",
      "Cuidar datos personales y comprobar copias de seguridad",
      "Encontrar y priorizar vulnerabilidades en un laboratorio propio",
      "Responder a un incidente y redactar un informe que se entienda",
    ],
    stageGoals: [
      "Entender equipos, sistemas operativos y redes, y dejar protegidas las cuentas.",
      "Prevenir engaños y malware, cuidar datos y copias, practicar en laboratorio y responder a incidentes.",
    ],
    finalProject:
      "La revisión defensiva de un entorno propio o autorizado por escrito: inventario, mapa de red, hallazgos ordenados por riesgo, correcciones comprobadas, plan de respuesta e informe para personas no técnicas.",
    completion: [
      "Presentar la autorización escrita cuando el entorno revisado no sea propio.",
      "No incluir claves, datos personales ni instrucciones de ataque en la entrega.",
    ],
  },
  "diseno-ux-ui": {
    entryProfile:
      "Personas a las que les interesa cómo se usan las cosas y quieren diseñar sitios y aplicaciones. No hace falta dibujar bien; sí querer escuchar, probar y cambiar lo que no funcionó.",
    graduateProfile:
      "Podrás investigar una necesidad, organizar la información, diseñar y probar un prototipo para celular y computador, construir un sistema visual pequeño y entregarlo listo para que otra persona lo programe.",
    requirements: [
      "Computador con navegador actualizado para usar Figma, que tiene un plan gratuito",
      "Papel y lápiz: buena parte del trabajo empieza ahí",
      "Posibilidad de conversar con algunas personas para investigar y probar",
    ],
    competencies: [
      "Entrevistar y observar sin inducir respuestas",
      "Convertir hallazgos en problemas, personas y recorridos",
      "Organizar contenidos y flujos, incluidos los errores",
      "Diseñar wireframes y prototipos que se adapten a varias pantallas",
      "Aplicar jerarquía, tipografía, color y espaciado con razones",
      "Construir componentes y un sistema de diseño en Figma",
      "Probar con personas, revisar accesibilidad y entregar a desarrollo",
    ],
    stageGoals: [
      "Entender a las personas y ordenar la información antes de dar forma a las pantallas.",
      "Diseñar, probar y documentar una interfaz accesible que se adapte a varias pantallas.",
    ],
    finalProject:
      "El diseño de un servicio digital para una necesidad de tu comunidad: investigación, recorrido, prototipo para celular y computador, dos rondas de prueba, revisión de accesibilidad, entrega a desarrollo y caso para tu portafolio.",
    completion: [
      "Mostrar cambios que salgan de las pruebas con personas, con su antes y después.",
      "Proteger la identidad de los participantes y contar solo resultados comprobados.",
    ],
  },
};

export const courseDetails: Record<string, CourseDetails> = {
  "html-desde-cero": {
    entryProfile:
      "Personas que nunca han escrito código y quieren entender cómo se construye una página.",
    outcomes: [
      "Escribir la estructura de una página y explicar para qué sirve cada parte",
      "Usar títulos, listas, enlaces, imágenes y tablas con sentido",
      "Construir un formulario con etiquetas y tipos de campo correctos",
      "Revisar tu página con un validador y con el teclado",
    ],
    approval: ["Publicar la página personal del proyecto sin errores graves en el validador."],
  },
  "javascript-desde-cero": {
    entryProfile:
      "Personas que ya conocen HTML básico y quieren aprender a programar. En este curso los ejercicios se resuelven sin IA.",
    outcomes: [
      "Guardar y transformar datos con variables, arrays y objetos",
      "Tomar decisiones y repetir tareas con condicionales y ciclos",
      "Dividir un problema en funciones pequeñas y probarlas",
      "Responder a clics y formularios modificando la página",
      "Leer un mensaje de error y encontrar su causa",
    ],
    approval: ["Explicar una función del proyecto con tus palabras y cambiarla sin ayuda de IA."],
  },
  "react-fundamentos": {
    entryProfile:
      "Personas que ya programan en JavaScript y quieren construir interfaces por piezas reutilizables.",
    outcomes: [
      "Separar una pantalla en componentes con responsabilidades claras",
      "Pasar datos con propiedades y manejar el estado",
      "Mostrar listas, condiciones y formularios",
      "Consultar una API mostrando carga, error y resultado",
    ],
    approval: ["Entregar el buscador con los estados de carga, error y sin resultados."],
  },
  "chatgpt-desde-cero": {
    entryProfile:
      "Personas que escriben, organizan o atienden en su trabajo o estudio y quieren usar un asistente de IA con cuidado.",
    outcomes: [
      "Pedir con contexto, objetivo, formato y límites",
      "Comprobar datos y fuentes antes de usarlos",
      "Decidir qué información no se debe compartir",
      "Guardar instrucciones que sirvan otra vez",
    ],
    approval: ["Mostrar qué verificaste y qué corregiste de las respuestas usadas en el proyecto."],
  },
  "automatizacion-sin-codigo": {
    entryProfile:
      "Personas que repiten tareas entre correos, formularios y hojas de cálculo y quieren que se hagan solas.",
    outcomes: [
      "Dibujar un proceso y encontrar qué parte conviene automatizar",
      "Construir un flujo con disparador, condiciones y acciones",
      "Probarlo con casos incompletos y repetidos",
      "Dejar avisos y documentación para cuando falle",
    ],
    approval: ["Demostrar el flujo con un caso correcto y uno con error."],
  },
  "excel-basico": {
    entryProfile:
      "Personas que llevan cuentas, inventarios o listas y quieren dejar de sumarlas a mano.",
    outcomes: [
      "Organizar datos en una tabla que se pueda filtrar",
      "Usar fórmulas y referencias sin copiar errores",
      "Resumir con funciones y tablas dinámicas",
      "Crear un gráfico que responda una pregunta",
    ],
    approval: ["Entregar un control cuyos totales cuadren al agregar datos nuevos."],
  },
  "visualizacion-de-datos": {
    entryProfile:
      "Personas que ya usan una hoja de cálculo y necesitan presentar cifras que otros entiendan.",
    outcomes: [
      "Escoger el gráfico según la pregunta",
      "Quitar lo que distrae y resaltar lo importante",
      "Reconocer y evitar gráficos engañosos",
      "Contar un hallazgo con contexto y límites",
    ],
    approval: [
      "Comprobar con otra persona que entiende la idea principal del tablero sin explicación.",
    ],
  },
  "sql-desde-cero": {
    entryProfile:
      "Personas que trabajan con datos en hojas de cálculo y quieren consultar una base de datos.",
    outcomes: [
      "Leer una tabla y elegir columnas y filas",
      "Filtrar, ordenar, contar y agrupar",
      "Relacionar dos tablas sin duplicar resultados",
      "Comprobar una consulta antes de confiar en su resultado",
    ],
    approval: ["Explicar qué pregunta responde cada consulta del informe y cómo la comprobaste."],
  },
  "marketing-digital-fundamentos": {
    entryProfile:
      "Personas con un negocio o proyecto pequeño que quieren promocionarlo con orden y sin gastar a ciegas.",
    outcomes: [
      "Describir a un público a partir de conversaciones reales",
      "Escribir una propuesta clara y un mensaje",
      "Escoger pocos canales y metas medibles",
      "Leer resultados y decidir el siguiente paso",
    ],
    approval: [
      "Sustentar el plan con información de al menos tres clientes o personas del público.",
    ],
  },
  "contenido-para-redes": {
    entryProfile:
      "Personas que manejan una cuenta propia, de un negocio o de un proyecto y publican sin un plan.",
    outcomes: [
      "Definir propósito, voz y pilares de una cuenta",
      "Organizar un calendario que puedas sostener",
      "Escribir, diseñar y grabar piezas claras",
      "Elegir métricas según el objetivo",
    ],
    approval: ["Entregar las doce piezas con sus permisos y licencias en orden."],
  },
  "ciberseguridad-desde-cero": {
    entryProfile:
      "Cualquier persona que use correo, banco o redes sociales y quiera evitar engaños y pérdidas.",
    outcomes: [
      "Crear contraseñas únicas y activar un segundo factor",
      "Reconocer mensajes, llamadas y páginas falsas",
      "Mantener equipos actualizados y con copias",
      "Saber qué hacer en la primera hora de un incidente",
    ],
    approval: ["Aplicar el plan en tus cuentas y mostrarlo sin revelar claves ni datos privados."],
  },
  "introduccion-ux-ui": {
    entryProfile:
      "Personas que quieren diseñar una aplicación o un sitio y no saben por dónde empezar.",
    outcomes: [
      "Entrevistar y convertir notas en un problema",
      "Dibujar flujos y pantallas antes de decorarlas",
      "Construir un prototipo que se pueda recorrer",
      "Probarlo con personas y corregirlo",
    ],
    approval: ["Mostrar al menos tres cambios que nacieron de la prueba con personas."],
  },
  "redes-fundamentos": {
    entryProfile:
      "Personas que quieren entender y arreglar los problemas de conexión de su casa o de una oficina pequeña.",
    outcomes: [
      "Explicar el recorrido de los datos entre equipos",
      "Reconocer IP, máscara, puerta de enlace, DNS y DHCP",
      "Configurar una red inalámbrica con seguridad",
      "Diagnosticar una falla paso a paso y documentarla",
    ],
    approval: ["Entregar el diagrama y la prueba de que la red funciona, sin publicar sus claves."],
  },
};
