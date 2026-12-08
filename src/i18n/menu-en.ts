/* ============================================================
   Inglese per i testi del menu (src/data/menu.ts e CMS).
   Chiave = testo italiano esatto, valore = traduzione.
   I nomi dei dolci e dei drink restano in italiano; si traducono
   descrizioni, titoli, unità e le voci generiche del listino.
   Se un testo manca qui, sulla versione inglese resta in italiano.
   ============================================================ */

export const MENU_EN: Record<string, string> = {
  // Sezioni e titoli
  'Pasticceria': 'Pastries',
  'Caffetteria': 'Coffee',
  'Bevande e cocktail': 'Drinks and cocktails',
  'Gelateria': 'Gelato',
  'Coffee drink': 'Coffee drinks',
  '€1.30 al pezzo · €32.00 al kg': '€1.30 each · €32.00 per kg',
  "Qui trovi solo alcune delle nostre creazioni: ogni giorno in vetrina ce ne sono molte altre, preparate fresche nel nostro laboratorio. Vieni a scoprirle!":
    'These are just some of our creations: every day our counter has many more, made fresh in our workshop. Come and discover them!',
  'La nostra selezione cambia ogni giorno: vieni a trovarci e scopri i gusti di oggi. Presto anche le foto!':
    "Our selection changes every day: come and visit us to discover today's flavours. Photos coming soon!",
  'Caffè e cappuccini': 'Coffee and cappuccino',
  'Ginseng, orzo e infusi': 'Ginseng, barley coffee and infusions',
  'Altri coffee drink': 'More coffee drinks',
  'Estratti': 'Fresh juices',
  'Bevande': 'Soft drinks',
  'Aperitivi': 'Aperitivo',
  'Cocktail': 'Cocktails',
  'Amari e distillati': 'Amari and spirits',

  // Unità di prezzo
  'al pezzo': 'each',
  'al kg': 'per kg',

  // Pasticceria: descrizioni
  'Bavarese fondente, latte, bianco, pan di spagna al cacao': 'Dark, milk and white chocolate bavarois, cocoa sponge',
  'Cremoso pistacchio, cake pistacchio e ricotta, coulis lampone': 'Pistachio cream, pistachio and ricotta cake, raspberry coulis',
  'Crema zabaione, uvetta malaga al rum': 'Zabaglione cream, rum-soaked Malaga raisins',
  'Cremoso caffè e mascarpone, pan di spagna al caffè': 'Coffee and mascarpone cream, coffee sponge',
  'Caprese al limone, cupoletta di riso': 'Lemon caprese cake, rice cream dome',
  'Cake alla carota, cupoletta al mango': 'Carrot cake, mango dome',
  'Finanziere, chantilly caramello, pralinato nocciola': 'Financier, caramel chantilly, hazelnut praline',
  'Biscuit cioccolato fondente, confettura albicocca': 'Dark chocolate biscuit, apricot jam',
  'Cialda croccante, cioccolato fondente 55%, ricotta pecora': "Crisp shell, 55% dark chocolate, sheep's milk ricotta",
  'Sfoglia friabile, crema pasticcera': 'Flaky puff pastry, pastry cream',
  'Babà al rum, crema pasticcera': 'Rum baba, pastry cream',
  'Sfoglia, pan di spagna, alkermes, crema pasticcera': 'Puff pastry, sponge, alchermes liqueur, pastry cream',
  'Frolla cacao, cremoso fondente, glassa fondente': 'Cocoa shortcrust, dark chocolate cream, dark chocolate glaze',
  'Crema pasticcera vaniglia': 'Vanilla pastry cream',
  'Crema pasticcera, frutta fresca di stagione': 'Pastry cream, fresh seasonal fruit',
  'Bignè cilindrico al cacao, chantilly al rum, caramello': 'Cocoa choux log, rum chantilly, caramel',
  'Crema nocciola, crema gianduia, glassa noisette': 'Hazelnut cream, gianduja cream, hazelnut glaze',
  'Sfoglia, crema cioccolato, crema pasticcera': 'Puff pastry, chocolate cream, pastry cream',
  'Bavarese champagne, gelée frutti rossi, biscuit champagne': 'Champagne bavarois, red berry jelly, champagne biscuit',
  'Mousse yogurt e mirtillo, pan di spagna al mirtillo': 'Yoghurt and blueberry mousse, blueberry sponge',
  'Curd limone, meringa svizzera': 'Lemon curd, Swiss meringue',
  'Crema al cioccolato fondente 70%, glassa cacao': '70% dark chocolate cream, cocoa glaze',
  'Crema al mascarpone, gianduia, cacao': 'Mascarpone cream, gianduja, cocoa',

  // Coffee drink: descrizioni
  'Lampone, latte, espresso': 'Raspberry, milk, espresso',
  'Fondente, nocciola, latte, espresso, panna': 'Dark chocolate, hazelnut, milk, espresso, cream',
  'Crema pistacchio, fondente, espresso, panna': 'Pistachio cream, dark chocolate, espresso, cream',
  'Fondente, panettone, espresso, latte, panna': 'Dark chocolate, panettone, espresso, milk, cream',
  'Espresso, cioccolata, caramello': 'Espresso, chocolate, caramel',
  'Latte, zenzero, espresso': 'Milk, ginger, espresso',
  'Tonica, espresso': 'Tonic water, espresso',
  'Mirtillo, espresso, latte, cannella': 'Blueberry, espresso, milk, cinnamon',
  'Amarena, soia o avena, espresso': 'Amarena cherry, soy or oat milk, espresso',
  'Zabaione, espresso, panna, cacao': 'Zabaglione, espresso, cream, cocoa',
  'Caramello al burro salato, filter coffee, lampone': 'Salted butter caramel, filter coffee, raspberry',

  // Listino: voci generiche
  'Espresso corretto': 'Espresso with a dash of liqueur',
  'Espresso shakerato / corretto': 'Shaken iced espresso / with liqueur',
  'Decaffeinato': 'Decaf',
  'Macchiato': 'Macchiato',
  'Caffè americano': 'Americano',
  'Caffè doppio': 'Double espresso',
  'Cappuccino al ginseng': 'Ginseng cappuccino',
  'Cappuccino soia / avena': 'Cappuccino with soy / oat milk',
  'Latte macchiato soia / avena': 'Latte macchiato with soy / oat milk',
  'Latte caldo': 'Hot milk',
  'Ginseng tazza grande': 'Ginseng, large cup',
  'Orzo': 'Barley coffee',
  'Orzo tazza grande': 'Barley coffee, large cup',
  'Tea / tisana': 'Tea / herbal tea',
  'Estratto 1': 'Juice 1',
  'Estratto 2': 'Juice 2',
  'Estratto 3': 'Juice 3',
  'Estratto 4': 'Juice 4',
  'Pera, kiwi, sedano, mela': 'Pear, kiwi, celery, apple',
  'Frutti di bosco, mela, ananas, menta': 'Berries, apple, pineapple, mint',
  'Arancia, zenzero, mela, ananas': 'Orange, ginger, apple, pineapple',
  'Pomodoro, carota, sedano, basilico': 'Tomato, carrot, celery, basil',
  'Spremuta arancia': 'Fresh orange juice',
  'Tè freddo alla pesca': 'Peach iced tea',
  'Tè freddo al limone': 'Lemon iced tea',
  'Gassosa': 'Gassosa (Italian lemon soda)',
  'Acqua tonica': 'Tonic water',
  'Cedrata': 'Cedrata (citron soda)',
  'Succhi di frutta bio': 'Organic fruit juices',
  'Acqua naturale': 'Still water',
  'Acqua gassata': 'Sparkling water',
  'Calice vino': 'Glass of wine',
  'Gin, Bitter Campari, Sweet Vermouth rosso': 'Gin, Campari Bitter, sweet red vermouth',
  'Sweet Vermouth rosso, Bitter Campari, soda': 'Sweet red vermouth, Campari Bitter, soda',
  'Gin, Vermouth dry · €10.00 con gin premium': 'Gin, dry vermouth · €10.00 with premium gin',
  'Gin, tonica · €10.00 con gin premium': 'Gin, tonic · €10.00 with premium gin',
  'Gin, limone, more': 'Gin, lemon, blackberries',
  'Rye, whisky, bitter': 'Rye whisky, bitters',
  'Rye whisky, Sweet Red Vermouth, bitter': 'Rye whisky, sweet red vermouth, bitters',
  'Irish whisky, espresso': 'Irish whiskey, espresso',
  'Amari': 'Amari (Italian bitters)',

  // Gelateria (i gusti compaiono solo con la foto)
  'Pasta pura di pistacchio siciliano, tostato e macinato a pietra. Intensità verde, note terrose.':
    'Pure Sicilian pistachio paste, roasted and stone-ground. Deep green, earthy notes.',
  "Crema al latte fresco con variegatura di amarene sciroppate. L'equilibrio dell'acidulo.":
    'Fresh milk gelato rippled with amarena cherries in syrup. A perfect sweet-tart balance.',
  'Sorbetto di albicocche del Vesuvio al punto di maturazione. Profumo pieno, dolcezza naturale.':
    'Sorbet of Vesuvius apricots picked perfectly ripe. Full aroma, natural sweetness.',
  'Baccelli interi in infusione. La nostra crema classica, densa e profumata.':
    'Whole pods, slowly infused. Our classic cream gelato, rich and fragrant.',
  'Sorbetto ai lamponi freschi, nessun aroma aggiunto. Colore e gusto vividi.':
    'Fresh raspberry sorbet, no added flavourings. Vivid colour and taste.',
  'Sorbetto al limone IGP, scorza e succo. Fresco, pulito, dissetante.':
    'PGI lemon sorbet, zest and juice. Fresh, clean, thirst-quenching.',
  'Tradizione': 'Tradition',
  'Stagionale': 'Seasonal',
  'Sorbetto': 'Sorbet',
  'IGP': 'PGI',
};

/** Traduce un testo del menu in inglese, se c'è la traduzione. */
export const menuEn = (text: string | undefined): string | undefined =>
  text === undefined ? undefined : (MENU_EN[text.trim()] ?? text);
