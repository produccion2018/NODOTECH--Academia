import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PersonAvatar, PortalHeader, StatusBadge } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getAdmin, getStudentsForCourse, teachers } from "@/data/academic-demo";

export const Route = createFileRoute("/institucional/docentes/")({
  head: () => ({ meta: [{ title: "Docentes | Portal institucional" }] }),
  component: TeachersPage,
});

function TeachersPage() {
  return (
    <>
      <PortalHeader
        eyebrow="Comunidad"
        title="Docentes (avatares)"
        description="Avatares que dictan las clases grabadas, quién del equipo los graba y los cursos a su cargo."
        actions={
          <Button variant="outline" onClick={() => notifyPreview("Registro de docente")}>
            Registrar docente
          </Button>
        }
      />
      <div className="overflow-hidden rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-mist/60 hover:bg-mist/60">
              <TableHead>Docente</TableHead>
              <TableHead className="hidden md:table-cell">Especialidad</TableHead>
              <TableHead className="hidden sm:table-cell">Lo graba</TableHead>
              <TableHead className="hidden sm:table-cell">Cursos</TableHead>
              <TableHead className="hidden lg:table-cell">Estudiantes</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <Link
                    to="/institucional/docentes/$id"
                    params={{ id: teacher.id }}
                    className="flex items-center gap-3"
                  >
                    <PersonAvatar name={teacher.name} size="sm" />
                    <span>
                      <span className="block font-semibold text-primary hover:text-teal">
                        {teacher.name}
                      </span>
                      <span className="text-xs text-muted-foreground">{teacher.email}</span>
                    </span>
                  </Link>
                </TableCell>
                <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                  {teacher.specialty}
                </TableCell>
                <TableCell className="hidden text-sm sm:table-cell">
                  {(teacher.adminId && getAdmin(teacher.adminId)?.name) ?? "Sin asignar"}
                </TableCell>
                <TableCell className="hidden tabular-nums sm:table-cell">
                  {teacher.courseSlugs.length}
                </TableCell>
                <TableCell className="hidden tabular-nums lg:table-cell">
                  {
                    new Set(
                      teacher.courseSlugs.flatMap((slug) =>
                        getStudentsForCourse(slug).map((student) => student.id),
                      ),
                    ).size
                  }
                </TableCell>
                <TableCell>
                  <StatusBadge status={teacher.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Los perfiles son los profesores virtuales presentados en el sitio. Cada uno lo graba un
        integrante del equipo, que califica y acompaña los cursos de ese avatar.
      </p>
    </>
  );
}
