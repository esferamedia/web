import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://esferamedia.mx',
  integrations: [sitemap({ filter: (p) => !p.includes('/panel') })],
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
