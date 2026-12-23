import { useEffect } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { YOUTUBE_CHANNEL_ID, youtubeSubscribeUrl } from "@/data/academic-demo";

const PLATFORM_SCRIPT = "https://apis.google.com/js/platform.js";

/**
 * Botón oficial de suscripción de YouTube (developers.google.com/youtube/subscribe) cuando hay
 * un canal configurado. Sin canal, enlace que abre el cuadro "¿Suscribirte?" del propio YouTube.
 * La persona siempre confirma desde su cuenta; nada se activa sin su clic.
 */
export function YouTubeSubscribe() {
  useEffect(() => {
    if (!YOUTUBE_CHANNEL_ID || document.querySelector(`script[src="${PLATFORM_SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = PLATFORM_SCRIPT;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  if (YOUTUBE_CHANNEL_ID) {
    return (
      <div
        className="g-ytsubscribe"
        data-channelid={YOUTUBE_CHANNEL_ID}
        data-layout="default"
        data-count="default"
      />
    );
  }

  return (
    <Button asChild size="sm" variant="outline">
      <a href={youtubeSubscribeUrl()} target="_blank" rel="noreferrer">
        <Bell className="h-4 w-4" />
        Seguir el canal
      </a>
    </Button>
  );
}

/** Recordatorio junto al video de la clase. */
export function SubscribeReminder() {
  return (
    <div className="mt-4 flex flex-col gap-3 rounded-2xl border bg-card px-5 py-4 sm:flex-row sm:items-center">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-teal">
        <Bell className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-primary">Entérate cuando salga la próxima clase</p>
        <p className="text-xs leading-5 text-muted-foreground">
          Suscríbete al canal de NODOTECH en YouTube y activa la campanita para recibir el aviso de
          cada clase nueva.
        </p>
      </div>
      <YouTubeSubscribe />
    </div>
  );
}
