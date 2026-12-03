// Export a pack's lessons as printable PDFs: cover, lesson text with compact
// source citations, and the lesson's flowcharts as static diagrams.
//   node scripts/lesson-pdf.ts <pack-id> [out-dir]     (default: packs/<id>/local/pdf)
// Needs Chromium (CHROME_BIN, default /usr/bin/chromium).
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { loadAllPacks } from '../src/lib/pack/load.ts';
import { prepareLessonHtml } from '../src/lib/pack/html.ts';
import { layoutMap, type PlacedMap } from '../src/lib/maps/layout.ts';

const [packId, outArg] = process.argv.slice(2);
if (!packId) { console.error('usage: node scripts/lesson-pdf.ts <pack-id> [out-dir]'); process.exit(2); }
const pack = loadAllPacks().find((p) => p.id === packId);
if (!pack) { console.error(`no pack "${packId}"`); process.exit(2); }
const out = resolve(outArg ?? join('packs', packId, 'local', 'pdf'));
mkdirSync(out, { recursive: true });

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** "Page 16" from "Test for Proteins — PDF" → "PDF p.16"; videos → "Video 03:30". */
function citeLabel(kind: string, title: string, label: string): string {
  if (kind === 'video') return `Video ${label}`;
  if (/^photo-/i.test(label)) return `Notes ${label.replace('-', ' ')}`;
  const short = /—\s*PDF/.test(title) ? 'PDF' : title.split(' — ')[0];
  return `${short} ${label.replace(/^Page /, 'p.')}`;
}

function printableHtml(html: string): string {
  return html.replace(/<a [^>]*class="src-ref"[^>]*>([\s\S]*?)<\/a>/g, (a, label: string) => {
    const kind = /data-src-kind="([^"]+)"/.exec(a)?.[1] ?? '';
    const title = (/data-src-title="([^"]+)"/.exec(a)?.[1] ?? '').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    return `<span class="cite">${esc(citeLabel(kind, title, label))}</span>`;
  });
}

function mapSvg(m: PlacedMap): string {
  const parts: string[] = [];
  parts.push(`<svg viewBox="0 0 ${m.width} ${m.height}" xmlns="http://www.w3.org/2000/svg" class="map-svg">`);
  parts.push(`<defs><marker id="a-${m.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6270"/></marker></defs>`);
  for (const g of m.groups) {
    parts.push(`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="3" class="g"/><text x="${g.x + 10}" y="${g.y + 18}" class="gt">${esc(g.label.toUpperCase())}</text>`);
  }
  for (const e of m.edges) {
    const d = e.points.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
    parts.push(`<path d="${d}" class="e${e.style === 'dashed' ? ' d' : ''}" marker-end="url(#a-${m.id})"/>`);
    if (e.label) {
      parts.push(`<rect x="${e.label.x - 2}" y="${e.label.y}" width="${e.label.w + 4}" height="${e.label.h}" class="el"/>`);
      e.label.lines.forEach((l, i) => parts.push(`<text x="${e.label!.x + 2}" y="${e.label!.y + 12 + i * 14}" class="et">${esc(l)}</text>`));
    }
  }
  for (const n of m.nodes) {
    parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.kind === 'molecule' ? 14 : 2}" class="n k-${n.kind}"/>`);
    n.lines.forEach((l, i) => parts.push(`<text x="${n.x + n.w / 2}" y="${n.y + 22 + i * 17}" text-anchor="middle" class="nt k-${n.kind}">${esc(l)}</text>`));
  }
  parts.push('</svg>');
  return parts.join('');
}

