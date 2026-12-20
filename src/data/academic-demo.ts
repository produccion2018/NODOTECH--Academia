/**
 * Datos ficticios de demostración para los portales institucional, estudiante y docente.
 * Los programas, cursos, módulos y clases provienen de `catalog.ts`; aquí solo se representan
 * personas, inscripciones, entregas y resultados de ejemplo. Se reemplazarán por datos reales
 * cuando se conecte el backend en la siguiente etapa.
 */
import { courses, getCourse, getProgram, type Course, type Lesson } from "./catalog";
import { virtualTeachers } from "./people";

/** Fecha de referencia fija para que el renderizado del servidor y del navegador coincidan. */
export const DEMO_TODAY = "2026-12-15";

/* ------------------------------------------------------------------ */
/* Docentes                                                            */
/* ------------------------------------------------------------------ */

export type Teacher = {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  email: string;
  status: "activo" | "sin asignación";
  courseSlugs: string[];
  /** Integrante del equipo que graba con este avatar y responde por sus cursos. */
  adminId?: string;
};

const categoryTeacher: Record<string, string> = {
  "Programación frontend": "mauro",
  "Programación backend": "mauro",
  "Inteligencia artificial": "daniel",
  "Datos y productividad": "santiago",
  "Marketing y contenidos": "camila",
  "Seguridad y redes": "gabriel",
  "Diseño digital": "sofia",
};

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
}

/** Responsable de cada avatar dentro del equipo administrativo. */
const avatarOwner: Record<string, string> = {
  mauro: "mauro-pinto",
  daniel: "mauro-pinto",
  camila: "laura-cano",
  sofia: "laura-cano",
  santiago: "hugo-cubillos",
  gabriel: "hugo-cubillos",
};

export const teachers: Teacher[] = virtualTeachers.map((teacher) => {
  const id = slugify(teacher.name);
  const courseSlugs = courses
    .filter((course) => categoryTeacher[course.category] === id)
    .map((course) => course.slug);
  return {
    id,
    name: teacher.name,
    initials: teacher.initials,
    specialty: teacher.specialty,
    email: `${id}@docentes.nodotech.demo`,
    status: courseSlugs.length ? "activo" : "sin asignación",
    courseSlugs,
    ...(avatarOwner[id] ? { adminId: avatarOwner[id] } : {}),
  };
});

export function getTeacher(id: string) {
  return teachers.find((teacher) => teacher.id === id);
}

export function getCourseTeacher(courseSlug: string) {
  return teachers.find((teacher) => teacher.courseSlugs.includes(courseSlug));
}

/** Docente que inicia sesión en la vista de demostración del portal docente. */
export const demoTeacherId = "mauro";

/* ------------------------------------------------------------------ */
/* Estudiantes                                                         */
/* ------------------------------------------------------------------ */

export type CourseEnrollment = {
  courseSlug: string;
  completedLessons: number;
  status: "en curso" | "finalizado" | "por iniciar";
  startedAt: string;
};

export type Student = {
  id: string;
  name: string;
  email: string;
  phone: string;
  documentType: "CC" | "TI" | "CE";
  documentNumber: string;
  /** Lugar de expedición del documento, tal como figura en la cédula. */
  documentIssuePlace: string;
  birthDate: string;
  neighborhood: string;
  municipality: string;
  department: string;
  status: "activo" | "pendiente de activación" | "inactivo";
  documentation: "completa" | "en revisión" | "pendiente";
  joinedAt: string;
  programSlug?: string;
  enrollments: CourseEnrollment[];
};

function student(
  id: string,
  name: string,
  data: Omit<Student, "id" | "name" | "email" | "municipality" | "department">,
): Student {
  const [first = "", last = ""] = name.toLowerCase().split(" ");
  return {
    id,
    name,
    email: `${slugify(first)}.${slugify(last)}@correo.demo`,
    municipality: "Cartagena de Indias",
    department: "Bolívar",
    ...data,
  };
}

export const students: Student[] = [
  student("est-001", "Laura Martínez", {
    phone: "300 000 0101",
    documentType: "CC",
    documentNumber: "1.047.000.101",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "2001-04-12",
    neighborhood: "Manga",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-02",
    programSlug: "desarrollo-full-stack",
    enrollments: [
      {
        courseSlug: "chatgpt-claude-gemini",
        completedLessons: 6,
        status: "finalizado",
        startedAt: "2026-09-08",
      },
      {
        courseSlug: "html-css-bootstrap",
        completedLessons: 4,
        status: "en curso",
        startedAt: "2026-10-06",
      },
    ],
  }),
  student("est-002", "Andrés Herrera", {
    phone: "300 000 0102",
    documentType: "CC",
    documentNumber: "1.047.000.102",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "1998-08-30",
    neighborhood: "El Bosque",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-04",
    programSlug: "desarrollo-full-stack",
    enrollments: [
      {
        courseSlug: "html-css-bootstrap",
        completedLessons: 6,
        status: "finalizado",
        startedAt: "2026-09-15",
      },
      {
        courseSlug: "javascript-typescript",
        completedLessons: 3,
        status: "en curso",
        startedAt: "2026-11-17",
      },
    ],
  }),
  student("est-003", "Mariana Pérez", {
    phone: "300 000 0103",
    documentType: "CC",
    documentNumber: "1.047.000.103",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "2003-01-19",
    neighborhood: "Crespo",
    status: "activo",
    documentation: "en revisión",
    joinedAt: "2026-10-01",
    enrollments: [
      {
        courseSlug: "excel-power-bi",
        completedLessons: 5,
        status: "en curso",
        startedAt: "2026-10-13",
      },
    ],
  }),
  student("est-004", "Julián Castro", {
    phone: "300 000 0104",
    documentType: "TI",
    documentNumber: "1.043.000.104",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "2008-06-02",
    neighborhood: "Olaya Herrera",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-10-03",
    enrollments: [
      {
        courseSlug: "html-css-bootstrap",
        completedLessons: 2,
        status: "en curso",
        startedAt: "2026-10-06",
      },
    ],
  }),
  student("est-005", "Valeria Gómez", {
    phone: "300 000 0105",
    documentType: "CC",
    documentNumber: "1.047.000.105",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "1995-11-21",
    neighborhood: "Bocagrande",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-10",
    programSlug: "marketing-digital-community-management",
    enrollments: [
      {
        courseSlug: "seo-marketing-digital",
        completedLessons: 5,
        status: "en curso",
        startedAt: "2026-09-21",
      },
    ],
  }),
  student("est-006", "Camilo Ruiz", {
    phone: "300 000 0106",
    documentType: "CC",
    documentNumber: "1.047.000.106",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "2000-02-14",
    neighborhood: "Torices",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-15",
    enrollments: [
      {
        courseSlug: "mysql-sql",
        completedLessons: 6,
        status: "finalizado",
        startedAt: "2026-09-22",
      },
      {
        courseSlug: "javascript-typescript",
        completedLessons: 2,
        status: "en curso",
        startedAt: "2026-11-17",
      },
    ],
  }),
  student("est-007", "Daniela Ortiz", {
    phone: "300 000 0107",
    documentType: "CC",
    documentNumber: "1.047.000.107",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "1999-07-07",
    neighborhood: "San Fernando",
    status: "activo",
    documentation: "pendiente",
    joinedAt: "2026-11-02",
    programSlug: "redes-infraestructura-ciberseguridad",
    enrollments: [
      {
        courseSlug: "fundamentos-ciberseguridad",
        completedLessons: 3,
        status: "en curso",
        startedAt: "2026-11-09",
      },
    ],
  }),
  student("est-008", "Sebastián Morales", {
    phone: "300 000 0108",
    documentType: "CC",
    documentNumber: "1.047.000.108",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "1997-03-25",
    neighborhood: "Pie de la Popa",
    status: "inactivo",
    documentation: "completa",
    joinedAt: "2026-08-20",
    enrollments: [
      {
        courseSlug: "react-frontend",
        completedLessons: 2,
        status: "en curso",
        startedAt: "2026-09-01",
      },
    ],
  }),
  student("est-009", "Paula Rodríguez", {
    phone: "300 000 0109",
    documentType: "CC",
    documentNumber: "1.047.000.109",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "2002-12-01",
    neighborhood: "Pasacaballos",
    status: "pendiente de activación",
    documentation: "completa",
    joinedAt: "2026-12-10",
    programSlug: "ux-ui-experiencia-digital",
    enrollments: [
      {
        courseSlug: "diseno-ux-ui",
        completedLessons: 0,
        status: "por iniciar",
        startedAt: "2027-01-12",
      },
    ],
  }),
  student("est-010", "Kevin Salgado", {
    phone: "300 000 0110",
    documentType: "CC",
    documentNumber: "1.047.000.110",
    documentIssuePlace: "Cartagena de Indias",
    birthDate: "1996-05-18",
    neighborhood: "Nelson Mandela",
    status: "pendiente de activación",
    documentation: "en revisión",
    joinedAt: "2026-12-12",
    enrollments: [
      {
        courseSlug: "automatizaciones-n8n-make",
        completedLessons: 0,
        status: "por iniciar",
        startedAt: "2027-01-12",
      },
    ],
  }),
];

