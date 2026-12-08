import { stegaClean } from '@sanity/client/stega';
import { MENU, type MenuItem, type MenuSection } from '../data/menu';
import { menuEn } from '../i18n/menu-en';
import type { Lang } from '../i18n/ui';

const isPrice = (p: unknown): p is number => typeof p === 'number' && Number.isFinite(p);

export const euro = (n: number) => `€${n.toFixed(2)}`;

/** Prezzo da mostrare: il più basso tra le varianti, oppure il prezzo del prodotto. */
export function priceLabel(item: MenuItem, lang: Lang = 'it'): string | undefined {
  const prices = item.variants?.length ? item.variants.map((v) => v.price) : isPrice(item.price) ? [item.price] : [];
  if (!prices.length) return undefined;
  const from = new Set(prices).size > 1 ? (lang === 'en' ? 'from ' : 'da ') : '';
  return `${from}${euro(Math.min(...prices))}${item.unit ? ` ${item.unit}` : ''}`;
}

/** Foto nella misura giusta per lo schermo: il telefono scarica la versione piccola. */
export function imageSet(url: string): { src: string; srcset?: string } {
  if (url.endsWith('-600.jpg')) {
    return { src: url, srcset: `${url.replace('-600.jpg', '-400.jpg')} 400w, ${url} 600w` };
  }
  if (url.startsWith('https://cdn.sanity.io/')) {
    const at = (w: number) => `${url}?w=${w}&fit=max&auto=format&q=75`;
    return { src: at(800), srcset: `${at(400)} 400w, ${at(800)} 800w` };
  }
  return { src: url };
}

function slugify(text: string, fallback: string): string {
  const slug = text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return slug || fallback;
}

/** Assegna a ogni prodotto un'ancora unica, es. "prodotto-piccola-dubai". */
function withIds(sections: MenuSection[]): MenuSection[] {
  const used = new Set<string>();
  return sections.map((s) => ({
    ...s,
    items: s.items.map((item, i) => {
      const base = `prodotto-${slugify(stegaClean(item.name), String(i + 1))}`;
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      return { ...item, id };
    }),
  }));
}

/** Nelle sezioni gelato un gusto compare solo quando ha una foto. */
const onlyWithPhoto = (s: MenuSection): MenuSection =>
  s.layout === 'gelato' ? { ...s, items: s.items.filter((item) => item.image) } : s;

/** Testi del menu in inglese; ancore e nomi dei prodotti restano quelli italiani. */
const tr = (text: string | undefined) => (text ? menuEn(stegaClean(text)) : text);
function toEnglish(sections: MenuSection[]): MenuSection[] {
  return sections.map((s) => ({
    ...s,
    title: tr(s.title) || s.title,
    subtitle: tr(s.subtitle),
    intro: tr(s.intro),
    itemsTitle: tr(s.itemsTitle),
    note: tr(s.note),
    items: s.items.map((it) => ({ ...it, description: tr(it.description), unit: tr(it.unit), gelatoKicker: tr(it.gelatoKicker) })),
    lists: s.lists?.map((l) => ({
      title: tr(l.title) || l.title,
      items: l.items.map((it) => ({ ...it, name: tr(it.name) || it.name, description: tr(it.description) })),
    })),
  }));
}

/** Sezioni del menu nella lingua indicata (italiano se non specificata). */
export function menuSections(page: any, lang: Lang = 'it'): MenuSection[] {
  const sections = menuSectionsIt(page);
  return lang === 'en' ? toEnglish(sections) : sections;
}

/** Sezioni dal CMS; se il CMS è vuoto, il menu locale in src/data/menu.ts. */
function menuSectionsIt(page: any): MenuSection[] {
  if (!page?.sections?.length) return withIds(MENU.map(onlyWithPhoto));
  const used = new Set<string>();
  return withIds(page.sections.map((s: any, i: number) => {
    let id = slugify(stegaClean(s.title || ''), `sezione-${i + 1}`);
    if (used.has(id)) id = `${id}-${i + 1}`;
    used.add(id);
    return {
      id,
      title: s.title || '',
      subtitle: s.subtitle || undefined,
      intro: s.intro || undefined,
      itemsTitle: s.itemsTitle || undefined,
      note: s.note || undefined,
      orderable: s.orderable === true,
      layout: stegaClean(s.layout) === 'gelato' ? 'gelato' : 'products',
      items: (s.items || []).filter((it: any) => !it.hidden).map((it: any) => ({
        name: it.name || '',
        description: it.description || undefined,
        image: it.image?.asset?.url ? it.image.asset.url : '',
        alt: it.alt || undefined,
        price: isPrice(it.price) ? it.price : undefined,
        unit: it.unit || undefined,
        badge: it.badge || undefined,
        variants: (it.variants || []).filter((v: any) => isPrice(v?.price)).map((v: any) => ({ name: v.name || 'Standard', price: v.price })),
        gelatoColor: stegaClean(it.gelatoColor) || undefined,
        gelatoKicker: it.gelatoKicker || undefined,
      })),
      lists: (s.lists || [])
        .map((l: any) => ({ title: l.title || '', items: (l.items || []).filter((it: any) => !it.hidden) }))
        .filter((l: any) => l.items.length > 0),
    };
  }).map(onlyWithPhoto));
}

/** Striscia della Home: tutti i prodotti del menu con una foto, in due righe, mescolando le sezioni. */
export function galleryRows(sections: MenuSection[]): [MenuItem[], MenuItem[]] {
  const mixed = sections
    .flatMap((s) => {
      const withPhoto = s.items.filter((item) => item.image);
      return withPhoto.map((item, i) => ({ item, at: (i + 0.5) / withPhoto.length }));
    })
    .sort((a, b) => a.at - b.at)
    .map((x) => x.item);
  return [mixed.filter((_, i) => i % 2 === 0), mixed.filter((_, i) => i % 2 === 1)];
}
