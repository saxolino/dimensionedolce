// Crea le versioni leggere (WebP, più misure) delle foto del sito e l'elenco src/data/foto.json.
// Da rilanciare quando si aggiunge o cambia una foto:  node scripts/ottimizza-foto.mjs
import { createRequire } from 'node:module';
import { readdirSync, writeFileSync, statSync } from 'node:fs';
const sharp = createRequire(import.meta.url)('sharp');
const IMG = '/assets/img/';
const menu = readdirSync(`public${IMG}products/menu`).filter((f) => f.endsWith('-600.jpg')).map((f) => [`${IMG}products/menu/${f}`, [400, 600]]);
const P = `${IMG}products/`;
const list = [
  ...menu,
  [`${IMG}logo-completo.png`, [332]],
  [`${IMG}home-pasticceria-tiramisu.webp`, [480, 800, 1254]],
  [`${P}gelato-pistacchio.jpg`, [640, 1000, 1500]],
  ...['caffetteria', 'aperitivo', '06_Torta_cuore_rossa_glossy'].map((n) => [`${P}${n}.webp`, [480, 800, 1200]]),
  ...['17_Trancio_tre_cioccolati', '11_Pera_trompe_loeil', '03_Bomboloni_allo_zucchero', '10_Pera_al_cioccolato', '04_Pain_au_chocolat_spirale', '18_Monoporzione_albicocca'].map((n) => [`${P}${n}.webp`, [480, 800]]),
  ...['patrizio-evangelista', 'micozzi'].map((n) => [`${IMG}team/${n}.jpg`, [480, 800, 1200]]),
  [`${IMG}mappa-centobuchi.jpg`, [480, 900]],
];
const out = {};
let before = 0, after = 0;
for (const [url, sizes] of list) {
  const meta = await sharp(`public${url}`).metadata();
  const widths = [...new Set(sizes.map((w) => Math.min(w, meta.width)))];
  for (const w of widths) {
    const file = `public${url.replace(/(-600)?\.\w+$/, '')}.${w}w.webp`;
    await sharp(`public${url}`).resize(w).webp({ quality: 78, effort: 6 }).toFile(file);
    if (w === widths.at(-1)) after += statSync(file).size;
  }
  before += statSync(`public${url}`).size;
  out[url] = { w: meta.width, h: meta.height, sizes: widths };
}
writeFileSync('src/data/foto.json', JSON.stringify(out, null, 1) + '\n');
console.log(`${list.length} foto: ${(before / 1024) | 0} KB -> ${(after / 1024) | 0} KB alla misura più grande`);