/** Estudiante que inicia sesión en la vista de demostración del portal del estudiante. */
export const demoStudentId = "est-001";

export function getStudent(id: string) {
  return students.find((item) => item.id === id);
}

export function getStudentsForCourse(courseSlug: string) {
  return students.filter((item) =>
    item.enrollments.some((enrollment) => enrollment.courseSlug === courseSlug),
  );
}

/* ------------------------------------------------------------------ */
/* Progreso                                                            */
/* ------------------------------------------------------------------ */

export function flattenLessons(course: Course) {
  return course.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({ lesson, module, moduleIndex, lessonIndex })),
  );
}

export function enrollmentProgress(enrollment: CourseEnrollment) {
  const course = getCourse(enrollment.courseSlug);
  if (!course) return 0;
  const total = flattenLessons(course).length;
  return total ? Math.round((enrollment.completedLessons / total) * 100) : 0;
}

export function completedLessonIds(enrollment: CourseEnrollment) {
  const course = getCourse(enrollment.courseSlug);
  if (!course) return new Set<string>();
  return new Set(
    flattenLessons(course)
      .slice(0, enrollment.completedLessons)
      .map(({ lesson }) => lesson.id),
  );
}

export function nextLesson(enrollment: CourseEnrollment): Lesson | undefined {
  const course = getCourse(enrollment.courseSlug);
  if (!course) return undefined;
  return flattenLessons(course)[enrollment.completedLessons]?.lesson;
}

export function moduleProgress(course: Course, completed: Set<string>) {
  return course.modules.map((module) => {
    const done = module.lessons.filter((lesson) => completed.has(lesson.id)).length;
    return {
      module,
      done,
      total: module.lessons.length,
      percent: Math.round((done / module.lessons.length) * 100),
    };
  });
}

export function studentAverageProgress(item: Student) {
  if (!item.enrollments.length) return 0;
  return Math.round(
    item.enrollments.reduce((sum, enrollment) => sum + enrollmentProgress(enrollment), 0) /
      item.enrollments.length,
  );
}

/* ------------------------------------------------------------------ */
/* Clases grabadas (asincrónicas)                                      */
/* ------------------------------------------------------------------ */

/**
 * Las clases son asincrónicas: cada una es un video grabado por el avatar del docente
 * que se publica en una fecha. Antes de esa fecha la clase figura como “próxima”.
 */
export type ClassRelease = { id: string; courseSlug: string; lessonId: string; date: string };

export const classReleases: ClassRelease[] = [
  { id: "pub-01", courseSlug: "html-css-bootstrap", lessonId: "clase-2-2", date: "2026-12-10" },
  { id: "pub-02", courseSlug: "html-css-bootstrap", lessonId: "clase-2-3", date: "2026-12-17" },
  { id: "pub-03", courseSlug: "javascript-typescript", lessonId: "clase-1-3", date: "2026-12-09" },
  { id: "pub-04", courseSlug: "javascript-typescript", lessonId: "clase-2-1", date: "2026-12-16" },
  { id: "pub-05", courseSlug: "javascript-typescript", lessonId: "clase-2-2", date: "2026-12-23" },
  { id: "pub-06", courseSlug: "excel-power-bi", lessonId: "clase-2-3", date: "2026-12-18" },
  {
    id: "pub-07",
    courseSlug: "seo-marketing-digital",
    lessonId: "clase-2-3",
    date: "2026-12-16",
  },
  {
    id: "pub-08",
    courseSlug: "fundamentos-ciberseguridad",
    lessonId: "clase-2-2",
    date: "2026-12-17",
  },
  { id: "pub-09", courseSlug: "react-frontend", lessonId: "clase-1-3", date: "2026-12-11" },
  { id: "pub-10", courseSlug: "diseno-ux-ui", lessonId: "clase-1-1", date: "2027-01-12" },
];

export function isReleased(release: ClassRelease) {
  return release.date <= DEMO_TODAY;
}

