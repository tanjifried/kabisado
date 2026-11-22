// Validate every pack under packs/. Exits non-zero with a list of problems.
// Usage: npm run check:packs
import { loadPack, packDirs } from '../src/lib/pack/load.ts';

let failed = false;
for (const dir of packDirs()) {
  const { pack, errors } = loadPack(dir);
  if (errors.length) {
    failed = true;
    console.error(`✗ ${dir}`);
    for (const e of errors) console.error(`  - ${e}`);
    continue;
  }
  const variants = pack!.concepts.reduce((n, c) => n + c.variants.length, 0);
  const kinds = new Map<string, number>();
  for (const c of pack!.concepts) for (const v of c.variants) kinds.set(`${v.kind}/${v.format}`, (kinds.get(`${v.kind}/${v.format}`) ?? 0) + 1);
  console.log(`✓ ${pack!.id}: ${pack!.lessons.length} lessons, ${pack!.concepts.length} concepts, ${variants} variants`);
  console.log(`  ${[...kinds].map(([k, n]) => `${k}×${n}`).join(', ')}`);
}
if (failed) process.exit(1);
