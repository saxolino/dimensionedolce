import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

// Sito statico per Cloudflare Pages: le pagine leggono Sanity al momento della build.
export default defineConfig({
  output: 'static',
  build: {
    format: 'preserve', // menu.astro → menu.html, en/index.astro → en/index.html
  },
  integrations: [
    sanity({
      projectId: 'gk5zqp4d',
      dataset: 'production',
      useCdn: false,
      // L'editor (Sanity Studio) non fa parte del sito statico: si pubblica a parte con "npx sanity deploy".
    }),
    react(),
  ],
});
