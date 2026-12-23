import { useEffect, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { KeyRound } from "lucide-react";
import { FormField } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

type Enrollment = { factorId: string; qr: string; secret: string };

/**
 * Doble factor obligatorio para propietarios (TOTP de Supabase Auth: Google Authenticator, Authy, etc.).
 * La base exige sesión con doble factor (aal2) en las políticas de escritura del panel, así que
 * saltarse esta pantalla en el navegador no da permisos.
 */
export function OwnerMfa({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const aal = useQuery({
    queryKey: ["mfa-aal"],
    retry: 1,
    queryFn: async () => {
      const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (error) throw error;
      const factors = await supabase.auth.mfa.listFactors();
      if (factors.error) throw factors.error;
      return {
        current: data.currentLevel,
        verified: factors.data.totp.filter((f) => f.status === "verified"),
      };
    },
  });
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const needsEnroll = aal.data && aal.data.verified.length === 0;

  useEffect(() => {
    if (!needsEnroll || enrollment) return;
    let cancelled = false;
    (async () => {
      // Limpia intentos de registro que quedaron sin verificar.
      const factors = await supabase.auth.mfa.listFactors();
      for (const f of factors.data?.all ?? [])
        if (f.status === "unverified") await supabase.auth.mfa.unenroll({ factorId: f.id });
      const { data, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        friendlyName: `NODOTECH ${Date.now()}`,
      });
      if (cancelled) return;
      if (enrollError) setError(`No se pudo iniciar el doble factor: ${enrollError.message}`);
      else setEnrollment({ factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
    })();
    return () => {
      cancelled = true;
    };
  }, [needsEnroll, enrollment]);

  async function verify(event: React.FormEvent) {
    event.preventDefault();
    const factorId = enrollment?.factorId ?? aal.data?.verified[0]?.id;
    if (!factorId) return;
    setBusy(true);
    setError("");
    const { error: verifyError } = await supabase.auth.mfa.challengeAndVerify({
      factorId,
      code: code.trim(),
    });
    setBusy(false);
    if (verifyError) {
      setError("El código no es válido o venció. Usa el código que muestra ahora tu aplicación.");
      return;
    }
    setCode("");
    await queryClient.invalidateQueries();
  }

  if (aal.isLoading)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Comprobando doble factor…
      </p>
    );
  if (aal.error)
    return (
      <p className="text-sm text-destructive">
        No se pudo comprobar el doble factor: {(aal.error as Error).message}
      </p>
    );
  if (aal.data?.current === "aal2") return <>{children}</>;

  return (
    <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-6">
      <KeyRound className="size-8 text-teal" aria-hidden="true" />
      <h1 className="mt-3 text-xl font-extrabold text-foreground">Verificación en dos pasos</h1>
      {needsEnroll ? (
        <>
          <p className="mt-2 text-sm text-muted-foreground">
            Las cuentas de propietarios necesitan doble factor. Escanea el código con Google
            Authenticator, Authy o Microsoft Authenticator y escribe los 6 números.
          </p>
          {enrollment ? (
            <>
              <img
                src={enrollment.qr}
                alt="Código QR para la aplicación de autenticación"
                className="mx-auto mt-4 size-48 rounded-lg bg-white p-2"
              />
              <p className="mt-2 break-all text-center font-mono text-xs text-muted-foreground">
                Clave manual: {enrollment.secret}
              </p>
            </>
          ) : (
            !error && <p className="mt-4 text-sm text-muted-foreground">Preparando código…</p>
          )}
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Escribe el código de 6 números de tu aplicación de autenticación.
        </p>
      )}
      <form onSubmit={verify} className="mt-5 space-y-4">
        <FormField label="Código de verificación">
          <Input
            className="h-11 text-center font-mono text-lg tracking-[0.4em]"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            required
          />
        </FormField>
        <Button type="submit" className="min-h-11 w-full" disabled={busy || code.length !== 6}>
          {busy ? "Verificando…" : "Verificar"}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
