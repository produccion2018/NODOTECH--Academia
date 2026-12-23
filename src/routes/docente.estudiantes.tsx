import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FilterPills,
  PersonAvatar,
  PortalHeader,
  ProgressLine,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { useTeachingContext } from "@/components/portal/teacher-context";
import {
  averageGrade,
  completedLessonIds,
  enrollmentProgress,
  flattenLessons,
  formatGrade,
  getAssessment,
  moduleProgress,
  submissionsForStudent,
} from "@/data/academic-demo";

export const Route = createFileRoute("/docente/estudiantes")({
  head: () => ({ meta: [{ title: "Seguimiento de estudiantes | Portal docente" }] }),
  component: TeacherStudentsPage,
});

function TeacherStudentsPage() {
  const { roster } = useTeachingContext();
  const [course, setCourse] = useState(roster[0]?.course.slug ?? "");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const entry = roster.find((item) => item.course.slug === course);
  if (!entry) return null;
  const rows = entry.students
    .filter((student) => student.name.toLowerCase().includes(query.toLowerCase()))
    .map((student) => {
      const enrollment = student.enrollments.find((item) => item.courseSlug === course);
      const own = submissionsForStudent(student.id, course);
      return {
        student,
        enrollment,
        own,
        progress: enrollment ? enrollmentProgress(enrollment) : 0,
      };
    });
  const opened = rows.find((row) => row.student.id === openId);
  const total = flattenLessons(entry.course).length;

  return (
    <>
      <PortalHeader
        eyebrow="Seguimiento"
        title="Estudiantes"
        description="Progreso, clases completadas, evaluaciones y resultados de cada estudiante por curso."
      />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterPills
          value={course}
          onChange={setCourse}
          options={roster.map((item) => ({
            value: item.course.slug,
            label: item.course.title,
            count: item.students.length,
          }))}
        />
        <div className="relative md:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar estudiante"
            className="pl-9"
            aria-label="Buscar estudiante"
          />
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-mist/60 hover:bg-mist/60">
              <TableHead>Estudiante</TableHead>
              <TableHead className="w-44">Progreso</TableHead>
              <TableHead className="hidden md:table-cell">Clases</TableHead>
              <TableHead className="hidden lg:table-cell">Evaluaciones</TableHead>
              <TableHead className="hidden sm:table-cell">Promedio</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ student, enrollment, own, progress }) => (
              <TableRow
                key={student.id}
                className="cursor-pointer"
                onClick={() => setOpenId(student.id)}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <PersonAvatar name={student.name} size="sm" />
                    <span className="font-semibold text-primary">{student.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <ProgressLine value={progress} />
                </TableCell>
                <TableCell className="hidden tabular-nums md:table-cell">
                  {enrollment?.completedLessons ?? 0}/{total}
                </TableCell>
                <TableCell className="hidden tabular-nums lg:table-cell">
                  {
                    own.filter(
                      (item) =>
                        getAssessment(item.assessmentId)?.kind === "evaluación" &&
                        item.status === "aprobada",
                    ).length
                  }
                  /{entry.course.modules.length}
                </TableCell>
                <TableCell className="hidden font-semibold tabular-nums sm:table-cell">
                  {formatGrade(averageGrade(own))}
                </TableCell>
                <TableCell>
                  <StatusBadge status={enrollment?.status ?? "por iniciar"} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Sheet open={Boolean(opened)} onOpenChange={(open) => !open && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {opened && (
            <>
              <SheetHeader>
                <SheetTitle className="text-left text-primary">{opened.student.name}</SheetTitle>
                <SheetDescription className="text-left">{entry.course.title}</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Progreso por módulo
                  </p>
                  <ul className="space-y-3">
                    {(opened.enrollment
                      ? moduleProgress(entry.course, completedLessonIds(opened.enrollment))
                      : []
                    ).map(({ module, done, total: count, percent }) => (
                      <li key={module.id}>
                        <div className="flex justify-between text-sm">
                          <span>{module.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {done}/{count}
                          </span>
                        </div>
                        <ProgressLine value={percent} showLabel={false} className="mt-1.5" />
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Resultados
                  </p>
                  <ul className="divide-y rounded-xl border">
                    {opened.own.map((item) => (
                      <li key={item.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                        <span className="min-w-0 flex-1 truncate">
                          {getAssessment(item.assessmentId)?.title}
                        </span>
                        <StatusBadge status={item.status} />
                        <span className="w-8 text-right font-semibold tabular-nums">
                          {formatGrade(item.grade)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
