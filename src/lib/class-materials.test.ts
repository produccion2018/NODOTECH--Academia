import { describe, expect, it } from "vitest";
import { canPreview, materialMime } from "./class-materials";

describe("material de clase", () => {
  it("deduce el tipo de un PowerPoint cuando el celular no lo informa", () => {
    expect(materialMime(new File(["x"], "clase.pptx", { type: "" }))).toBe(
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    );
    expect(materialMime(new File(["x"], "clase.PPT", { type: "application/octet-stream" }))).toBe(
      "application/vnd.ms-powerpoint",
    );
    expect(materialMime(new File(["x"], "diapositivas.pdf", { type: "application/pdf" }))).toBe("application/pdf");
  });
  it("rechaza tipos que no son material", () => {
    expect(materialMime(new File(["x"], "programa.exe", { type: "application/x-msdownload" }))).toBeNull();
  });
  it("solo PDF e imágenes se ven dentro de la página", () => {
    expect(canPreview("application/pdf")).toBe(true);
    expect(canPreview("image/png")).toBe(true);
    expect(canPreview("application/vnd.ms-powerpoint")).toBe(false);
  });
});
