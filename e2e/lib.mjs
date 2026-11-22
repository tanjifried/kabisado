// Browser checks. Run against a built preview: npm run build && npx astro preview --port 4321, then node e2e/flow-*.mjs
// Chromium: CHROME_BIN (default /usr/bin/chromium). Base URL: E2E_URL (default http://localhost:4321/kabisado/).
import { chromium } from 'playwright-core';
import { loadAllPacks } from '../src/lib/pack/load.ts';
export const B = process.env.E2E_URL ?? 'http://localhost:4321/kabisado/';
export const pack = loadAllPacks().find((p) => p.id === 'software-engineering');
export const V = new Map(pack.concepts.flatMap((c) => c.variants.map((v) => [v.id, v])));
export const log = (...a) => console.log('·', ...a);
export function assert(c, msg) { if (!c) { console.log('FAIL', msg); process.exitCode = 1; } else console.log('ok  ', msg); }

export async function open({ width = 390, scheme = 'light', height = 844 } = {}) {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN ?? '/usr/bin/chromium' });
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme });
  const p = await ctx.newPage();
  p.on('console', (m) => m.type() === 'error' && !m.text().includes('favicon') && console.log('CONSOLE', m.text()));
  p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  return { browser, ctx, p };
}
export const variantId = (p) => p.locator('.q').getAttribute('data-variant');
export const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

async function clickByHtml(p, sel, html) {
  const i = await p.evaluate(([sel, html]) => [...document.querySelectorAll(sel)].findIndex((e) => { const t = document.createElement('span'); t.innerHTML = html; return e.innerHTML === t.innerHTML; }), [sel, html]);
  if (i < 0) throw new Error(`no ${sel} with ${html}`);
  await p.locator(sel).nth(i).click();
}

/** Answer the visible question. correct=false gives a wrong answer. drag=true uses pointer drags for match/order. */
export async function answer(p, correct = true, drag = false) {
  const v = V.get(await variantId(p));
  switch (v.format) {
    case 'mcq': {
      const k = correct ? v.answer : (v.answer + 1) % v.choicesHtml.length;
      await p.locator('.opt').filter({ has: p.locator('.opt-text') }).nth(0); // ensure rendered
      const i = await p.evaluate((html) => [...document.querySelectorAll('.opt .opt-text')].findIndex((e) => { const t = document.createElement('span'); t.innerHTML = html; return e.innerHTML === t.innerHTML; }), v.choicesHtml[k]);
      await p.locator('.opt').nth(i).click();
      break;
    }
    case 'multi': {
      const ks = correct ? v.answers : [v.answers[0], v.choicesHtml.findIndex((_, j) => !v.answers.includes(j))];
      for (const k of ks) {
        const i = await p.evaluate((html) => [...document.querySelectorAll('.opt .opt-text')].findIndex((e) => { const t = document.createElement('span'); t.innerHTML = html; return e.innerHTML === t.innerHTML; }), v.choicesHtml[k]);
        await p.locator('.opt').nth(i).click();
      }
      break;
    }
    case 'typed': await p.locator('.typed-input').fill(correct ? v.answers[0] : 'something else'); break;
    case 'dropdown':
      for (let i = 0; i < v.blanks.length; i++) {
        const b = v.blanks[i];
        await p.locator('.dd select').nth(i).selectOption(String(correct || i > 0 ? b.answer : (b.answer + 1) % b.options.length));
      }
      break;
    case 'tfgrid':
      for (let i = 0; i < v.rows.length; i++) {
        const k = correct || i > 0 ? v.rows[i].answer : 1 - v.rows[i].answer;
        await p.locator('.tf tbody tr').nth(i).locator('.tf-b').nth(k).click();
      }
      break;
    case 'match':
      for (let t = 0; t < v.targets.length; t++) {
        const tile = correct ? v.targets[t].answer : v.targets[(t + 1) % v.targets.length].answer;
        const i = await p.evaluate((html) => [...document.querySelectorAll('.bank .tile')].findIndex((e) => { const t = document.createElement('span'); t.innerHTML = html; return e.querySelector('span:last-child').innerHTML === t.innerHTML; }), v.tilesHtml[tile]);
        const src = p.locator('.bank .tile').nth(i);
        const dst = p.locator('.slot').nth(t);
        if (drag) {
          const a = await src.boundingBox(); const d = await dst.boundingBox();
          await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
          await p.mouse.down();
          await p.mouse.move(a.x + a.width / 2 + 10, a.y + a.height / 2 + 10, { steps: 3 });
          await p.mouse.move(d.x + d.width / 2, d.y + d.height / 2, { steps: 8 });
          await p.mouse.up();
        } else {
          await src.click();
          await dst.click();
        }
      }
      break;
    case 'order': {
      const target = correct ? v.itemsHtml.map((_, i) => i) : v.itemsHtml.map((_, i) => i).reverse();
      for (let pos = 0; pos < target.length; pos++) {
        const cur = await p.evaluate(() => [...document.querySelectorAll('.ord-text')].map((e) => e.innerHTML));
        const norm = await p.evaluate((h) => { const t = document.createElement('span'); t.innerHTML = h; return t.innerHTML; }, v.itemsHtml[target[pos]]);
        const from = cur.indexOf(norm);
        if (drag && from !== pos) {
          const g = await p.locator('.ord-grip').nth(from).boundingBox();
          const d = await p.locator('.ord-row').nth(pos).boundingBox();
          await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
          await p.mouse.down();
          await p.mouse.move(g.x + g.width / 2, d.y + 4, { steps: 10 });
          await p.mouse.up();
        } else {
          for (let k = from; k > pos; k--) await p.locator('.ord-row').nth(k).getByRole('button', { name: /up$/ }).click();
        }
      }
      const fin = await p.evaluate(() => [...document.querySelectorAll('.ord-text')].map((e) => e.innerHTML));
      if (fin.join('|') !== target.map((i) => v.itemsHtml[i]).join('|')) console.log('WARN order not as intended', drag);
      break;
    }
  }
  return v;
}
export const main = (p) => p.locator('.qnav-main');
