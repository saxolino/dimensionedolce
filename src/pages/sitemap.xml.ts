import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/seo';
import { localePath } from '../i18n/ui';

const PAGES = [
  { path: '/' },
  { path: '/menu' },
  { path: '/chi-siamo' },
  { path: '/privacy' },
  { path: '/cookie-policy' },
];

export const GET: APIRoute = async () => {
  // La data di modifica è quella della pubblicazione: il sito viene ricreato solo quando qualcosa cambia.
  const built = new Date().toISOString();
  // Ogni pagina in italiano e in inglese, collegate tra loro.
  const urls = PAGES.flatMap(({ path }) => {
    const it = `${SITE_URL}${localePath('it', path)}`;
    const en = `${SITE_URL}${localePath('en', path)}`;
    const links = `<xhtml:link rel="alternate" hreflang="it" href="${it}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/>`;
    return [it, en].map((loc) => `  <url><loc>${loc}</loc><lastmod>${built}</lastmod>${links}</url>`);
  }).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
