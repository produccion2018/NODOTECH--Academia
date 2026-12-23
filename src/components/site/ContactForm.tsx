import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { db as supabase } from "@/integrations/db/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    const { error: insertError } = await supabase.from("contact_messages").insert({
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim().toLowerCase(),
      subject: String(form.get("subject") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
    });
    setLoading(false);
    if (insertError) { setError("No pudimos enviar el mensaje. Revisa los campos e inténtalo de nuevo."); return; }
    setDone(true);
  }

  if (done) return <div className="rounded-2xl border border-teal/30 bg-teal/5 p-8 text-center"><CheckCircle2 className="mx-auto h-10 w-10 text-teal" /><h2 className="mt-4 text-xl font-bold text-primary">Mensaje recibido</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Gracias por escribirnos. Tu consulta quedó registrada para revisión del equipo administrativo.</p></div>;

  return <form onSubmit={submit} className="space-y-5 rounded-2xl border bg-card p-6 shadow-soft sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="contact-name">Nombre completo</Label><Input id="contact-name" name="name" minLength={2} maxLength={120} required placeholder="Tu nombre" /></div><div className="space-y-2"><Label htmlFor="contact-email">Correo electrónico</Label><Input id="contact-email" name="email" type="email" required placeholder="tu@correo.com" /></div></div><div className="space-y-2"><Label htmlFor="contact-subject">Asunto</Label><Input id="contact-subject" name="subject" minLength={2} maxLength={160} required placeholder="¿Sobre qué quieres preguntarnos?" /></div><div className="space-y-2"><Label htmlFor="contact-message">Mensaje</Label><Textarea id="contact-message" name="message" minLength={10} maxLength={4000} required rows={6} placeholder="Cuéntanos tu duda con algunos detalles…" /></div>{error && <p className="text-sm text-destructive" role="alert">{error}</p>}<Button type="submit" disabled={loading} className="bg-primary text-primary-foreground">{loading ? "Enviando…" : "Enviar mensaje"}<Send className="h-4 w-4" /></Button></form>;
}
