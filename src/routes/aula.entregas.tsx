import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  DetailList,
  EmptyState,
  FilterPills,
  PortalHeader,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { getStudentContext } from "@/components/portal/student-context";
import { formatDate, formatGrade } from "@/data/academic-demo";

export const Route = createFileRoute("/aula/entregas")({
  head: () => ({ meta: [{ title: "Actividades y entregas | NODOTECH" }] }),
  component: StudentSubmissionsPage,
});

type Filter = "pendientes" | "enviadas" | "corregidas" | "todas";

function StudentSubmissionsPage() {
  const { work } = getStudentContext();
  const [filter, setFilter] = useState<Filter>("pendientes");
  const [openId, setOpenId] = useState<string | null>(null);
  const matches = (status: string | undefined, value: Filter) =>
    value === "todas" ||
    (value === "pendientes" && (status === "pendiente" || status === "requiere cambios")) ||
    (value === "enviadas" && (status === "entregada" || status === "en revisión")) ||
    (value === "corregidas" && status === "aprobada");
  const visible = work
    .filter((item) => matches(item.submission?.status, filter))
    .sort((a, b) => b.assessment.dueDate.localeCompare(a.assessment.dueDate));
  const opened = work.find((item) => item.assessment.id === openId);

  return (
    <>
      <PortalHeader
        eyebrow="Mi aprendizaje"
        title="Actividades y entregas"
        description="Actividades de clase, evaluaciones de módulo y proyectos integradores de todos tus cursos."
      />
      <FilterPills<Filter>
        value={filter}
        onChange={setFilter}
        options={(["pendientes", "enviadas", "corregidas", "todas"] as const).map((value) => ({
          value,
          label: value.charAt(0).toUpperCase() + value.slice(1),
          count: work.filter((item) => matches(item.submission?.status, value)).length,
        }))}
      />
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        {visible.length === 0 ? (
          <EmptyState title="Nada por aquí" description="No hay entregas en este estado." />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-mist/60 hover:bg-mist/60">
                <TableHead>Actividad</TableHead>
                <TableHead className="hidden md:table-cell">Curso</TableHead>
                <TableHead className="hidden sm:table-cell">Fecha límite</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Nota</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map(({ assessment, course, submission }) => (
                <TableRow
                  key={assessment.id}
                  className="cursor-pointer"
                  onClick={() => setOpenId(assessment.id)}
                >
                  <TableCell className="max-w-72">
                    <p className="truncate font-semibold text-primary">{assessment.title}</p>
                    <p className="text-xs capitalize text-muted-foreground">{assessment.kind}</p>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {course.title}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {formatDate(assessment.dueDate)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={submission?.status ?? "pendiente"} />
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums text-primary">
                    {formatGrade(submission?.grade)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <Sheet open={Boolean(opened)} onOpenChange={(open) => !open && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {opened && (
            <>
              <SheetHeader>
                <SheetTitle className="text-left text-primary">
                  {opened.assessment.title}
                </SheetTitle>
                <SheetDescription className="text-left">{opened.course.title}</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <DetailList
                  items={[
                    {
                      label: "Tipo",
                      value: <span className="capitalize">{opened.assessment.kind}</span>,
                    },
                    {
                      label: "Estado",
                      value: <StatusBadge status={opened.submission?.status ?? "pendiente"} />,
                    },
                    { label: "Fecha límite", value: formatDate(opened.assessment.dueDate) },
                    {
                      label: "Entregada",
                      value: opened.submission?.submittedAt
                        ? formatDate(opened.submission.submittedAt)
                        : "—",
                    },
                    { label: "Nota", value: formatGrade(opened.submission?.grade) },
                    { label: "Peso en el curso", value: `${opened.assessment.weight}%` },
                  ]}
                />
                {opened.submission?.feedback && (
                  <div className="border-l-2 border-teal pl-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-teal">
                      Observaciones de {opened.submission.reviewedBy}
                    </p>
                    <p className="mt-2 text-sm leading-6">{opened.submission.feedback}</p>
                  </div>
                )}
                {opened.assessment.lessonId && (
                  <Button asChild className="w-full bg-primary text-primary-foreground">
                    <Link
                      to="/aula/cursos/$slug/clases/$lessonId"
                      params={{ slug: opened.course.slug, lessonId: opened.assessment.lessonId }}
                    >
                      Ir a la clase de la actividad
                    </Link>
                  </Button>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
