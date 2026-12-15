import { createContext, useContext } from "react";
import { getCourse, type Course } from "@/data/catalog";
import {
  avatarsForAdmin,
  demoAdminId,
  enrollmentProgress,
  getAdmin,
  getAssessment,
  getStudent,
  getStudentsForCourse,
  getTeacher,
  submissionsForCourses,
  type Assessment,
  type Student,
  type Submission,
  type Teacher,
} from "@/data/academic-demo";

export type ReviewItem = {
  submission: Submission;
  assessment: Assessment;
  course: Course;
  student: Student;
};

/** Cursos, estudiantes y entregas de un conjunto de avatares. */
export function getTeachingContext(avatars: Teacher[]) {
  const courses = avatars.flatMap((teacher) =>
    teacher.courseSlugs.flatMap((slug) => {
      const course = getCourse(slug);
      return course ? [course] : [];
    }),
  );
  const slugs = courses.map((course) => course.slug);
  const roster = courses.map((course) => {
    const students = getStudentsForCourse(course.slug);
    const progress = students.map((student) => {
      const enrollment = student.enrollments.find((item) => item.courseSlug === course.slug);
      return enrollment ? enrollmentProgress(enrollment) : 0;
    });
    const average = progress.length
      ? Math.round(progress.reduce((sum, value) => sum + value, 0) / progress.length)
      : 0;
    return { course, students, averageProgress: average };
  });
  const reviews: ReviewItem[] = submissionsForCourses(slugs).flatMap((submission) => {
    const assessment = getAssessment(submission.assessmentId);
    const course = assessment ? getCourse(assessment.courseSlug) : undefined;
    const student = getStudent(submission.studentId);
    return assessment && course && student ? [{ submission, assessment, course, student }] : [];
  });
  const toReview = reviews.filter(
    (item) => item.submission.status === "entregada" || item.submission.status === "en revisión",
  );
  const studentIds = new Set(roster.flatMap((item) => item.students.map((student) => student.id)));
  return { avatars, courses, slugs, roster, reviews, toReview, studentCount: studentIds.size };
}

/** Contexto de un avatar (docente virtual) en particular. */
export function getTeacherContext(teacherId: string) {
  const teacher = getTeacher(teacherId);
  return { teacher, ...getTeachingContext(teacher ? [teacher] : []) };
}

/** Espacio académico de un integrante del equipo: todos los avatares que graba. */
export function getAdminTeachingContext(adminId: string) {
  return { admin: getAdmin(adminId), ...getTeachingContext(avatarsForAdmin(adminId)) };
}

export const ActiveAdminContext = createContext<{
  adminId: string;
  setAdminId: (id: string) => void;
}>({
  adminId: demoAdminId,
  setAdminId: () => undefined,
});

/** Integrante del equipo que usa el espacio docente en la vista de demostración. */
export function useTeachingContext() {
  const { adminId } = useContext(ActiveAdminContext);
  return getAdminTeachingContext(adminId);
}
