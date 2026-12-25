import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import type { PdfAssets, Picture } from "../../src/lib/class-pdf";
import { coverFade, slideColors } from "../../src/lib/slide-theme";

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

const fadeSvg = (width: number, height: number) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="f">${coverFade
      .map(
        ([at, o]) => `<stop offset="${at}" stop-color="${slideColors.dark}" stop-opacity="${o}"/>`,
      )
      .join("")}</linearGradient></defs><rect width="100%" height="100%" fill="url(#f)"/></svg>`,
  );

const cache = new Map<string, Promise<Picture | null>>();

async function read(src: string, fade?: boolean): Promise<Picture | null> {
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
  const image = sharp(file);
  const { width = 800, height = 450 } = await image.metadata();
  const data = await (fade ? image.composite([{ input: fadeSvg(width, height) }]) : image)
    .jpeg({ quality: fade ? 74 : 80, mozjpeg: true })
    .toBuffer();
  return { data: `data:image/jpeg;base64,${data.toString("base64")}`, width, height };
}

const base64 = (file: string) => readFileSync(font(file)).toString("base64");

export const diskAssets: PdfAssets = {
  fonts: {
    regular: base64("Inter-Regular.ttf"),
    bold: base64("Inter-Bold.ttf"),
    mono: base64("JetBrainsMono-Regular.ttf"),
  },
  image: (src, fade) => {
    const key = `${src}${fade ? "#" : ""}`;
    if (!cache.has(key)) cache.set(key, read(src, fade));
    return cache.get(key)!;
  },
  icon: async (svg) => `data:image/png;base64,${render(svg, 96).asPng().toString("base64")}`,
};
