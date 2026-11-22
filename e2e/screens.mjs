import { open, answer, main, variantId, assert, B, V, overflow, log } from './lib.mjs';
const OUT = new URL('../e2e/screens-out/', import.meta.url).pathname;
const width = Number(process.argv[2]); const scheme = process.argv[3];
const height = width > 800 ? 900 : 844;
const { browser, p } = await open({ width, scheme, height });
const tag = `${width}-${scheme}`;
const check = async (name) => { const o = await overflow(p); if (o > 0) console.log('OVERFLOW', name, tag, o); };
const shot = async (name, full = false) => {
  await check(name);
  if (full) await p.addStyleTag({ content: '.topbar,.qbar{position:static!important} .qnav{position:static!important} .console-body{padding-bottom:16px!important}' });
  await p.screenshot({ path: `${OUT}/${name}-${tag}.png`, fullPage: full });
};
const inject = async (items, feedback = 'instant') => {
  await p.goto(B); await p.waitForTimeout(150);
  const id = 'shot-' + Math.random().toString(36).slice(2, 8);
  await p.evaluate(([id, items, feedback]) => {
    const s = JSON.parse(localStorage.getItem('kabisado:v1') ?? '{"version":1,"answers":[],"sessions":{},"learn":{},"practiceBest":{}}');
    s.sessions[id] = { id, mode: 'exam', packId: 'software-engineering', lessons: [], settings: { count: items.length, feedback, timer: 30 }, items, responses: items.map(() => null), checked: items.map(() => false), flagged: items.map(() => false), index: 0, startedAt: Date.now(), elapsedMs: 312000 };
    localStorage.setItem('kabisado:v1', JSON.stringify(s));
  }, [id, items, feedback]);
  await p.goto(`${B}software-engineering/study/?mode=exam&session=${id}`);
  await p.waitForSelector('.q');
};
const item = (vid) => ({ conceptId: V.get(vid).conceptId, variantId: vid });

// Some progress so home/subject show numbers.
await p.goto(B + 'software-engineering/study/?mode=practice&lessons=software-testing');
await p.waitForSelector('.q');
for (let i = 0; i < 8; i++) { await answer(p, i % 3 !== 0); await main(p).click(); await main(p).click(); }
await p.waitForSelector('.report');

await p.goto(B); await p.waitForTimeout(300); await shot('home', true);
await p.goto(B + 'software-engineering/'); await p.waitForSelector('astro-island:not([ssr])'); await p.getByRole('tab', { name: 'Exam' }).click(); await p.locator('label', { hasText: /^On$/ }).click(); await shot('subject', true);
await p.goto(B + 'software-engineering/software-testing/'); await p.waitForTimeout(300); await shot('lesson', false);
if (width < 800) { await p.locator('.toc-mobile summary').click(); await shot('lesson-toc', false); }
await p.locator('.prose .src-ref').first().click(); await p.waitForTimeout(200); await shot('lesson-source', false); await p.keyboard.press('Escape');

// tfgrid (partly answered), match (one placed, one selected), dropdown code (checked, one wrong), order, multi
await inject([item('qaqc-grid'), item('box-match'), item('naming-dropdown'), item('failure-order'), item('why-multi'), item('error-id'), item('dry-def'), item('levels-sit')], 'end');
await p.locator('.tf tbody tr').nth(0).locator('.tf-b').nth(0).click();
await p.locator('.tf tbody tr').nth(1).locator('.tf-b').nth(1).click();
await shot('q-tfgrid');
await p.locator('.qnav-btn').last().click();
await p.locator('.bank .tile').nth(0).click(); await p.locator('.slot').nth(1).click();
await p.locator('.bank .tile').nth(1).click();
await shot('q-match');
await p.locator('.qnav-btn').last().click();
await p.locator('.dd select').nth(0).selectOption({ index: 1 });
await shot('q-dropdown-code');
await p.locator('.qnav-grid').isVisible() && width < 1100 && (await p.locator('.qnav-grid').click(), await p.waitForTimeout(150), await shot('q-navigator'), await p.keyboard.press('Escape'));

// instant-feedback versions: checked dropdown (one blank wrong), checked match, checked order
await inject([item('naming-dropdown'), item('box-match'), item('failure-order'), item('qaqc-grid')], 'instant');
await answer(p, false); await main(p).click(); await shot('q-dropdown-code-checked');
await main(p).click(); await answer(p, true); await main(p).click(); await shot('q-match-checked');
await main(p).click(); await answer(p, false); await main(p).click(); await shot('q-order-checked');
await main(p).click(); await answer(p, false); await main(p).click(); await shot('q-tfgrid-checked');

// Exam results
await inject([item('qaqc-grid'), item('box-match'), item('naming-dropdown'), item('failure-order'), item('why-multi'), item('error-id')], 'end');
for (let i = 0; i < 5; i++) { await answer(p, i % 2 === 0); await p.locator('.qnav-btn').last().click(); }
await p.locator('.qnav-btn').last().click();
await p.locator('dialog[open]').getByRole('button', { name: 'Submit exam' }).click();
await p.waitForSelector('.report');
await shot('exam-results', true);

// Learn round summary (2 misses)
await p.goto(B + 'software-engineering/study/?mode=learn&lessons=software-testing');
await p.waitForSelector('.q');
for (let k = 0; k < 7; k++) { await answer(p, k !== 1 && k !== 4); await main(p).click(); if (k === 4) await shot('learn-feedback'); await main(p).click(); }
await p.waitForSelector('.status-counts');
await shot('learn-summary', true);
await browser.close();
console.log('done', tag);
