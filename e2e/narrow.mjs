import { open, answer, main, assert, B, V, overflow } from './lib.mjs';
const { browser, ctx, p } = await open({ width: 320, height: 640 });
const small = () => p.evaluate(() => [...document.querySelectorAll('button, a, select, input, [role=button], summary')]
  .filter((e) => e.offsetParent && !e.closest('.prose') && !e.classList.contains('src-ref') && !e.classList.contains('src-chip'))
  .map((e) => { const r = e.getBoundingClientRect(); return { t: (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height), c: e.className }; })
  .filter((x) => x.w < 44 || x.h < 36));
for (const path of ['', 'software-engineering/', 'software-engineering/software-testing/', 'software-engineering/coding-standards/']) {
  await p.goto(B + path); await p.waitForTimeout(300);
  assert((await overflow(p)) <= 0, `320 no overflow: /${path}`);
  const s = await small(); if (s.length) console.log('  small targets', JSON.stringify(s));
}
// all variants at 320
const items = [...V.values()].map((v) => ({ conceptId: v.conceptId, variantId: v.id }));
await p.goto(B); await p.evaluate((items) => {
  const s = { version: 1, answers: [], sessions: {}, learn: {}, practiceBest: {} };
  s.sessions.all = { id: 'all', mode: 'exam', packId: 'software-engineering', lessons: [], settings: { count: items.length, feedback: 'instant', timer: null }, items, responses: items.map(() => null), checked: items.map(() => false), index: 0, startedAt: Date.now() };
  localStorage.setItem('kabisado:v1', JSON.stringify(s));
}, items);
await p.goto(B + 'software-engineering/study/?session=all'); await p.waitForSelector('.q');
const bad = [];
for (let i = 0; i < items.length; i++) {
  await answer(p, i % 2 === 0);
  await main(p).click();
  const o = await overflow(p); if (o > 0) bad.push(items[i].variantId + ':' + o);
  const s = await small(); if (s.length) console.log('  small', items[i].variantId, JSON.stringify(s));
  await main(p).click();
}
assert(bad.length === 0, `all ${items.length} variants fit at 320 (checked) ${bad.join(',')}`);
await p.waitForSelector('.report');
assert((await overflow(p)) <= 0, 'results fit at 320');
// offline
await p.goto(B); await p.waitForTimeout(1500);
const ready = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
assert(ready, 'service worker active');
await p.reload(); await p.waitForTimeout(500);
await ctx.setOffline(true);
for (const path of ['', 'software-engineering/', 'software-engineering/coding-standards/', 'software-engineering/study/?mode=practice&lessons=software-testing']) {
  await p.goto(B + path); await p.waitForTimeout(500);
  const ok = path.includes('study') ? await p.locator('.q').count() : await p.locator('main').count();
  assert(ok > 0, `offline loads /${path}`);
}
const man = await p.evaluate(async () => (await fetch('/kabisado/manifest.webmanifest')).json());
assert(man.icons.length === 4, 'manifest from cache offline');
await browser.close();
