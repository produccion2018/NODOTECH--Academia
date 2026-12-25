import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ClassVideo } from "@/data/curriculum-types";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db, usesNeon } from "@/integrations/db/client";
import { embedUrl } from "@/lib/campus";
import { formatRelease, releaseInstant } from "@/lib/video-release";

/** Turno y hora del estudiante en esta carrera o curso (la base lo calcula con su inscripción). */
export function useMyShift(itemSlug: string | undefined) {
  const { user } = useCurrentUser();
  return useQuery({
    queryKey: ["my-shift", user?.id, itemSlug],
    enabled: usesNeon && Boolean(user && itemSlug),
    queryFn: async () => {
      const { data, error } = await db.rpc("my_shift", { _item_slug: itemSlug });
      if (error) throw error;
      return ((data ?? []) as { turno: string; hora: string }[])[0] ?? null;
    },
  });
}

/**
 * Video grabado de una clase. Si tiene fecha de estreno, el estudiante lo ve desde ese día a la hora
 * de su turno; antes ve cuándo se habilita. Sin inscripción (revisión del material, propietarios) se
 * muestra siempre. El enlace del video sigue en el temario: esto ordena cuándo aparece, no lo oculta.
 */
export function ClassVideoPlayer({
  video,
  itemSlug,
  pendingText,
}: {
  video: ClassVideo | undefined;
  itemSlug?: string | undefined;
  pendingText?: string;
}) {
  const shift = useMyShift(itemSlug);
  const [now, setNow] = useState(() => Date.now());
  const published = video?.status === "publicado" ? video : undefined;
  const src = published ? embedUrl(published.url) : null;
  const opens =
    published?.releaseDate && shift.data
      ? releaseInstant(published.releaseDate, shift.data.hora, shift.data.turno)
      : null;
  const waiting = opens !== null && opens.getTime() > now;

  // Se habilita solo cuando llega la hora, sin recargar la página.
  useEffect(() => {
    if (!waiting || !opens) return;
    const ms = Math.min(opens.getTime() - Date.now() + 1000, 2 ** 31 - 1);
    const t = window.setTimeout(() => setNow(Date.now()), ms);
    return () => window.clearTimeout(t);
  }, [waiting, opens]);

  if (!src) {
    return pendingText ? (
      <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
        {pendingText}
      </p>
    ) : null;
  }
  if (itemSlug && published?.releaseDate && shift.isLoading) {
    return <p className="text-sm text-muted-foreground">Cargando el video…</p>;
  }
  if (waiting && opens) {
    return (
      <div
        className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-border bg-black p-6 text-center text-white"
        data-video-waiting
      >
        <p className="text-base font-semibold">
          El video se habilita en tu turno ({shift.data!.turno})
        </p>
        <p className="text-sm text-white/80">{formatRelease(opens)}</p>
      </div>
    );
  }
  return (
    <div
      className="aspect-video overflow-hidden rounded-xl border border-border bg-black"
      data-video
    >
      <iframe
        src={src}
        title={published!.title}
        className="h-full w-full"
        allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
}
