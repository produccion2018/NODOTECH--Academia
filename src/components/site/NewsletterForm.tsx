import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { db as supabase } from "@/integrations/db/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const { error: insertError } = await supabase.from("newsletter_subscribers").insert({ email: email.trim().toLowerCase(), consent: true, source: "sitio" });
    setLoading(false);
    if (insertError) {
      setError(insertError.code === "23505" ? "Este correo ya está inscrito." : "No pudimos registrar el correo. Inténtalo de nuevo.");
      return;
    }
    setDone(true);
    setEmail("");
  }

  if (done) return <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal"><CheckCircle2 className="h-5 w-5" />Tu correo quedó registrado para las novedades.</p>;

  return (
    <form onSubmit={submit} className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@correo.com" aria-label="Correo electrónico" className={dark ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50" : "bg-background"} />
        <Button type="submit" disabled={loading} className="bg-teal text-accent-foreground hover:bg-teal/90">
          {loading ? "Registrando…" : "Suscribirme"}<ArrowRight className="h-4 w-4" />
        </Button>
      </div>
      <p className={dark ? "text-xs text-primary-foreground/55" : "text-xs text-muted-foreground"}>Solo novedades académicas. Puedes solicitar la baja cuando quieras.</p>
      {error && <p className="text-xs text-gold" role="alert">{error}</p>}
    </form>
  );
}
