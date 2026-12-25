/**
 * Estructura académica de NODOTECH.
 *
 * Carrera → etapas → módulos → unidades → clases.
 * Curso → módulos → unidades → clases.
 *
 * Cada clase tiene tres momentos: preparación (presentación previa), clase principal (video)
 * y práctica (actividad y evaluación). Los campos opcionales que todavía no tienen contenido
 * se dejan vacíos: la interfaz muestra «En preparación» y nunca rellena con texto genérico.
 */

export type PublishStatus = "borrador" | "en revisión" | "publicado" | "archivado";

/** Diagrama sencillo que el visor dibuja con la identidad del sitio. */
export type SlideDiagram =
  | { kind: "flujo"; steps: string[] }
  | { kind: "comparacion"; columns: { title: string; items: string[] }[] }
  | { kind: "tabla"; headers: string[]; rows: string[][] }
  | { kind: "barras"; items: { label: string; value: number }[]; unit?: string };

export type SlideLook = "portada" | "oscura" | "clara";

export type Slide = {
  id: string;
  title: string;
  /** Parte del título que se destaca en color. Sin este dato se elige la palabra más fuerte. */
  highlight?: string;
  /**
   * Aspecto: «portada» (oscura, con fotografía), «oscura» o «clara» (hoja blanca para explicar).
   * Sin este dato lo decide el visor según lo que trae la diapositiva.
   */
  look?: SlideLook;
  /** Fotografía de fondo de una portada: clave de src/data/material/fotos.ts. */
  photo?: string;
  /** Párrafos o viñetas de la diapositiva. */
  points?: string[];
  /** Imagen ilustrativa opcional (URL pública). */
  image?: string;
  /** Lo que muestra la imagen, para quien no puede verla. */
  imageAlt?: string;
  /** Fragmento de código opcional. */
  code?: { language: string; source: string };
  diagram?: SlideDiagram;
  /** Pie de la diapositiva: aclaración, error frecuente o dato clave. */
  note?: string;
};

export type Presentation = {
  title: string;
  /** Rótulo corto de la portada: «Bienvenida», «Módulo 3». Sin este dato dice «Clase». */
  tag?: string;
  objectives: string[];
  slides: Slide[];
  /** El propietario decide si el PDF se puede descargar. */
  pdfUrl?: string;
  pdfDownloadEnabled: boolean;
  /** Video grabado que acompaña la presentación (por ejemplo la clase 00 de bienvenida). */
  video?: ClassVideo;
};

export type VideoProvider = "youtube" | "vimeo" | "otro";

export type ClassVideo = {
  url: string;
  provider: VideoProvider;
  title: string;
  description?: string;
  durationMinutes?: number;
  posterUrl?: string;
  status: PublishStatus;
  /**
   * Fecha de estreno (AAAA-MM-DD). Desde ese día el video se habilita a la hora del turno de cada
   * estudiante (Mañana, Tarde, Noche o Fines de semana). Sin fecha, se ve apenas se publica.
   */
  releaseDate?: string;
};

export type Question =
  | { id: string; kind: "opcion-multiple"; prompt: string; options: string[]; correctIndex: number; points: number; feedback?: string }
  | { id: string; kind: "verdadero-falso"; prompt: string; correct: boolean; points: number; feedback?: string }
  | { id: string; kind: "abierta"; prompt: string; points: number; rubric?: string };

export type Evaluation = {
  title: string;
  questions: Question[];
  attemptsAllowed: number;
  /** Calificación mínima en la escala de NODOTECH (0,0 a 5,0). */
  passingGrade: number;
};

export type Activity = {
  title: string;
  instructions: string;
  kind: "ejercicio" | "entrega" | "proyecto";
  objective?: string;
  durationMinutes?: number;
  /** Lo que se necesita para hacerla. */
  resources?: string[];
  /** Criterios con los que se evalúa. */
  criteria?: string[];
  /** Qué se entrega y en qué formato. */
  deliverable?: string;
  /** Orientación que recibe el estudiante al terminar. */
  feedback?: string;
};

/** Parte del guion docente: lo que dice el avatar y lo que se ve mientras lo dice. */
export type ScriptPart = {
  section: "apertura" | "explicacion" | "demostracion" | "ejemplo" | "resumen";
  text: string;
  screen?: string;
};

export type CommonMistake = { mistake: string; fix: string };

/**
 * Pregunta del repaso previo a la clase siguiente. Con opciones se corrige sola; sin opciones es
 * abierta y `expected` guía la respuesta.
 */
export type ReviewQuestion = {
  id: string;
  prompt: string;
  expected: string;
  options?: string[];
  /** Posición de la opción correcta. */
  answer?: number;
};

export type ReviewMode = "sin-ia" | "con-ia" | "practica";

export type Resource = { title: string; url: string; kind: "pdf" | "imagen" | "documento" | "enlace" };

/** Término clave de la clase con su definición. */
export type Concept = { term: string; definition: string };

