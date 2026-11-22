// The packs, loaded once per build. Import this from Astro pages.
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
