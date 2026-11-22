import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const out = process.argv[2];
const svg = readFileSync(`${out}/icon.svg`, 'utf8');
const square = svg.replace('rx="64"', 'rx="0"');
// maskable: full-bleed background, artwork inside the 80% safe zone
const maskable = square.replace('<rect x="96"', '<g transform="translate(51.2 51.2) scale(0.8)"><rect x="96"').replace('</svg>', '</g></svg>');
const b = await chromium.launch({ executablePath: process.env.CHROME_BIN ?? '/usr/bin/chromium' });
const p = await b.newPage();
for (const [name, size, src] of [['icon-192.png', 192, svg], ['icon-512.png', 512, svg], ['icon-maskable-512.png', 512, maskable], ['apple-touch-icon.png', 180, square]]) {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(`<html><body style="margin:0;background:transparent">${src.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await p.screenshot({ path: `${out}/${name}`, omitBackground: true });
}
await b.close();
