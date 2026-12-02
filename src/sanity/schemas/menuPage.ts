import { defineType, defineField } from 'sanity';

const hidden = {
  name: 'hidden',
  title: 'Non disponibile (nascondi dal sito)',
  type: 'boolean',
  initialValue: false,
};

export default defineType({
  name: 'menuPage',
  title: 'Pagina Menu',
  type: 'document',
  fields: [
    defineField({
      name: 'sections',
      title: 'Sezioni del menu',
      description: 'Trascina per cambiare l’ordine. Le modifiche vanno online quando premi Publish.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'menuSection',
          title: 'Sezione',
          fields: [
            { name: 'title', title: 'Titolo sezione', type: 'string', validation: (r: any) => r.required() },
            { name: 'subtitle', title: 'Sottotitolo', type: 'text', rows: 2 },
            { name: 'intro', title: 'Frase introduttiva', type: 'text', rows: 2 },
            {
              name: 'orderable',
              title: 'Ordinabile online',
              description: 'Mostra anche nella pagina Ordina i prodotti che hanno un prezzo.',
              type: 'boolean',
              initialValue: false,
            },
            {
              name: 'layout',
              title: 'Tipo di layout',
              type: 'string',
              options: {
                list: [
                  { title: 'Prodotti (card con foto)', value: 'products' },
                  { title: 'Gelato (card con foto; colorate in Ordina)', value: 'gelato' },
                ],
                layout: 'radio',
              },
              initialValue: 'products',
            },
            { name: 'itemsTitle', title: 'Titolo sopra le foto (facoltativo)', type: 'string' },
            {
              name: 'items',
              title: 'Prodotti con foto',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'menuItem',
                  title: 'Prodotto',
                  fields: [
                    { name: 'name', title: 'Nome', type: 'string', validation: (r: any) => r.required() },
                    { name: 'description', title: 'Descrizione / ingredienti', type: 'text', rows: 2 },
                    {
                      name: 'price',
                      title: 'Prezzo in euro',
                      description: 'Solo il numero, es. 3.50. Lascia vuoto per non mostrare il prezzo.',
                      type: 'number',
                      validation: (r: any) => r.min(0),
                    },
                    { name: 'unit', title: 'Unità (es. "al pezzo")', type: 'string' },
                    { name: 'image', title: 'Foto', type: 'image', options: { hotspot: true } },
                    { name: 'alt', title: 'Descrizione della foto (facoltativa)', type: 'string' },
                    hidden,
                    { name: 'badge', title: 'Badge in Ordina (es. "Iconico")', type: 'string' },
                    {
                      name: 'variants',
                      title: 'Varianti',
                      description: 'Solo se il prodotto ha più gusti o prezzi. Se compilate, sostituiscono il prezzo sopra.',
                      type: 'array',
                      of: [
                        {
                          type: 'object',
                          name: 'menuVariant',
                          title: 'Variante',
                          fields: [
                            { name: 'name', title: 'Nome variante', type: 'string', validation: (r: any) => r.required() },
                            { name: 'price', title: 'Prezzo in euro', type: 'number', validation: (r: any) => r.required().min(0) },
                          ],
                          preview: { select: { title: 'name', subtitle: 'price' } },
                        },
                      ],
                    },
                    {
                      name: 'gelatoColor',
                      title: 'Colore card gelato in Ordina',
                      description: 'Solo per sezioni Gelato. Hex (es. #BBC25C)',
                      type: 'string',
                    },
                    { name: 'gelatoKicker', title: 'Etichetta gelato in Ordina (es. "Sicilia", "IGP")', type: 'string' },
                  ],
                  preview: {
                    select: { title: 'name', price: 'price', hidden: 'hidden', media: 'image' },
                    prepare: ({ title, price, hidden: off, media }: any) => ({
                      title,
                      subtitle: [typeof price === 'number' ? `€${price.toFixed(2)}` : 'Senza prezzo', off && 'Nascosto'].filter(Boolean).join(' · '),
                      media,
                    }),
                  },
                },
              ],
            },
            {
              name: 'lists',
              title: 'Listini senza foto',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'menuList',
                  title: 'Listino',
                  fields: [
                    { name: 'title', title: 'Titolo listino', type: 'string', validation: (r: any) => r.required() },
                    {
                      name: 'items',
                      title: 'Voci',
                      type: 'array',
                      of: [
                        {
                          type: 'object',
                          name: 'menuListItem',
                          title: 'Voce',
                          fields: [
                            { name: 'name', title: 'Nome', type: 'string', validation: (r: any) => r.required() },
                            { name: 'description', title: 'Descrizione / ingredienti', type: 'string' },
                            { name: 'price', title: 'Prezzo (es. €3.00 oppure €7.00 / €9.00)', type: 'string' },
                            hidden,
                          ],
                          preview: { select: { title: 'name', subtitle: 'price' } },
                        },
                      ],
                    },
                  ],
                  preview: { select: { title: 'title' } },
                },
              ],
            },
            { name: 'note', title: 'Nota in fondo alla sezione', type: 'string' },
          ],
          preview: { select: { title: 'title' } },
        },
      ],
    }),
    defineField({ name: 'seoTitle', title: 'Titolo SEO', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'Descrizione SEO', type: 'text', rows: 2 }),
  ],
  preview: {
    prepare: () => ({ title: 'Menu' }),
  },
});
