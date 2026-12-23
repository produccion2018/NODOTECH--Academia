import { ChevronDown } from "lucide-react";
import { StatusBadge } from "@/components/ds";
import {
  groupModulesByCourse,
  type CurriculumModule,
  type ProgramCurriculum,
} from "@/data/curriculum-types";
import { cn } from "@/lib/utils";

/**
 * Temario público de una carrera: etapas, módulos, unidades y temas de cada clase.
 * Los módulos se despliegan uno por uno para que la página no sea interminable.
 * Solo muestra títulos y temas: los videos y materiales quedan dentro del aula.
 */
export function CurriculumOutline({
  curriculum,
  className,
}: {
  curriculum: ProgramCurriculum;
  className?: string;
}) {
  let moduleNumber = 0;
  const renderModule = (module: CurriculumModule) => {
    moduleNumber += 1;
    const classCount = module.units.reduce((total, unit) => total + unit.classes.length, 0);
    return (
      <details key={module.id} className="group rounded-xl border border-border bg-card">
        <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
          <span className="label-mono w-8 shrink-0 text-teal">
            {String(moduleNumber).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1 text-base font-bold text-foreground">{module.title}</span>
          <span className="label-mono hidden shrink-0 text-muted-foreground sm:inline">
            {classCount > 0 ? `${classCount} clases` : "En preparación"}
          </span>
          <ChevronDown
            className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="border-t border-border px-5 py-4">
          {module.description && (
            <p className="mb-4 text-sm leading-6 text-muted-foreground">{module.description}</p>
          )}
          {module.units.length === 0 ? (
            <p className="text-sm leading-6 text-muted-foreground">
              El equipo académico está definiendo las unidades y clases de este módulo. Se
              publicarán aquí cuando estén listas.
            </p>
          ) : (
            module.units.map((unit, unitIndex) => (
              <div key={unit.id} className={unitIndex > 0 ? "mt-5" : undefined}>
                <p className="label-mono uppercase text-muted-foreground">
                  Unidad {unitIndex + 1}
                  {module.units.length > 1 ? ` · ${unit.title}` : ""}
                </p>
                <ol className="mt-2 divide-y divide-border">
                  {unit.classes.map((item, classIndex) => (
                    <li key={item.id} className="flex items-start gap-3 py-2.5 text-sm">
                      <span className="label-mono w-16 shrink-0 pt-0.5 text-muted-foreground">
                        Clase {classIndex + 1}
                      </span>
                      <span className="min-w-0 flex-1 text-foreground">{item.title}</span>
                      {item.presentation && (
                        <span className="label-mono shrink-0 text-teal">Material previo</span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))
          )}
        </div>
      </details>
    );
  };
  return (
    <div className={cn("space-y-10", className)}>
      {curriculum.stages.map((stage) => (
        <section key={stage.id} aria-labelledby={`${stage.id}-titulo`}>
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
            <h3 id={`${stage.id}-titulo`} className="text-xl font-extrabold text-foreground">
              {stage.title}
            </h3>
            <span className="label-mono text-muted-foreground">{stage.modules.length} módulos</span>
          </div>
          {stage.description && (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{stage.description}</p>
          )}
          <div className="mt-4 space-y-3">
            {groupModulesByCourse(stage).map(({ course, modules }) =>
              course ? (
                <div
                  key={course.id}
                  className="rounded-xl border border-dashed border-border p-3 sm:p-4"
                >
                  <h4 className="text-base font-bold text-foreground">Curso: {course.title}</h4>
                  {course.description && (
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {course.description}
                    </p>
                  )}
                  <div className="mt-3 space-y-3">
                    {modules.length ? (
                      modules.map(renderModule)
                    ) : (
                      <p className="text-sm text-muted-foreground">Módulos en preparación.</p>
                    )}
                  </div>
                </div>
              ) : (
                modules.map(renderModule)
              ),
            )}
          </div>
        </section>
      ))}

      <section
        aria-labelledby="proyecto-final"
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id="proyecto-final" className="text-xl font-extrabold text-foreground">
            {curriculum.finalProject.title}
          </h3>
          <StatusBadge status={curriculum.status} />
        </div>
        {curriculum.finalProject.steps.length > 0 ? (
          <ol className="mt-4 flex flex-wrap gap-2">
            {curriculum.finalProject.steps.map((step, i) => (
              <li
                key={step}
                className="label-mono rounded-md border border-border bg-muted px-2.5 py-1.5 text-muted-foreground"
              >
                {i + 1}. {step}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Proyecto individual. Las consignas se publicarán junto con la última etapa.
          </p>
        )}
      </section>
    </div>
  );
}
