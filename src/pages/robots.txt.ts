import type { APIRoute } from 'astro';

// Tells search engines they may crawl everything and where the sitemap is.
// The site lives on its own domain only (GitHub Pages), so everything is open to search engines.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
