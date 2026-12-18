import FOTO from '../data/foto.json';

type Foto = { w: number; h: number; sizes: number[] };

/**
 * Attributi <img> per una foto del sito: versioni leggere in più misure e dimensioni reali.
 * Le foto senza versioni leggere restano com'erano (vedi scripts/ottimizza-foto.mjs).
 */
export function foto(url: string): { src: string; srcset?: string; width?: number; height?: number } {
  const f = (FOTO as Record<string, Foto>)[url];
  if (!f) return { src: url };
  const at = (w: number) => `${url.replace(/(-600)?\.\w+$/, '')}.${w}w.webp`;
  return {
    src: at(f.sizes[f.sizes.length - 1]),
    srcset: f.sizes.length > 1 ? f.sizes.map((w) => `${at(w)} ${w}w`).join(', ') : undefined,
    width: f.w,
    height: f.h,
  };
}
