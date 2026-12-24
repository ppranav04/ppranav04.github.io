import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: public/blogs/<Post name>/<anything>.md, with its images beside it.
// The folder name becomes the URL: "Notes on pi1" -> /blog/notes-on-pi1
const blog = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './public/blogs',
    generateId: ({ entry }) =>
      decodeURI(entry).split('/')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  }),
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
      stack: z.array(image()).default([]), // a series as one entry: more covers, shown stacked behind `cover`
      color: z.string().default('#1f2a33'), // fallback cover colour
      sample: z.boolean().default(false),
    }),
});

export const collections = { blog, books };
