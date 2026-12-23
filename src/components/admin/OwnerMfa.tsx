import { useEffect, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { KeyRound } from "lucide-react";
import { FormField } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import QRCode from "qrcode";
import {
  db as supabase,
  readWithSessionRetry,
  rpcWithRetry,
  usesNeon,
} from "@/integrations/db/client";

type Enrollment = { factorId: string; qr: string; secret: string; uri?: string };

/**
 * Doble factor obligatorio para propietarios (TOTP de Supabase Auth: Google Authenticator, Authy, etc.).
 * La base exige sesión con doble factor (aal2) en las políticas de escritura del panel, así que
 * saltarse esta pantalla en el navegador no da permisos.
 */
export function OwnerMfa({ children }: { children: ReactNode }) {
  return usesNeon ? (
    <NeonOwnerMfa>{children}</NeonOwnerMfa>
  ) : (
    <SupabaseOwnerMfa>{children}</SupabaseOwnerMfa>
  );
}

function SupabaseOwnerMfa({ children }: { children: ReactNode }) {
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
    <MfaCard
      needsEnroll={Boolean(needsEnroll)}
      enrollment={enrollment}
      code={code}
      setCode={setCode}
      busy={busy}
      error={error}
      onSubmit={verify}
    />
  );
}

/**
 * Doble factor de propietarios con Neon: Neon Auth no trae TOTP, así que la clave y la verificación
 * viven en la base (owner_mfa_enroll / owner_mfa_verify). Las políticas de escritura exigen
 * is_owner_aal2(), que solo es verdadero después de un código correcto, durante 8 horas o hasta salir.
 */
function NeonOwnerMfa({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const status = useQuery({
    queryKey: ["mfa-aal"],
    retry: 1,
    queryFn: () =>
      readWithSessionRetry(
        async () => {
          const { data, error } = await supabase.rpc("owner_mfa_status");
          if (error) throw error;
          const row = (Array.isArray(data) ? data[0] : data) as
            { is_owner: boolean; enrolled: boolean; verified: boolean } | undefined;
          return row ?? { is_owner: false, enrolled: false, verified: false };
        },
        (row) => !row.is_owner,
      ),
  });
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const needsEnroll = Boolean(status.data && !status.data.enrolled);

  useEffect(() => {
    if (!needsEnroll || enrollment) return;
    let cancelled = false;
    (async () => {
      const { data, error: enrollError } = await rpcWithRetry("owner_mfa_enroll", {});
      if (cancelled) return;
      const row = (Array.isArray(data) ? data[0] : data) as
        { secret: string; otpauth_uri: string } | undefined;
      if (enrollError || !row) {
        setError(`No se pudo iniciar el doble factor: ${enrollError?.message ?? "sin respuesta"}`);
        return;
      }
      const qr = await QRCode.toDataURL(row.otpauth_uri, { margin: 1, width: 384 });
      if (!cancelled)
        setEnrollment({ factorId: "neon", qr, secret: row.secret, uri: row.otpauth_uri });
    })();
    return () => {
      cancelled = true;
    };
  }, [needsEnroll, enrollment]);

  async function verify(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { data, error: verifyError } = await supabase.rpc("owner_mfa_verify", {
      _code: code.trim(),
    });
    setBusy(false);
    if (verifyError) {
      setError(verifyError.message);
      return;
    }
    if (data !== true) {
      setError("El código no es válido o venció. Usa el código que muestra ahora tu aplicación.");
      return;
    }
    setCode("");
    // La base acaba de confirmar el código: se muestra el panel sin esperar otra lectura del estado
    // (las escrituras igual las exige la base), y se reinician las consultas que fallaron antes (403).
    queryClient.setQueryData(["mfa-aal"], { is_owner: true, enrolled: true, verified: true });
    await queryClient.resetQueries({ predicate: (q) => q.queryKey[0] !== "mfa-aal" });
  }

  if (status.isLoading)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Comprobando doble factor…
      </p>
    );
  if (status.error)
    return (
      <p className="text-sm text-destructive">
        No se pudo comprobar el doble factor: {(status.error as Error).message}
      </p>
    );
  if (status.data?.verified) return <>{children}</>;

  return (
    <MfaCard
      needsEnroll={needsEnroll}
      enrollment={enrollment}
      code={code}
      setCode={setCode}
      busy={busy}
      error={error}
      onSubmit={verify}
    />
  );
}

