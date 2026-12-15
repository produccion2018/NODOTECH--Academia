import { getCourse, type Course } from "@/data/catalog";
import {
  demoTeacherId,
  enrollmentProgress,
  getAssessment,
  getStudent,
  getStudentsForCourse,
  getTeacher,
  submissionsForCourses,
  type Assessment,
  type Student,
  type Submission,
} from "@/data/academic-demo";

export type ReviewItem = {
  submission: Submission;
  assessment: Assessment;
  course: Course;
  student: Student;
};

/** Datos del docente de demostración: cursos, estudiantes y entregas de sus cursos. */
export function getTeacherContext(teacherId = demoTeacherId) {
  const teacher = getTeacher(teacherId);
  const courses = (teacher?.courseSlugs ?? []).flatMap((slug) => {
    const course = getCourse(slug);
    return course ? [course] : [];
  });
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
  return { teacher, courses, slugs, roster, reviews, toReview, studentCount: studentIds.size };
}
