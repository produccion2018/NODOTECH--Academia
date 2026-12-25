import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db as supabase } from "@/integrations/db/client";
import { describeDbError, logAudit } from "@/lib/admin";
import {
  evaluationDefaults,
  useInstitutionSettings,
  type EvaluationDefaults,
  type Institution,
} from "@/lib/settings";

export const Route = createFileRoute("/admin/configuracion")({
  head: () => ({
    meta: [{ title: "Configuración | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: SettingsAdmin,
});

const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const noticeEvents = [
  ["nueva_inscripcion", "Aviso a propietarios: nueva inscripción"],
  ["confirmacion_inscripcion", "Al estudiante: inscripción recibida"],
  ["estado_inscripcion", "Al estudiante: inscripción aprobada o rechazada"],
  ["actividad_estado", "Al estudiante: actividad revisada"],
  ["trabajo_final", "Aviso a propietarios: trabajo final entregado"],
  ["trabajo_final_estado", "Al estudiante: trabajo final revisado"],
  ["certificado_solicitud", "Aviso a propietarios: solicitud de certificado"],
  ["certificado", "Al estudiante: certificado emitido"],
] as const;

/** Hora (Colombia) a la que se habilita el video de una clase en cada turno. */
const shiftDefaults: Record<string, string> = {
  Mañana: "09:00",
  Tarde: "14:00",
  Noche: "19:00",
  "Fines de semana": "09:00",
};

/** Datos institucionales y parámetros. Todo se guarda en la base (institution_settings) y queda en la auditoría. */
function SettingsAdmin() {
  const queryClient = useQueryClient();
  const settings = useInstitutionSettings();
  const [institution, setInstitution] = useState<Institution>({
    nombre: "NODOTECH",
    ciudad: "",
    correo_contacto: "",
    telefono: "",
    sitio: "",
  });
  const [admins, setAdmins] = useState("");
  const [people, setPeople] = useState("");
  const [policy, setPolicy] = useState({
    version_consentimiento: "ley-1581-v1",
    politica_url: "/privacidad",
  });
  const [evaluation, setEvaluation] = useState<EvaluationDefaults>(evaluationDefaults);
  const [message, setMessage] = useState("");
  const [notices, setNotices] = useState<Record<string, boolean>>({});
  const [shifts, setShifts] = useState<Record<string, string>>(shiftDefaults);

  useEffect(() => {
    const s = settings.data;
    if (!s) return;
    if (s["institucion"])
      setInstitution((prev) => ({ ...prev, ...(s["institucion"] as Partial<Institution>) }));
    if (Array.isArray(s["correos_admin"])) setAdmins((s["correos_admin"] as string[]).join("\n"));
    if (Array.isArray(s["responsables"]))
      setPeople(
        (s["responsables"] as { nombre: string; cargo: string; area: string }[])
          .map((p) => `${p.nombre} | ${p.cargo} | ${p.area}`)
          .join("\n"),
      );
    if (s["politicas"]) setPolicy((prev) => ({ ...prev, ...(s["politicas"] as object) }));
    if (s["notificaciones"] && typeof s["notificaciones"] === "object")
      setNotices(s["notificaciones"] as Record<string, boolean>);
    if (s["turnos"] && typeof s["turnos"] === "object")
      setShifts((prev) => ({ ...prev, ...(s["turnos"] as Record<string, string>) }));
    if (s["evaluacion"])
      setEvaluation((prev) => ({ ...prev, ...(s["evaluacion"] as Partial<EvaluationDefaults>) }));
  }, [settings.data]);

  async function save(key: string, value: unknown, label: string) {
    setMessage("");
    const { data } = await supabase.auth.getSession();
    const { error } = await supabase.from("institution_settings").upsert({
      key,
      value,
      updated_at: new Date().toISOString(),
      updated_by: data.session?.user?.id ?? null,
    });
    if (error) return setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    await logAudit("configuracion.guardada", key);
    setMessage(`${label}: guardado.`);
    await queryClient.invalidateQueries({ queryKey: ["institution-settings"] });
  }

  const adminList = admins
    .split(/[\n,;]/)
    .map((a) => a.trim())
    .filter(Boolean);
  const badAdmins = adminList.filter((a) => !emailRe.test(a));

  return (
    <AdminShell title="Configuración">
      {settings.error && (
        <p className="mb-4 text-sm text-destructive">{describeDbError(settings.error)}</p>
      )}
      {message && (
        <p role="status" className="mb-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-card p-5">
          <h2 className="font-bold text-foreground">Datos institucionales</h2>
          <div className="mt-4 grid gap-3">
            {(
              [
                ["nombre", "Nombre"],
                ["ciudad", "Ciudad"],
                ["correo_contacto", "Correo de contacto"],
                ["telefono", "Teléfono"],
                ["sitio", "Sitio web"],
              ] as const
            ).map(([k, label]) => (
              <div key={k} className="space-y-1">
                <Label htmlFor={`inst-${k}`}>{label}</Label>
                <Input
                  id={`inst-${k}`}
                  value={institution[k]}
                  onChange={(e) => setInstitution({ ...institution, [k]: e.target.value })}
                  className="min-h-11"
                />
              </div>
            ))}
          </div>
          <Button
            className="mt-4 min-h-11"
            onClick={() => save("institucion", institution, "Datos institucionales")}
          >
            Guardar datos
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-5">
          <h2 className="font-bold text-foreground">Correos de propietarios</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Reciben el aviso de cada nueva inscripción, trabajo final y solicitud de certificado.
            Uno por línea.
          </p>
          <Textarea
            aria-label="Correos de propietarios"
            className="mt-3"
            rows={5}
            value={admins}
            onChange={(e) => setAdmins(e.target.value)}
          />
          {badAdmins.length > 0 && (
            <p className="mt-2 text-sm text-destructive">Revisa: {badAdmins.join(", ")}</p>
          )}
          <Button
            className="mt-4 min-h-11"
            disabled={badAdmins.length > 0}
            onClick={() => save("correos_admin", adminList, "Correos de propietarios")}
          >
            Guardar correos
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-5">
          <h2 className="font-bold text-foreground">Responsables académicos</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Una persona por línea: Nombre | Cargo | Área. Solo datos confirmados.
          </p>
          <Textarea
            aria-label="Responsables académicos"
            className="mt-3"
            rows={5}
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />
          <Button
            className="mt-4 min-h-11"
            onClick={() =>
              save(
                "responsables",
                people
                  .split("\n")
                  .map((l) => l.split("|").map((x) => x.trim()))
                  .filter((p) => p[0])
                  .map(([nombre = "", cargo = "", area = ""]) => ({ nombre, cargo, area })),
                "Responsables",
              )
            }
          >
            Guardar responsables
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-5">
          <h2 className="font-bold text-foreground">Parámetros de repaso y evaluación</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Valores iniciales al guardar los repasos de un programa.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(
              [
                ["prep_seconds", "Preparación (s)"],
                ["eval_seconds", "Evaluación rápida (s)"],
                ["per_question_seconds", "Máximo por respuesta (s)"],
                ["question_count", "Preguntas por intento"],
                ["attempts_allowed", "Intentos"],
                ["nota_minima", "Nota mínima (0 a 5)"],
              ] as const
            ).map(([k, label]) => (
              <div key={k} className="space-y-1">
                <Label htmlFor={`ev-${k}`}>{label}</Label>
                <Input
                  id={`ev-${k}`}
                  type="number"
                  min={0}
                  step={k === "nota_minima" ? 0.1 : 1}
                  value={evaluation[k]}
                  onChange={(e) => setEvaluation({ ...evaluation, [k]: Number(e.target.value) })}
                  className="min-h-11"
                />
              </div>
            ))}
          </div>
          <Button
            className="mt-4 min-h-11"
            onClick={() => save("evaluacion", evaluation, "Parámetros de evaluación")}
          >
            Guardar parámetros
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-5" aria-label="Turnos">
          <h2 className="font-bold text-foreground">Turnos de los videos</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            El estudiante elige su turno al inscribirse. El día de estreno de una clase, su video se
            habilita a esta hora (Colombia). «Fines de semana» se habilita el sábado siguiente.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {Object.keys(shiftDefaults).map((turno) => (
              <div key={turno} className="space-y-1">
                <Label htmlFor={`turno-${turno}`}>{turno}</Label>
                <Input
                  id={`turno-${turno}`}
                  name={`turno-${turno}`}
                  type="time"
                  value={shifts[turno] ?? ""}
                  onChange={(e) => setShifts({ ...shifts, [turno]: e.target.value })}
                  className="min-h-11"
                />
              </div>
            ))}
          </div>
          <Button
            className="mt-4 min-h-11"
            name="guardar-turnos"
            disabled={Object.values(shifts).some((h) => !/^\d{2}:\d{2}$/.test(h))}
            onClick={() => save("turnos", shifts, "Turnos de los videos")}
          >
            Guardar turnos
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-5 lg:col-span-2">
          <h2 className="font-bold text-foreground">Avisos por correo</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Elige qué correos automáticos se envían. Un aviso apagado queda registrado en Correos como
            “Desactivado” y no se manda.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {noticeEvents.map(([key, label]) => (
              <li key={key}>
                <label htmlFor={`aviso-${key}`} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm">
                  <input
                    id={`aviso-${key}`}
                    type="checkbox"
                    className="size-5 accent-[var(--color-teal,currentColor)]"
                    checked={notices[key] !== false}
                    onChange={(e) => setNotices({ ...notices, [key]: e.target.checked })}
                  />
                  {label}
                </label>
              </li>
            ))}
          </ul>
          <Button className="mt-4 min-h-11" onClick={() => save("notificaciones", notices, "Avisos por correo")}>
            Guardar avisos
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-5 lg:col-span-2">
          <h2 className="font-bold text-foreground">Políticas</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="pol-version">Versión del consentimiento de datos (Ley 1581)</Label>
              <Input
                id="pol-version"
                value={policy.version_consentimiento}
                onChange={(e) => setPolicy({ ...policy, version_consentimiento: e.target.value })}
                className="min-h-11"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="pol-url">Página de la política de tratamiento de datos</Label>
              <Input
                id="pol-url"
                value={policy.politica_url}
                onChange={(e) => setPolicy({ ...policy, politica_url: e.target.value })}
                className="min-h-11"
              />
            </div>
          </div>
          <Button className="mt-4 min-h-11" onClick={() => save("politicas", policy, "Políticas")}>
            Guardar políticas
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Las firmas y los responsables que firman certificados se gestionan en Certificados &gt;
            Firmas. Los correos se envían con Resend cuando el servidor tiene RESEND_API_KEY y
            RESEND_FROM; sin ellos, quedan registrados como “Sin configurar”.
          </p>
        </section>
      </div>
    </AdminShell>
  );
}
