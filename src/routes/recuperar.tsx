import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MailCheck } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/recuperar")({
  validateSearch: (search: Record<string, unknown>): { codigo?: string } =>
    typeof search["codigo"] === "string" && search["codigo"] ? { codigo: search["codigo"] } : {},
  head: () => ({
    meta: [{ title: "Recuperar contraseña | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: RecoverPage,
});

function RecoverPage() {
  const { codigo } = Route.useSearch();
  const [sentTo, setSentTo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState({ first: "", second: "" });
  const [saved, setSaved] = useState(false);
  const mismatch = password.second !== "" && password.first !== password.second;
  const weak = password.first !== "" && password.first.length < 8;

  return (
    <PublicLayout>
      <section className="bg-mist py-14 sm:py-20">
        <div className="container-site max-w-xl">
          <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-teal"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver a ingresar
            </Link>

            {codigo ? (
              <>
                <h1 className="mt-5 text-3xl font-extrabold text-primary">
                  Crea una nueva contraseña
                </h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Usa al menos 8 caracteres. El enlace del correo vence a la hora de enviado.
                </p>
                {saved ? (
                  <p className="mt-6 rounded-xl border border-teal/30 bg-teal/5 px-4 py-3 text-sm text-primary">
                    Tu contraseña quedaría actualizada. En esta versión de demostración no se
                    guarda.
                  </p>
                ) : (
                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (!mismatch && !weak) setSaved(true);
                    }}
                  >
                    <div className="space-y-2">
                      <Label htmlFor="new-password">Nueva contraseña</Label>
                      <Input
                        id="new-password"
                        type="password"
                        required
                        minLength={8}
                        autoComplete="new-password"
                        value={password.first}
                        onChange={(event) =>
                          setPassword({ ...password, first: event.target.value })
                        }
                      />
                      {weak && <p className="text-xs text-destructive">Mínimo 8 caracteres.</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="repeat-password">Repite la contraseña</Label>
                      <Input
                        id="repeat-password"
                        type="password"
                        required
                        autoComplete="new-password"
                        value={password.second}
                        onChange={(event) =>
                          setPassword({ ...password, second: event.target.value })
                        }
                      />
                      {mismatch && (
                        <p className="text-xs text-destructive">Las contraseñas no coinciden.</p>
                      )}
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground"
                      disabled={mismatch || weak}
                    >
                      Guardar contraseña
                    </Button>
                  </form>
                )}
              </>
            ) : (
              <>
                <h1 className="mt-5 text-3xl font-extrabold text-primary">
                  Recupera tu contraseña
                </h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Escribe el correo con el que te registraste. Te enviaremos un enlace para crear
                  una contraseña nueva.
                </p>
                {sentTo ? (
                  <div className="mt-6 flex gap-3 rounded-xl border border-teal/30 bg-teal/5 px-4 py-3 text-sm">
                    <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <p className="leading-6 text-primary">
                      Si {sentTo} tiene una cuenta, le llegará un enlace en unos minutos. Revisa
                      también la carpeta de spam. En esta versión de demostración todavía no se
                      envían correos.
                    </p>
                  </div>
                ) : (
                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setSentTo(email);
                    }}
                  >
                    <div className="space-y-2">
                      <Label htmlFor="recover-email">Correo electrónico</Label>
                      <Input
                        id="recover-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="tu@correo.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-primary text-primary-foreground">
                      Enviar enlace
                    </Button>
                  </form>
                )}
                <p className="mt-6 border-t pt-5 text-sm text-muted-foreground">
                  ¿Ya no tienes acceso a ese correo?{" "}
                  <Link to="/contacto" className="font-semibold text-teal hover:underline">
                    Escríbenos
                  </Link>{" "}
                  con tu número de documento y te ayudamos.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
