import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Eye } from "lucide-react";
import { ClassView } from "@/components/academic/ClassView";
import { ProgramPartView, programParts } from "@/components/academic/ProgramReview";
import { StatusBadge } from "@/components/ds";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { courses, programs } from "@/data/catalog";
import { coursesWithContent, programHasContent } from "@/data/classes";
import { useClassContent } from "@/hooks/use-class-content";
import { baseCurriculum } from "@/lib/content-overrides";
import { getLearningPath, type ItemType } from "@/lib/learning-path";
import { usePreviewHost } from "@/lib/preview-host";
import { useStaff } from "@/lib/staff";
import { StaffLogin } from "@/components/admin/StaffLogin";
import { cn } from "@/lib/utils";

/**
 * Revisión del material de carreras y cursos. Solo existe en las vistas previas (en producción las clases
 * se ven desde el aula) y, como la vista previa está abierta, pide el ingreso de un propietario o docente.
 */
export const Route = createFileRoute("/revisar-material")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { carrera?: string; curso?: string; clase?: string } => ({
    ...(typeof search["carrera"] === "string" ? { carrera: search["carrera"] } : {}),
    ...(typeof search["curso"] === "string" ? { curso: search["curso"] } : {}),
    ...(typeof search["clase"] === "string" ? { clase: search["clase"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Revisar material | NODOTECH" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReviewPage,
});

const available: Record<ItemType, { slug: string; title: string }[]> = {
  program: programs.filter((p) => p.published && programHasContent(p.slug)),
  course: courses.filter((c) => coursesWithContent.includes(c.slug)),
};
const selectClass = "h-11 w-full rounded-md border border-input bg-background px-3 text-sm";

function ReviewPage() {
  const preview = usePreviewHost();
  const staff = useStaff();
  if (preview === true && !staff.isStaff)
    return (
      <PublicLayout>
        <div className="container-site py-16" data-review-login>
          {staff.loading ? (
            <p role="status" className="text-center text-muted-foreground">
              Comprobando permisos…
            </p>
          ) : staff.user ? (
            <p role="status" className="text-center text-muted-foreground">
              Esta página es solo para propietarios y docentes de NODOTECH.
            </p>
          ) : (
            <StaffLogin />
          )}
        </div>
      </PublicLayout>
    );
  return <ReviewContent preview={preview} />;
}

function ReviewContent({ preview }: { preview: boolean | null }) {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const program = available.program.find((p) => p.slug === search.carrera);
  const type: ItemType = program ? "program" : "course";
  const item =
    program ?? available.course.find((c) => c.slug === search.curso) ?? available.course[0];
  const slug = item?.slug ?? "";
  const content = useClassContent(slug);
  const classes = getLearningPath(type, slug)?.classes ?? [];
  const curriculum = baseCurriculum(type, slug);
  const parts = programParts(curriculum);
  const part = parts.find((p) => p.id === search.clase);
  const index = Math.max(
    0,
    classes.findIndex((c) => c.id === search.clase),
  );
  const cls = classes[index];
  const searchFor = (itemType: ItemType, itemSlug: string, clase?: string) => ({
    ...(itemType === "program" ? { carrera: itemSlug } : { curso: itemSlug }),
    ...(clase ? { clase } : {}),
  });
  const goTo = (clase: string) => navigate({ search: searchFor(type, slug, clase) });

  if (preview !== true || !content.ready || !cls)
    return (
      <PublicLayout>
        <p role="status" className="container-site py-24 text-center text-muted-foreground">
          {preview === false
            ? "Esta página solo está disponible en la vista previa."
            : content.failed
              ? "No se pudo descargar el material. Recarga la página."
              : "Cargando…"}
        </p>
      </PublicLayout>
    );

  const NavLink = ({ id, children }: { id: string; children: ReactNode }) => {
    const current = id === (part?.id ?? cls.id);
    return (
      <Link
        to="/revisar-material"
        search={searchFor(type, slug, id)}
        aria-current={current ? "page" : undefined}
        className={cn(
          "flex min-h-11 items-center rounded-lg px-3 py-2 text-sm",
          current ? "bg-navy font-semibold text-white" : "text-foreground hover:bg-muted",
        )}
      >
        {children}
      </Link>
    );
  };
  const previous = classes[index - 1];
  const next = classes[index + 1];

  return (
    <PublicLayout>
      <div className="border-b border-gold/50 bg-gold/15">
        <p className="container-site flex items-start gap-2 py-3 text-sm font-semibold text-foreground">
          <Eye className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Material propuesto, en revisión por los propietarios. Aquí se ve como lo verá el
          estudiante; las notas no se guardan.
        </p>
      </div>
      <div className="container-site py-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-semibold">
            Carrera o curso
            <select
              className={selectClass}
              value={`${type}:${slug}`}
              onChange={(e) => {
                const [nextType, nextSlug = ""] = e.target.value.split(":");
                void navigate({ search: searchFor(nextType as ItemType, nextSlug) });
              }}
            >
              {(["program", "course"] as const).map((group) => (
                <optgroup key={group} label={group === "program" ? "Carreras" : "Cursos"}>
                  {available[group].map((c) => (
                    <option key={c.slug} value={`${group}:${c.slug}`}>
                      {c.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="space-y-1.5 text-sm font-semibold lg:hidden">
            Material
            <select
              className={selectClass}
              value={part?.id ?? cls.id}
              onChange={(e) => void goTo(e.target.value)}
            >
              <optgroup label="Carrera o curso">
                {parts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.moduleTitle ? `Módulo: ${p.moduleTitle}` : p.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Clases">
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.position}. {c.title}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <nav aria-label="Clases" className="hidden lg:block">
            <ol className="space-y-1">
              {parts
                .filter((p) => !p.moduleTitle)
                .map((p) => (
                  <li key={p.id}>
                    <NavLink id={p.id}>{p.title}</NavLink>
                  </li>
                ))}
              {classes.map((c) => (
                <li key={c.id}>
                  {c.moduleTitle !== classes[c.position - 2]?.moduleTitle && (
                    <p className="label-mono px-3 pb-1 pt-4 uppercase text-muted-foreground">
                      {c.moduleTitle}
                    </p>
                  )}
                  {c.moduleTitle !== classes[c.position - 2]?.moduleTitle &&
                    parts
                      .filter((p) => p.moduleTitle === c.moduleTitle)
                      .map((p) => (
                        <NavLink key={p.id} id={p.id}>
                          {p.title}
                        </NavLink>
                      ))}
                  <NavLink id={c.id}>
                    {c.position}. {c.title}
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>

          {part && curriculum ? (
            <div className="min-w-0">
              <p className="label-mono uppercase text-teal">{part.moduleTitle ?? item?.title}</p>
              <h1 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">
                {part.title}
              </h1>
              <ProgramPartView
                key={`${slug}-${part.id}`}
                curriculum={curriculum}
                program={item?.title ?? ""}
                part={part.id}
              />
            </div>
          ) : (
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <p className="label-mono uppercase text-teal">
                  {cls.moduleTitle} · Clase {cls.position} de {classes.length}
                </p>
                <StatusBadge status={cls.status} />
              </div>
              <h1 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">
                {cls.title}
              </h1>
              <ClassView key={`${slug}-${cls.id}`} cls={cls} />
              <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-border pt-6">
                <Button
                  variant="outline"
                  className="min-h-11"
                  disabled={!previous}
                  onClick={() => previous && void goTo(previous.id)}
                >
                  <ArrowLeft /> Clase anterior
                </Button>
                <Button
                  className="min-h-11"
                  disabled={!next}
                  onClick={() => next && void goTo(next.id)}
                >
                  Clase siguiente <ArrowRight />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
