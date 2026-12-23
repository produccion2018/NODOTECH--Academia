import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, MailCheck } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/recuperar")({
  head: () => ({
    meta: [{ title: "Recuperar contraseña | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: RecoverPage,
});

type Step = "correo" | "codigo" | "clave" | "listo";

const steps: Array<{ id: Step; label: string }> = [
  { id: "correo", label: "Correo" },
  { id: "codigo", label: "Código" },
  { id: "clave", label: "Nueva contraseña" },
];

/**
 * Recuperación con código de un solo uso enviado al correo registrado: 6 dígitos, vence a los
 * 15 minutos y admite 5 intentos. En la demostración no se envía ningún correo.
 */
function RecoverPage() {
  const [step, setStep] = useState<Step>("correo");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState({ first: "", second: "" });
  const mismatch = password.second !== "" && password.first !== password.second;
  const weak = password.first !== "" && password.first.length < 8;
  const currentIndex = steps.findIndex((item) => item.id === step);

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
            <h1 className="mt-5 text-3xl font-extrabold text-primary">Recupera tu contraseña</h1>

            {step !== "listo" && (
              <ol className="mt-5 flex gap-2 text-xs font-semibold">
                {steps.map((item, index) => (
                  <li
                    key={item.id}
                    className={`flex-1 border-t-2 pt-2 ${
                      index <= currentIndex
                        ? "border-teal text-primary"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {index + 1}. {item.label}
                  </li>
                ))}
              </ol>
            )}

            {step === "correo" && (
              <form
                className="mt-6 space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setStep("codigo");
                }}
              >
                <p className="text-sm leading-6 text-muted-foreground">
                  Escribe el correo con el que te registraste y te enviaremos un código de 6
                  dígitos.
                </p>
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
                  Enviar código
                </Button>
              </form>
            )}

            {step === "codigo" && (
              <form
                className="mt-6 space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (code.length === 6) setStep("clave");
                }}
              >
                <div className="flex gap-3 rounded-xl border border-teal/30 bg-teal/5 px-4 py-3 text-sm">
                  <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <p className="leading-6 text-primary">
                    Si {email} tiene una cuenta, le llegará un código que vence en 15 minutos.
                    Revisa también el spam. En esta versión de demostración no se envían correos:
                    escribe cualquier número de 6 dígitos.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recover-code">Código</Label>
                  <InputOTP id="recover-code" maxLength={6} value={code} onChange={setCode}>
                    <InputOTPGroup>
                      {[0, 1, 2, 3, 4, 5].map((slot) => (
                        <InputOTPSlot key={slot} index={slot} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground"
                  disabled={code.length !== 6}
                >
                  Verificar código
                </Button>
                <button
                  type="button"
                  className="text-xs font-semibold text-teal hover:underline"
                  onClick={() => {
                    setCode("");
                    setStep("correo");
                  }}
                >
                  No me llegó: enviar otro código
                </button>
              </form>
            )}

            {step === "clave" && (
              <form
                className="mt-6 space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!mismatch && !weak) setStep("listo");
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor="new-password">Nueva contraseña</Label>
                  <PasswordInput
                    id="new-password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password.first}
                    onChange={(event) => setPassword({ ...password, first: event.target.value })}
                  />
                  {weak && <p className="text-xs text-destructive">Mínimo 8 caracteres.</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="repeat-password">Repite la contraseña</Label>
                  <PasswordInput
                    id="repeat-password"
                    required
                    autoComplete="new-password"
                    value={password.second}
                    onChange={(event) => setPassword({ ...password, second: event.target.value })}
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

            {step === "listo" && (
              <div className="mt-6 space-y-4">
                <p className="flex gap-3 rounded-xl border border-teal/30 bg-teal/5 px-4 py-3 text-sm text-primary">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  Tu contraseña quedaría actualizada. En esta versión de demostración no se guarda.
                </p>
                <Button asChild className="w-full bg-primary text-primary-foreground">
                  <Link to="/auth">Ingresar</Link>
                </Button>
              </div>
            )}

            <p className="mt-6 border-t pt-5 text-sm text-muted-foreground">
              ¿Ya no tienes acceso a ese correo?{" "}
              <Link to="/contacto" className="font-semibold text-teal hover:underline">
                Escríbenos
              </Link>{" "}
              con tu número de documento. Verificamos tu identidad y actualizamos el correo.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
