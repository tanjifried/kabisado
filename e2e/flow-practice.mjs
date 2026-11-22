import { open, answer, main, variantId, assert, B, V, overflow, log } from './lib.mjs';
const { browser, p } = await open();
await p.goto(B + 'software-engineering/study/?mode=practice&lessons=coding-standards');
await p.waitForSelector('.q');
const url1 = p.url();
assert(url1.includes('session='), 'practice URL gets session id');
const n = 6;
let wrongOn = 2;
for (let i = 0; i < n; i++) {
  const txt = await p.locator('.qbar-count').textContent();
  assert(txt === `Question ${i + 1} of ${n}`, `counter ${txt}`);
  const v = await answer(p, i !== wrongOn, i === 1);
  await main(p).click(); // Check
  const fb = await p.locator('.fb-head b').textContent();
  log(v.format, v.id, '→', fb);
  if (i === 3) {
    // reload mid-session: should come back on the same checked question
    await p.reload(); await p.waitForSelector('.q');
    assert(await variantId(p) === v.id && await p.locator('.fb').count() === 1, 'reload keeps question + feedback');
    assert(p.url() === url1 || p.url().includes(url1.split('session=')[1]), 'same session after reload');
  }
  assert((await overflow(p)) <= 0, 'no sideways scroll');
  await main(p).click(); // Next / See results
}
await p.waitForSelector('.report');
const score = await p.locator('.big-num').textContent();
log('practice score', score);
await p.goto(B + 'software-engineering/');
await p.waitForTimeout(400);
const best = await p.locator('.lgrid-row').nth(2).locator('.lg-stat').nth(1).textContent();
assert(best.includes(score), `subject shows best practice ${best} = ${score}`);
// keyboard: 1 + Enter on mcq
await p.goto(B + 'software-engineering/study/?mode=practice&lessons=software-testing');
await p.waitForSelector('.q');
let found = false;
for (let i = 0; i < 8 && !found; i++) {
  const v = V.get(await variantId(p));
  if (v.format === 'mcq') {
    await p.keyboard.press('2');
    assert(await p.locator('.opt.on').count() === 1, 'key 2 selects a choice');
    await p.keyboard.press('Enter'); await p.waitForTimeout(80);
    assert(await p.locator('.fb').count() === 1, 'Enter checks');
    await p.keyboard.press('Enter'); await p.waitForTimeout(80);
    assert((await p.locator('.qbar-count').textContent()).startsWith(`Question ${i + 2}`), 'Enter goes next');
    found = true;
  } else { await p.locator('.qnav-btn').last().click(); }
}
assert(found, 'found an mcq for keyboard test');
await browser.close();
