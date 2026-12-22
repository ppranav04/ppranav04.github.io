import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: src/content/blog/<slug>.md
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    sample: z.boolean().default(false), // shown in dev only, never on the live site
  }),
});

// Books: src/content/books/<slug>.md; the body is an optional review
const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      author: z.string(),
      read: z.coerce.date().optional(), // when you finished it
      order: z.number().optional(), // place on the shelf: 1 = read most recently
      reading: z.boolean().default(false), // still reading: shown under "Currently reading", no rating yet
      rating: z.number().min(0).max(5).optional(), // out of 5, decimals allowed (4.8)
      quote: z.string().optional(), // favourite line
      goodreads: z.string().url().optional(), // where a click on the book goes
      cover: image().optional(), // cover image, e.g. './covers/<slug>.jpg'
      color: z.string().default('#1f2a33'), // fallback cover colour
      sample: z.boolean().default(false),
    }),
});

export const collections = { blog, books };
