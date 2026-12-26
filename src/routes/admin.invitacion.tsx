import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { courses, programs } from "@/data/catalog";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db, ensureAccount } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import type { StaffArea } from "@/lib/staff";
import type { InvitationInfo } from "@/lib/teachers";

export const Route = createFileRoute("/admin/invitacion")({
  validateSearch: (search: Record<string, unknown>) => ({
    codigo: typeof search["codigo"] === "string" ? search["codigo"] : "",
  }),
  head: () => ({
    meta: [{ title: "Invitación docente | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: InvitationPage,
});

const areaLabel = (a: StaffArea) =>
  (a.type === "program"
    ? programs.find((p) => p.slug === a.slug)?.title
    : courses.find((c) => c.slug === a.slug)?.title) ?? a.slug;

/**
 * El docente abre el enlace que le mandó un propietario: ve a quién va dirigido, crea su cuenta con ese
 * correo (o entra si ya la tiene) y acepta. La base comprueba el correo y le da acceso solo a sus áreas.
 * Esta página no tiene enlaces desde el sitio público.
 */
function InvitationPage() {
  const { codigo } = Route.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  const [mode, setMode] = useState<"crear" | "ingresar">("crear");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const info = useQuery({
    queryKey: ["teacher-invitation", codigo],
    enabled: Boolean(codigo),
    queryFn: async () => {
      const { data, error } = await db.rpc("teacher_invitation_info", { _token: codigo });
      if (error) throw error;
      return ((data ?? []) as InvitationInfo[])[0] ?? null;
    },
  });
  const inv = info.data;

  async function accept() {
    setBusy(true);
    setMessage("");
    let { error } = await db.rpc("accept_teacher_invitation", { _token: codigo });
    if (error) {
      // Justo después de crear la cuenta el token puede tardar un momento.
      await db.auth.getSession();
      await new Promise((r) => setTimeout(r, 800));
      ({ error } = await db.rpc("accept_teacher_invitation", { _token: codigo }));
    }
    setBusy(false);
    if (error) {
      setMessage(describeDbError(error));
      return;
    }
    await queryClient.invalidateQueries();
    await navigate({ to: "/admin" });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!inv) return;
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    setBusy(true);
    setMessage("");
    if (mode === "crear") {
      const name = String(form.get("full_name") ?? "").trim() || inv.full_name;
      const { data, error } = await db.auth.signUp({
        email: inv.email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) {
        setBusy(false);
        setMessage(`No pudimos crear la cuenta: ${error.message}`);
        return;
      }
      if (!data.session) {
        setBusy(false);
        setMessage(
          "Te enviamos un correo para confirmar la cuenta. Confírmala y vuelve a abrir este enlace.",
        );
        return;
      }
      await ensureAccount(name);
    } else {
      const { error } = await db.auth.signInWithPassword({ email: inv.email, password });
      if (error) {
        setBusy(false);
        setMessage("La contraseña no coincide.");
        return;
      }
      await ensureAccount();
    }
    await queryClient.invalidateQueries({ queryKey: ["auth-user"] });
    await accept();
  }

  const sameEmail = user?.email?.toLowerCase() === inv?.email;

  return (
    <main className="min-h-screen bg-mist px-4 py-12">
      <div className="mx-auto max-w-md rounded-2xl border bg-card p-6 sm:p-8">
        <p className="text-sm font-bold tracking-wide text-teal">NODOTECH</p>
        <h1 className="mt-1 text-2xl font-extrabold text-foreground">Invitación para docentes</h1>

        {!codigo ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Falta el código. Abre el enlace completo que te mandaron.
          </p>
        ) : info.isLoading ? (
          <p className="mt-4 text-sm text-muted-foreground">Revisando la invitación…</p>
        ) : info.error ? (
          <p className="mt-4 text-sm text-destructive">{describeDbError(info.error)}</p>
        ) : !inv ? (
          <p className="mt-4 text-sm text-destructive" data-invitation-state="no-existe">
            Esta invitación no existe. Revisa que el enlace esté completo.
          </p>
        ) : inv.status !== "pendiente" ? (
          <p className="mt-4 text-sm text-destructive" data-invitation-state={inv.status}>
            {inv.status === "aceptada"
              ? "Esta invitación ya fue usada. Entra al panel con tu correo y tu contraseña en /admin."
              : inv.status === "vencida"
                ? "Esta invitación venció. Pide una nueva a NODOTECH."
                : "Esta invitación fue anulada. Pide una nueva a NODOTECH."}
          </p>
        ) : (
          <div data-invitation-state="pendiente">
            <p className="mt-4 text-sm text-foreground">
              Hola, <strong>{inv.full_name}</strong>. Te invitaron a enseñar en:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground">
              {inv.areas.map((a) => (
                <li key={`${a.type}:${a.slug}`}>
                  {a.type === "program" ? "Carrera" : "Curso"}: {areaLabel(a)}
                </li>
              ))}
            </ul>

            {user && sameEmail ? (
              <Button
                type="button"
                name="aceptar-invitacion"
                className="mt-6 min-h-11 w-full"
                disabled={busy}
                onClick={() => void accept()}
              >
                {busy ? "Aceptando…" : "Aceptar la invitación"}
              </Button>
            ) : user ? (
              <div className="mt-6 space-y-3">
                <p className="text-sm text-destructive">
                  Entraste con otro correo. Esta invitación es para {inv.email}.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11 w-full"
                  onClick={() => void db.auth.signOut().then(() => queryClient.invalidateQueries())}
                >
                  Salir y usar {inv.email}
                </Button>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={(e) => void submit(e)}>
                <div className="flex gap-2" role="tablist" aria-label="Cuenta">
                  {(
                    [
                      ["crear", "Crear mi cuenta"],
                      ["ingresar", "Ya tengo cuenta"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={mode === id}
                      onClick={() => setMode(id)}
                      className={`min-h-11 flex-1 rounded-lg text-sm font-semibold ${
                        mode === id ? "bg-navy text-white" : "border text-muted-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {mode === "crear" && (
                  <div className="space-y-1">
                    <Label htmlFor="inv-nombre">Tu nombre</Label>
                    <Input
                      id="inv-nombre"
                      name="full_name"
                      defaultValue={inv.full_name}
                      autoComplete="name"
                      className="min-h-11"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <Label htmlFor="inv-correo">Correo</Label>
                  <Input id="inv-correo" value={inv.email} readOnly className="min-h-11 bg-muted" />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="inv-clave">
                    {mode === "crear" ? "Crea tu contraseña" : "Tu contraseña"}
                  </Label>
                  <PasswordInput
                    id="inv-clave"
                    name="password"
                    required
                    minLength={8}
                    autoComplete={mode === "crear" ? "new-password" : "current-password"}
                    className="min-h-11"
                  />
                </div>
                <Button
                  type="submit"
                  name="enviar-invitacion"
                  className="min-h-11 w-full"
                  disabled={busy}
                >
                  {busy
                    ? "Un momento…"
                    : mode === "crear"
                      ? "Crear cuenta y aceptar"
                      : "Entrar y aceptar"}
                </Button>
              </form>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              Después vas a configurar tu código de verificación (doble factor) y completar tu
              perfil.
            </p>
          </div>
        )}
        {message && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
