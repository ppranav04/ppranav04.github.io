// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ppranav04.github.io',
  integrations: [sitemap()],
  // code blocks in blog posts: a near-black theme that matches the site
  markdown: { shikiConfig: { theme: 'vitesse-black' } },
});