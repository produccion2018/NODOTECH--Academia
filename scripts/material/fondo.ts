/**
 * Dibuja la textura de las diapositivas oscuras: el nombre NODOTECH repetido, apenas más claro que
 * el fondo. Solo hace falta correrlo si cambia el color de fondo.
 *
 *   bun scripts/material/fondo.ts
 */
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { slideColors, slideTexture } from "../../src/lib/slide-theme";

const publicDir = join(import.meta.dirname, "../../public");
const rows = Array.from({ length: 14 }, (_, row) => {
  const words = "NODOTECH ".repeat(9);
  return `<text x="${-160 - (row % 3) * 170}" y="${70 + row * 80}" xml:space="preserve">${words}</text>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
<rect width="1600" height="900" fill="${slideColors.dark}"/>
<g transform="skewX(-10) translate(80 0)" font-family="Inter" font-weight="700" font-size="74" letter-spacing="-4" fill="${slideColors.darkTexture}">${rows.join("")}</g>
</svg>`;
const png = new Resvg(svg, {
  font: { fontFiles: [join(publicDir, "fonts/Inter-Bold.ttf")], loadSystemFonts: false },
})
  .render()
  .asPng();
await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(join(publicDir, slideTexture));
