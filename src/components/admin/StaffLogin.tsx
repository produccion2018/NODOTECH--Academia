import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { db, ensureAccount } from "@/integrations/db/client";

/**
 * Ingreso del panel, dentro de /admin. El sitio público no tiene ningún enlace al panel.
 * Después de ingresar, la base decide qué ve cada cuenta y los propietarios pasan por el doble factor.
 */
export function StaffLogin() {
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const { error: e } = await db.auth.signInWithPassword({
      email: String(form.get("email") ?? "").trim(),
      password: String(form.get("password") ?? ""),
    });
    if (e) {
      setBusy(false);
      setError("El correo o la contraseña no coinciden.");
      return;
    }
    await ensureAccount();
    await queryClient.invalidateQueries();
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-sm rounded-2xl border bg-card p-6 sm:p-8">
      <h1 className="text-2xl font-extrabold text-foreground">Ingreso al panel</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Solo propietarios y docentes de NODOTECH.
      </p>
      <form className="mt-6 space-y-4" onSubmit={(e) => void submit(e)}>
        <div className="space-y-1">
          <Label htmlFor="staff-email">Correo electrónico</Label>
          <Input
            id="staff-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="staff-password">Contraseña</Label>
          <PasswordInput
            id="staff-password"
            name="password"
            autoComplete="current-password"
            required
            className="min-h-11"
          />
        </div>
        <Button type="submit" className="min-h-11 w-full" disabled={busy}>
          {busy ? "Ingresando…" : "Ingresar"}
        </Button>
        <Link to="/recuperar" className="block text-center text-sm text-muted-foreground underline">
          Olvidé mi contraseña
        </Link>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
