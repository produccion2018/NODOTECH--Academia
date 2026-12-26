import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { readFileChunked, uploadChunked } from "@/lib/class-materials";
import { AUDIO_TYPES, PHOTO_TYPES, type TeacherProfile } from "@/lib/teachers";

export const Route = createFileRoute("/admin/perfil")({
  head: () => ({
    meta: [{ title: "Mi perfil docente | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: ProfilePage,
});

/** Muestra un archivo guardado (foto o audio): la base decide si la persona puede leerlo. */
function useFileUrl(id: string | null) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!id) {
      setUrl(null);
      return;
    }
    let alive = true;
    let made: string | null = null;
    readFileChunked(id)
      .then(({ blob }) => {
        if (!alive) return;
        made = URL.createObjectURL(blob);
        setUrl(made);
      })
      .catch(() => alive && setUrl(null));
    return () => {
      alive = false;
      if (made) URL.revokeObjectURL(made);
    };
  }, [id]);
  return url;
}

/**
 * Perfil del docente: nombre visible, presentación escrita por el propio docente, foto o avatar, audio de
 * su voz y el enlace del video de su avatar. Lo ven el docente y los propietarios; nada es público.
 */
function ProfilePage() {
  const qc = useQueryClient();
  const { user } = useCurrentUser();
  const profile = useQuery({
    queryKey: ["my-teacher-profile", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await db
        .from("teacher_profiles")
        .select("*")
        .eq("user_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as TeacherProfile | null;
    },
  });

  const [name, setName] = useState("");
  const [presentation, setPresentation] = useState("");
  const [video, setVideo] = useState("");
  const [photoId, setPhotoId] = useState<string | null>(null);
  const [audioId, setAudioId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState<"" | "foto" | "audio" | "guardar">("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const p = profile.data;
    if (!p) return;
    setName(p.display_name);
    setPresentation(p.presentation);
    setVideo(p.avatar_video_url);
    setPhotoId(p.photo_file_id);
    setAudioId(p.audio_file_id);
  }, [profile.data]);

  const photoUrl = useFileUrl(photoId);
  const audioUrl = useFileUrl(audioId);

  async function upload(file: File | undefined, what: "foto" | "audio") {
    if (!file) return;
    const allowed = what === "foto" ? PHOTO_TYPES : AUDIO_TYPES;
    const mime =
      file.type === "audio/x-m4a" || file.name.endsWith(".m4a") ? "audio/mp4" : file.type;
    if (!allowed.includes(mime)) {
      setMessage(
        what === "foto"
          ? "La foto debe ser JPG, PNG o WEBP."
          : "El audio debe ser MP3, M4A, WAV u OGG.",
      );
      return;
    }
    setBusy(what);
    setMessage("");
    setProgress(0);
    try {
      const id = await uploadChunked(file, mime, "teacher-media", null, setProgress);
      if (what === "foto") setPhotoId(id);
      else setAudioId(id);
      setMessage(
        `${what === "foto" ? "Foto" : "Audio"} subido. Toca «Guardar perfil» para que quede guardado.`,
      );
    } catch (e) {
      setMessage(describeDbError(e as Error));
    } finally {
      setBusy("");
    }
  }

  async function save() {
    setBusy("guardar");
    setMessage("");
    const { error } = await db.rpc("teacher_save_profile", {
      _display_name: name,
      _presentation: presentation,
      _photo_file_id: photoId,
      _audio_file_id: audioId,
      _avatar_video_url: video.trim(),
    });
    setBusy("");
    if (error) {
      setMessage(describeDbError(error));
      return;
    }
    setMessage("Perfil guardado.");
    await qc.invalidateQueries({ queryKey: ["my-teacher-profile"] });
  }

  return (
    <AdminShell title="Mi perfil docente">
      <p className="max-w-2xl text-sm text-muted-foreground">
        Esto lo ves tú y los propietarios de NODOTECH. Escribe tu presentación con tus datos reales:
        la plataforma no inventa títulos ni cargos.
      </p>
      {profile.error && (
        <p className="mt-4 text-sm text-destructive">{describeDbError(profile.error)}</p>
      )}
      <div className="mt-6 grid max-w-3xl gap-6">
        <div className="space-y-1">
          <Label htmlFor="perfil-nombre">Nombre que verán los estudiantes</Label>
          <Input
            id="perfil-nombre"
            name="perfil-nombre"
            value={name}
            maxLength={120}
            onChange={(e) => setName(e.target.value)}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="perfil-presentacion">Tu presentación</Label>
          <Textarea
            id="perfil-presentacion"
            name="perfil-presentacion"
            rows={6}
            maxLength={4000}
            value={presentation}
            onChange={(e) => setPresentation(e.target.value)}
            placeholder="Quién eres, qué estudiaste, en qué trabajas y qué vas a enseñar."
          />
        </div>

        <section className="space-y-2 rounded-xl border p-4" aria-label="Foto o avatar">
          <h2 className="font-bold text-foreground">Foto o avatar</h2>
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="Tu foto o avatar"
              className="h-32 w-32 rounded-full border object-cover"
              data-photo
            />
          ) : (
            <p className="text-sm text-muted-foreground">Todavía no subiste una foto.</p>
          )}
          <Input
            type="file"
            name="perfil-foto"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy !== ""}
            onChange={(e) => void upload(e.target.files?.[0], "foto")}
            className="min-h-11"
          />
          {busy === "foto" && <p className="text-sm">Subiendo… {progress}%</p>}
        </section>

        <section className="space-y-2 rounded-xl border p-4" aria-label="Audio de tu voz">
          <h2 className="font-bold text-foreground">Audio de tu voz</h2>
          <p className="text-sm text-muted-foreground">
            Una grabación de tu voz (hasta 20 MB) para preparar tu clon.
          </p>
          {audioUrl ? (
            <audio controls src={audioUrl} className="w-full" data-audio />
          ) : (
            <p className="text-sm text-muted-foreground">Todavía no subiste un audio.</p>
          )}
          <Input
            type="file"
            name="perfil-audio"
            accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/wav,audio/ogg,audio/webm,.m4a"
            disabled={busy !== ""}
            onChange={(e) => void upload(e.target.files?.[0], "audio")}
            className="min-h-11"
          />
          {busy === "audio" && <p className="text-sm">Subiendo… {progress}%</p>}
        </section>

        <div className="space-y-1">
          <Label htmlFor="perfil-video">Enlace del video de tu avatar (opcional)</Label>
          <Input
            id="perfil-video"
            name="perfil-video"
            type="url"
            placeholder="https://www.youtube.com/watch?v=…"
            value={video}
            onChange={(e) => setVideo(e.target.value)}
            className="min-h-11"
          />
          <p className="text-xs text-muted-foreground">
            El video de cada clase lo pones en «Material y videos».
          </p>
        </div>

        <div>
          <Button
            type="button"
            name="guardar-perfil"
            className="min-h-11"
            disabled={busy !== ""}
            onClick={() => void save()}
          >
            {busy === "guardar" ? "Guardando…" : "Guardar perfil"}
          </Button>
          {message && (
            <p role="status" className="mt-3 text-sm text-foreground">
              {message}
            </p>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
