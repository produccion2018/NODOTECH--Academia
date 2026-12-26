import type { CurriculumClass, ProgramCurriculum } from "@/data/curriculum-types";

/** Fila de material_summary(): materiales cargados por formación, alcance, tipo y clase. */
export type MaterialSummaryRow = {
  item_type: string;
  item_slug: string;
  scope: string;
  kind: string;
  class_id: string;
  total: number;
  published: number;
  bytes: number | null;
};

export type Check = {
  key: string;
  label: string;
  done: number;
  total: number;
  /** Lo que falta, por nombre, para encontrarlo en el panel. Máximo 30. */
  missing: string[];
};

export type ComplianceReport = {
  checks: Check[];
  complete: boolean;
  modules: number;
  classes: number;
  slides: number;
  pdfBytes: number;
};

const ok = (c: Check) => c.total > 0 && c.done >= c.total;

/**
 * Control de cumplimiento de una carrera o curso. Cuenta lo que existe de verdad en el temario y en
 * los materiales cargados en la base; no supone nada. Una formación está completa solo si no falta
 * ningún punto, videos incluidos.
 */
export function complianceOf(
  curriculum: ProgramCurriculum | undefined,
  materials: MaterialSummaryRow[],
  published: boolean,
  /** Clases con video publicado cargado aparte por docentes o propietarios (class_videos). */
  extraVideos: ReadonlySet<string> = new Set(),
): ComplianceReport {
  const modules = (curriculum?.stages ?? []).flatMap((s) => s.modules);
  const seen = new Set<string>();
  const classes: CurriculumClass[] = [];
  for (const m of modules)
    for (const u of m.units)
      for (const c of u.classes)
        if (!seen.has(c.id)) {
          seen.add(c.id);
          classes.push(c);
        }
  const pdfFor = new Set(
    materials.filter((m) => m.kind === "diapositivas" && m.published > 0).map((m) => m.class_id),
  );

  function check<T>(
    key: string,
    label: string,
    list: T[],
    pass: (x: T) => boolean,
    name: (x: T) => string,
  ): Check {
    const missing = list.filter((x) => !pass(x));
    return {
      key,
      label,
      done: list.length - missing.length,
      total: list.length,
      missing: missing.slice(0, 30).map(name),
    };
  }
  const hasSlides = (p: { slides: unknown[] } | undefined) => Boolean(p && p.slides.length > 0);
  const milestones = curriculum?.milestones ?? [];
  const fp = curriculum?.finalProject;
  const intro = [
    { id: "bienvenida", title: "Bienvenida", p: curriculum?.welcome },
    { id: "introduccion", title: "Introducción", p: curriculum?.intro },
  ];

  const checks: Check[] = [
    check(
      "modulos",
      "Módulos con clases",
      modules,
      (m) => m.units.some((u) => u.classes.length > 0),
      (m) => m.title,
    ),
    check(
      "bienvenida",
      "Bienvenida e introducción con diapositivas",
      intro,
      (x) => hasSlides(x.p),
      (x) => x.title,
    ),
    check(
      "bienvenida-pdf",
      "PDF de bienvenida e introducción cargados",
      intro,
      (x) => pdfFor.has(x.id),
      (x) => x.title,
    ),
    check(
      "modulo-presentacion",
      "Presentación de cada módulo",
      modules,
      (m) => hasSlides(m.presentation),
      (m) => m.title,
    ),
    check(
      "modulo-pdf",
      "PDF de la presentación de cada módulo",
      modules,
      (m) => pdfFor.has(m.id),
      (m) => m.title,
    ),
    check(
      "diapositivas",
      "Clases con diapositivas",
      classes,
      (c) => hasSlides(c.presentation),
      (c) => c.title,
    ),
    check(
      "pdf",
      "PDF de clases cargados en la base",
      classes,
      (c) => pdfFor.has(c.id),
      (c) => c.title,
    ),
    check(
      "videos",
      "Videos vinculados y publicados",
      classes,
      (c) => extraVideos.has(c.id) || Boolean(c.video?.url && c.video.status === "publicado"),
      (c) => c.title,
    ),
    check(
      "actividades",
      "Clases con actividad",
      classes,
      (c) => Boolean(c.activity?.instructions),
      (c) => c.title,
    ),
    check(
      "evaluaciones",
      "Clases con evaluación",
      classes,
      (c) => Boolean(c.evaluation?.questions.length),
      (c) => c.title,
    ),
    check(
      "guias",
      "Guía de actividades por módulo",
      modules,
      (m) => Boolean(m.guide?.instructions),
      (m) => m.title,
    ),
    {
      key: "parciales",
      label: "Parciales",
      done: modules.filter((m) => m.exam?.questions.length).length,
      total: Math.max(1, modules.filter((m) => m.exam?.questions.length).length),
      missing: modules.some((m) => m.exam?.questions.length) ? [] : ["Ningún módulo tiene parcial"],
    },
    {
      key: "preentregas",
      label: "Preentregas del proyecto final",
      done: milestones.filter((ms) => ms.instructions && ms.criteria.length).length,
      total: Math.max(1, milestones.length),
      missing: milestones.length
        ? milestones.filter((ms) => !(ms.instructions && ms.criteria.length)).map((ms) => ms.title)
        : ["No hay preentregas"],
    },
    {
      key: "proyecto",
      label: "Proyecto final con consigna y criterios",
      done: fp?.brief && fp.criteria?.length ? 1 : 0,
      total: 1,
      missing: fp?.brief && fp.criteria?.length ? [] : ["Falta la consigna o los criterios"],
    },
    {
      key: "aula",
      label: "Publicado en el aula",
      done: published ? 1 : 0,
      total: 1,
      missing: published ? [] : ["La formación no está publicada"],
    },
  ];
  return {
    checks,
    complete: checks.every(ok),
    modules: modules.length,
    classes: classes.length,
    slides: classes.reduce((n, c) => n + (c.presentation?.slides.length ?? 0), 0),
    pdfBytes: materials.reduce((n, m) => n + Number(m.bytes ?? 0), 0),
  };
}

export const isCheckDone = ok;

/** Informe en CSV (separado por punto y coma, como lo abre Excel en español). */
export function complianceCsv(rows: { title: string; type: string; report: ComplianceReport }[]) {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const header = ["Formación", "Tipo", "Estado", "Punto", "Hecho", "Total", "Falta (primeros)"];
  const out = [header.map(esc).join(";")];
  for (const r of rows)
    for (const c of r.report.checks)
      out.push(
        [
          r.title,
          r.type === "program" ? "Carrera" : "Curso",
          r.report.complete ? "Completo" : "Incompleto",
          c.label,
          c.done,
          c.total,
          c.missing.slice(0, 10).join(" | "),
        ]
          .map(esc)
          .join(";"),
      );
  return "\uFEFF" + out.join("\n");
}