const css = `
@page { size: A4; margin: 16mm 15mm 18mm; }
* { box-sizing: border-box; }
body { font: 10.5pt/1.55 system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; color: #14181d; margin: 0; }
:root { --accent: ${pack.accent}; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; border-left: 8px solid var(--accent); padding-left: 14mm; break-after: page; }
.cover .eyebrow { font: 700 9pt/1 system-ui; letter-spacing: .14em; text-transform: uppercase; color: #56606d; margin: 0 0 10px; }
.cover h1 { font-size: 30pt; line-height: 1.1; margin: 0 0 12px; }
.cover .lede { font-size: 13pt; color: #3a434e; max-width: 140mm; margin: 0 0 24px; }
.cover ul { color: #3a434e; font-size: 10pt; padding-left: 18px; }
.cover .toc { columns: 2; column-gap: 10mm; font-size: 9.5pt; margin-top: 18px; padding-left: 18px; }
h2 { font-size: 15pt; margin: 22px 0 8px; padding-bottom: 4px; border-bottom: 2px solid var(--accent); break-after: avoid; }
h3 { font-size: 11.5pt; margin: 14px 0 6px; break-after: avoid; }
p, ul, ol { margin: 0 0 8px; }
ul, ol { padding-left: 20px; }
li { margin: 2px 0; }
strong { font-weight: 700; }
blockquote { margin: 0 0 8px; padding: 6px 12px; border-left: 3px solid var(--accent); background: #f3f5f8; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 9.5pt; break-inside: auto; }
th, td { border: 1px solid #c3c9d2; padding: 4px 6px; text-align: left; vertical-align: top; }
th { background: #eef0f3; }
tr { break-inside: avoid; }
code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 9pt; }
.cite { display: inline-block; font: 600 7pt/1.3 ui-monospace, Menlo, monospace; color: #56606d; border: 1px solid #c3c9d2; border-radius: 2px; padding: 0 3px; margin: 0 1px; vertical-align: 1px; white-space: nowrap; }
.maps { break-before: page; }
@page wide { size: A4 landscape; margin: 12mm 14mm 16mm; }
.map.wide { page: wide; break-before: page; }
.map.wide .map-svg { max-height: 160mm; }
.map { break-inside: avoid; margin: 0 0 14px; }
.map h2 { margin-top: 0; }
.map + .map { break-before: page; }
.map .sum { color: #56606d; font-size: 9.5pt; margin: 0 0 6px; }
.map-svg { width: 100%; height: auto; max-height: 235mm; border: 1px solid #c3c9d2; background: #fafbfc; }
.map-svg .n { fill: #fff; stroke: #8d96a3; stroke-width: 1.3; }
.map-svg .n.k-process { fill: color-mix(in oklab, var(--accent) 14%, white); stroke: var(--accent); }
.map-svg .n.k-enzyme { fill: #f5f6f8; stroke-dasharray: 4 3; }
.map-svg .n.k-test { stroke: var(--accent); stroke-width: 2.2; }
.map-svg .n.k-result { fill: #e5f4ea; stroke: #17733a; }
.map-svg .n.k-note { fill: #fbf1dc; stroke: #8a5a00; stroke-dasharray: 5 3; }
.map-svg .nt { font: 500 13px system-ui, sans-serif; fill: #14181d; }
.map-svg .nt.k-process, .map-svg .nt.k-test { font-weight: 700; }
.map-svg .nt.k-enzyme { font-style: italic; }
.map-svg .e { fill: none; stroke: #5a6270; stroke-width: 1.4; }
.map-svg .e.d { stroke-dasharray: 6 4; }
.map-svg .el { fill: #fafbfc; }
.map-svg .et { font: 500 11px system-ui, sans-serif; fill: #3a434e; }
.map-svg .g { fill: #f1f3f6; stroke: #c3c9d2; stroke-dasharray: 5 4; }
.map-svg .gt { font: 700 11px system-ui, sans-serif; fill: #56606d; letter-spacing: .08em; }
`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN ?? '/usr/bin/chromium' });
const page = await browser.newPage();
for (const [i, lesson] of pack.lessons.entries()) {
  const { html, toc } = prepareLessonHtml(lesson.html);
  const maps = await Promise.all(lesson.maps.map(layoutMap));
  const doc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(lesson.title)}</title><style>${css}</style></head><body>
<section class="cover">
  <p class="eyebrow">${esc(pack.title)} · Lesson ${i + 1} of ${pack.lessons.length}</p>
  <h1>${esc(lesson.title)}</h1>
  <p class="lede">${esc(lesson.summary)}</p>
  <ul class="toc">${toc.filter((t) => t.level === 2).map((t) => `<li>${esc(t.text)}</li>`).join('')}</ul>
  ${maps.length ? `<p style="color:#56606d;font-size:9.5pt;margin-top:14px">Flowcharts (${maps.length}) are at the end. The interactive versions are on the Kabisado site, in the lesson's Map view.</p>` : ''}
</section>
<main>${printableHtml(html)}</main>
${maps.length ? `<section class="maps">${maps.map((m) => `<div class="map${m.width > m.height * 1.25 ? ' wide' : ''}"><h2>Flowchart · ${esc(m.title)}</h2>${m.summary ? `<p class="sum">${esc(m.summary)}</p>` : ''}${mapSvg(m)}</div>`).join('')}</section>` : ''}
</body></html>`;
  await page.setContent(doc, { waitUntil: 'load' });
  const file = join(out, `${String(i + 1).padStart(2, '0')}-${lesson.slug}.pdf`);
  await page.pdf({
    path: file, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="font:8px system-ui;color:#7c8592;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>${esc(pack.title)} · ${esc(lesson.title)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  console.log(file);
}
await browser.close();
