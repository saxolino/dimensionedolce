/* ============================================================
   Testi fissi del sito in italiano e inglese.
   L'italiano è la lingua principale (indirizzi senza prefisso),
   l'inglese vive sotto /en/. Per cambiare un testo: modificalo in entrambe le lingue.
   ============================================================ */

export type Lang = 'it' | 'en';
export const LANGS: Lang[] = ['it', 'en'];

/** Indirizzo della stessa pagina nella lingua indicata: /menu → /en/menu. */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'it') return clean;
  return clean === '/' ? '/en/' : `/en${clean}`;
}

/** Toglie il prefisso /en da un indirizzo: /en/menu → /menu. */
export function basePath(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/(^|\/)index$/, '$1').replace(/^\/en(?=\/|$)/, '') || '/';
  return p.length > 1 ? p.replace(/\/$/, '') : '/';
}

const it = {
  htmlLang: 'it',
  ogLocale: 'it_IT',
  nav: { menu: 'Menu', team: 'Team', contact: 'Contattaci', where: 'Dove siamo', home: 'Dimensione Dolce, home', open: 'Menu', close: 'Chiudi menu' },
  switchLabel: 'Lingua',
  footer: {
    copy: 'Tutti i diritti riservati',
    vat: 'P.IVA, C.F. e Reg. Imprese',
    office: 'Sede legale',
    capital: 'Cap. soc.',
    credit: 'Sito web e branding di',
    prices: "Prezzi aggiornati all'8 dicembre 2026 e soggetti a variazioni: fanno fede i prezzi esposti nel menu in negozio.",
    ai: "Le immagini dei prodotti hanno scopo illustrativo e alcune sono state realizzate con l'intelligenza artificiale: il prodotto servito può differire nell'aspetto.",
    allergens: 'Allergie o intolleranze? Chiedi al nostro personale: le informazioni sugli allergeni presenti in ogni prodotto sono disponibili su richiesta (Reg. UE 1169/2011).',
  },
  cookie: { text: 'Questo sito utilizza solo cookie tecnici necessari al funzionamento.', more: 'Maggiori informazioni' },

  home: {
    title: 'Dimensione Dolce | Pasticceria, gelateria e bar a Centobuchi',
    description: 'Pasticceria, gelateria, caffetteria e aperitivi a Centobuchi (AP), in Via San Giacomo 4. Scopri il menu con i prezzi e vieni a trovarci.',
    logoAlt: 'Dimensione Dolce, pasticceria, gelateria e bar a Centobuchi',
    galleryLabel: 'Prodotti dal menu',
    seeMenu: 'Guarda il menu',
    visitUs: 'Vieni a trovarci',
    book: 'Contattaci per prenotare',
    gelato: {
      title: 'Gelateria Artigianale',
      text: 'Il nostro gelato non conosce scorciatoie. Ogni gusto nasce da ingredienti freschi e selezionati, lavorati ogni giorno con passione artigianale e nel rispetto dei tempi. Un modo semplice e sincero di fare gelato, dove la qualità si esprime nel sapore autentico delle cose buone.',
      alt: 'Gelato al pistacchio',
    },
    pastry: {
      title: 'Pasticceria e prodotti artigianali',
      text: 'Un incontro tra gusto, tradizione e creatività, in una selezione di dolci pensata per ogni occasione. Preparati freschi e con cura, accompagnano la colazione, le pause della giornata e i momenti da condividere.',
      alt: 'Bicchierino Tiramisù',
    },
    coffee: {
      title: 'Caffetteria e coffee drink',
      text: "Dall'espresso ai coffee drink, caldi o freddi, pensati come un cocktail. Dalla colazione al dopocena.",
      alt: 'Espresso e dolce al caffè',
    },
    aperitivo: {
      title: 'Aperitivo',
      text: "Un momento che segna il passaggio dalla giornata alla sera. Da Dimensione Dolce, l'aperitivo è un invito a rallentare, incontrarsi e godersi il tempo con leggerezza.",
      alt: 'Aperitivo',
    },
    events: {
      title: 'Eventi',
      text: 'Realizziamo creazioni su misura per ogni occasione. Produzione artigianale, ingredienti selezionati e massima cura.',
      alt: 'Torta a cuore decorata su misura',
    },
  },

  menu: {
    title: 'Menu e prezzi | Dimensione Dolce, Centobuchi',
    h1: 'Menu di Dimensione Dolce',
    categories: 'Categorie del menu',
    photoSoon: 'Foto in arrivo',
    visitUs: 'Vieni a trovarci',
    from: 'da ',
    ldName: 'Menu di Dimensione Dolce',
  },

  about: {
    title: 'Chi siamo, orari e indirizzo | Dimensione Dolce',
    description: (street: string, city: string, hours: string, phone: string) =>
      `Il team di Dimensione Dolce, dove siamo e come contattarci: ${street}, ${city}. ${hours}. Tel. ${phone}.`,
    sections: 'Sezioni della pagina',
    welcomeTitle: 'Benvenuti nella nostra dimensione',
    welcomeText: 'Un luogo dove il piacere della dolcezza si incontra con il tempo di una pausa. Nel nostro laboratorio, pasticceria e gelato nascono da ingredienti selezionati e lavorazioni artigianali, insieme a caffè e specialità pensate per la colazione e per i piccoli momenti della giornata. Dalla pausa quotidiana alle occasioni da celebrare, con torte personalizzate e catering per eventi, accompagniamo ogni momento con gusto e qualità.',
    kicker: 'Chi siamo',
    teamTitle: 'Il Nostro <em>Team</em>',
    roles: { 'Mastro Pasticcere': 'Mastro Pasticcere', 'Specialista caffetteria e mixology': 'Specialista caffetteria e mixology' } as Record<string, string>,
    phone: 'Telefono',
    email: 'Email',
    hours: 'Orari',
    call: 'Chiamaci',
    address: 'Indirizzo',
    mapAlt: 'Mappa della zona di Via San Giacomo a Centobuchi',
    showMap: 'Mostra la mappa',
    mapTitle: 'Mappa: Dimensione Dolce',
    mapNote: 'La mappa interattiva viene caricata da Google.',
    days: { 'Aperto': 'Aperto', 'Chiuso il mercoledì': 'Chiuso il mercoledì', 'Tutti i giorni': 'Tutti i giorni', 'Mercoledì': 'Mercoledì' } as Record<string, string>,
    closed: 'chiuso',
    country: 'Italia',
  },

  notFound: {
    title: 'Pagina non trovata | Dimensione Dolce',
    h1: 'Pagina non trovata',
    text: 'La pagina che cerchi non esiste o è stata spostata.',
    home: 'Torna alla home',
  },

  legal: { updated: 'Ultimo aggiornamento: 18 dicembre 2026' },
};

