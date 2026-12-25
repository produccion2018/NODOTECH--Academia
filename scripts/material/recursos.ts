import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import type { PdfAssets, Picture } from "../../src/lib/class-pdf";
import { slideColors } from "../../src/lib/slide-theme";

/** Tipografías e imágenes leídas del disco, para armar los PDF sin navegador. */
const publicDir = join(import.meta.dirname, "../../public");
const font = (file: string) => join(publicDir, "fonts", file);

const render = (svg: string | Buffer, width: number) =>
  new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: {
      fontFiles: ["Inter-Regular.ttf", "Inter-Bold.ttf", "JetBrainsMono-Regular.ttf"].map(font),
      loadSystemFonts: false,
      defaultFontFamily: "Inter",
    },
  }).render();

const cache = new Map<string, Promise<Picture | null>>();

async function read(src: string, ratio?: number): Promise<Picture | null> {
  if (!src.startsWith("/")) return null;
  const file = join(publicDir, src);
  if (src.endsWith(".svg")) {
    const drawing = render(readFileSync(file), 1600);
    const data = await sharp(drawing.asPng())
      .flatten({ background: slideColors.dark })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
    return {
      data: `data:image/jpeg;base64,${data.toString("base64")}`,
      width: drawing.width / 2,
      height: drawing.height / 2,
    };
  }
  const { width = 800, height = 450 } = await sharp(file).metadata();
  const cutWidth = Math.round(Math.min(width, height * (ratio ?? width / height)));
  const cutHeight = Math.round(cutWidth / (ratio ?? width / height));
  const data = await sharp(file)
    .resize(cutWidth, cutHeight, { fit: "cover" })
    .jpeg({ quality: ratio ? 76 : 80, mozjpeg: true })
    .toBuffer();
  return {
    data: `data:image/jpeg;base64,${data.toString("base64")}`,
    width: cutWidth,
    height: cutHeight,
  };
}

const base64 = (file: string) => readFileSync(font(file)).toString("base64");

export const diskAssets: PdfAssets = {
  fonts: {
    regular: base64("Inter-Regular.ttf"),
    bold: base64("Inter-Bold.ttf"),
    mono: base64("JetBrainsMono-Regular.ttf"),
  },
  image: (src, ratio) => {
    const key = `${src}#${ratio ?? ""}`;
    if (!cache.has(key)) cache.set(key, read(src, ratio));
    return cache.get(key)!;
  },
  icon: async (svg) => `data:image/png;base64,${render(svg, 96).asPng().toString("base64")}`,
};
