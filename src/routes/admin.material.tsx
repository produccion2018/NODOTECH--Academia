import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ClassMaterialsManager } from "@/components/admin/ClassMaterialsManager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { courses, programs } from "@/data/catalog";
import type { ClassVideo } from "@/data/curriculum-types";
import { db } from "@/integrations/db/client";
import { describeDbError, useContentOverrides } from "@/lib/admin";
import { baseCurriculum, findOverride } from "@/lib/content-overrides";
import { useStaff, type StaffArea } from "@/lib/staff";
import { useClassVideos } from "@/lib/teachers";

export const Route = createFileRoute("/admin/material")({
  head: () => ({
    meta: [{ title: "Material y videos | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: MaterialPage,
});

const titleOf = (a: StaffArea) =>
  (a.type === "program"
    ? programs.find((p) => p.slug === a.slug)?.title
    : courses.find((c) => c.slug === a.slug)?.title) ?? a.slug;

type Part = { id: string; title: string; group: string };

/**
 * El docente (o un propietario) carga, en cada clase de su área, el enlace del video grabado con su clon
 * y sus PDF o presentaciones. No cambia el temario: el video va a class_videos y el material a
 * class_materials. La base rechaza cualquier carrera o curso que no sea del área del docente.
 */
function MaterialPage() {
  const { isOwner, areas } = useStaff();
  const overrides = useContentOverrides();
  const options: StaffArea[] = useMemo(
    () =>
      isOwner
        ? [
            ...programs
              .filter((p) => p.published)
              .map((p) => ({ type: "program" as const, slug: p.slug })),
            ...courses
              .filter((c) => c.published)
              .map((c) => ({ type: "course" as const, slug: c.slug })),
          ]
        : areas,
    [isOwner, areas],
  );
  const [key, setKey] = useState("");
  useEffect(() => {
    if (!key && options[0]) setKey(`${options[0].type}:${options[0].slug}`);
  }, [key, options]);
  const area = options.find((a) => `${a.type}:${a.slug}` === key);

  const parts: Part[] = useMemo(() => {
    if (!area) return [];
    const curriculum =
      findOverride(overrides.data, area.type, area.slug)?.data.curriculum ??
      baseCurriculum(area.type, area.slug);
    if (!curriculum) return [];
    const list: Part[] = [
      { id: "bienvenida", title: "Clase 00 · Bienvenida", group: "Para empezar" },
      { id: "introduccion", title: "Introducción", group: "Para empezar" },
    ];
    const seen = new Set<string>();
    let n = 0;
    for (const stage of curriculum.stages)
      for (const m of stage.modules) {
        list.push({ id: m.id, title: `Presentación del módulo: ${m.title}`, group: m.title });
        for (const u of m.units)
          for (const c of u.classes) {
            if (seen.has(c.id)) continue;
            seen.add(c.id);
            n += 1;
            list.push({
              id: c.id,
              title: `Clase ${String(n).padStart(2, "0")}: ${c.title}`,
              group: m.title,
            });
          }
      }
    return list;
  }, [area, overrides.data]);

  const videos = useClassVideos(area?.type ?? "", area?.slug ?? "");

  return (
    <AdminShell title="Material y videos">
      <p className="max-w-3xl text-sm text-muted-foreground">
        En cada clase pega el enlace del video de tu clon (YouTube o Vimeo) y sube tus PDF o
        presentaciones. Solo aparecen tus carreras y cursos.
      </p>
      {options.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">
          Todavía no tienes carreras o cursos asignados.
        </p>
      ) : (
        <>
          <div className="mt-6 max-w-md space-y-1">
            <Label htmlFor="material-area">Carrera o curso</Label>
            <select
              id="material-area"
              name="material-area"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="h-11 w-full rounded-md border bg-background px-3 text-sm"
            >
              {options.map((a) => (
                <option key={`${a.type}:${a.slug}`} value={`${a.type}:${a.slug}`}>
                  {a.type === "program" ? "Carrera" : "Curso"} · {titleOf(a)}
                </option>
              ))}
            </select>
          </div>
          {videos.error && (
            <p className="mt-4 text-sm text-destructive">{describeDbError(videos.error)}</p>
          )}
          <ul className="mt-6 max-w-4xl space-y-2">
            {area &&
              parts.map((p, i) => (
                <li key={p.id}>
                  {(i === 0 || parts[i - 1]!.group !== p.group) && (
                    <h2 className="mb-2 mt-6 font-bold text-foreground">{p.group}</h2>
                  )}
                  <PartRow area={area} part={p} video={videos.data?.[p.id]} />
                </li>
              ))}
          </ul>
        </>
      )}
    </AdminShell>
  );
}

function PartRow({
  area,
  part,
  video,
}: {
  area: StaffArea;
  part: Part;
  video: ClassVideo | undefined;
}) {
  const [open, setOpen] = useState(false);
  return (
    <details
      className="rounded-xl border bg-card"
      data-part={part.id}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-2 text-sm">
        <span className="font-semibold text-foreground">{part.title}</span>
        <span className="shrink-0 text-xs text-muted-foreground">
          {video?.status === "publicado"
            ? "Video publicado"
            : video
              ? "Video en borrador"
              : "Sin video"}
        </span>
      </summary>
      {open && (
        <div className="space-y-6 border-t p-4">
          <VideoForm area={area} part={part} video={video} />
          <div>
            <h3 className="mb-2 text-sm font-bold text-foreground">PDF y presentaciones</h3>
            <ClassMaterialsManager itemType={area.type} itemSlug={area.slug} classId={part.id} />
          </div>
        </div>
      )}
    </details>
  );
}

function VideoForm({
  area,
  part,
  video,
}: {
  area: StaffArea;
  part: Part;
  video: ClassVideo | undefined;
}) {
  const qc = useQueryClient();
  const [url, setUrl] = useState(video?.url ?? "");
  const [status, setStatus] = useState<"borrador" | "publicado">(
    video?.status === "publicado" ? "publicado" : "borrador",
  );
  const [release, setRelease] = useState(video?.releaseDate ?? "");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(remove = false) {
    setBusy(true);
    setMessage("");
    const clean = url.trim();
    const payload =
      remove || !clean
        ? null
        : {
            url: clean,
            provider: /vimeo\.com/.test(clean) ? "vimeo" : "youtube",
            title: part.title,
            status,
            ...(release ? { releaseDate: release } : {}),
          };
    const { error } = await db.rpc("set_class_video", {
      _item_type: area.type,
      _item_slug: area.slug,
      _class_id: part.id,
      _video: payload,
    });
    setBusy(false);
    if (error) {
      setMessage(describeDbError(error));
      return;
    }
    if (!payload) setUrl("");
    setMessage(payload ? "Video guardado." : "Video quitado.");
    await qc.invalidateQueries({ queryKey: ["class-videos"] });
  }

  return (
    <div className="space-y-3" data-video-form>
      <h3 className="text-sm font-bold text-foreground">Video de la clase</h3>
      <div className="space-y-1">
        <Label htmlFor={`v-url-${part.id}`}>Enlace del video (YouTube o Vimeo)</Label>
        <Input
          id={`v-url-${part.id}`}
          name="clase-video-url"
          type="url"
          placeholder="https://www.youtube.com/watch?v=…"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="min-h-11"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor={`v-estado-${part.id}`}>Estado</Label>
          <select
            id={`v-estado-${part.id}`}
            name="clase-video-estado"
            value={status}
            onChange={(e) => setStatus(e.target.value as "borrador" | "publicado")}
            className="h-11 w-full rounded-md border bg-background px-3 text-sm"
          >
            <option value="borrador">Borrador (no lo ven los estudiantes)</option>
            <option value="publicado">Publicado</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor={`v-estreno-${part.id}`}>Fecha de estreno (opcional)</Label>
          <Input
            id={`v-estreno-${part.id}`}
            name="clase-video-estreno"
            type="date"
            value={release}
            onChange={(e) => setRelease(e.target.value)}
            className="min-h-11"
          />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Con fecha de estreno, ese día el video se habilita a la hora del turno de cada estudiante
        (mañana, tarde o noche).
      </p>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          name="guardar-video"
          className="min-h-11"
          disabled={busy || !url.trim()}
          onClick={() => void save()}
        >
          {busy ? "Guardando…" : "Guardar video"}
        </Button>
        {video && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={busy}
            onClick={() => void save(true)}
          >
            Quitar video
          </Button>
        )}
      </div>
      {message && (
        <p role="status" className="text-sm text-foreground">
          {message}
        </p>
      )}
    </div>
  );
}
