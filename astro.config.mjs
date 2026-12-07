// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://yosuanovry.github.io/kemi-pack-web/
// When the site moves to its own domain, set `site` to that domain and remove `base`.
export default defineConfig({
  site: 'https://yosuanovry.github.io',
  base: '/kemi-pack-web',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
