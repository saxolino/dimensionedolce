export type Contact = {
  street: string; zip: string; locality: string; province: string; country: string;
  /** Riga pronta da mostrare: CAP, località e provincia. */
  city: string;
  phone: string; phoneHref: string;
  /** Vuota: la pagina mostra "Prossimamente". */
  email?: string;
  hours: { days: string; time: string }[];
};

export const CONTACT: Contact = {
  street: 'Via San Giacomo, 3',
  zip: '63076',
  locality: 'Centobuchi',
  province: 'AP',
  city: '63076 Centobuchi (AP)',
  country: 'Italia',
  phone: '+39 0735 363323',
  phoneHref: 'tel:+390735363323',
  hours: [
    { days: 'Tutti i giorni', time: '6:00–24:00' },
    { days: 'Mercoledì', time: 'chiuso' },
  ],
};

// Segnaposto ancora salvati nel CMS: vanno ignorati finché non vengono corretti in /admin.
const OLD_PHONE = '0733 123 456';
const OLD_STREET = 'Via Roma, 42';
const OLD_EMAIL = 'info@dimensionedolce.it';
const OLD_HOURS = '7:00 — 20:00';

/** Contatti dal CMS, con i dati sopra come riserva. */
export function contactFrom(settings: any): Contact {
  const c = { ...CONTACT };
  if (settings?.phone && settings.phone !== OLD_PHONE) {
    c.phone = settings.phone;
    c.phoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;
  }
  const a = settings?.address;
  if (a?.street && a.street !== OLD_STREET) {
    c.street = a.street;
    c.zip = a.zip || '';
    c.locality = a.city || '';
    c.province = a.province || '';
    c.city = `${a.zip ? `${a.zip} ` : ''}${a.city || ''}${a.province ? ` (${a.province})` : ''}`;
  }
  if (settings?.email && settings.email !== OLD_EMAIL) c.email = settings.email;
  if (settings?.hours?.length && settings.hours[0].time !== OLD_HOURS) c.hours = settings.hours;
  return c;
}

export const mapQuery = (c: Contact) => encodeURIComponent(`${c.street}, ${c.city}, ${c.country}`);
