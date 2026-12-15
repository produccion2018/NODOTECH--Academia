import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DetailList,
  Panel,
  PersonAvatar,
  PortalHeader,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import { certificates, formatDate } from "@/data/academic-demo";
import { getProgram } from "@/data/catalog";

export const Route = createFileRoute("/aula/perfil")({
  head: () => ({ meta: [{ title: "Mi perfil | NODOTECH" }] }),
  component: StudentProfilePage,
});

function StudentProfilePage() {
  const { student, courses } = getStudentContext();
  const [editing, setEditing] = useState(false);
  const [prefs, setPrefs] = useState({ classes: true, grades: true, news: false });
  if (!student) return null;
  const program = student.programSlug ? getProgram(student.programSlug) : undefined;
  const own = certificates.filter((item) => item.studentId === student.id);

  return (
    <>
      <PortalHeader eyebrow="Mi cuenta" title="Mi perfil" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <Panel
            title="Datos personales"
            action={
              !editing && (
                <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
                  <Pencil className="h-4 w-4" />
                  Editar
                </Button>
              )
            }
          >
            <div className="mb-5 flex items-center gap-4">
              <PersonAvatar name={student.name} size="lg" />
              <div>
                <p className="text-lg font-bold text-primary">{student.name}</p>
                <p className="text-sm text-muted-foreground">{student.email}</p>
              </div>
            </div>
            {editing ? (
              <form
                className="grid gap-4 sm:grid-cols-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  setEditing(false);
                  notifyPreview("Datos personales actualizados");
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor="p-phone">Teléfono</Label>
                  <Input id="p-phone" defaultValue={student.phone} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-hood">Barrio</Label>
                  <Input id="p-hood" defaultValue={student.neighborhood} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="p-email">Correo electrónico</Label>
                  <Input id="p-email" type="email" defaultValue={student.email} />
                </div>
                <div className="flex gap-2 sm:col-span-2">
                  <Button type="submit" className="bg-primary text-primary-foreground">
                    Guardar cambios
                  </Button>
                  <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            ) : (
              <DetailList
                items={[
                  {
                    label: "Documento",
                    value: `${student.documentType} ${student.documentNumber}`,
                  },
                  { label: "Fecha de nacimiento", value: formatDate(student.birthDate) },
                  { label: "Teléfono", value: student.phone },
                  { label: "Barrio", value: student.neighborhood },
                  { label: "Municipio", value: `${student.municipality}, ${student.department}` },
                  { label: "Documentación", value: <StatusBadge status={student.documentation} /> },
                ]}
              />
            )}
          </Panel>

          <Panel title="Historial de cursos" flush>
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Curso</TableHead>
                  <TableHead className="hidden sm:table-cell">Inicio</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Avance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((item) => (
                  <TableRow key={item.course.slug}>
                    <TableCell>
                      <Link
                        to="/aula/cursos/$slug"
                        params={{ slug: item.course.slug }}
                        className="font-medium text-primary hover:text-teal"
                      >
                        {item.course.title}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                      {formatDate(item.enrollment.startedAt)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.enrollment.status} />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{item.progress}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Información académica">
            <DetailList
              columns={1}
              items={[
                {
                  label: "Programa",
                  value: program ? (
                    <Link
                      to="/programas/$slug"
                      params={{ slug: program.slug }}
                      className="text-primary hover:text-teal"
                    >
                      {program.title}
                    </Link>
                  ) : (
                    "Cursos individuales"
                  ),
                },
                { label: "Estudiante desde", value: formatDate(student.joinedAt) },
                { label: "Estado de la cuenta", value: <StatusBadge status={student.status} /> },
                {
                  label: "Certificados",
                  value: (
                    <Link to="/aula/certificados" className="text-primary hover:text-teal">
                      {own.length} emitido{own.length === 1 ? "" : "s"}
                    </Link>
                  ),
                },
              ]}
            />
          </Panel>
          <Panel title="Preferencias de cuenta">
            <ul className="space-y-4">
              {(
                [
                  ["classes", "Aviso cuando se publica una clase nueva"],
                  ["grades", "Avisos de nuevas calificaciones"],
                  ["news", "Novedades y nuevos cursos"],
                ] as const
              ).map(([key, label]) => (
                <li key={key} className="flex items-center justify-between gap-4">
                  <Label htmlFor={`pref-${key}`} className="font-normal">
                    {label}
                  </Label>
                  <Switch
                    id={`pref-${key}`}
                    checked={prefs[key]}
                    onCheckedChange={(checked) => {
                      setPrefs({ ...prefs, [key]: checked });
                      notifyPreview("Preferencia actualizada");
                    }}
                  />
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              size="sm"
              className="mt-5 w-full"
              onClick={() => notifyPreview("Cambio de contraseña")}
            >
              Cambiar contraseña
            </Button>
          </Panel>
        </div>
      </div>
    </>
  );
}
