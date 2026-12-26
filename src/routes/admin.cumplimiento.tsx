import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { allCourses, allPrograms } from "@/data/catalog";
import { loadClassContent } from "@/data/classes";
import { db } from "@/integrations/db/client";
import { describeDbError, useContentOverrides } from "@/lib/admin";
import {
  complianceCsv,
  complianceOf,
  isCheckDone,
  type ComplianceReport,
  type MaterialSummaryRow,
} from "@/lib/compliance";
import { findOverride, resolveItem } from "@/lib/content-overrides";
import { saveBlob } from "@/lib/class-materials";

export const Route = createFileRoute("/admin/cumplimiento")({
  head: () => ({
    meta: [{ title: "Control de cumplimiento | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: CompliancePage,
});

type Row = { type: "program" | "course"; slug: string; title: string; report: ComplianceReport };

/** Control de cumplimiento: qué material existe de verdad en cada carrera y curso publicados. */
function CompliancePage() {
  const overrides = useContentOverrides();
  const [open, setOpen] = useState<string | null>(null);
  const materials = useQuery({
    queryKey: ["material-summary"],
    queryFn: async () => {
      const { data, error } = await db.rpc("material_summary");
      if (error) throw error;
      return (data ?? []) as MaterialSummaryRow[];
    },
  });
  // Videos cargados desde «Material y videos» (class_videos), además de los del temario.
  const classVideos = useQuery({
    queryKey: ["class-videos-all"],
    queryFn: async () => {
      const { data, error } = await db.from("class_videos").select("item_type, item_slug, class_id, video");
      if (error) return [];
      return (data ?? []) as { item_type: string; item_slug: string; class_id: string; video: { status?: string } }[];
    },
  });
  const report = useQuery({
    queryKey: ["compliance", overrides.dataUpdatedAt, materials.dataUpdatedAt, classVideos.dataUpdatedAt],
    enabled: overrides.isSuccess && materials.isSuccess && classVideos.isSuccess,
    queryFn: async () => {
      const items = [
        ...allPrograms.map((p) => ({ type: "program" as const, slug: p.slug })),
        ...allCourses.map((c) => ({ type: "course" as const, slug: c.slug })),
      ];
      const rows: Row[] = [];
      for (const it of items) {
        const resolved0 = resolveItem(it.type, it.slug, overrides.data);
        // Solo lo que se ofrece: lo publicado. Lo guardado sin publicar no se controla.
        if (!resolved0?.published) continue;
        // El material de las clases se descarga aparte; sin él no se puede contar.
        if (!findOverride(overrides.data, it.type, it.slug)) await loadClassContent(it.slug);
        const resolved = resolveItem(it.type, it.slug, overrides.data)!;
        const mats = (materials.data ?? []).filter(
          (m) => m.item_type === it.type && m.item_slug === it.slug,
        );
        rows.push({
          ...it,
          title: resolved.title,
          report: complianceOf(
            resolved.curriculum,
            mats,
            resolved.published,
            new Set(
              (classVideos.data ?? [])
                .filter((v) => v.item_type === it.type && v.item_slug === it.slug && v.video?.status === "publicado")
                .map((v) => v.class_id),
            ),
          ),
        });
      }
      return rows;
    },
  });
  const error = overrides.error ?? materials.error ?? report.error;
  const rows = report.data ?? [];
  const complete = rows.filter((r) => r.report.complete).length;

  return (
    <AdminShell title="Control de cumplimiento">
      <p className="text-sm text-muted-foreground">
        Cuenta lo que existe de verdad en cada carrera y curso publicados: temario, diapositivas,
        PDF cargados en la base, videos, actividades, evaluaciones, guías, parciales, preentregas y
        proyecto final. Una formación queda «Completa» solo si no falta nada. Todo lo que aparece
        acá se edita desde Gestión académica.
      </p>
      {error ? (
        <p className="mt-4 text-sm text-destructive">{describeDbError(error)}</p>
      ) : !report.data ? (
        <p className="mt-4 text-sm text-muted-foreground" role="status">
          Revisando el material de cada formación…
        </p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold" data-compliance-total>
              {complete} de {rows.length} completas
            </p>
            <Button
              variant="outline"
              className="min-h-11"
              name="descargar-informe"
              onClick={() =>
                saveBlob(
                  new Blob([complianceCsv(rows)], { type: "text/csv;charset=utf-8" }),
                  `cumplimiento-nodotech-${new Date().toISOString().slice(0, 10)}.csv`,
                )
              }
            >
              Descargar informe (Excel)
            </Button>
          </div>
          <ul className="mt-4 space-y-3">
            {rows.map((r) => {
              const key = `${r.type}:${r.slug}`;
              const missing = r.report.checks.filter((c) => !isCheckDone(c));
              return (
                <li
                  key={key}
                  className="rounded-xl border border-border bg-card"
                  data-compliance={key}
                >
                  <button
                    type="button"
                    aria-expanded={open === key}
                    onClick={() => setOpen(open === key ? null : key)}
                    className="flex min-h-12 w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left"
                  >
                    <span>
                      <span className="font-semibold">{r.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {r.type === "program" ? "Carrera" : "Curso"} · {r.report.modules} módulos ·{" "}
                        {r.report.classes} clases · {r.report.slides} diapositivas
                      </span>
                    </span>
                    <span
                      data-compliance-state
                      className={
                        r.report.complete
                          ? "rounded-full bg-teal/15 px-3 py-1 text-xs font-semibold text-teal"
                          : "rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold"
                      }
                    >
                      {r.report.complete
                        ? "Completa"
                        : `Incompleta: faltan ${missing.length} puntos`}
                    </span>
                  </button>
                  {open === key && (
                    <div className="border-t border-border p-4">
                      <table className="w-full text-sm">
                        <caption className="sr-only">Puntos de control de {r.title}</caption>
                        <thead>
                          <tr className="text-left text-xs text-muted-foreground">
                            <th className="py-1 font-semibold">Punto</th>
                            <th className="py-1 font-semibold">Hecho</th>
                            <th className="py-1 font-semibold">Estado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {r.report.checks.map((c) => (
                            <tr key={c.key} className="border-t border-border align-top">
                              <td className="py-2 pr-2">
                                {c.label}
                                {!isCheckDone(c) && c.missing.length > 0 && (
                                  <details className="mt-1 text-xs text-muted-foreground">
                                    <summary className="cursor-pointer">Ver qué falta</summary>
                                    <ul className="mt-1 list-disc pl-4">
                                      {c.missing.map((m) => (
                                        <li key={m}>{m}</li>
                                      ))}
                                    </ul>
                                  </details>
                                )}
                              </td>
                              <td className="py-2 pr-2 tabular-nums">
                                {c.done} / {c.total}
                              </td>
                              <td className="py-2">{isCheckDone(c) ? "Listo" : "Falta"}</td>
                            </tr>
                          ))}
                          <tr className="border-t border-border">
                            <td className="py-2 pr-2">Editable desde el panel</td>
                            <td className="py-2 pr-2">—</td>
                            <td className="py-2">Sí</td>
                          </tr>
                        </tbody>
                      </table>
                      <Button asChild variant="outline" className="mt-3 min-h-11">
                        <Link
                          to="/admin/academico/$type/$slug"
                          params={{ type: r.type, slug: r.slug }}
                        >
                          Editar en Gestión académica
                        </Link>
                      </Button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </AdminShell>
  );
}
