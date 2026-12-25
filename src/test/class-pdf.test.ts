import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  cachedClassContent,
  contentLibraries,
  coursesWithContent,
  loadClassContent,
} from "@/data/classes";
import type { CurriculumClass } from "@/data/curriculum-types";
import { buildClassPdf, pdfFileName, type PdfAssets } from "@/lib/class-pdf";

const publicDir = join(process.cwd(), "public");
const font = (file: string) => readFileSync(join(publicDir, "fonts", file)).toString("base64");
const assets: PdfAssets = {
  fonts: {
    regular: font("Inter-Regular.ttf"),
    bold: font("Inter-Bold.ttf"),
    mono: font("JetBrainsMono-Regular.ttf"),
  },
  image: async () => null,
};

function classOf(source: string, title: string): CurriculumClass {
  const content = cachedClassContent(source, title);
  if (!content) throw new Error(`No existe ${title}`);
  return { id: "prueba", title, ...content };
}

describe("imagen educativa y preguntas de preparación", () => {
  it.each([...coursesWithContent, ...contentLibraries])(
    "están en cada clase de %s",
    async (source) => {
      const content = await loadClassContent(source);
      const seen = new Set<string>();
      for (const [title, cls] of Object.entries(content ?? {})) {
        const slides = cls.presentation?.slides ?? [];
        const image = slides.find((s) => s.id === "imagen");
        expect(image?.image, title).toMatch(/^\/material\/.+\.svg$/);
        expect(existsSync(join(publicDir, image!.image!)), image!.image).toBe(true);
        expect(image!.imageAlt!.length, title).toBeGreaterThan(40);
        expect(image!.note, title).toBeTruthy();
        expect(seen.has(image!.image!), title).toBe(false);
        seen.add(image!.image!);
        const review = slides.find((s) => s.id === "repaso");
        expect(review?.title, title).toBe("Preguntas de preparación");
        expect(review?.points?.length, title).toBe(3);
        expect(cls.presentation?.pdfDownloadEnabled, title).toBe(true);
      }
    },
  );
});

describe("PDF de una clase", () => {
  it("lleva una página por diapositiva y después el material de estudio", async () => {
    await loadClassContent("javascript-desde-cero");
    const cls = classOf("javascript-desde-cero", "Variables con let y const");
    const slides = cls.presentation!.slides.length;
    const doc = await buildClassPdf(cls.presentation!, cls, assets);
    expect(doc.getNumberOfPages()).toBeGreaterThan(slides);
    expect(doc.getPageInfo(1).pageContext.mediaBox.topRightX).toBe(960);
    expect(doc.getPageInfo(slides + 1).pageContext.mediaBox.topRightX).toBe(595);
    expect(doc.output().startsWith("%PDF-")).toBe(true);
  });

  it("reparte en varias páginas una diapositiva que no entra", async () => {
    const doc = await buildClassPdf(
      {
        title: "Larga",
        objectives: [],
        pdfDownloadEnabled: true,
        slides: [
          {
            id: "a",
            title: "Muchas",
            points: Array.from({ length: 40 }, (_, i) => `Punto ${i} 🌿`),
          },
        ],
      },
      undefined,
      assets,
    );
    expect(doc.getNumberOfPages()).toBeGreaterThan(1);
  });

  it("pone un nombre de archivo sin tildes ni signos", () => {
    expect(pdfFileName("¿Qué es una red? LAN, WAN")).toBe("nodotech-que-es-una-red-lan-wan.pdf");
  });
});
