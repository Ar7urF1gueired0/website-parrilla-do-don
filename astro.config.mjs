import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Public address of the site: used for canonical links, the sitemap and link previews.
// The restaurant's domain (hosted on GitHub Pages; public/CNAME holds the same domain).
const SITE_URL = 'https://parrilladodon.com.br';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
