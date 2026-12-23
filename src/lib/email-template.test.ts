import { describe, expect, it } from "vitest";
import { renderEmail } from "./email-template";

describe("plantilla de correo", () => {
  it("escapa el contenido y arma HTML y texto", () => {
    const { html, text } = renderEmail(
      "Solicitud recibida",
      "Hola <b>Ana</b>\nTu solicitud está en revisión.",
      "https://nodotech.example/campus",
    );
    expect(html).toContain("&lt;b&gt;Ana&lt;/b&gt;");
    expect(html).not.toContain("<b>Ana</b>");
    expect(html).toContain("NODOTECH");
    expect(html).toContain('href="https://nodotech.example/campus"');
    expect(text).toContain("Tu solicitud está en revisión.");
    expect(text).toContain("NODOTECH Academia");
  });

  it("no pone enlaces que no sean https", () => {
    const { html } = renderEmail("Aviso", "Texto", "javascript:alert(1)");
    expect(html).not.toContain("javascript:");
  });
});
