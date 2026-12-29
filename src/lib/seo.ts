import { stegaClean } from '@sanity/client/stega';
import { COMPANY } from '../data/company';
import { CONTACT, type Contact } from '../data/contact';
import type { MenuItem, MenuSection } from '../data/menu';
import type { Lang } from '../i18n/ui';

/** Dominio del sito, usato per Google, sitemap e condivisioni. PUBLIC_SITE_URL può sostituirlo. */
export const SITE_URL: string = (import.meta.env.PUBLIC_SITE_URL || 'https://dimensionedolce.com').trim().replace(/\/+$/, '');

// Testi SEO superati, ancora salvati nel CMS: vanno ignorati finché non vengono riscritti in /admin.
const OLD_SEO = new Set([
  'Dimensione Dolce | Pasticceria Artigianale',
  'Un luogo dedicato al gusto e al piacere della dolcezza, tra pasticceria, gelateria e caffè.',
  'Il Menu | Dimensione Dolce',
  'Il menu di Dimensione Dolce: gelateria artigianale, pasticceria e colazione. Creazioni preparate ogni giorno con ingredienti freschi e di stagione.',
  'La Pasticceria | Dimensione Dolce',
  'La storia di Dimensione Dolce: tre generazioni di panettone artigianale milanese dal 1962. Il laboratorio, i maestri pasticceri.',
]);

/** Testo dal CMS se è stato riscritto, altrimenti quello generato dal sito. */
export function seoText(cms: string | undefined, generated: string): string {
  const value = stegaClean(cms || '').trim();
  return value && !OLD_SEO.has(value) ? value : generated;
}

const listNames = (names: string[], and = 'e') =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names[names.length - 1]}`;

/** Descrizione del menu, sempre allineata alle sezioni e ai primi prodotti pubblicati. */
export function menuDescription(sections: MenuSection[], lang: Lang = 'it'): string {
  const clean = stegaClean(sections);
  const titles = clean.map((s) => s.title).filter(Boolean);
  const examples = (clean[0]?.items || []).slice(0, 3).map((i) => i.name);
  const en = lang === 'en';
  const base = `${en ? 'Dimensione Dolce menu and prices, Centobuchi' : 'Menu e prezzi di Dimensione Dolce a Centobuchi'}: ${titles.map((t) => t.toLowerCase()).join(', ')}.`;
  const full = examples.length ? `${base} ${en ? 'Specialities include' : 'Tra le specialità'}: ${listNames(examples, en ? 'and' : 'e')}.` : base;
  return full.length <= 200 ? full : base;
}

const DAYS_OPEN = ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function businessLd(contact: Contact) {
  return {
    '@type': ['Bakery', 'CafeOrCoffeeShop', 'IceCreamShop'],
    '@id': `${SITE_URL}/#attivita`,
    name: 'Dimensione Dolce',
    legalName: COMPANY.name,
    vatID: `IT${COMPANY.vat}`,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/img/icon-180.png`,
    image: `${SITE_URL}/assets/img/og-dimensione-dolce-logo.jpg`,
    telephone: contact.phone,
    ...(contact.email ? { email: contact.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.street,
      addressLocality: contact.locality,
      postalCode: contact.zip,
      addressRegion: contact.province,
      addressCountry: 'IT',
    },
    // Solo con gli orari del sito: se vengono cambiati nel CMS non pubblichiamo dati non aggiornati.
    ...(contact.hours === CONTACT.hours
      ? { openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS_OPEN, opens: '06:00', closes: '20:00' }] }
      : {}),
    hasMenu: `${SITE_URL}/menu`,
    sameAs: ['https://instagram.com/dimensionedolce'],
  };
}

function offer(prices: number[]) {
  if (!prices.length) return undefined;
  const low = Math.min(...prices), high = Math.max(...prices);
  return low === high
    ? { '@type': 'Offer', price: low.toFixed(2), priceCurrency: 'EUR' }
    : { '@type': 'AggregateOffer', lowPrice: low.toFixed(2), highPrice: high.toFixed(2), priceCurrency: 'EUR' };
}

const textPrices = (t?: string) => (t?.match(/\d+(?:[.,]\d+)?/g) || []).map((p) => parseFloat(p.replace(',', '.')));
const itemPrices = (i: MenuItem) =>
  i.variants?.length ? i.variants.map((v) => v.price) : i.price !== undefined ? [i.price] : [];
const absolute = (url: string) => (url.startsWith('/') ? `${SITE_URL}${url}` : url);

/** Il menu per i motori di ricerca, generato da ciò che è pubblicato in questo momento. */
export function menuLd(sections: MenuSection[], lang: Lang = 'it') {
  const path = lang === 'en' ? '/en/menu' : '/menu';
  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}${path}#menu`,
    name: lang === 'en' ? 'Dimensione Dolce menu' : 'Menu di Dimensione Dolce',
    inLanguage: lang,
    hasMenuSection: stegaClean(sections).map((s) => ({
      '@type': 'MenuSection',
      name: s.title,
      ...(s.items.length
        ? {
            hasMenuItem: s.items.map((i) => ({
              '@type': 'MenuItem',
              name: i.name,
              description: i.description,
              image: i.image ? absolute(i.image) : undefined,
              offers: offer(itemPrices(i)),
            })),
          }
        : {}),
      ...(s.lists?.length
        ? {
            hasMenuSection: s.lists.map((l) => ({
              '@type': 'MenuSection',
              name: l.title,
              hasMenuItem: l.items.map((i) => ({
                '@type': 'MenuItem',
                name: i.name,
                description: i.description,
                offers: offer(textPrices(i.price)),
              })),
            })),
          }
        : {}),
    })),
  };
}

/** JSON-LD sicuro da inserire in un tag <script>. */
export const ldJson = (graph: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