export type CurriculumClass = {
  id: string;
  title: string;
  /** Temas que el visitante ve en la ficha pública. */
  topics: string[];
  /**
   * De dónde sale el material cuando varias carreras y cursos comparten la clase:
   * «archivo#Título». Se resuelve al cargar y no se guarda en el temario editado.
   */
  contentRef?: string;
  objectives?: string[];
  description?: string;
  /** Duración estimada en minutos. */
  durationMinutes?: number;
  concepts?: Concept[];
  /** Contenido teórico de la clase. Admite «## subtítulo», viñetas con «- » y `código`. */
  theory?: string;
  status: PublishStatus;
  presentation?: Presentation;
  video?: ClassVideo;
  example?: string;
  /** Lenguaje del ejemplo. Sin lenguaje, el ejemplo se muestra como texto. */
  exampleLanguage?: string;
  activity?: Activity;
  evaluation?: Evaluation;
  /** Guion para grabar el video. Solo se muestra en el panel. */
  script?: ScriptPart[];
  commonMistakes?: CommonMistake[];
  goodPractices?: string[];
  /** Preguntas sobre esta clase que se responden antes de empezar la siguiente. */
  review?: ReviewQuestion[];
  reviewMode?: ReviewMode;
  resources?: Resource[];
};

export type CurriculumUnit = { id: string; title: string; description?: string; classes: CurriculumClass[] };

export type CurriculumModule = {
  id: string;
  title: string;
  description?: string;
  /** Curso de la etapa al que pertenece el módulo (id de `CurriculumStage.courses`). */
  course?: string;
  units: CurriculumUnit[];
  /** Presentación que abre el módulo. */
  presentation?: Presentation;
  /** Guía de actividades: práctica por cuenta propia que prepara el proyecto final. */
  guide?: Activity;
  /** Parcial. Solo en el módulo que cierra una etapa o el curso. */
  exam?: Evaluation;
};

/**
 * Preentrega: avance del proyecto final que se entrega y recibe corrección. La fecha límite de cada
 * grupo se configura en el panel; `suggestedDays` son los días sugeridos desde el inicio.
 */
export type Milestone = {
  id: string;
  /** Módulo después del cual se entrega. */
  moduleId: string;
  title: string;
  objective: string;
  instructions: string;
  resources?: string[];
  deliverable: string;
  criteria: string[];
  /** Orientación que recibe el estudiante al corregir. */
  feedback: string;
  suggestedDays?: number;
};

export type FinalProject = {
  title: string;
  steps: string[];
  /** Situación de partida y lo que se construye. */
  brief?: string;
  /** Lo que el proyecto debe tener para aprobarse. */
  requirements?: string[];
  deliverables?: string[];
  criteria?: string[];
};

/** Curso dentro de una etapa de carrera: Carrera → etapas → cursos → módulos → unidades → clases. */
export type StageCourse = {
  id: string;
  title: string;
  description?: string;
  /** Curso del catálogo al que corresponde, si es el mismo. */
  courseSlug?: string;
};

export type CurriculumStage = {
  id: string;
  title: string;
  description?: string;
  /** Cursos de la etapa. Los módulos se agrupan por `CurriculumModule.course`. */
  courses?: StageCourse[];
  modules: CurriculumModule[];
};

/** Módulos de una etapa agrupados por curso. Los que no tienen curso van en un grupo sin curso al final. */
export function groupModulesByCourse(stage: CurriculumStage) {
  const courses = stage.courses ?? [];
  const groups = courses.map((course) => ({ course, modules: stage.modules.filter((m) => m.course === course.id) }));
  const loose = stage.modules.filter((m) => !m.course || !courses.some((c) => c.id === m.course));
  return loose.length || !groups.length ? [...groups, { course: undefined, modules: loose }] : groups;
}

export type ProgramCurriculum = {
  programSlug: string;
  /** Duración propuesta por los propietarios. */
  proposedDuration: string;
  /** Los temarios son una propuesta inicial, editable desde el panel. */
  status: PublishStatus;
  stages: CurriculumStage[];
  finalProject: FinalProject;
  /** Presentación de bienvenida a NODOTECH y a la carrera o el curso. */
  welcome?: Presentation;
  /** Presentación de introducción: qué se aprende, cómo se recorre y qué se construye. */
  intro?: Presentation;
  /** Preentregas del proyecto final, en orden. */
  milestones?: Milestone[];
};

/** Cuenta clases de un temario de carrera. */
export function countCurriculumClasses(curriculum: ProgramCurriculum) {
  return curriculum.stages.reduce(
    (total, stage) => total + stage.modules.reduce((m, mod) => m + mod.units.reduce((u, unit) => u + unit.classes.length, 0), 0),
    0,
  );
}

export function countCurriculumModules(curriculum: ProgramCurriculum) {
  return curriculum.stages.reduce((total, stage) => total + stage.modules.length, 0);
}
