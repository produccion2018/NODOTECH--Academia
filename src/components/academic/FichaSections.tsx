import { Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ds";
import {
  certification,
  completionRules,
  courseDetails,
  fichasStatus,
  programDetails,
  programEstimatedHours,
} from "@/data/fichas";

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-foreground">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

const reviewNote =
  fichasStatus === "en revisión"
    ? "Ficha académica propuesta, en revisión por el equipo de NODOTECH."
    : undefined;

/** Perfil de ingreso y egreso, metas por etapa, proyecto integrador y criterios de finalización de una carrera. */
export function ProgramFicha({ slug, stageTitles }: { slug: string; stageTitles: string[] }) {
  const d = programDetails[slug];
  if (!d) return null;
  const hours = programEstimatedHours[slug];
  return (
    <>
      <Section id="perfil">
        <SectionHeader label="Perfil" title="Para quién es y qué podrás hacer" lead={reviewNote} />
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold text-foreground">Perfil de ingreso</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">{d.entryProfile}</p>
            <h3 className="mt-8 text-lg font-bold text-foreground">Requisitos de la carrera</h3>
            <Checklist items={d.requirements} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Perfil de egreso</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">{d.graduateProfile}</p>
            <h3 className="mt-8 text-lg font-bold text-foreground">Competencias</h3>
            <Checklist items={d.competencies} />
          </div>
        </div>
        {hours ? (
          <p className="mt-8 text-sm text-muted-foreground">
            Horas estimadas: {hours} (cálculo de planificación según las actividades y clases del
            temario; no es una duración aprobada).
          </p>
        ) : null}
      </Section>
      {d.stageGoals.length > 0 && (
        <Section id="etapas" tone="muted">
          <SectionHeader label="Etapas" title="Qué logras en cada etapa" />
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {d.stageGoals.map((goal, i) => (
              <li key={goal} className="rounded-xl border border-border bg-card p-5">
                <p className="label-mono text-teal">Etapa {i + 1}</p>
                {stageTitles[i] && (
                  <p className="mt-1 font-bold text-foreground">{stageTitles[i]}</p>
                )}
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{goal}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}
      <Section id="finalizacion">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader label="Proyecto integrador" title="Trabajo final individual" />
            <p className="mt-6 text-base leading-8 text-muted-foreground">{d.finalProject}</p>
          </div>
          <div>
            <SectionHeader label="Finalización" title="Criterios para terminar" />
            <Checklist items={[...completionRules, ...d.completion]} />
            <p className="mt-6 text-sm leading-6 text-muted-foreground">{certification}</p>
          </div>
        </div>
      </Section>
    </>
  );
}

/** Perfil de ingreso, resultados y criterios de aprobación de un curso. */
export function CourseFicha({ slug }: { slug: string }) {
  const d = courseDetails[slug];
  if (!d) return null;
  return (
    <Section id="perfil">
      <SectionHeader label="Perfil" title="Para quién es y qué lograrás" lead={reviewNote} />
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-lg font-bold text-foreground">Perfil de ingreso</h3>
          <p className="mt-3 text-base leading-8 text-muted-foreground">{d.entryProfile}</p>
          <h3 className="mt-8 text-lg font-bold text-foreground">Criterios de aprobación</h3>
          <Checklist items={[...completionRules, ...d.approval]} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">Al terminar podrás</h3>
          <Checklist items={d.outcomes} />
          <p className="mt-6 text-sm leading-6 text-muted-foreground">{certification}</p>
        </div>
      </div>
    </Section>
  );
}
