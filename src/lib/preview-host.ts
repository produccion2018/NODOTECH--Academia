import { useEffect, useState } from "react";

/**
 * El recorrido de muestra solo existe en las vistas previas de Vercel por rama (dominio con "-git-")
 * y en el equipo de desarrollo. En producción o en cualquier otro dominio no se muestra.
 */
export function isPreviewHost(hostname: string) {
  return (
    /-git-[a-z0-9-]+\.vercel\.app$/.test(hostname) ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  );
}

/** null mientras no se conoce el dominio (render del servidor). */
export function usePreviewHost() {
  const [preview, setPreview] = useState<boolean | null>(null);
  useEffect(() => setPreview(isPreviewHost(window.location.hostname)), []);
  return preview;
}
