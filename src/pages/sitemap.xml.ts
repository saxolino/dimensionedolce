import type { APIRoute } from 'astro';
import { fetchSanity } from '../lib/sanity';
import { SITE_URL } from '../lib/seo';

const PAGES = [
  { path: '/', type: 'homePage' },
  { path: '/menu', type: 'menuPage' },
  { path: '/chi-siamo', type: 'aboutPage' },
  { path: '/privacy' },
  { path: '/cookie-policy' },
];

export const GET: APIRoute = async () => {
  // La data di modifica segue l'ultima pubblicazione nel CMS.
  const docs = (await fetchSanity<{ _type: string; _updatedAt: string }[]>(
    '*[_type in ["homePage", "menuPage", "aboutPage"]]{_type, _updatedAt}',
  )) || [];
  const urls = PAGES.map(({ path, type }) => {
    const updated = docs.find((d) => d._type === type)?._updatedAt;
    return `  <url><loc>${SITE_URL}${path}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ''}</url>`;
  }).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
