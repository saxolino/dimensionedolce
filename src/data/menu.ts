export type MenuItem = {
  /** Ancora nella pagina menu, generata dal nome. */
  id?: string;
  name: string;
  /** Foto locale: file "-600.jpg", con la versione "-400.jpg" accanto. */
  image: string;
  alt?: string;
  description?: string;
  /** Prezzo in euro. Se manca, la card non mostra il prezzo e il prodotto non è ordinabile online. */
  price?: number;
  /** Es. 'al pezzo'. */
  unit?: string;
  badge?: string;
  variants?: { name: string; price: number }[];
  gelatoColor?: string;
  gelatoKicker?: string;
};

/** Voce di listino senza foto. */
export type ListItem = { name: string; description?: string; price?: string };
export type PriceList = { title: string; items: ListItem[] };

export type MenuSection = {
  id: string;
  title: string;
  subtitle?: string;
  /** Frase sotto il sottotitolo (es. "solo alcune delle nostre creazioni"). */
  intro?: string;
  /** Titolo sopra le card con foto. */
  itemsTitle?: string;
  items: MenuItem[];
  lists?: PriceList[];
  /** Nota in fondo alla sezione. */
  note?: string;
  /** Mostra i prodotti con prezzo anche in /ordina. */
  orderable?: boolean;
  layout?: 'products' | 'gelato';
};

