import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://tanjifried.github.io',
  base: '/kabisado',
  trailingSlash: 'always',
  integrations: [preact()],
});
