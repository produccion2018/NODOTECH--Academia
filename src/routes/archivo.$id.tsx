import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { readStoredFile } from "@/lib/files";

export const Route = createFileRoute("/archivo/$id")({
  head: () => ({
    meta: [{ title: "Material de clase · NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: StoredFile,
});

/** Muestra un PDF o imagen subido desde el panel. La base decide si quien lo pide puede verlo. */
function StoredFile() {
  const { id } = Route.useParams();
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let objectUrl: string | null = null;
    readStoredFile(id)
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        window.location.replace(objectUrl);
        setUrl(objectUrl);
      })
      .catch((e: unknown) =>
        setError(e instanceof Error ? e.message : "No se pudo abrir el archivo"),
      );
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id]);

  return (
    <main className="grid min-h-screen place-items-center bg-mist p-6 text-center">
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : url ? (
        <a className="text-sm font-semibold text-teal underline" href={url}>
          Abrir archivo
        </a>
      ) : (
        <p role="status" className="text-sm text-muted-foreground">
          Abriendo archivo…
        </p>
      )}
    </main>
  );
}
