import { useState } from "react";
import { FileDown } from "lucide-react";
import { EvaluationForm } from "@/components/academic/EvaluationForm";
import { ActivityText } from "@/components/academic/ProgramExtras";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { Button } from "@/components/ui/button";
import type { ProgramCurriculum } from "@/data/curriculum-types";
import { guideSheet, milestoneSheet, projectSheet } from "@/data/material/sheets";
import type { PdfSheet } from "@/lib/class-pdf";

/** Material que no es de una clase: bienvenida, introducción, módulos, preentregas y proyecto final. */
export type ProgramPart = { id: string; title: string; moduleTitle?: string };

export function programParts(curriculum: ProgramCurriculum | undefined): ProgramPart[] {
  if (!curriculum) return [];
  return [
    ...(curriculum.welcome ? [{ id: "bienvenida", title: "Bienvenida" }] : []),
    ...(curriculum.intro ? [{ id: "introduccion", title: "Introducción" }] : []),
    ...(curriculum.milestones?.length
      ? [{ id: "proyecto", title: "Preentregas y proyecto final" }]
      : []),
    ...curriculum.stages
      .flatMap((stage) => stage.modules)
      .filter((mod) => mod.presentation)
      .map((mod) => ({
        id: mod.id,
        title: mod.exam ? "Presentación, guía y parcial" : "Presentación y guía",
        moduleTitle: mod.title,
      })),
  ];
}

function SheetButton({ sheet }: { sheet: PdfSheet }) {
  const [state, setState] = useState<"listo" | "preparando" | "error">("listo");
  const download = async () => {
    setState("preparando");
    try {
      const { downloadSheetPdf } = await import("@/lib/class-pdf");
      await downloadSheetPdf(sheet);
      setState("listo");
    } catch {
      setState("error");
    }
  };
  return (
    <div>
      <Button
        variant="outline"
        className="min-h-11"
        disabled={state === "preparando"}
        onClick={() => void download()}
      >
        <FileDown /> {state === "preparando" ? "Preparando el PDF…" : "Descargar en PDF"}
      </Button>
      {state === "error" && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          No se pudo preparar el PDF. Inténtalo de nuevo.
        </p>
      )}
    </div>
  );
}

const blockClass = "mt-8 space-y-4 rounded-xl border border-border bg-card p-5";
const headingClass = "text-xl font-bold text-foreground";

export function ProgramPartView({
  curriculum,
  program,
  part,
}: {
  curriculum: ProgramCurriculum;
  program: string;
  part: string;
}) {
  const deck =
    part === "bienvenida"
      ? curriculum.welcome
      : part === "introduccion"
        ? curriculum.intro
        : undefined;
  if (deck) return <SlideDeck presentation={deck} className="mt-6" />;

  if (part === "proyecto") {
    const { finalProject } = curriculum;
    return (
      <>
        {curriculum.milestones?.map((item, i) => (
          <section key={item.id} className={blockClass}>
            <h2 className={headingClass}>
              Preentrega {i + 1}: {item.title}
            </h2>
            <ActivityText activity={{ kind: "ejercicio", ...item }} />
            <SheetButton sheet={milestoneSheet(program, item, i)} />
          </section>
        ))}
        <section className={blockClass}>
          <h2 className={headingClass}>{finalProject.title}</h2>
          <ActivityText
            activity={{
              title: finalProject.title,
              kind: "ejercicio",
              instructions: [
                finalProject.brief ?? "",
                ...(finalProject.requirements?.length
                  ? [
                      "**Requisitos**",
                      finalProject.requirements.map((item) => `- ${item}`).join("\n"),
                    ]
                  : []),
              ].join("\n\n"),
              ...(finalProject.deliverables
                ? { deliverable: finalProject.deliverables.join("; ") }
                : {}),
              ...(finalProject.criteria ? { criteria: finalProject.criteria } : {}),
            }}
          />
          <SheetButton sheet={projectSheet(program, curriculum)} />
        </section>
      </>
    );
  }

  const mod = curriculum.stages.flatMap((stage) => stage.modules).find((m) => m.id === part);
  if (!mod) return null;
  return (
    <>
      {mod.presentation && <SlideDeck presentation={mod.presentation} className="mt-6" />}
      {mod.guide && (
        <section className={blockClass}>
          <h2 className={headingClass}>Guía de actividades: {mod.guide.title}</h2>
          <ActivityText activity={mod.guide} />
          <SheetButton sheet={guideSheet(program, mod, mod.guide)} />
        </section>
      )}
      {mod.exam && (
        <section className={blockClass}>
          <h2 className={headingClass}>{mod.exam.title}</h2>
          <EvaluationForm evaluation={mod.exam} />
        </section>
      )}
    </>
  );
}