export const MENU: MenuSection[] = [
  {
    id: 'pasticceria',
    title: 'Pasticceria',
    orderable: true,
    subtitle: '€1.30 al pezzo · €32.00 al kg',
    intro: "Qui trovi solo alcune delle nostre creazioni: ogni giorno in vetrina ce ne sono molte altre, preparate fresche nel nostro laboratorio. Vieni a scoprirle!",
    items: [
      { name: "Cubo Tre Cioccolati", image: "/assets/img/products/menu/paste-01-cubo-tre-cioccolati-600.jpg", description: "Bavarese fondente, latte, bianco, pan di spagna al cacao", price: 1.30, unit: 'al pezzo' },
      { name: "Tarte Tatin", image: "/assets/img/products/menu/paste-02-tarte-tatin-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Cubo Pistacchio e Lampone", image: "/assets/img/products/menu/paste-03-cubo-pistacchio-e-lampone-600.jpg", description: "Cremoso pistacchio, cake pistacchio e ricotta, coulis lampone", price: 1.30, unit: 'al pezzo' },
      { name: "Bicchierino Malaga", image: "/assets/img/products/menu/paste-04-bicchierino-malaga-600.jpg", description: "Crema zabaione, uvetta malaga al rum", price: 1.30, unit: 'al pezzo' },
      { name: "Bicchierino Tiramisù", image: "/assets/img/products/menu/paste-05-bicchierino-tiramisu-600.jpg", description: "Cremoso caffè e mascarpone, pan di spagna al caffè", price: 1.30, unit: 'al pezzo' },
      { name: "Incontro Limone e Riso", image: "/assets/img/products/menu/paste-06-incontro-limone-e-riso-600.jpg", description: "Caprese al limone, cupoletta di riso", price: 1.30, unit: 'al pezzo' },
      { name: "Armonia Carota e Mango", image: "/assets/img/products/menu/paste-07-armonia-carota-e-mango-600.jpg", description: "Cake alla carota, cupoletta al mango", price: 1.30, unit: 'al pezzo' },
      { name: "Finanziere alla Nocciola", image: "/assets/img/products/menu/paste-08-finanziere-alla-nocciola-600.jpg", description: "Finanziere, chantilly caramello, pralinato nocciola", price: 1.30, unit: 'al pezzo' },
      { name: "Bignè alla Crema", image: "/assets/img/products/menu/paste-09-bigne-alla-crema-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Cubo Fondente", image: "/assets/img/products/menu/paste-10-cubo-fondente-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Cubo Sacher", image: "/assets/img/products/menu/paste-11-cubo-sacher-600.jpg", description: "Biscuit cioccolato fondente, confettura albicocca", price: 1.30, unit: 'al pezzo' },
      { name: "Cannolo Siciliano", image: "/assets/img/products/menu/paste-12-cannolo-siciliano-600.jpg", description: "Cialda croccante, cioccolato fondente 55%, ricotta pecora", price: 1.30, unit: 'al pezzo' },
      { name: "Cannolo Sfoglia", image: "/assets/img/products/menu/paste-13-cannolo-sfoglia-600.jpg", description: "Sfoglia friabile, crema pasticcera", price: 1.30, unit: 'al pezzo' },
      { name: "Babà Rum", image: "/assets/img/products/menu/paste-14-baba-rum-600.jpg", description: "Babà al rum, crema pasticcera", price: 1.30, unit: 'al pezzo' },
      { name: "Diplomatico", image: "/assets/img/products/menu/paste-15-diplomatico-600.jpg", description: "Sfoglia, pan di spagna, alkermes, crema pasticcera", price: 1.30, unit: 'al pezzo' },
      { name: "Tartelletta Caraibe", image: "/assets/img/products/menu/paste-16-tartelletta-caraibe-600.jpg", description: "Frolla cacao, cremoso fondente, glassa fondente", price: 1.30, unit: 'al pezzo' },
      { name: "Bignè Bianco", image: "/assets/img/products/menu/paste-17-bigne-bianco-600.jpg", description: "Crema pasticcera vaniglia", price: 1.30, unit: 'al pezzo' },
      { name: "Tartelletta Frutta", image: "/assets/img/products/menu/paste-18-tartelletta-frutta-600.jpg", description: "Crema pasticcera, frutta fresca di stagione", price: 1.30, unit: 'al pezzo' },
      { name: "Tartelletta Ananas e Rosmarino", image: "/assets/img/products/menu/paste-19-tartelletta-ananas-e-rosmarino-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Bignè al Cioccolato con Chantilly all’Italiana e Caramello", image: "/assets/img/products/menu/paste-20-bigne-al-cioccolato-con-chantilly-allitaliana-e-caramello-600.jpg", description: "Bignè cilindrico al cacao, chantilly al rum, caramello", price: 1.30, unit: 'al pezzo' },
      { name: "Eclair Gianduia con Copertura Fondente", image: "/assets/img/products/menu/paste-21-eclair-gianduia-con-copertura-fondente-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Bignè Nocciola", image: "/assets/img/products/menu/paste-22-bigne-nocciola-600.jpg", description: "Crema nocciola, crema gianduia, glassa noisette", price: 1.30, unit: 'al pezzo' },
      { name: "Soufflé al Caffè", image: "/assets/img/products/menu/paste-23-souffle-al-caffe-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Soufflé al Cioccolato", image: "/assets/img/products/menu/paste-24-souffle-al-cioccolato-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Soufflé alla Vaniglia", image: "/assets/img/products/menu/paste-25-souffle-alla-vaniglia-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Savarin alle Nocciole", image: "/assets/img/products/menu/paste-26-savarin-alle-nocciole-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Choco Banana", image: "/assets/img/products/menu/paste-27-choco-banana-600.jpg", price: 1.30, unit: 'al pezzo' },
      { name: "Millefoglie all’Italiana", image: "/assets/img/products/menu/paste-28-millefoglie-allitaliana-600.jpg", description: "Sfoglia, crema cioccolato, crema pasticcera", price: 1.30, unit: 'al pezzo' },
      { name: "Bicchierino Rosé", image: "/assets/img/products/menu/paste-29-bicchierino-rose-600.jpg", description: "Bavarese champagne, gelée frutti rossi, biscuit champagne", price: 1.30, unit: 'al pezzo' },
      { name: "Bicchierino Mirtillo", image: "/assets/img/products/menu/paste-30-bicchierino-mirtillo-600.jpg", description: "Mousse yogurt e mirtillo, pan di spagna al mirtillo", price: 1.30, unit: 'al pezzo' },
      { name: "Tartelletta Amalfi", image: "/assets/img/products/menu/paste-31-tartelletta-amalfi-600.jpg", description: "Curd limone, meringa svizzera", price: 1.30, unit: 'al pezzo' },
      { name: "Eclair Fondente", image: "", description: "Crema al cioccolato fondente 70%, glassa cacao", price: 1.30, unit: 'al pezzo' },
      { name: "Soufflé", image: "", description: "Crema al mascarpone, gianduia, cacao", price: 1.30, unit: 'al pezzo' },
    ],
  },
  {
    id: 'caffetteria',
    title: 'Caffetteria',
    itemsTitle: 'Coffee drink',
    items: [
      { name: "Iced Raspberry Latte", image: "/assets/img/products/menu/bar-01-iced-raspberry-latte-600.jpg", description: "Lampone, latte, espresso", price: 4.00 },
      { name: "Bacio Mocha", image: "/assets/img/products/menu/bar-02-bacio-mocha-600.jpg", description: "Fondente, nocciola, latte, espresso, panna", price: 5.00 },
      { name: "Spanish Latte", image: "/assets/img/products/menu/bar-03-spanish-latte-600.jpg", price: 5.00 },
      { name: "Piccola Dubai", image: "/assets/img/products/menu/bar-04-piccola-dubai-600.jpg", description: "Crema pistacchio, fondente, espresso, panna", price: 3.50 },
      { name: "Panettone Mocha", image: "/assets/img/products/menu/bar-05-panettone-mocha-600.jpg", description: "Fondente, panettone, espresso, latte, panna", price: 5.00 },
      { name: "Iced Choco Caramel", image: "/assets/img/products/menu/bar-06-iced-choco-caramel-600.jpg", description: "Espresso, cioccolata, caramello", price: 5.00 },
      { name: "Gingerbread", image: "/assets/img/products/menu/bar-07-gingerbread-600.jpg", description: "Latte, zenzero, espresso", price: 5.00 },
      { name: "Espresso Tonic", image: "/assets/img/products/menu/bar-08-espresso-tonic-600.jpg", description: "Tonica, espresso", price: 6.00 },
      { name: "Desert Rose", image: "/assets/img/products/menu/bar-09-desert-rose-600.jpg", description: "Mirtillo, espresso, latte, cannella", price: 5.00 },
      { name: "Cappuccino Freddo", image: "/assets/img/products/menu/bar-10-cappuccino-freddo-600.jpg", price: 3.50 },
      { name: "Amarena Veggie", image: "/assets/img/products/menu/bar-11-amarena-veggie-600.jpg", description: "Amarena, soia o avena, espresso", price: 5.00 },
      { name: "Espresso Freddo", image: "/assets/img/products/menu/bar-12-espresso-freddo-600.jpg", price: 3.00 },
    ],
    lists: [
      {
        title: 'Caffè e cappuccini',
        items: [
          { name: "Espresso", price: "€1.30" },
          { name: "Espresso corretto", price: "€1.80" },
          { name: "Espresso shakerato / corretto", price: "€2.50 / €3.00" },
          { name: "Decaffeinato", price: "€1.40" },
          { name: "Macchiato", price: "€1.30" },
          { name: "Moretto", price: "€1.50" },
          { name: "Caffè americano", price: "€1.50" },
          { name: "Caffè doppio", price: "€2.60" },
          { name: "Cappuccino", price: "€1.70" },
          { name: "Cappuccino al ginseng", price: "€2.00" },
          { name: "Cappuccino soia / avena", price: "€2.20" },
          { name: "Latte macchiato", price: "€1.70" },
          { name: "Latte macchiato soia / avena", price: "€2.20" },
          { name: "Latte caldo", price: "€1.50" },
        ],
      },
      {
        title: 'Ginseng, orzo e infusi',
        items: [
          { name: "Ginseng", price: "€1.50" },
          { name: "Ginseng tazza grande", price: "€1.80" },
          { name: "Orzo", price: "€1.50" },
          { name: "Orzo tazza grande", price: "€1.80" },
          { name: "Tea / tisana", price: "€3.50" },
        ],
      },
      {
        title: 'Altri coffee drink',
        items: [
          { name: "Modenino", description: "Zabaione, espresso, panna, cacao", price: "€3.50" },
          { name: "Raspberry Cuddle", description: "Caramello al burro salato, filter coffee, lampone", price: "€5.00" },
        ],
      },
    ],
  },
  {
    id: 'bevande-e-cocktail',
    title: 'Bevande e cocktail',
    items: [],
    lists: [
      {
        title: 'Estratti',
        items: [
          { name: "Estratto 1", description: "Pera, kiwi, sedano, mela", price: "€6.00" },
          { name: "Estratto 2", description: "Frutti di bosco, mela, ananas, menta", price: "€6.00" },
          { name: "Estratto 3", description: "Arancia, zenzero, mela, ananas", price: "€6.00" },
          { name: "Estratto 4", description: "Pomodoro, carota, sedano, basilico", price: "€6.00" },
          { name: "Spremuta arancia", price: "€3.00" },
        ],
      },
      {
        title: 'Bevande',
        items: [
          { name: "Tè freddo alla pesca", price: "€3.00" },
          { name: "Tè freddo al limone", price: "€3.00" },
          { name: "Chinotto", price: "€3.50" },
          { name: "Coca Zero / Coca Cola", price: "€3.00" },
          { name: "Gassosa", price: "€3.50" },
          { name: "Acqua tonica", price: "€3.50" },
          { name: "Ginger beer", price: "€3.50" },
          { name: "Cedrata", price: "€3.50" },
          { name: "Succhi di frutta bio", price: "€2.50 / €3.00" },
          { name: "Acqua naturale", price: "€1.00" },
          { name: "Acqua gassata", price: "€1.00" },
        ],
      },
      {
        title: 'Aperitivi',
        items: [
          { name: "Crodino", price: "€3.00" },
          { name: "Cocktail San Pellegrino", price: "€3.00" },
          { name: "Spritz", description: "Aperol, Select, Campari", price: "€5.00" },
          { name: "Calice vino", price: "€5.00" },
        ],
      },
      {
        title: 'Cocktail',
        items: [
          { name: "Negroni", description: "Gin, Bitter Campari, Sweet Vermouth rosso", price: "€6.00" },
          { name: "Americano", description: "Sweet Vermouth rosso, Bitter Campari, soda", price: "€6.00" },
          { name: "Dry Martini", description: "Gin, Vermouth dry · €10.00 con gin premium", price: "€7.00" },
          { name: "Gin Tonic", description: "Gin, tonica · €10.00 con gin premium", price: "€7.00" },
          { name: "Clover Club", description: "Gin, raspberry", price: "€7.00" },
          { name: "Old Fashioned", description: "Rye, whisky, bitter", price: "€7.00" },
          { name: "Espresso Martini", description: "Vodka, espresso, Kahlua", price: "€7.00" },
          { name: "Bramble", description: "Gin, limone, more", price: "€7.00" },
          { name: "Illegal", description: "Mezcal, rum bianco, Falernum", price: "€7.00" },
          { name: "Paloma", description: "Tequila, lime, grapefruit soda", price: "€7.00" },
          { name: "Caipirinha", description: "Cachaca, lime", price: "€7.00" },
          { name: "Manhattan", description: "Rye whisky, Sweet Red Vermouth, bitter", price: "€7.00" },
          { name: "Irish Coffee", description: "Irish whisky, espresso", price: "€5.00" },
        ],
      },
      {
        title: 'Amari e distillati',
        items: [
          { name: "Amari", price: "€3.50 / €4.00" },
          { name: "Whiskey", price: "€7.00 / €9.00" },
          { name: "Rum", price: "€7.00 / €9.00" },
        ],
      },
    ],
  },
  {
    id: 'gelateria',
    title: 'Gelateria',
    layout: 'gelato',
    subtitle: 'La nostra selezione cambia ogni giorno: vieni a trovarci e scopri i gusti di oggi. Presto anche le foto!',
    // Nelle sezioni gelato un gusto compare solo quando ha una foto.
    items: [
      { name: "Pistacchio di Bronte DOP", image: "", description: "Pasta pura di pistacchio siciliano, tostato e macinato a pietra. Intensità verde, note terrose.", gelatoColor: '#BBC25C', gelatoKicker: 'Sicilia' },
      { name: "Amarena e Fior di Latte", image: "", description: "Crema al latte fresco con variegatura di amarene sciroppate. L'equilibrio dell'acidulo.", gelatoColor: '#C06080', gelatoKicker: 'Tradizione' },
      { name: "Albicocca", image: "", description: "Sorbetto di albicocche del Vesuvio al punto di maturazione. Profumo pieno, dolcezza naturale.", gelatoColor: '#F4A858', gelatoKicker: 'Stagionale' },
      { name: "Vaniglia del Madagascar", image: "", description: "Baccelli interi in infusione. La nostra crema classica, densa e profumata.", gelatoColor: '#F0E4C8', gelatoKicker: 'Signature' },
      { name: "Lampone", image: "", description: "Sorbetto ai lamponi freschi, nessun aroma aggiunto. Colore e gusto vividi.", gelatoColor: '#D4344B', gelatoKicker: 'Sorbetto' },
      { name: "Limone di Sorrento", image: "", description: "Sorbetto al limone IGP, scorza e succo. Fresco, pulito, dissetante.", gelatoColor: '#F0D84A', gelatoKicker: 'IGP' },
    ],
  },
];
