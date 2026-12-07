import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Public address of the site: used for canonical links, the sitemap and link previews.
// Today: the Cloudflare Workers test URL. At launch switch it to the restaurant's domain.
const SITE_URL = 'https://website-parrilla-do-don.arturfig-br.workers.dev';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en', es: 'es-AR' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