export function upcomingReleases(courseSlugs: string[]) {
  return classReleases
    .filter((release) => courseSlugs.includes(release.courseSlug) && !isReleased(release))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function recentReleases(courseSlugs: string[]) {
  return classReleases
    .filter((release) => courseSlugs.includes(release.courseSlug) && isReleased(release))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function releaseFor(courseSlug: string, lessonId: string) {
  return classReleases.find(
    (release) => release.courseSlug === courseSlug && release.lessonId === lessonId,
  );
}

export function findLesson(courseSlug: string, lessonId: string) {
  const course = getCourse(courseSlug);
  if (!course) return undefined;
  return flattenLessons(course).find(({ lesson }) => lesson.id === lessonId);
}

/* ------------------------------------------------------------------ */
/* Actividades, evaluaciones y proyectos                               */
/* ------------------------------------------------------------------ */

export type AssessmentKind = "actividad" | "evaluación" | "proyecto";

export type Assessment = {
  id: string;
  courseSlug: string;
  kind: AssessmentKind;
  title: string;
  moduleId: string;
  lessonId?: string;
  dueDate: string;
  weight: number;
};

/**
 * Cada clase del catálogo ya tiene una actividad práctica. A partir de ellas se definen:
 * una actividad por clase, una evaluación por módulo y un proyecto integrador con la última clase.
 */
export function assessmentsForCourse(course: Course): Assessment[] {
  const flat = flattenLessons(course);
  const base =
    course.slug === "chatgpt-claude-gemini"
      ? "2026-09-15"
      : course.slug.startsWith("javascript")
        ? "2026-11-24"
        : "2026-10-13";
  const day = (offset: number) => {
    const date = new Date(`${base}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  };
  const items: Assessment[] = flat.map(({ lesson, module }, index) => ({
    id: `${course.slug}--act-${lesson.id}`,
    courseSlug: course.slug,
    kind: "actividad",
    title: lesson.title,
    moduleId: module.id,
    lessonId: lesson.id,
    dueDate: day(index * 7 + 6),
    weight: 5,
  }));
  course.modules.forEach((module, moduleIndex) => {
    items.push({
      id: `${course.slug}--eval-${module.id}`,
      courseSlug: course.slug,
      kind: "evaluación",
      title: `Evaluación del módulo ${moduleIndex + 1}: ${module.title}`,
      moduleId: module.id,
      dueDate: day((moduleIndex + 1) * module.lessons.length * 7),
      weight: 20,
    });
  });
  const last = flat.at(-1);
  if (last) {
    items.push({
      id: `${course.slug}--proyecto`,
      courseSlug: course.slug,
      kind: "proyecto",
      title: `Proyecto integrador: ${last.lesson.title}`,
      moduleId: last.module.id,
      lessonId: last.lesson.id,
      dueDate: day(flat.length * 7 + 7),
      weight: 30,
    });
  }
  return items;
}

export function getAssessment(id: string) {
  const courseSlug = id.split("--")[0] ?? "";
  const course = getCourse(courseSlug);
  return course ? assessmentsForCourse(course).find((item) => item.id === id) : undefined;
}

export type SubmissionStatus =
  "pendiente" | "entregada" | "en revisión" | "aprobada" | "requiere cambios";

export type Submission = {
  id: string;
  assessmentId: string;
  studentId: string;
  status: SubmissionStatus;
  submittedAt?: string;
  link?: string;
  comment?: string;
  grade?: number;
  feedback?: string;
  reviewedBy?: string;
};

/** Escala de calificación de 0.0 a 5.0. Se aprueba desde 3.0. */
export const PASSING_GRADE = 3;

const reviewNotes = [
  "Buen trabajo. La estructura es clara y justificaste tus decisiones. Revisa la ortografía de los títulos.",
  "Cumple con lo solicitado. Te sugiero agregar un ejemplo adicional para mostrar el caso límite.",
  "Muy completo. Se nota práctica constante; mantén ese nivel de documentación.",
  "Falta explicar por qué elegiste esta solución. Ajusta y vuelve a entregar.",
];

function buildSubmissions(): Submission[] {
  const list: Submission[] = [];
  students.forEach((item, studentIndex) => {
    item.enrollments.forEach((enrollment) => {
      const course = getCourse(enrollment.courseSlug);
      if (!course) return;
      const flat = flattenLessons(course);
      assessmentsForCourse(course).forEach((assessment, index) => {
        const lessonPosition = assessment.lessonId
          ? flat.findIndex(({ lesson }) => lesson.id === assessment.lessonId)
          : -1;
        const modulePosition = course.modules.findIndex(
          (module) => module.id === assessment.moduleId,
        );
        const moduleEnd = course.modules
          .slice(0, modulePosition + 1)
          .reduce((sum, module) => sum + module.lessons.length, 0);
        const unlocked =
          assessment.kind === "actividad"
            ? lessonPosition < enrollment.completedLessons
            : assessment.kind === "evaluación"
              ? enrollment.completedLessons >= moduleEnd
              : enrollment.status === "finalizado";
        const seed = (studentIndex * 7 + index * 3) % 10;
        const id = `sub-${item.id}-${assessment.id}`;
        if (!unlocked) {
          const current =
            assessment.kind === "actividad" && lessonPosition === enrollment.completedLessons;
          if (current && enrollment.status === "en curso") {
            const delivered = seed % 2 === 0;
            list.push(
              delivered
                ? {
                    id,
                    assessmentId: assessment.id,
                    studentId: item.id,
                    status: "entregada",
                    submittedAt: "2026-12-14",
                    link: "https://github.com/estudiante/entrega",
                    comment:
                      "Adjunto el enlace con mi solución y una nota sobre lo que me costó resolver.",
                  }
                : { id, assessmentId: assessment.id, studentId: item.id, status: "pendiente" },
            );
          }
          return;
        }
        if (seed === 3 && assessment.kind !== "proyecto" && enrollment.status !== "finalizado") {
          list.push({
            id,
            assessmentId: assessment.id,
            studentId: item.id,
            status: "requiere cambios",
            submittedAt: "2026-12-01",
            link: "https://github.com/estudiante/entrega",
            grade: 2.6,
            feedback: reviewNotes[3] ?? "",
            reviewedBy: getCourseTeacher(course.slug)?.name ?? "",
          });
          return;
        }
        if ((seed === 5 || seed === 8) && enrollment.status !== "finalizado") {
          list.push({
            id,
            assessmentId: assessment.id,
            studentId: item.id,
            status: "en revisión",
            submittedAt: "2026-12-12",
            link: "https://github.com/estudiante/entrega",
            comment: "Entrega lista para revisión.",
          });
          return;
        }
        const grade = Math.round((3.4 + ((seed * 13) % 16) / 10) * 10) / 10;
        list.push({
          id,
          assessmentId: assessment.id,
          studentId: item.id,
          status: "aprobada",
          submittedAt: "2026-11-20",
          link: "https://github.com/estudiante/entrega",
          grade: Math.min(grade, 5),
          feedback: reviewNotes[seed % 3] ?? "",
          reviewedBy: getCourseTeacher(course.slug)?.name ?? "",
        });
      });
    });
  });
  return list;
}

export const submissions: Submission[] = buildSubmissions();

export function getSubmission(id: string) {
  return submissions.find((item) => item.id === id);
}

export function submissionsForStudent(studentId: string, courseSlug?: string) {
  return submissions.filter(
    (item) =>
      item.studentId === studentId &&
      (!courseSlug || item.assessmentId.startsWith(`${courseSlug}--`)),
  );
}

export function submissionsForCourses(courseSlugs: string[]) {
  return submissions.filter((item) =>
    courseSlugs.some((slug) => item.assessmentId.startsWith(`${slug}--`)),
  );
}

export function averageGrade(list: Submission[]) {
  const graded = list.filter((item) => typeof item.grade === "number");
  if (!graded.length) return undefined;
  return (
    Math.round((graded.reduce((sum, item) => sum + (item.grade ?? 0), 0) / graded.length) * 10) / 10
  );
}

/* ------------------------------------------------------------------ */
/* Inscripciones y accesos                                             */
/* ------------------------------------------------------------------ */

export type ApplicationStatus =
  "nueva" | "pendiente" | "aprobada" | "rechazada" | "requiere documentación";

export type Application = {
  id: string;
  name: string;
  email: string;
  phone: string;
  documentType: "CC" | "TI" | "CE";
  documentNumber: string;
  documentIssuePlace: string;
  neighborhood: string;
  itemType: "program" | "course";
  itemSlug: string;
  knowledgeLevel: "Ninguno" | "Básico" | "Intermedio";
  availability: "Mañana" | "Tarde" | "Noche" | "Fines de semana";
  motivation: string;
  residenceDocument: boolean;
  status: ApplicationStatus;
  createdAt: string;
  decisionReason?: string;
};

export const applications: Application[] = [
  {
    id: "SOL-1044",
    name: "Felipe Arango",
    email: "felipe.arango@correo.demo",
    phone: "300 000 0208",
    documentType: "CC",
    documentNumber: "1.020.000.208",
    documentIssuePlace: "Bogotá D. C.",
    neighborhood: "Bocagrande",
    itemType: "course",
    itemSlug: "mysql-sql",
    knowledgeLevel: "Básico",
    availability: "Noche",
    motivation: "Me mudé hace poco y quiero aprender consultas para mi trabajo.",
    residenceDocument: false,
    status: "nueva",
    createdAt: "2026-12-15",
  },
  {
    id: "SOL-1043",
    name: "Andrés Herrera",
    email: "andres.herrera@correo.demo",
    phone: "300 000 0102",
    documentType: "CC",
    documentNumber: "1.047.000.102",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "El Bosque",
    itemType: "course",
    itemSlug: "excel-power-bi",
    knowledgeLevel: "Básico",
    availability: "Noche",
    motivation: "Quiero complementar lo que estoy aprendiendo.",
    residenceDocument: true,
    status: "nueva",
    createdAt: "2026-12-15",
  },
  {
    id: "SOL-1042",
    name: "Natalia Ramos",
    email: "natalia.ramos@correo.demo",
    phone: "300 000 0201",
    documentType: "CC",
    documentNumber: "1.047.000.201",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "Getsemaní",
    itemType: "program",
    itemSlug: "desarrollo-full-stack",
    knowledgeLevel: "Básico",
    availability: "Noche",
    motivation: "Quiero cambiar de área laboral y crear aplicaciones para negocios del barrio.",
    residenceDocument: true,
    status: "nueva",
    createdAt: "2026-12-14",
  },
  {
    id: "SOL-1041",
    name: "Jorge Villalba",
    email: "jorge.villalba@correo.demo",
    phone: "300 000 0202",
    documentType: "CC",
    documentNumber: "1.047.000.202",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "La Boquilla",
    itemType: "course",
    itemSlug: "excel-power-bi",
    knowledgeLevel: "Ninguno",
    availability: "Tarde",
    motivation: "Necesito organizar el inventario de mi tienda.",
    residenceDocument: true,
    status: "nueva",
    createdAt: "2026-12-14",
  },
  {
    id: "SOL-1040",
    name: "Isabela Torres",
    email: "isabela.torres@correo.demo",
    phone: "300 000 0203",
    documentType: "TI",
    documentNumber: "1.043.000.203",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "Chiquinquirá",
    itemType: "course",
    itemSlug: "diseno-ux-ui",
    knowledgeLevel: "Ninguno",
    availability: "Fines de semana",
    motivation: "Me interesa el diseño de aplicaciones.",
    residenceDocument: false,
    status: "requiere documentación",
    createdAt: "2026-12-12",
    decisionReason: "Falta el certificado de residencia en Cartagena.",
  },
  {
    id: "SOL-1039",
    name: "Kevin Salgado",
    email: "kevin.salgado@correo.demo",
    phone: "300 000 0110",
    documentType: "CE",
    documentNumber: "E-000110",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "Nelson Mandela",
    itemType: "course",
    itemSlug: "automatizaciones-n8n-make",
    knowledgeLevel: "Básico",
    availability: "Noche",
    motivation: "Automatizar reportes en mi trabajo.",
    residenceDocument: true,
    status: "aprobada",
    createdAt: "2026-12-11",
    decisionReason: "Cumple los requisitos de residencia.",
  },
  {
    id: "SOL-1038",
    name: "Paula Rodríguez",
    email: "paula.rodriguez@correo.demo",
    phone: "300 000 0109",
    documentType: "CC",
    documentNumber: "1.047.000.109",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "Turbaco",
    itemType: "program",
    itemSlug: "ux-ui-experiencia-digital",
    knowledgeLevel: "Básico",
    availability: "Mañana",
    motivation: "Busco formalizar mis conocimientos de diseño.",
    residenceDocument: true,
    status: "aprobada",
    createdAt: "2026-12-09",
    decisionReason: "Cumple los requisitos.",
  },
  {
    id: "SOL-1037",
    name: "Luis Fernando Díaz",
    email: "luis.diaz@correo.demo",
    phone: "300 000 0205",
    documentType: "CC",
    documentNumber: "1.047.000.205",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "Bazurto",
    itemType: "program",
    itemSlug: "marketing-digital-community-management",
    knowledgeLevel: "Intermedio",
    availability: "Noche",
    motivation: "Quiero mejorar la comunicación de mi emprendimiento.",
    residenceDocument: true,
    status: "pendiente",
    createdAt: "2026-12-08",
  },
  {
    id: "SOL-1036",
    name: "Ana Sofía Mejía",
    email: "ana.mejia@correo.demo",
    phone: "300 000 0206",
    documentType: "CC",
    documentNumber: "1.047.000.206",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "Barrio Chino",
    itemType: "course",
    itemSlug: "chatgpt-claude-gemini",
    knowledgeLevel: "Ninguno",
    availability: "Tarde",
    motivation: "Aprender a usar la IA para estudiar.",
    residenceDocument: true,
    status: "pendiente",
    createdAt: "2026-12-06",
  },
  {
    id: "SOL-1035",
    name: "Ricardo Peña",
    email: "ricardo.pena@correo.demo",
    phone: "300 000 0207",
    documentType: "CC",
    documentNumber: "80.000.207",
    documentIssuePlace: "Barranquilla",
    neighborhood: "Barranquilla",
    itemType: "program",
    itemSlug: "redes-infraestructura-ciberseguridad",
    knowledgeLevel: "Intermedio",
    availability: "Noche",
    motivation: "Especializarme en seguridad.",
    residenceDocument: false,
    status: "rechazada",
    createdAt: "2026-12-03",
    decisionReason: "La residencia declarada está fuera de Cartagena de Indias.",
  },
  {
    id: "SOL-1034",
    name: "Daniela Ortiz",
    email: "daniela.ortiz@correo.demo",
    phone: "300 000 0107",
    documentType: "CC",
    documentNumber: "1.047.000.107",
    documentIssuePlace: "Cartagena de Indias",
    neighborhood: "San Fernando",
    itemType: "program",
    itemSlug: "redes-infraestructura-ciberseguridad",
    knowledgeLevel: "Básico",
    availability: "Noche",
    motivation: "Proteger los equipos de mi familia y trabajar en el área.",
    residenceDocument: true,
    status: "aprobada",
    createdAt: "2026-11-01",
    decisionReason: "Cumple los requisitos.",
  },
];

export function getApplication(id: string) {
  return applications.find((item) => item.id === id);
}

export function applicationItemTitle(item: Pick<Application, "itemType" | "itemSlug">) {
  return item.itemType === "program"
    ? (getProgram(item.itemSlug)?.title ?? item.itemSlug)
    : (getCourse(item.itemSlug)?.title ?? item.itemSlug);
}

export type InvitationStatus = "enviada" | "aceptada" | "vencida";

export type Invitation = {
  id: string;
  name: string;
  email: string;
  courseSlug: string;
  status: InvitationStatus;
  sentAt: string;
  expiresAt: string;
  studentId?: string;
};

export const invitations: Invitation[] = [
  {
    id: "INV-310",
    name: "Paula Rodríguez",
    email: "paula.rodriguez@correo.demo",
    courseSlug: "diseno-ux-ui",
    status: "enviada",
    sentAt: "2026-12-10",
    expiresAt: "2026-12-24",
    studentId: "est-009",
  },
  {
    id: "INV-309",
    name: "Kevin Salgado",
    email: "kevin.salgado@correo.demo",
    courseSlug: "automatizaciones-n8n-make",
    status: "enviada",
    sentAt: "2026-12-12",
    expiresAt: "2026-12-26",
    studentId: "est-010",
  },
  {
    id: "INV-305",
    name: "Daniela Ortiz",
    email: "daniela.ortiz@correo.demo",
    courseSlug: "fundamentos-ciberseguridad",
    status: "aceptada",
    sentAt: "2026-11-02",
    expiresAt: "2026-11-16",
    studentId: "est-007",
  },
  {
    id: "INV-301",
    name: "Julián Castro",
    email: "julian.castro@correo.demo",
    courseSlug: "html-css-bootstrap",
    status: "aceptada",
    sentAt: "2026-10-03",
    expiresAt: "2026-10-17",
    studentId: "est-004",
  },
  {
    id: "INV-298",
    name: "Esteban Lozano",
    email: "esteban.lozano@correo.demo",
    courseSlug: "excel-power-bi",
    status: "vencida",
    sentAt: "2026-10-01",
    expiresAt: "2026-10-15",
  },
];

/* ------------------------------------------------------------------ */
/* Comunicaciones                                                      */
/* ------------------------------------------------------------------ */

export type Announcement = {
  id: string;
  title: string;
  body: string;
  author: string;
  audience: "institucional" | "curso";
  courseSlug?: string;
  date: string;
};

export const announcements: Announcement[] = [
  {
    id: "av-1",
    title: "Receso académico de fin de año",
    body: "No se publican clases nuevas del 24 de diciembre al 6 de enero ni vencen entregas en esas fechas. Las clases ya publicadas y los materiales siguen disponibles en el aula.",
    author: "Dirección académica",
    audience: "institucional",
    date: "2026-12-14",
  },
  {
    id: "av-2",
    title: "Nueva clase el jueves: validación de formularios",
    body: "La clase se publica en el canal de YouTube el jueves. Ten a mano tu entrega de la clase de listas y tablas para seguir el ejemplo.",
    author: "Mauro",
    audience: "curso",
    courseSlug: "html-css-bootstrap",
    date: "2026-12-13",
  },
  {
    id: "av-3",
    title: "Nuevo material complementario sobre eventos",
    body: "Agregué una guía de lectura sobre eventos del navegador en la sección de recursos del módulo 2.",
    author: "Mauro",
    audience: "curso",
    courseSlug: "javascript-typescript",
    date: "2026-12-11",
  },
  {
    id: "av-4",
    title: "Actualiza tus datos de contacto",
    body: "Revisa en tu perfil que el teléfono y el barrio estén actualizados para recibir avisos sobre certificados.",
    author: "Coordinación académica",
    audience: "institucional",
    date: "2026-12-05",
  },
  {
    id: "av-5",
    title: "Plantilla para el plan de campaña",
    body: "La plantilla del proyecto integrador ya está disponible en recursos.",
    author: "Camila",
    audience: "curso",
    courseSlug: "seo-marketing-digital",
    date: "2026-12-04",
  },
];

export function announcementsFor(courseSlugs: string[]) {
  return announcements.filter(
    (item) =>
      item.audience === "institucional" ||
      (item.courseSlug && courseSlugs.includes(item.courseSlug)),
  );
}

export type InboxMessage = {
  id: string;
  from: string;
  email: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
  channel: "contacto" | "estudiante" | "docente";
};

export const inboxMessages: InboxMessage[] = [
  {
    id: "msg-1",
    from: "Natalia Ramos",
    email: "natalia.ramos@correo.demo",
    subject: "Horarios del programa Full Stack",
    body: "Hola, quisiera saber si las clases tienen horario fijo, porque trabajo hasta las 7 p. m.",
    date: "2026-12-14",
    read: false,
    channel: "contacto",
  },
  {
    id: "msg-2",
    from: "Mariana Pérez",
    email: "mariana.perez@correo.demo",
    subject: "Documento de residencia",
    body: "Ya cargué de nuevo el certificado de residencia, ¿pueden confirmarme si quedó bien?",
    date: "2026-12-13",
    read: false,
    channel: "estudiante",
  },
  {
    id: "msg-3",
    from: "Camila",
    email: "camila@docentes.nodotech.demo",
    subject: "Solicitud de material",
    body: "Necesito habilitar la plantilla del plan de campaña para el grupo de marketing.",
    date: "2026-12-10",
    read: true,
    channel: "docente",
  },
  {
    id: "msg-4",
    from: "Jorge Villalba",
    email: "jorge.villalba@correo.demo",
    subject: "Requisitos para Excel",
    body: "¿Necesito tener computador propio para el curso de Excel?",
    date: "2026-12-09",
    read: true,
    channel: "contacto",
  },
];

/* ------------------------------------------------------------------ */
/* Certificados                                                        */
/* ------------------------------------------------------------------ */

export type Certificate = {
  code: string;
  studentId: string;
  courseSlug: string;
  issuedAt: string;
  status: "emitido" | "en preparación";
};

export const certificates: Certificate[] = [
  {
    code: "NDT-DEMO-2026-0001",
    studentId: "est-001",
    courseSlug: "chatgpt-claude-gemini",
    issuedAt: "2026-10-02",
    status: "emitido",
  },
  {
    code: "NDT-DEMO-2026-0002",
    studentId: "est-002",
    courseSlug: "html-css-bootstrap",
    issuedAt: "2026-12-01",
    status: "emitido",
  },
  {
    code: "NDT-DEMO-2026-0003",
    studentId: "est-006",
    courseSlug: "mysql-sql",
    issuedAt: "2026-11-05",
    status: "en preparación",
  },
];

export function getCertificate(code: string) {
  return certificates.find((item) => item.code.toLowerCase() === code.trim().toLowerCase());
}

/* ------------------------------------------------------------------ */
/* Materiales                                                          */
/* ------------------------------------------------------------------ */

export type Material = {
  id: string;
  title: string;
  kind: "guía" | "presentación" | "grabación" | "enlace";
  moduleId: string;
  size?: string;
};

export function materialsForCourse(course: Course): Material[] {
  return course.modules.flatMap((module, index) => [
    {
      id: `${module.id}-guia`,
      title: `Guía de estudio · ${module.title}`,
      kind: "guía" as const,
      moduleId: module.id,
      size: "PDF",
    },
    {
      id: `${module.id}-presentacion`,
      title: `Presentación del módulo ${index + 1}`,
      kind: "presentación" as const,
      moduleId: module.id,
      size: "PDF",
    },
    {
      id: `${module.id}-lecturas`,
      title: `Lecturas complementarias · ${module.title}`,
      kind: "enlace" as const,
      moduleId: module.id,
    },
  ]);
}

/* ------------------------------------------------------------------ */
/* Formato                                                             */
/* ------------------------------------------------------------------ */

const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const weekdays = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

export function formatDate(iso: string, withWeekday = false) {
  const date = new Date(`${iso}T12:00:00Z`);
  const text = `${date.getUTCDate()} ${months[date.getUTCMonth()] ?? ""} ${date.getUTCFullYear()}`;
  return withWeekday ? `${weekdays[date.getUTCDay()] ?? ""} ${text}` : text;
}

export function formatGrade(value: number | undefined) {
  return typeof value === "number" ? value.toFixed(1) : "—";
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/* ------------------------------------------------------------------ */
/* Equipo administrativo                                               */
/* ------------------------------------------------------------------ */

export type Admin = {
  id: string;
  name: string;
  role: string;
  email: string;
  twoFactor: boolean;
  lastAccess: string;
};

/** Integrantes con acceso al portal institucional. Cada uno responde por los avatares que graba. */
export const admins: Admin[] = [
  {
    id: "mauro-pinto",
    name: "Mauro Pinto",
    role: "Fundador y dirección académica",
    email: "mauro@nodotech.demo",
    twoFactor: true,
    lastAccess: "2026-12-15",
  },
  {
    id: "laura-cano",
    name: "Laura Alejandra Cano",
    role: "Coordinación académica",
    email: "laura@nodotech.demo",
    twoFactor: true,
    lastAccess: "2026-12-14",
  },
  {
    id: "hugo-cubillos",
    name: "Hugo Cubillos",
    role: "Coordinación académica",
    email: "hugo@nodotech.demo",
    twoFactor: false,
    lastAccess: "2026-12-12",
  },
];

export const demoAdminId = "mauro-pinto";

export function getAdmin(id: string) {
  return admins.find((admin) => admin.id === id);
}

export function avatarsForAdmin(adminId: string) {
  return teachers.filter((teacher) => teacher.adminId === adminId);
}

export type ActivityEntry = {
  id: string;
  adminId: string;
  action: string;
  target: string;
  date: string;
  time: string;
};

/** Registro compartido: cada integrante ve lo que hacen los demás. */
export const activityLog: ActivityEntry[] = [
  {
    id: "log-1",
    adminId: "mauro-pinto",
    action: "Aprobó la inscripción de",
    target: "Paula Rodríguez",
    date: "2026-12-15",
    time: "09:12",
  },
  {
    id: "log-2",
    adminId: "laura-cano",
    action: "Publicó la clase",
    target: "Métricas útiles · Marketing digital",
    date: "2026-12-15",
    time: "08:40",
  },
  {
    id: "log-3",
    adminId: "mauro-pinto",
    action: "Calificó 4 entregas de",
    target: "JavaScript y TypeScript",
    date: "2026-12-14",
    time: "19:05",
  },
  {
    id: "log-4",
    adminId: "hugo-cubillos",
    action: "Solicitó documentación a",
    target: "Isabela Torres",
    date: "2026-12-14",
    time: "16:22",
  },
  {
    id: "log-5",
    adminId: "laura-cano",
    action: "Cargó el temario de",
    target: "Gestión de redes sociales",
    date: "2026-12-13",
    time: "11:30",
  },
  {
    id: "log-6",
    adminId: "hugo-cubillos",
    action: "Rechazó la inscripción de",
    target: "Ricardo Peña (cédula expedida en Barranquilla)",
    date: "2026-12-12",
    time: "10:02",
  },
  {
    id: "log-7",
    adminId: "mauro-pinto",
    action: "Envió la invitación de acceso a",
    target: "Kevin Salgado",
    date: "2026-12-12",
    time: "09:47",
  },
];

/* ------------------------------------------------------------------ */
/* Ciudades y reglas académicas                                        */
/* ------------------------------------------------------------------ */

export type City = {
  id: string;
  name: string;
  department: string;
  active: boolean;
  since?: string;
};

/** Ciudades donde se aceptan inscripciones. En el primer cuatrimestre solo Cartagena. */
export const cities: City[] = [
  {
    id: "cartagena",
    name: "Cartagena de Indias",
    department: "Bolívar",
    active: true,
    since: "2026-09-01",
  },
  { id: "medellin", name: "Medellín", department: "Antioquia", active: false },
  { id: "bogota", name: "Bogotá D. C.", department: "Bogotá D. C.", active: false },
  { id: "barranquilla", name: "Barranquilla", department: "Atlántico", active: false },
  { id: "cali", name: "Cali", department: "Valle del Cauca", active: false },
];

export const activeCities = cities.filter((city) => city.active);

export function isCityEnabled(name: string) {
  return activeCities.some((city) => city.name.toLowerCase() === name.trim().toLowerCase());
}

export const academicRules = {
  oneActiveCoursePerDocument: true,
  lateSubmissionsAccepted: false,
  resubmissionsAllowed: 1,
  passingGrade: 3,
  certificateRequires:
    "Asistencia mínima del 80%, actividades y evaluaciones aprobadas y proyecto integrador aprobado",
};

/**
 * Regla de cupos: una misma cédula solo puede tener un curso o programa activo a la vez.
 * Cuando finaliza el curso actual puede inscribirse en otro.
 */
export function enrollmentEligibility(documentNumber: string) {
  const owner = students.find((item) => item.documentNumber === documentNumber);
  const active = owner?.enrollments.find(
    (item) => item.status === "en curso" || item.status === "por iniciar",
  );
  return active
    ? {
        eligible: false,
        reason: `Ya tiene un curso activo: ${getCourse(active.courseSlug)?.title ?? active.courseSlug}`,
        studentId: owner?.id,
      }
    : {
        eligible: true,
        reason: owner
          ? "Sin cursos activos (puede iniciar uno nuevo)"
          : "Sin inscripciones previas",
        studentId: owner?.id,
      };
}

/* ------------------------------------------------------------------ */
/* Videos en YouTube y diapositivas                                    */
/* ------------------------------------------------------------------ */

/**
 * Canal donde se publican las clases grabadas. Reemplazar por la dirección real del canal
 * de NODOTECH; cada clase puede tener además su propio enlace de video.
 */
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/";

/** Identificador del canal (empieza con UC) para el botón oficial de suscripción. Vacío hasta crear el canal. */
export const YOUTUBE_CHANNEL_ID = "";

/**
 * Enlace que abre el canal con el cuadro "¿Suscribirte?" de YouTube: la persona confirma con un
 * clic desde su propia cuenta. Funciona cuando YOUTUBE_CHANNEL_URL apunta al canal real.
 */
export function youtubeSubscribeUrl() {
  return `${YOUTUBE_CHANNEL_URL}${YOUTUBE_CHANNEL_URL.includes("?") ? "&" : "?"}sub_confirmation=1`;
}

export function lessonVideoUrl(_courseSlug: string, _lessonId: string) {
  return YOUTUBE_CHANNEL_URL;
}

export type Slide = {
  kind: "portada" | "concepto" | "ejemplo" | "practica";
  title: string;
  body?: string[];
  code?: string;
};

const codeExamples: Record<string, string[]> = {
  "html-css-bootstrap": [
    `<main>\n  <h1>Mi primera página</h1>\n  <p>Hola, Cartagena.</p>\n</main>`,
    `<form>\n  <label for="correo">Correo</label>\n  <input id="correo" type="email" required>\n  <button>Enviar</button>\n</form>`,
  ],
  "javascript-typescript": [
    `let edad = 18;\nif (edad >= 18) {\n  console.log("Puedes inscribirte");\n}`,
    `function saludar(nombre) {\n  return "Hola, " + nombre;\n}\n\nsaludar("Laura");`,
  ],
  "react-frontend": [
    `function Saludo({ nombre }) {\n  return <h1>Hola, {nombre}</h1>;\n}`,
    `const [total, setTotal] = useState(0);`,
  ],
  "mysql-sql": [
    `SELECT nombre, barrio\nFROM estudiantes\nWHERE ciudad = 'Cartagena';`,
    `SELECT barrio, COUNT(*)\nFROM estudiantes\nGROUP BY barrio;`,
  ],
  "excel-power-bi": [`=SUMA(B2:B20)`, `=SI(C2>=3; "Aprobado"; "Pendiente")`],
};

/** Diapositivas didácticas de una clase: portada, concepto, ejemplo y práctica. */
export function slidesForLesson(course: Course, lesson: Lesson, moduleIndex: number): Slide[] {
  const sentences = lesson.content
    .split(". ")
    .map((item) => item.replace(/\.$/, ""))
    .filter(Boolean);
  const examples = codeExamples[course.slug];
  const code = examples?.[moduleIndex % examples.length];
  return [
    { kind: "portada", title: lesson.title, body: [course.title, `Módulo ${moduleIndex + 1}`] },
    { kind: "concepto", title: "¿Qué vas a aprender?", body: sentences.slice(0, 3) },
    code
      ? { kind: "ejemplo", title: "Veámoslo en un ejemplo", code }
      : {
          kind: "ejemplo",
          title: "Ejemplo aplicado",
          body: [sentences[3] ?? course.summary, `Habilidades: ${course.skills.join(", ")}`],
        },
    { kind: "practica", title: "Ahora practica", body: [lesson.activity] },
  ];
}

/* ------------------------------------------------------------------ */
/* Ventana de inscripción                                              */
/* ------------------------------------------------------------------ */

/** Periodo y cupo de inscripción del cuatrimestre. Se ajusta desde Configuración. */
export const enrollmentWindow = {
  term: "Primer cuatrimestre 2027",
  opensAt: "2026-12-01",
  closesAt: "2027-01-31",
  capacity: 10000,
  received: 1284,
};

export function enrollmentWindowState(today: string) {
  const { opensAt, closesAt, capacity, received } = enrollmentWindow;
  if (today < opensAt) return "proxima" as const;
  if (today > closesAt || received >= capacity) return "cerrada" as const;
  return "abierta" as const;
}

export function daysUntil(from: string, to: string) {
  const ms = new Date(`${to}T00:00:00`).getTime() - new Date(`${from}T00:00:00`).getTime();
  return Math.max(0, Math.round(ms / 86_400_000));
}

/* ------------------------------------------------------------------ */
/* Actividad de estudiantes                                            */
/* ------------------------------------------------------------------ */

export type ActivityKind = "registro" | "ingreso" | "video" | "cuestionario" | "entrega";

export type StudentEvent = {
  kind: ActivityKind;
  date: string;
  time: string;
  detail: string;
};

export type StudentActivity = {
  studentId: string;
  /** Fecha y hora en que creó su cuenta. Vacío si aún no activó la invitación. */
  registeredAt?: { date: string; time: string };
  lastLogin?: { date: string; time: string };
  loginCount: number;
  /** Veces que abrió un video de clase (el clic que lleva a YouTube). */
  videoOpens: number;
  quizzesTaken: number;
  events: StudentEvent[];
};

function shiftDate(date: string, days: number) {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

const hours = ["07:42", "12:15", "18:30", "19:05", "20:48", "21:20", "22:10", "06:55"];

function buildActivity(item: Student, index: number): StudentActivity {
  if (item.status === "pendiente de activación") {
    return { studentId: item.id, loginCount: 0, videoOpens: 0, quizzesTaken: 0, events: [] };
  }
  const lessons = item.enrollments.reduce((sum, entry) => sum + entry.completedLessons, 0);
  const inactive = item.status === "inactivo";
  const lastDate = inactive ? "2026-11-08" : shiftDate(DEMO_TODAY, -(index % 3));
  const current =
    item.enrollments.find((entry) => entry.status === "en curso") ?? item.enrollments[0];
  const course = current ? getCourse(current.courseSlug) : undefined;
  const watched = course ? flattenLessons(course).slice(0, current?.completedLessons ?? 0) : [];
  const events: StudentEvent[] = [];
  watched
    .slice(-3)
    .reverse()
    .forEach(({ lesson }, step) => {
      const date = shiftDate(lastDate, -step * 2);
      events.push(
        {
          kind: "ingreso",
          date,
          time: hours[(index + step) % hours.length] ?? "19:00",
          detail: "Ingresó al aula",
        },
        {
          kind: "video",
          date,
          time: hours[(index + step + 1) % hours.length] ?? "19:10",
          detail: `Abrió el video «${lesson.title}» en YouTube`,
        },
        {
          kind: "cuestionario",
          date,
          time: hours[(index + step + 2) % hours.length] ?? "19:40",
          detail: `Respondió el cuestionario de «${lesson.title}»`,
        },
      );
    });
  events.push({
    kind: "registro",
    date: item.joinedAt,
    time: hours[index % hours.length] ?? "10:00",
    detail: "Creó su cuenta desde la invitación",
  });
  return {
    studentId: item.id,
    registeredAt: { date: item.joinedAt, time: hours[index % hours.length] ?? "10:00" },
    lastLogin: { date: lastDate, time: events[0]?.time ?? "19:00" },
    loginCount: lessons * 2 + 3 + (index % 4),
    videoOpens: lessons + (index % 3),
    quizzesTaken: lessons,
    events,
  };
}

export const studentActivity: StudentActivity[] = students.map(buildActivity);

export function activityForStudent(studentId: string) {
  return studentActivity.find((item) => item.studentId === studentId);
}

/* ------------------------------------------------------------------ */
/* Turnos y asistencia                                                 */
/* ------------------------------------------------------------------ */

/** Hora en que se habilita cada clase según el turno que eligió el estudiante. */
export const shifts = { Mañana: "09:00", Tarde: "14:00", Noche: "19:00" } as const;
export type Shift = keyof typeof shifts;

export const attendanceRules = {
  /** Horas desde la habilitación para conectarse y responder el cuestionario. */
  windowHours: 3,
  /** Asistencia mínima para el certificado. */
  minimumPercent: 80,
};

const shiftOrder: Shift[] = ["Noche", "Mañana", "Noche", "Tarde"];

export function studentShift(studentId: string): Shift {
  const index = students.findIndex((item) => item.id === studentId);
  return shiftOrder[Math.max(0, index) % shiftOrder.length] ?? "Noche";
}

export function windowClose(shift: Shift) {
  const [hour = "0", minute = "00"] = shifts[shift].split(":");
  return `${String(Number(hour) + attendanceRules.windowHours).padStart(2, "0")}:${minute}`;
}

export type AttendanceMark = "presente" | "fuera de horario" | "ausente";

export type AttendanceEntry = {
  lessonId: string;
  title: string;
  date: string;
  mark: AttendanceMark;
  connectedAt?: string;
};

function addMinutes(time: string, minutes: number) {
  const [hour = "0", minute = "0"] = time.split(":");
  const total = Number(hour) * 60 + Number(minute) + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/**
 * Asistencia de un estudiante en un curso. Presente: se conectó y respondió el cuestionario
 * dentro de la ventana. Fuera de horario: vio la clase después (cuenta como ausente). Ausente:
 * no la vio.
 */
export function attendanceFor(studentId: string, courseSlug: string): AttendanceEntry[] {
  const studentIndex = students.findIndex((item) => item.id === studentId);
  const owner = students[studentIndex];
  const enrollment = owner?.enrollments.find((item) => item.courseSlug === courseSlug);
  const course = getCourse(courseSlug);
  if (!owner || !enrollment || !course || enrollment.status === "por iniciar") return [];
  const lessons = flattenLessons(course);
  const latestRelease = classReleases
    .filter((release) => release.courseSlug === courseSlug && isReleased(release))
    .map((release) => lessons.findIndex(({ lesson }) => lesson.id === release.lessonId))
    .reduce((max, value) => Math.max(max, value), -1);
  const frontier =
    enrollment.status === "finalizado"
      ? lessons.length
      : Math.max(enrollment.completedLessons, latestRelease + 1);
  const shift = studentShift(studentId);
  return lessons.slice(0, frontier).map(({ lesson }, index) => {
    const step = Math.max(1, Math.floor(daysUntil(enrollment.startedAt, DEMO_TODAY) / frontier));
    const date = shiftDate(enrollment.startedAt, index * step);
    const watched = index < enrollment.completedLessons;
    const late = watched && (studentIndex * 7 + index) % 6 === 5;
    const mark: AttendanceMark = !watched ? "ausente" : late ? "fuera de horario" : "presente";
    return {
      lessonId: lesson.id,
      title: lesson.title,
      date,
      mark,
      ...(watched
        ? {
            connectedAt: late
              ? addMinutes(shifts[shift], attendanceRules.windowHours * 60 + 95)
              : addMinutes(shifts[shift], 4 + ((studentIndex + index) % 5) * 9),
          }
        : {}),
    };
  });
}

export function attendancePercent(entries: AttendanceEntry[]) {
  if (!entries.length) return 0;
  return Math.round(
    (entries.filter((entry) => entry.mark === "presente").length / entries.length) * 100,
  );
}
