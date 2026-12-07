import type { APIRoute } from 'astro';

// Tells search engines they may crawl everything and where the sitemap is.
// (Test addresses on *.pages.dev are kept out of Google by the noindex header in public/_headers.)
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