type Dict = typeof it;

const en: Dict = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  nav: { menu: 'Menu', team: 'Team', contact: 'Contact', where: 'Find us', home: 'Dimensione Dolce, home', open: 'Menu', close: 'Close menu' },
  switchLabel: 'Language',
  footer: {
    copy: 'All rights reserved',
    vat: 'VAT, tax code and company register no.',
    office: 'Registered office',
    capital: 'Share capital',
    credit: 'Website and branding by',
    prices: 'Prices updated on 8 December 2026 and subject to change: please refer to the menu in store for current prices.',
    ai: 'Product images are for illustration only and some were created with artificial intelligence: the product served may look different.',
    allergens: 'Allergies or intolerances? Please ask our staff: information on the allergens in every product is available on request (EU Reg. 1169/2011).',
  },
  cookie: { text: 'This site only uses technical cookies needed for it to work.', more: 'Learn more' },

  home: {
    title: 'Dimensione Dolce | Pastry shop, gelato and café in Centobuchi',
    description: 'Pastries, artisan gelato, coffee and aperitivo in Centobuchi (AP), Via San Giacomo 4. See our menu and prices, and come and visit us.',
    logoAlt: 'Dimensione Dolce, pastry shop, gelato and café in Centobuchi',
    galleryLabel: 'From our menu',
    seeMenu: 'See the menu',
    visitUs: 'Come and visit us',
    book: 'Contact us to order',
    gelato: {
      title: 'Artisan Gelato',
      text: 'Our gelato takes no shortcuts. Every flavour starts with fresh, carefully chosen ingredients, made by hand every day and given the time it needs. A simple, honest way of making gelato, where quality comes through in the true taste of good things.',
      alt: 'Pistachio gelato',
    },
    pastry: {
      title: 'Pastries and artisan treats',
      text: 'Where taste, tradition and creativity meet, in a selection of sweets for every occasion. Made fresh and with care, they go with breakfast, the breaks in your day and the moments worth sharing.',
      alt: 'Tiramisù in a chocolate cup',
    },
    coffee: {
      title: 'Coffee and coffee drinks',
      text: 'From espresso to coffee drinks, hot or iced, crafted like a cocktail. From breakfast to after dinner.',
      alt: 'Espresso and a coffee dessert',
    },
    aperitivo: {
      title: 'Aperitivo',
      text: 'The moment the day turns into evening. At Dimensione Dolce, aperitivo is an invitation to slow down, meet up and enjoy your time, lightly.',
      alt: 'Aperitivo',
    },
    events: {
      title: 'Events',
      text: 'We create made-to-order cakes and treats for every occasion. Handmade, with selected ingredients and the greatest care.',
      alt: 'Heart-shaped custom cake',
    },
  },

  menu: {
    title: 'Menu and prices | Dimensione Dolce, Centobuchi',
    h1: 'Dimensione Dolce menu',
    categories: 'Menu categories',
    photoSoon: 'Photo coming soon',
    visitUs: 'Come and visit us',
    from: 'from ',
    ldName: 'Dimensione Dolce menu',
  },

  about: {
    title: 'About us, opening hours and address | Dimensione Dolce',
    description: (street: string, city: string, hours: string, phone: string) =>
      `Meet the Dimensione Dolce team, find us and get in touch: ${street}, ${city}. ${hours}. Tel. ${phone}.`,
    sections: 'Page sections',
    welcomeTitle: 'Welcome to our world',
    welcomeText: 'A place where the pleasure of something sweet meets the time for a break. In our workshop, pastries and gelato are made by hand from selected ingredients, alongside coffee and specialities for breakfast and the small moments of the day. From everyday breaks to occasions worth celebrating, with custom cakes and event catering, we make every moment taste good.',
    kicker: 'About us',
    teamTitle: 'Our <em>Team</em>',
    roles: { 'Mastro Pasticcere': 'Master Pastry Chef', 'Specialista caffetteria e mixology': 'Coffee and mixology specialist' },
    phone: 'Phone',
    email: 'Email',
    hours: 'Opening hours',
    call: 'Call us',
    address: 'Address',
    mapAlt: 'Map of the Via San Giacomo area in Centobuchi',
    showMap: 'Show the map',
    mapTitle: 'Map: Dimensione Dolce',
    mapNote: 'The interactive map is loaded from Google.',
    days: { 'Aperto': 'Open', 'Chiuso il mercoledì': 'Closed on Wednesday', 'Tutti i giorni': 'Every day', 'Mercoledì': 'Wednesday' },
    closed: 'closed',
    country: 'Italy',
  },

  notFound: {
    title: 'Page not found | Dimensione Dolce',
    h1: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    home: 'Back to the home page',
  },

  legal: { updated: 'Last updated: 18 December 2026' },
};

export const UI: Record<Lang, Dict> = { it, en };
export const t = (lang: Lang) => UI[lang];
