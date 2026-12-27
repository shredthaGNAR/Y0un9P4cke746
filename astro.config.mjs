import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fixed on purpose: a SITE_URL env var in Vercel points at an older domain.
const site = 'https://bestcoastcreative.tech';

export default defineConfig({
  site,
  output: 'static',
  compressHTML: true,
  trailingSlash: 'never',
  markdown: {
    syntaxHighlight: false,
  },
  integrations: [sitemap({
    namespaces: {
      news: false,
      video: false,
      xhtml: false,
    },
  })],
  security: {
    csp: true,
  },
  build: {
    format: 'directory',
  },
});
