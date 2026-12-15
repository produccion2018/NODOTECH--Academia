import { getCourse, type Course } from "@/data/catalog";
import {
  assessmentsForCourse,
  demoStudentId,
  enrollmentProgress,
  getCourseTeacher,
  getStudent,
  nextLesson,
  submissionsForStudent,
  upcomingReleases,
  type Assessment,
  type CourseEnrollment,
  type Submission,
} from "@/data/academic-demo";

export type StudentCourse = {
  enrollment: CourseEnrollment;
  course: Course;
  teacherName: string;
  progress: number;
  nextLessonId?: string;
  nextLessonTitle?: string;
  nextReleaseDate?: string;
};

/** Datos del estudiante de demostración ya combinados con el catálogo. */
export function getStudentContext(studentId = demoStudentId) {
  const student = getStudent(studentId);
  const courses: StudentCourse[] = (student?.enrollments ?? []).flatMap((enrollment) => {
    const course = getCourse(enrollment.courseSlug);
    if (!course) return [];
    const next = nextLesson(enrollment);
    const release = upcomingReleases([course.slug])[0];
    return [
      {
        enrollment,
        course,
        teacherName: getCourseTeacher(course.slug)?.name ?? "Por asignar",
        progress: enrollmentProgress(enrollment),
        ...(next ? { nextLessonId: next.id, nextLessonTitle: next.title } : {}),
        ...(release ? { nextReleaseDate: release.date } : {}),
      },
    ];
  });
  const slugs = courses.map((item) => item.course.slug);
  const own = submissionsForStudent(studentId);
  const work: Array<{ assessment: Assessment; course: Course; submission?: Submission }> =
    courses.flatMap(({ course }) =>
      assessmentsForCourse(course).flatMap((assessment) => {
        const submission = own.find((item) => item.assessmentId === assessment.id);
        return submission ? [{ assessment, course, submission }] : [];
      }),
    );
  return { student, courses, slugs, submissions: own, work };
}
