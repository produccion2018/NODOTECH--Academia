import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState, FilterPills, PortalHeader, StatusBadge } from "@/components/portal/PortalUi";
import {
  applicationItemTitle,
  applications,
  formatDate,
  type ApplicationStatus,
  enrollmentEligibility,
  enrollmentWindow,
  isCityEnabled,
} from "@/data/academic-demo";

export const Route = createFileRoute("/institucional/inscripciones/")({
  head: () => ({ meta: [{ title: "Inscripciones | Portal institucional" }] }),
  component: ApplicationsPage,
});

type Filter = "todas" | ApplicationStatus;
const filters: Array<{ value: Filter; label: string }> = [
  { value: "todas", label: "Todas" },
  { value: "nueva", label: "Nuevas" },
  { value: "pendiente", label: "Pendientes" },
  { value: "requiere documentación", label: "Requieren documentación" },
  { value: "aprobada", label: "Aprobadas" },
  { value: "rechazada", label: "Rechazadas" },
];

function ApplicationsPage() {
  const [filter, setFilter] = useState<Filter>("todas");
  const [query, setQuery] = useState("");
  const visible = applications.filter(
    (item) =>
      (filter === "todas" || item.status === filter) &&
      `${item.name} ${item.email} ${item.id}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <PortalHeader
        eyebrow="Comunidad"
        title="Gestión de inscripciones"
        description={`Solicitudes recibidas desde el formulario público. ${enrollmentWindow.term}: inscripciones hasta el ${formatDate(enrollmentWindow.closesAt)}, ${enrollmentWindow.received.toLocaleString("es-CO")} de ${enrollmentWindow.capacity.toLocaleString("es-CO")} cupos usados.`}
      />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterPills<Filter>
          value={filter}
          onChange={setFilter}
          options={filters.map((item) => ({
            ...item,
            count: applications.filter((app) => item.value === "todas" || app.status === item.value)
              .length,
          }))}
        />
        <div className="relative lg:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nombre, correo o número"
            className="pl-9"
            aria-label="Buscar solicitud"
          />
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        {visible.length === 0 ? (
          <EmptyState title="No hay solicitudes con estos filtros" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-mist/60 hover:bg-mist/60">
                <TableHead className="hidden sm:table-cell">Solicitud</TableHead>
                <TableHead>Aspirante</TableHead>
                <TableHead className="hidden md:table-cell">Formación solicitada</TableHead>
                <TableHead className="hidden lg:table-cell">Residencia</TableHead>
                <TableHead className="hidden sm:table-cell">Fecha</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Acción</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                    {item.id}
                  </TableCell>
                  <TableCell>
                    <p className="font-semibold text-primary">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.email}</p>
                    {!enrollmentEligibility(item.documentNumber).eligible && (
                      <p className="text-xs font-semibold text-destructive">
                        Ya tiene un curso activo
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <p className="text-sm">{applicationItemTitle(item)}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.itemType === "program" ? "Programa" : "Curso"}
                    </p>
                  </TableCell>
                  <TableCell className="hidden text-sm lg:table-cell">
                    {item.residenceDocument ? (
                      "Documento cargado"
                    ) : (
                      <span className="text-destructive">Sin documento</span>
                    )}
                    {!isCityEnabled(item.documentIssuePlace) && item.documentIssuePlace && (
                      <p className="text-xs text-destructive">
                        Cédula expedida en {item.documentIssuePlace}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {formatDate(item.createdAt)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild size="sm" variant="outline">
                      <Link to="/institucional/inscripciones/$id" params={{ id: item.id }}>
                        Ver ficha
                      </Link>
                    </Button>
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
