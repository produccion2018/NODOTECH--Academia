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
};

const categoryTeacher: Record<string, string> = {
  "Programación frontend": "mauro",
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
    birthDate: "2001-04-12",
    neighborhood: "Manga",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-02",
    programSlug: "desarrollo-full-stack-ia",
    enrollments: [
      {
        courseSlug: "html-desde-cero",
        completedLessons: 4,
        status: "en curso",
        startedAt: "2026-10-06",
      },
      {
        courseSlug: "javascript-desde-cero",
        completedLessons: 1,
        status: "en curso",
        startedAt: "2026-11-17",
      },
      {
        courseSlug: "chatgpt-desde-cero",
        completedLessons: 6,
        status: "finalizado",
        startedAt: "2026-09-08",
      },
    ],
  }),
  student("est-002", "Andrés Herrera", {
    phone: "300 000 0102",
    documentType: "CC",
    documentNumber: "1.047.000.102",
    birthDate: "1998-08-30",
    neighborhood: "El Bosque",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-04",
    programSlug: "desarrollo-full-stack-ia",
    enrollments: [
      {
        courseSlug: "html-desde-cero",
        completedLessons: 6,
        status: "finalizado",
        startedAt: "2026-10-06",
      },
      {
        courseSlug: "javascript-desde-cero",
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
    birthDate: "2003-01-19",
    neighborhood: "Crespo",
    status: "activo",
    documentation: "en revisión",
    joinedAt: "2026-10-01",
    enrollments: [
      {
        courseSlug: "html-desde-cero",
        completedLessons: 2,
        status: "en curso",
        startedAt: "2026-10-06",
      },
      {
        courseSlug: "excel-basico",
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
    birthDate: "2008-06-02",
    neighborhood: "Olaya Herrera",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-10-03",
    enrollments: [
      {
        courseSlug: "html-desde-cero",
        completedLessons: 1,
        status: "en curso",
        startedAt: "2026-10-06",
      },
      {
        courseSlug: "react-fundamentos",
        completedLessons: 0,
        status: "por iniciar",
        startedAt: "2027-01-12",
      },
    ],
  }),
  student("est-005", "Valeria Gómez", {
    phone: "300 000 0105",
    documentType: "CC",
    documentNumber: "1.047.000.105",
    birthDate: "1995-11-21",
    neighborhood: "Bocagrande",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-10",
    programSlug: "marketing-digital",
    enrollments: [
      {
        courseSlug: "marketing-digital-fundamentos",
        completedLessons: 5,
        status: "en curso",
        startedAt: "2026-09-21",
      },
      {
        courseSlug: "contenido-para-redes",
        completedLessons: 2,
        status: "en curso",
        startedAt: "2026-11-03",
      },
    ],
  }),
  student("est-006", "Camilo Ruiz", {
    phone: "300 000 0106",
    documentType: "CC",
    documentNumber: "1.047.000.106",
    birthDate: "2000-02-14",
    neighborhood: "Torices",
    status: "activo",
    documentation: "completa",
    joinedAt: "2026-09-15",
    enrollments: [
      {
        courseSlug: "javascript-desde-cero",
        completedLessons: 2,
        status: "en curso",
        startedAt: "2026-11-17",
      },
      {
        courseSlug: "sql-desde-cero",
        completedLessons: 6,
        status: "finalizado",
        startedAt: "2026-09-22",
      },
    ],
  }),
  student("est-007", "Daniela Ortiz", {
    phone: "300 000 0107",
    documentType: "CC",
    documentNumber: "1.047.000.107",
    birthDate: "1999-07-07",
    neighborhood: "San Fernando",
    status: "activo",
    documentation: "pendiente",
    joinedAt: "2026-11-02",
    programSlug: "ciberseguridad-seguridad-informatica",
    enrollments: [
      {
        courseSlug: "ciberseguridad-desde-cero",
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
    birthDate: "1997-03-25",
    neighborhood: "Pie de la Popa",
    status: "inactivo",
    documentation: "completa",
    joinedAt: "2026-08-20",
    enrollments: [
      {
        courseSlug: "react-fundamentos",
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
    birthDate: "2002-12-01",
    neighborhood: "Turbaco",
    status: "pendiente de activación",
    documentation: "completa",
    joinedAt: "2026-12-10",
    programSlug: "diseno-ux-ui",
    enrollments: [
      {
        courseSlug: "introduccion-ux-ui",
        completedLessons: 0,
        status: "por iniciar",
        startedAt: "2027-01-12",
      },
    ],
  }),
  student("est-010", "Kevin Salgado", {
    phone: "300 000 0110",
    documentType: "CE",
    documentNumber: "E-000110",
    birthDate: "1996-05-18",
    neighborhood: "Nelson Mandela",
    status: "pendiente de activación",
    documentation: "en revisión",
    joinedAt: "2026-12-12",
    enrollments: [
      {
        courseSlug: "automatizacion-sin-codigo",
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
/* Clases en vivo                                                      */
/* ------------------------------------------------------------------ */

export type LiveSession = {
  id: string;
  courseSlug: string;
  lessonId: string;
  date: string;
  start: string;
  end: string;
  recorded: boolean;
};

export const liveSessions: LiveSession[] = [
  {
    id: "ses-01",
    courseSlug: "html-desde-cero",
    lessonId: "clase-2-2",
    date: "2026-12-10",
    start: "18:00",
    end: "19:30",
    recorded: true,
  },
  {
    id: "ses-02",
    courseSlug: "html-desde-cero",
    lessonId: "clase-2-3",
    date: "2026-12-17",
    start: "18:00",
    end: "19:30",
    recorded: false,
  },
  {
    id: "ses-03",
    courseSlug: "javascript-desde-cero",
    lessonId: "clase-1-1",
    date: "2026-12-09",
    start: "18:00",
    end: "19:30",
    recorded: true,
  },
  {
    id: "ses-04",
    courseSlug: "javascript-desde-cero",
    lessonId: "clase-1-2",
    date: "2026-12-16",
    start: "18:00",
    end: "19:30",
    recorded: false,
  },
  {
    id: "ses-05",
    courseSlug: "javascript-desde-cero",
    lessonId: "clase-1-3",
    date: "2026-12-23",
    start: "18:00",
    end: "19:30",
    recorded: false,
  },
  {
    id: "ses-06",
    courseSlug: "excel-basico",
    lessonId: "clase-2-3",
    date: "2026-12-18",
    start: "17:00",
    end: "18:30",
    recorded: false,
  },
  {
    id: "ses-07",
    courseSlug: "marketing-digital-fundamentos",
    lessonId: "clase-2-3",
    date: "2026-12-16",
    start: "19:00",
    end: "20:30",
    recorded: false,
  },
  {
    id: "ses-08",
    courseSlug: "contenido-para-redes",
    lessonId: "clase-1-3",
    date: "2026-12-19",
    start: "10:00",
    end: "11:30",
    recorded: false,
  },
  {
    id: "ses-09",
    courseSlug: "ciberseguridad-desde-cero",
    lessonId: "clase-2-1",
    date: "2026-12-17",
    start: "19:00",
    end: "20:30",
    recorded: false,
  },
  {
    id: "ses-10",
    courseSlug: "react-fundamentos",
    lessonId: "clase-1-1",
    date: "2027-01-12",
    start: "18:00",
    end: "19:30",
    recorded: false,
  },
];

export function upcomingSessions(courseSlugs: string[]) {
  return liveSessions
    .filter((session) => courseSlugs.includes(session.courseSlug) && session.date >= DEMO_TODAY)
    .sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`));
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
    course.slug === "chatgpt-desde-cero"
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
    id: "SOL-1042",
    name: "Natalia Ramos",
    email: "natalia.ramos@correo.demo",
    phone: "300 000 0201",
    documentType: "CC",
    documentNumber: "1.047.000.201",
    neighborhood: "Getsemaní",
    itemType: "program",
    itemSlug: "desarrollo-full-stack-ia",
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
    neighborhood: "La Boquilla",
    itemType: "course",
    itemSlug: "excel-basico",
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
    neighborhood: "Chiquinquirá",
    itemType: "course",
    itemSlug: "introduccion-ux-ui",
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
    neighborhood: "Nelson Mandela",
    itemType: "course",
    itemSlug: "automatizacion-sin-codigo",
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
    neighborhood: "Turbaco",
    itemType: "program",
    itemSlug: "diseno-ux-ui",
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
    neighborhood: "Bazurto",
    itemType: "program",
    itemSlug: "marketing-digital",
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
    neighborhood: "Barrio Chino",
    itemType: "course",
    itemSlug: "chatgpt-desde-cero",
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
    neighborhood: "Barranquilla",
    itemType: "program",
    itemSlug: "ciberseguridad-seguridad-informatica",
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
    neighborhood: "San Fernando",
    itemType: "program",
    itemSlug: "ciberseguridad-seguridad-informatica",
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
    courseSlug: "introduccion-ux-ui",
    status: "enviada",
    sentAt: "2026-12-10",
    expiresAt: "2026-12-24",
    studentId: "est-009",
  },
  {
    id: "INV-309",
    name: "Kevin Salgado",
    email: "kevin.salgado@correo.demo",
    courseSlug: "automatizacion-sin-codigo",
    status: "enviada",
    sentAt: "2026-12-12",
    expiresAt: "2026-12-26",
    studentId: "est-010",
  },
  {
    id: "INV-305",
    name: "Daniela Ortiz",
    email: "daniela.ortiz@correo.demo",
    courseSlug: "ciberseguridad-desde-cero",
    status: "aceptada",
    sentAt: "2026-11-02",
    expiresAt: "2026-11-16",
    studentId: "est-007",
  },
  {
    id: "INV-301",
    name: "Julián Castro",
    email: "julian.castro@correo.demo",
    courseSlug: "html-desde-cero",
    status: "aceptada",
    sentAt: "2026-10-03",
    expiresAt: "2026-10-17",
    studentId: "est-004",
  },
  {
    id: "INV-298",
    name: "Esteban Lozano",
    email: "esteban.lozano@correo.demo",
    courseSlug: "excel-basico",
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
    body: "Las clases en vivo se suspenden del 24 de diciembre al 6 de enero. Las clases grabadas y los materiales seguirán disponibles en el aula.",
    author: "Dirección académica",
    audience: "institucional",
    date: "2026-12-14",
  },
  {
    id: "av-2",
    title: "Clase del miércoles: traer el formulario de la actividad anterior",
    body: "Vamos a revisar en vivo la validación de formularios. Ten a mano tu entrega de la clase de listas y tablas.",
    author: "Mauro",
    audience: "curso",
    courseSlug: "html-desde-cero",
    date: "2026-12-13",
  },
  {
    id: "av-3",
    title: "Nuevo material complementario sobre eventos",
    body: "Agregué una guía de lectura sobre eventos del navegador en la sección de recursos del módulo 2.",
    author: "Mauro",
    audience: "curso",
    courseSlug: "javascript-desde-cero",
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
    courseSlug: "marketing-digital-fundamentos",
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
    body: "Hola, quisiera saber si las clases en vivo quedan grabadas, porque trabajo hasta las 7 p. m.",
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
    courseSlug: "chatgpt-desde-cero",
    issuedAt: "2026-10-02",
    status: "emitido",
  },
  {
    code: "NDT-DEMO-2026-0002",
    studentId: "est-002",
    courseSlug: "html-desde-cero",
    issuedAt: "2026-12-01",
    status: "emitido",
  },
  {
    code: "NDT-DEMO-2026-0003",
    studentId: "est-006",
    courseSlug: "sql-desde-cero",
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
