// Build-time pack access for this variant. Wraps the root loader with an
// explicit packs folder (see astro.config.mjs for why).
import { loadAllPacks } from './pack/load.ts';
import type { Pack } from './engine/types.ts';

let cache: Pack[] | null = null;
export function getPacks(): Pack[] {
  return (cache ??= loadAllPacks());
}
export function getPack(id: string): Pack {
  const p = getPacks().find((x) => x.id === id);
  if (!p) throw new Error(`No pack "${id}"`);
  return p;
}

/** Text colour (black or white) that reads on top of an accent fill. */
export function onAccent(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (1.05 / (L + 0.05)) >= ((L + 0.05) / 0.05) ? '#ffffff' : '#0b0d10';
}

export { slugify, prepareLessonHtml } from './pack/html.ts';
