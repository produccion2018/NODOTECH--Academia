import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { db as supabase, ensureAccount, readWithSessionRetry } from "@/integrations/db/client";
import { ArrowRight, BookOpen, Building2, Presentation } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Ingresar | NODOTECH" },
      {
        name: "description",
        content:
          "Ingreso a NODOTECH para estudiantes, docentes y propietarios.",
      },
      { property: "og:title", content: "Ingresar | NODOTECH" },
      { property: "og:description", content: "Accede a tu aula virtual de NODOTECH." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

// Espacios reales de la plataforma (cada uno valida el acceso en la base).
const spaces = [
  {
    to: "/campus",
    icon: BookOpen,
    title: "Aula del estudiante",
    text: "Tus clases, presentaciones, actividades, evaluaciones, progreso y certificado.",
  },
  {
    to: "/admin",
    icon: Presentation,
    title: "Panel de docentes y propietarios",
    text: "Docentes: su área. Propietarios: toda la academia. Pide el código de verificación.",
  },
  {
    to: "/verificar",
    icon: Building2,
    title: "Verificar un certificado",
    text: "Cualquier persona puede comprobar un certificado con su código.",
  },
] as const;

function AuthPage() {
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Ingreso real (Neon Auth en la vista previa, Supabase Auth en el resto): la contraseña nunca pasa por nuestro código ni se guarda en texto plano.
  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setNotice("");
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") ?? "").trim(),
      password: String(form.get("password") ?? ""),
    });
    setBusy(false);
    if (error) {
      setNotice("El correo o la contraseña no coinciden. Revisa los datos e inténtalo de nuevo.");
      return;
    }
    await ensureAccount();
    await queryClient.invalidateQueries({ queryKey: ["auth-user"] });
    // Propietarios y docentes van directo al panel; estudiantes, a su aula.
    const staff = await readWithSessionRetry(
      async () => {
        const { data } = await supabase.rpc("staff_role");
        const row = (Array.isArray(data) ? data[0] : data) as { is_owner?: boolean; is_teacher?: boolean } | undefined;
        return Boolean(row?.is_owner || row?.is_teacher);
      },
      (isStaff) => !isStaff,
    ).catch(() => false);
    navigate({ to: staff ? "/admin" : "/campus" });
  }

  async function signup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setNotice("");
    const { data, error } = await supabase.auth.signUp({
      email: String(form.get("email") ?? "").trim(),
      password: String(form.get("password") ?? ""),
      options: { data: { full_name: String(form.get("full_name") ?? "").trim() }, emailRedirectTo: `${window.location.origin}/inscribirme` },
    });
    setBusy(false);
    if (error) {
      setNotice(`No pudimos crear la cuenta: ${error.message}`);
      return;
    }
    if (data.session) await ensureAccount(String(form.get("full_name") ?? "").trim());
    await queryClient.invalidateQueries({ queryKey: ["auth-user"] });
    if (data.session) navigate({ to: "/inscribirme" });
    else setNotice("Te enviamos un correo para confirmar tu cuenta. Después de confirmarla, completa la solicitud de inscripción.");
  }

  return (
    <PublicLayout>
      <section className="bg-mist py-14 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
            <span className="eyebrow">Acceso a la plataforma</span>
            <h1 className="mt-4 text-3xl font-extrabold text-primary">Ingresa a NODOTECH</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Aquí entran estudiantes, docentes y propietarios, cada uno con su correo y su contraseña. Propietarios y
              docentes pasan directo al panel. Si eres estudiante, crea tu cuenta para solicitar tu cupo: las clases
              se habilitan cuando tu inscripción es aprobada.
            </p>
            <Tabs defaultValue="ingresar" className="mt-6" onValueChange={() => setNotice("")}>
              <TabsList className="grid w-full grid-cols-2 bg-mist">
                <TabsTrigger value="ingresar">Ingresar</TabsTrigger>
                <TabsTrigger value="crear">Crear cuenta</TabsTrigger>
              </TabsList>
              <TabsContent value="ingresar">
                <form
                  className="mt-5 space-y-4"
                  onSubmit={login}
                >
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Correo electrónico</Label>
                    <Input
                      id="login-email"
                      name="email"
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      autoComplete="email"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-password">Contraseña</Label>
                      <Link
                        to="/recuperar"
                        className="text-xs font-semibold text-teal hover:underline"
                      >
                        ¿Olvidaste tu contraseña?
                      </Link>
                    </div>
                    <PasswordInput
                      id="login-password"
                      name="password"
                      required
                      autoComplete="current-password"
                    />
                  </div>
                  <Button type="submit" disabled={busy} className="w-full bg-primary text-primary-foreground">
                    {busy ? "Ingresando…" : "Ingresar"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="crear">
                <form className="mt-5 space-y-4" onSubmit={signup}>
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Nombre completo</Label>
                    <Input id="signup-name" name="full_name" required minLength={3} autoComplete="name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Correo electrónico</Label>
                    <Input id="signup-email" name="email" type="email" required placeholder="tu@correo.com" autoComplete="email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Crea una contraseña</Label>
                    <PasswordInput id="signup-password" name="password" required minLength={8} autoComplete="new-password" />
                    <p className="text-xs text-muted-foreground">Mínimo 8 caracteres.</p>
                  </div>
                  <Button type="submit" disabled={busy} className="w-full bg-primary text-primary-foreground">
                    {busy ? "Creando…" : "Crear mi cuenta"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            {notice && (
              <p
                className="mt-4 rounded-lg bg-gold/10 px-4 py-3 text-sm text-graphite"
                role="status"
              >
                {notice}
              </p>
            )}
            <p className="mt-6 border-t pt-5 text-sm text-muted-foreground">
              ¿Aún no estudias con nosotros?{" "}
              <Link to="/inscribirme" className="font-semibold text-teal hover:underline">
                Solicita tu inscripción gratuita
              </Link>
            </p>
          </div>

          <div>
            <span className="eyebrow">Después de ingresar</span>
            <h2 className="mt-4 text-2xl font-extrabold text-primary sm:text-3xl">
              Cada persona ve lo que le corresponde
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Con la misma cuenta entras al espacio que te asignaron.
            </p>
            <ul className="mt-6 divide-y rounded-2xl border bg-card">
              {spaces.map((space) => (
                <li key={space.to}>
                  <Link
                    to={space.to}
                    className="group flex items-center gap-4 px-5 py-4 transition hover:bg-mist/60"
                  >
                    <space.icon className="h-6 w-6 shrink-0 text-teal" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-primary">{space.title}</span>
                      <span className="block text-sm text-muted-foreground">{space.text}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-teal" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
