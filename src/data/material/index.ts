import type { ProgramMaterial } from "./define";

/** Un archivo por carrera o curso. Se descarga junto con las clases del que se está viendo. */
const loaders = import.meta.glob<{ default: ProgramMaterial }>("./programas/*.ts");
const fileOf = (slug: string) => `./programas/${slug}.ts`;
const cache = new Map<string, ProgramMaterial>();

export const hasMaterial = (slug: string) => fileOf(slug) in loaders;
export const isMaterialReady = (slug: string) => !hasMaterial(slug) || cache.has(slug);
export const cachedMaterial = (slug: string) => cache.get(slug);

export async function loadMaterial(slug: string) {
  if (isMaterialReady(slug)) return;
  const file = await loaders[fileOf(slug)]!();
  cache.set(slug, file.default);
}
