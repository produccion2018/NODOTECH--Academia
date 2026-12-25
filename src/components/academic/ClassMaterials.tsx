import { FileText } from "lucide-react";
import { MaterialFile } from "@/components/academic/MaterialFile";
import { KIND_LABEL, useClassMaterials, type MaterialKind } from "@/lib/class-materials";
import { formatSize } from "@/lib/library";

const ORDER: MaterialKind[] = [
  "diapositivas",
  "presentacion",
  "guia",
  "complementario",
  "ejercicio",
];
const HEADINGS: Record<MaterialKind, string> = {
  diapositivas: "Diapositivas",
  presentacion: "Presentación para descargar",
  guia: "Guía de estudio",
  complementario: "Material complementario",
  ejercicio: "Ejercicios prácticos",
};

/**
 * Archivos que los propietarios subieron para esta clase. La base solo entrega lo publicado
 * y solo a quien tiene la inscripción aprobada en esta carrera o curso. Si no hay nada, no se muestra.
 */
export function ClassMaterials({
  itemType,
  itemSlug,
  classId,
}: {
  itemType: string;
  itemSlug: string;
  classId: string;
}) {
  const { data } = useClassMaterials(itemType, itemSlug, classId);
  const list = (data ?? []).filter((m) => m.published);
  if (!list.length) return null;
  // Si un propietario subió sus propias diapositivas en PDF, se abren solas. Las generadas ya se ven
  // en la presentación de la clase: su PDF queda para ver o descargar con un toque.
  const firstPdf = list.find(
    (m) => m.kind === "diapositivas" && m.mime_type === "application/pdf" && m.source !== "generado",
  );
  return (
    <section
      aria-labelledby="material-clase"
      className="space-y-5 rounded-lg border bg-card p-4 sm:p-6"
      data-class-materials
    >
      <h2 id="material-clase" className="text-lg font-semibold">
        Diapositivas y material de la clase
      </h2>
      {ORDER.map((kind) => {
        const items = list.filter((m) => m.kind === kind);
        if (!items.length) return null;
        return (
          <div key={kind} className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {HEADINGS[kind]}
            </h3>
            <ul className="space-y-4">
              {items.map((m) => (
                <li key={m.id} className="space-y-2" data-material={m.title}>
                  <p className="flex items-start gap-2 font-medium">
                    <FileText className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden />
                    <span>
                      {m.title}
                      <span className="block text-xs font-normal text-muted-foreground">
                        {KIND_LABEL[m.kind]} · {formatSize(m.size_bytes)}
                        {m.mime_type.includes("powerpoint") ||
                        m.mime_type.includes("presentationml")
                          ? " · se abre con PowerPoint, Google Slides o la app de tu celular"
                          : ""}
                      </span>
                    </span>
                  </p>
                  <MaterialFile material={m} openAtStart={m.id === firstPdf?.id} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
