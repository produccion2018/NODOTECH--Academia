import type { Question, SlideDiagram } from "@/data/curriculum-types";
import type { photos } from "./fotos";

export { opcion, vf } from "@/data/classes/define";

export type PhotoKey = keyof typeof photos;
type QuestionSpec = (id: string) => Question;

/** Diapositiva propia: viñetas o diagrama, con un pie opcional. */
export type Idea = [title: string, content: string[] | SlideDiagram, note?: string];

/** Guía de actividades de un módulo: práctica por cuenta propia que prepara el proyecto final. */
export type GuideSpec = {
  title: string;
  objective: string;
  minutes: number;
  needs?: string[];
  steps: string[];
  deliverable: string;
  criteria: string[];
  /** Orientación al corregir: qué revisar si algo no salió. */
  feedback: string;
};

export type ModuleSpec = {
  photo: PhotoKey;
  /** Bajada de la portada. */
  lead: string;
  why: [title: string, text: string];
  ideas: Idea[];
  /** Lo que conviene tener claro antes de empezar. */
  before: string[];
  /** Qué parte del proyecto final sale de este módulo. */
  project: string;
  /** Preguntas para comprobar por cuenta propia. */
  check: string[];
  guide: GuideSpec;
};

export type MilestoneSpec = {
  /** Módulo después del cual se entrega: «m4», «modulo-2». */
  after: string;
  title: string;
  objective: string;
  steps: string[];
  deliverable: string;
  criteria: string[];
  feedback: string;
  days: number;
};

export type ProgramMaterial = {
  welcome: {
    photo: PhotoKey;
    hello: string;
    hook: [title: string, text: string];
    /** Qué hacer en la primera semana, en orden. */
    firstWeek: string[];
    /** Cuándo ayuda la IA y cuándo no en esta carrera o curso. */
    ai: string;
    doubts: [question: string, answer: string][];
    closing: string;
  };
  intro: {
    photo: PhotoKey;
    lead: string;
    ideas: Idea[];
    tools: [tool: string, use: string][];
    closing: string;
  };
  project: {
    brief: string;
    requirements: string[];
    deliverables: string[];
    criteria: string[];
  };
  milestones: MilestoneSpec[];
  /** Por módulo: «m1», «modulo-1». */
  modules: Record<string, ModuleSpec>;
  /** Parciales, por el módulo que cierran. */
  exams: Record<string, { title: string; questions: QuestionSpec[] }>;
};

export const material = (spec: ProgramMaterial) => spec;
