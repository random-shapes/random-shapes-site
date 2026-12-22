import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const gigs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gigs' }),
  schema: z.object({
    date: z.coerce.date(),
    venue: z.string(),
    city: z.string(),
    time: z.string().optional(),
    ticketUrl: z.string().url().optional(),
    cancelled: z.boolean().default(false),
  }),
});

export const collections = { gigs };
