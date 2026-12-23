import { useEffect, useState } from "react";
import { isClassContentReady, loadClassContent } from "@/data/classes";

/** Descarga el contenido de las clases de un curso y avisa cuando ya se puede mostrar. */
export function useClassContent(slug: string) {
  const [, refresh] = useState(0);
  const [failedSlug, setFailedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (isClassContentReady(slug)) return;
    let active = true;
    loadClassContent(slug)
      .then(() => active && refresh((n) => n + 1))
      .catch(() => active && setFailedSlug(slug));
    return () => {
      active = false;
    };
  }, [slug]);

  return { ready: isClassContentReady(slug), failed: failedSlug === slug };
}
