import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  EmptyState,
  FilterPills,
  PersonAvatar,
  PortalHeader,
  ProgressLine,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { studentAverageProgress, students, type Student } from "@/data/academic-demo";
import { getProgram } from "@/data/catalog";

export const Route = createFileRoute("/institucional/estudiantes/")({
  head: () => ({ meta: [{ title: "Estudiantes | Portal institucional" }] }),
  component: StudentsPage,
});

type Filter = "todos" | Student["status"];

function StudentsPage() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [query, setQuery] = useState("");
  const visible = students.filter(
    (item) =>
      (filter === "todos" || item.status === filter) &&
      `${item.name} ${item.documentNumber} ${item.email}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  return (
    <>
      <PortalHeader
        eyebrow="Comunidad"
        title="Estudiantes"
        description="Listado de estudiantes con su estado, documentación y progreso académico."
      />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterPills<Filter>
          value={filter}
          onChange={setFilter}
          options={(["todos", "activo", "pendiente de activación", "inactivo"] as const).map(
            (value) => ({
              value,
              label: value === "todos" ? "Todos" : value.charAt(0).toUpperCase() + value.slice(1),
              count: students.filter((item) => value === "todos" || item.status === value).length,
            }),
          )}
        />
        <div className="relative lg:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nombre, documento o correo"
            className="pl-9"
            aria-label="Buscar estudiante"
          />
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        {visible.length === 0 ? (
          <EmptyState title="Sin resultados" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-mist/60 hover:bg-mist/60">
                <TableHead>Estudiante</TableHead>
                <TableHead className="hidden lg:table-cell">Programa</TableHead>
                <TableHead className="hidden md:table-cell">Cursos</TableHead>
                <TableHead className="hidden w-40 sm:table-cell">Progreso</TableHead>
                <TableHead className="hidden xl:table-cell">Documentación</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Link
                      to="/institucional/estudiantes/$id"
                      params={{ id: item.id }}
                      className="flex items-center gap-3"
                    >
                      <PersonAvatar name={item.name} size="sm" />
                      <span>
                        <span className="block font-semibold text-primary hover:text-teal">
                          {item.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.documentType} {item.documentNumber}
                        </span>
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                    {item.programSlug
                      ? getProgram(item.programSlug)?.shortTitle
                      : "Cursos individuales"}
                  </TableCell>
                  <TableCell className="hidden tabular-nums md:table-cell">
                    {item.enrollments.length}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <ProgressLine value={studentAverageProgress(item)} />
                  </TableCell>
                  <TableCell className="hidden xl:table-cell">
                    <StatusBadge status={item.documentation} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}
