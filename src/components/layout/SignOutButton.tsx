import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { db, usesNeon } from "@/integrations/db/client";
import { cn } from "@/lib/utils";

/** Cierra la sesión. En Neon también anula el doble factor de propietario de esta cuenta. */
export function SignOutButton({
  className,
  label = "Salir",
}: {
  className?: string;
  label?: string;
}) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    if (usesNeon) await db.rpc("owner_mfa_signout");
    await db.auth.signOut();
    queryClient.setQueryData(["auth-user"], null);
    queryClient.removeQueries({ predicate: (q) => q.queryKey[0] !== "auth-user" });
    setBusy(false);
    void navigate({ to: "/" });
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className={cn("min-h-11 text-foreground", className)}
      onClick={() => void signOut()}
      disabled={busy}
    >
      <LogOut aria-hidden="true" />
      {busy ? "Saliendo…" : label}
    </Button>
  );
}
