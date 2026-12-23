import { readStoredFile } from "@/lib/files";

export type CertificateData = {
  holder_name: string | null;
  course_title: string;
  item_type: string | null;
  hours: number | null;
  duration: string | null;
  issued_at: string;
  verification_code: string;
  signers: { full_name: string; role_title: string; signature_file_id?: string | null }[];
};

const NAVY: [number, number, number] = [12, 58, 98];
const TEAL: [number, number, number] = [0, 144, 132];
const GOLD: [number, number, number] = [218, 153, 44];

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("No se pudo leer la firma"));
    reader.readAsDataURL(blob);
  });
}

/**
 * Genera el PDF del certificado de finalización con los datos guardados en la base.
 * El logotipo se dibuja con las mismas formas y colores del componente Logo. Las firmas son las imágenes que
 * los propietarios cargaron en el panel; si una firma no tiene imagen, se muestra solo el nombre y el cargo.
 */
export async function downloadCertificatePdf(
  cert: CertificateData,
  origin = window.location.origin,
) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = 297;
  const H = 210;

  doc.setDrawColor(...NAVY);
  doc.setLineWidth(1.2);
  doc.rect(10, 10, W - 20, H - 20);
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.4);
  doc.rect(14, 14, W - 28, H - 28);

  // Logotipo NODOTECH
  const lx = W / 2 - 34;
  const ly = 24;
  doc.setFillColor(...NAVY);
  doc.roundedRect(lx, ly, 14, 14, 4.3, 4.3, "F");
  doc.setDrawColor(150, 170, 190);
  doc.setLineWidth(0.6);
  doc.line(lx + 4, ly + 9.8, lx + 10, ly + 3.8);
  doc.setFillColor(...TEAL);
  doc.circle(lx + 4, ly + 9.8, 1.2, "F");
  doc.circle(lx + 7, ly + 6.8, 1.2, "F");
  doc.setFillColor(...GOLD);
  doc.circle(lx + 10, ly + 3.8, 1.2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...NAVY);
  doc.text("NODO", lx + 17, ly + 10);
  doc.setTextColor(...TEAL);
  doc.text("TECH", lx + 17 + doc.getTextWidth("NODO"), ly + 10);

  doc.setTextColor(60, 60, 60);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text("NODOTECH Academia otorga el presente", W / 2, 56, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(...NAVY);
  doc.text("CERTIFICADO DE FINALIZACIÓN", W / 2, 70, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);
  doc.text("a", W / 2, 82, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(20, 20, 20);
  doc.text(cert.holder_name ?? "", W / 2, 95, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);
  const kind = cert.item_type === "program" ? "la carrera" : "el curso";
  doc.text(`por haber completado ${kind}`, W / 2, 106, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(...TEAL);
  doc.text(cert.course_title, W / 2, 116, { align: "center", maxWidth: W - 60 });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  const intensity = [cert.hours ? `${cert.hours} horas` : "", cert.duration ?? ""]
    .filter(Boolean)
    .join(" · ");
  const date = new Date(cert.issued_at).toLocaleDateString("es-CO", { dateStyle: "long" });
  doc.text([intensity, `Emitido el ${date}`].filter(Boolean).join("  ·  "), W / 2, 126, {
    align: "center",
  });

  // Firmas
  const signers = cert.signers.slice(0, 3);
  const slot = (W - 60) / Math.max(signers.length, 1);
  for (let i = 0; i < signers.length; i++) {
    const s = signers[i]!;
    const cx = 30 + slot * i + slot / 2;
    if (s.signature_file_id) {
      try {
        const blob = await readStoredFile(s.signature_file_id);
        const data = await blobToDataUrl(blob);
        const format =
          blob.type === "image/png" ? "PNG" : blob.type === "image/webp" ? "WEBP" : "JPEG";
        doc.addImage(data, format, cx - 22, 140, 44, 16);
      } catch {
        // Sin permiso o sin imagen: queda solo nombre y cargo.
      }
    }
    doc.setDrawColor(120, 120, 120);
    doc.setLineWidth(0.3);
    doc.line(cx - 30, 158, cx + 30, 158);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(20, 20, 20);
    doc.text(s.full_name, cx, 163, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.text(s.role_title, cx, 168, { align: "center", maxWidth: slot - 6 });
  }

  doc.setFontSize(8);
  doc.setTextColor(90, 90, 90);
  doc.text(
    `Código de verificación: ${cert.verification_code}  ·  Verifícalo en ${origin}/verificar?codigo=${cert.verification_code}`,
    W / 2,
    184,
    { align: "center" },
  );
  doc.text(
    "Certificado de finalización de formación propia de NODOTECH. No es un título oficial ni habilita para el ejercicio profesional.",
    W / 2,
    189,
    { align: "center" },
  );
  doc.save(`certificado-nodotech-${cert.verification_code}.pdf`);
}
