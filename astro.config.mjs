// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ppranav04.github.io',
  integrations: [sitemap()],
  // code blocks in blog posts: a light theme, swapped for a dark one in dark mode (paper.css)
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'vitesse-black' } } },
});