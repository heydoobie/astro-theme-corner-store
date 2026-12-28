import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const post = ({ image }: { image: () => z.ZodType }) =>
  z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: image(),
    coverAlt: z.string(),
    draft: z.boolean().default(false),
  });

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: post,
});

const learn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/learn' }),
  schema: post,
});

const locations = defineCollection({
  loader: file('src/content/locations.json'),
  schema: z.object({
    // Shops are listed in this order. The first one is the main shop in site.config.ts.
    order: z.number(),
    name: z.string(),
    street: z.string(),
    city: z.string(),
    region: z.string(),
    postalCode: z.string(),
    phone: z.string(),
    lat: z.number(),
    lng: z.number(),
    image: z.string(),
    imageAlt: z.string(),
    note: z.string(),
    hours: z.array(
      z.object({
        days: z.string(),
        dayOfWeek: z.array(z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])),
        opens: z.string(),
        closes: z.string(),
        label: z.string(),
      }),
    ),
  }),
});

const deals = defineCollection({
  loader: file('src/content/deals.json'),
  schema: z.object({
    order: z.number(),
    day: z.string(),
    title: z.string(),
    details: z.string(),
  }),
});

const menu = defineCollection({
  loader: file('src/content/menu.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    note: z.string(),
    // Mark the section that should sit on the dark deli board with board: true.
    board: z.boolean().default(false),
    items: z.array(z.object({ name: z.string(), price: z.string(), details: z.string().default(''), tag: z.string().optional() })),
  }),
});

export const collections = { journal, learn, menu, locations, deals };
