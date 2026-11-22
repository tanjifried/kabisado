import { open, answer, main, variantId, assert, B, V, overflow, log } from './lib.mjs';
const SC = process.argv[2];
const { browser, p } = await open({ width: Number(process.argv[3] ?? 390) });
await p.goto(B + 'software-engineering/study/?mode=learn');
await p.waitForSelector('.qpanel');
let answers = 0, misses = 0, rounds = new Set(), reloaded = false, shotSummary = false, drags = { match: 0, order: 0 };
for (let step = 0; step < 200; step++) {
  if (await p.locator('.finish').count()) break;
  const counter = await p.locator('.qbar-count').textContent();
  if (counter.includes('complete')) {
    const missed = await p.locator('.review .rv').count();
    log(counter, '| missed shown:', missed, '|', (await p.locator('.sc-grid').first().innerText()).replace(/\s+/g, ' '));
    if (!shotSummary && missed > 0 && SC) { await p.screenshot({ path: `${SC}/learn-summary.png`, fullPage: true }); shotSummary = true; }
    if (!reloaded) { await p.reload(); await p.waitForSelector('.qpanel'); assert((await p.locator('.qbar-count').textContent()).includes('complete'), 'reload keeps round summary'); reloaded = true; }
    await main(p).click();
    continue;
  }
  const round = (await p.locator('.qbar-subright').textContent()).match(/Round (\d+)/)[1];
  rounds.add(round);
  const wrong = round === '1' && (answers === 1 || answers === 4);
  const vid = await variantId(p);
  const fmt = V.get(vid).format;
  const useDrag = fmt === 'match' || fmt === 'order';
  if (useDrag) drags[fmt]++;
  await answer(p, !wrong, useDrag);
  await main(p).click();
  const fb = await p.locator('.fb-head b').textContent();
  if (wrong) misses++;
  assert((fb === 'Correct') === !wrong, `${fmt} ${vid} graded ${fb} (wanted ${wrong ? 'wrong' : 'right'})`);
  if (answers === 2) { // reload while feedback is showing
    await p.reload(); await p.waitForSelector('.qpanel');
    assert(await p.locator('.fb').count() === 1 && await variantId(p) === vid, 'reload keeps pending feedback');
  }
  answers++;
  assert((await overflow(p)) <= 0, 'no sideways scroll');
  await main(p).click();
}
assert(await p.locator('.finish').count() === 1, `finished after ${answers} answers, ${rounds.size} rounds, ${misses} misses, drags ${JSON.stringify(drags)}`);
if (SC) await p.screenshot({ path: `${SC}/learn-finish.png`, fullPage: true });
await p.goto(B);
await p.waitForTimeout(300);
log('home:', (await p.locator('.stat-line').innerText()).replace(/\s+/g, ' '));
await p.goto(B + 'software-engineering/study/?mode=learn');
await p.waitForSelector('.notice');
log('learn again →', await p.locator('.notice h2').textContent());
await browser.close();
