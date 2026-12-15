import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Building2, Presentation } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Ingresar | NODOTECH" },
      {
        name: "description",
        content:
          "Ingresa a tu aula de NODOTECH o activa la invitación que recibiste al ser admitido.",
      },
      { property: "og:title", content: "Ingresar | NODOTECH" },
      { property: "og:description", content: "Accede a tu aula virtual de NODOTECH." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const spaces = [
  {
    to: "/aula",
    icon: BookOpen,
    title: "Portal del estudiante",
    text: "Tus cursos, clases, entregas, calificaciones y certificados.",
  },
  {
    to: "/docente",
    icon: Presentation,
    title: "Portal docente",
    text: "Cursos asignados, entregas por corregir y seguimiento de estudiantes.",
  },
  {
    to: "/institucional",
    icon: Building2,
    title: "Portal institucional",
    text: "Inscripciones, estudiantes, docentes, oferta académica y reportes.",
  },
] as const;

function AuthPage() {
  const [notice, setNotice] = useState("");

  function submit(event: React.FormEvent, message: string) {
    event.preventDefault();
    setNotice(message);
  }

  return (
    <PublicLayout>
      <section className="bg-mist py-14 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
            <span className="eyebrow">Acceso a la plataforma</span>
            <h1 className="mt-4 text-3xl font-extrabold text-primary">Ingresa a tu aula</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              El acceso se habilita cuando tu inscripción es aprobada. Si recibiste una invitación,
              actívala primero.
            </p>
            <Tabs defaultValue="ingresar" className="mt-6" onValueChange={() => setNotice("")}>
              <TabsList className="grid w-full grid-cols-2 bg-mist">
                <TabsTrigger value="ingresar">Ingresar</TabsTrigger>
                <TabsTrigger value="activar">Activar invitación</TabsTrigger>
              </TabsList>
              <TabsContent value="ingresar">
                <form
                  className="mt-5 space-y-4"
                  onSubmit={(event) =>
                    submit(
                      event,
                      "El ingreso con cuenta se habilitará cuando se conecte la plataforma. Mientras tanto puedes recorrer los espacios de demostración.",
                    )
                  }
                >
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Correo electrónico</Label>
                    <Input
                      id="login-email"
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      autoComplete="email"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-password">Contraseña</Label>
                      <button
                        type="button"
                        className="text-xs font-semibold text-teal hover:underline"
                        onClick={() =>
                          setNotice(
                            "La recuperación de contraseña se habilitará cuando se conecte la plataforma.",
                          )
                        }
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </div>
                    <Input
                      id="login-password"
                      type="password"
                      required
                      autoComplete="current-password"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground">
                    Ingresar
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="activar">
                <form
                  className="mt-5 space-y-4"
                  onSubmit={(event) =>
                    submit(
                      event,
                      "La activación de invitaciones se habilitará cuando se conecte la plataforma.",
                    )
                  }
                >
                  <div className="space-y-2">
                    <Label htmlFor="invite-email">Correo con el que te inscribiste</Label>
                    <Input id="invite-email" type="email" required placeholder="tu@correo.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="invite-code">Código de invitación</Label>
                    <Input id="invite-code" required placeholder="INV-000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="invite-password">Crea una contraseña</Label>
                    <Input
                      id="invite-password"
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground">
                    Activar mi acceso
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
            <span className="eyebrow">Vista de demostración</span>
            <h2 className="mt-4 text-2xl font-extrabold text-primary sm:text-3xl">
              Recorre los espacios de NODOTECH
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Cada espacio muestra datos ficticios para conocer cómo funcionará la plataforma.
              Ninguna acción guarda o envía información todavía.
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
