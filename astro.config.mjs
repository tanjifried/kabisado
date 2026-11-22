import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

const BASE = '/kabisado/';

/** After the build, write the list of every built file into sw.js so it can precache the whole site. */
function precache() {
  return {
    name: 'console-precache',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        const files = [];
        const walk = (d) => {
          for (const name of readdirSync(d)) {
            const p = join(d, name);
            if (statSync(p).isDirectory()) walk(p);
            else files.push(p);
          }
        };
        walk(out);
        const hash = createHash('sha256');
        const urls = [];
        for (const f of files.sort()) {
          const rel = relative(out, f).split('\\').join('/');
          if (rel === 'sw.js' || rel.startsWith('screens/')) continue;
          hash.update(rel).update(readFileSync(f));
          // Pages are requested as folders (trailingSlash: always).
          urls.push(BASE + (rel.endsWith('index.html') ? rel.slice(0, -'index.html'.length) : rel));
        }
        const swPath = join(out, 'sw.js');
        const sw = readFileSync(swPath, 'utf8')
          .replace('__VERSION__', hash.digest('hex').slice(0, 12))
          .replace('[/*__PRECACHE__*/]', JSON.stringify(urls));
        writeFileSync(swPath, sw);
      },
    },
  };
}

export default defineConfig({
  site: 'https://tanjifried.github.io',
  base: BASE,
  trailingSlash: 'always',
  integrations: [preact(), precache()],
});
