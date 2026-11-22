import { open, answer, main, variantId, assert, B, V, overflow, log } from './lib.mjs';
const SC = process.argv[2];
const { browser, p } = await open({ width: 390 });
// ---- instant feedback exam, 5 questions, via the subject page setup ----
await p.goto(B + 'software-engineering/');
await p.waitForSelector('astro-island:not([ssr])');
await p.getByRole('tab', { name: 'Exam' }).click();
await p.locator('label', { hasText: 'Instant' }).click();
for (let i = 0; i < 5; i++) await p.getByRole('button', { name: 'Fewer questions' }).click();
const startTxt = await p.locator('.subject-side a.btn-primary').textContent();
assert(startTxt.includes('5 questions'), `start button: ${startTxt}`);
await p.locator('.subject-side a.btn-primary').click();
await p.waitForSelector('.q');
assert((await p.locator('.qbar-count').textContent()) === 'Question 1 of 5', 'exam has 5 questions');
assert((await p.locator('.qbar-mode').textContent()).includes('instant'), 'instant mode label');
for (let i = 0; i < 5; i++) {
  await answer(p, i % 2 === 0);
  await main(p).click();
  assert(await p.locator('.fb').count() === 1, `Q${i + 1} instant feedback shown`);
  // after check, answer is locked
  if (i === 0) {
    const locked = await p.locator('.q-answer [aria-disabled="true"], .q-answer [disabled], .q-answer [readonly]').count();
    assert(locked > 0, 'checked answer is locked');
  }
  await main(p).click();
}
await p.waitForSelector('.report');
log('instant exam score', await p.locator('.big-num').textContent(), '| rows', await p.locator('.rv').count());
assert(await p.locator('.rv').count() === 5, 'review lists all 5');

// ---- end-feedback exam with timer, flag, reload, navigator, confirm ----
await p.goto(B + 'software-engineering/study/?mode=exam&count=8&feedback=end&timer=20');
await p.waitForSelector('.q');
assert(await p.locator('.timer').count() === 1, 'timer shows');
const t1 = await p.locator('.timer').textContent();
for (let i = 0; i < 4; i++) {
  await answer(p, i !== 1);
  if (i === 2) await main(p).click(); // flag
  await p.locator('.qnav-btn').last().click();
}
assert(await p.locator('.fb').count() === 0, 'no feedback in end mode');
// go back to Q2 and change the answer (editable)
await p.locator('.qnav-btn').first().click(); await p.locator('.qnav-btn').first().click(); await p.locator('.qnav-btn').first().click();
assert((await p.locator('.qbar-count').textContent()) === 'Question 2 of 8', 'previous works');
const v2 = V.get(await variantId(p));
await answer(p, true);
log('edited Q2', v2.format);
await p.waitForTimeout(1200);
const urlBefore = p.url();
await p.reload(); await p.waitForSelector('.q');
assert(p.url() === urlBefore && (await p.locator('.qbar-count').textContent()) === 'Question 2 of 8', 'reload resumes at Q2');
assert(await p.locator('.qbar-subright').textContent().then((t) => t.startsWith('4 answered')), 'answers kept after reload');
const t2 = await p.locator('.timer').textContent();
log('timer before/after reload', t1, t2);
await p.locator('.qnav-grid').click();
await p.waitForSelector('dialog[open] .navgrid');
assert(await p.locator('dialog[open] .ng.flagged').count() === 1, 'navigator shows 1 flagged');
assert(await p.locator('dialog[open] .ng.s-ans').count() === 4, 'navigator shows 4 answered');
if (SC) await p.screenshot({ path: `${SC}/exam-navigator.png` });
await p.locator('dialog[open] .ng').nth(6).click();
assert((await p.locator('.qbar-count').textContent()) === 'Question 7 of 8', 'navigator jumps');
await p.locator('.qnav-grid').click();
await p.locator('dialog[open]').getByRole('button', { name: 'Submit exam' }).click();
await p.waitForSelector('dialog[open] .confirm-stats');
log('confirm:', (await p.locator('.confirm-stats').innerText()).replace(/\s+/g, ' '));
if (SC) await p.screenshot({ path: `${SC}/exam-confirm.png` });
await p.locator('dialog[open]').getByRole('button', { name: 'Submit exam' }).click();
await p.waitForSelector('.report');
log('end exam score', await p.locator('.big-num').textContent());
assert(await p.locator('.rv').count() === 8, 'review lists 8');
assert(await p.locator('.rv .none').count() >= 1, 'unanswered shown as No answer');
assert((await overflow(p)) <= 0, 'results no sideways scroll');

// ---- timer auto-submit: start a 1-minute exam, fake 59s already used ----
await p.goto(B + 'software-engineering/study/?mode=exam&count=3&feedback=end&timer=1');
await p.waitForSelector('.q');
const sid = new URL(p.url()).searchParams.get('session');
const surl = p.url();
await p.goto(B); await p.waitForTimeout(200);
await p.evaluate((sid) => { const s = JSON.parse(localStorage.getItem('kabisado:v1')); s.sessions[sid].elapsedMs = 58000; localStorage.setItem('kabisado:v1', JSON.stringify(s)); }, sid);
await p.goto(surl); await p.waitForSelector('.q');
log('timer shows', await p.locator('.timer').textContent());
await p.waitForSelector('.report', { timeout: 8000 });
assert(await p.locator('.timeout-note').count() === 1, 'auto-submitted when time ran out');
// subject page: no unfinished sessions left
await p.goto(B + 'software-engineering/');
await p.waitForTimeout(300);
assert(await p.locator('#open-h').count() === 0, 'no unfinished sessions listed');
await browser.close();