function MfaCard({
  needsEnroll,
  enrollment,
  code,
  setCode,
  busy,
  error,
  onSubmit,
}: {
  needsEnroll: boolean;
  enrollment: Enrollment | null;
  code: string;
  setCode: (value: string) => void;
  busy: boolean;
  error: string;
  onSubmit: (event: React.FormEvent) => void;
}) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-6">
      <KeyRound className="size-8 text-teal" aria-hidden="true" />
      <h1 className="mt-3 text-xl font-extrabold text-foreground">Verificación en dos pasos</h1>
      {needsEnroll ? (
        <>
          <p className="mt-2 text-sm text-muted-foreground">
            Es una protección extra: además de tu contraseña, se pide un código que solo tu celular
            conoce. Se configura una sola vez.
          </p>
          {enrollment ? (
            <EnrollSteps enrollment={enrollment} />
          ) : (
            !error && <p className="mt-4 text-sm text-muted-foreground">Preparando código…</p>
          )}
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Escribe el código de 6 números de tu aplicación de autenticación.
        </p>
      )}
      <form onSubmit={onSubmit} className="mt-5 space-y-4">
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

/**
 * Pasos para configurar el código desde el mismo celular (no se puede escanear la propia pantalla):
 * copiar la clave o abrir la app con el enlace otpauth. En computador se puede escanear el QR.
 */
function EnrollSteps({ enrollment }: { enrollment: Enrollment }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(enrollment.secret);
      setCopied(true);
    } catch {
      // Sin permiso de portapapeles: se selecciona el texto para copiarlo a mano.
      const el = document.getElementById("clave-manual");
      if (el) window.getSelection()?.selectAllChildren(el);
    }
  }
  return (
    <div className="mt-4 space-y-4">
      <ol className="list-decimal space-y-2 pl-5 text-sm text-foreground">
        <li>
          Instala en tu celular <strong>Google Authenticator</strong> (gratis, en la tienda de
          apps).
        </li>
        <li>
          Toca <strong>Copiar clave</strong>. En la app toca <strong>+</strong>, elige{" "}
          <strong>Ingresar clave de configuración</strong>, escribe NODOTECH como nombre y pega la
          clave.
        </li>
        <li>La app muestra 6 números. Escríbelos abajo y toca Verificar.</li>
      </ol>
      <Button type="button" className="min-h-12 w-full text-base" onClick={() => void copy()}>
        {copied ? "Clave copiada" : "Copiar clave"}
      </Button>
      {enrollment.uri && (
        <Button asChild variant="outline" className="min-h-12 w-full text-base">
          <a href={enrollment.uri}>Abrir la app de códigos</a>
        </Button>
      )}
      <p id="clave-manual" className="break-all text-center font-mono text-sm text-foreground">
        Clave manual: {enrollment.secret}
      </p>
      <p className="text-center text-xs text-muted-foreground">
        Si sales a la app y vuelves, la clave es la misma.
      </p>
      <img
        src={enrollment.qr}
        alt="Código QR para la aplicación de autenticación"
        className="mx-auto hidden size-48 rounded-lg bg-white p-2 sm:block"
      />
      <details className="rounded-lg border p-3 text-sm sm:hidden">
        <summary className="cursor-pointer font-medium">
          Tengo otro celular o tablet: ver código QR
        </summary>
        <img
          src={enrollment.qr}
          alt="Código QR para la aplicación de autenticación"
          className="mx-auto mt-3 size-48 rounded-lg bg-white p-2"
        />
      </details>
    </div>
  );
}
