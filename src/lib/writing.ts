import { getCollection } from 'astro:content';

// Samples show on localhost only; the live site never builds them.
const visible = (e: { data: { sample: boolean } }) => import.meta.env.DEV || !e.data.sample;

export async function getPosts() {
  const posts = await getCollection('blog', visible);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getBooks() {
  const books = await getCollection('books', visible);
  // shelf order: by `order` (1 = read most recently), then newest read date; unnumbered books go last
  return books.sort(
    (a, b) =>
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      (b.data.read?.valueOf() ?? 0) - (a.data.read?.valueOf() ?? 0),
  );
}

// where the header's "Writing" link goes: the blog if it has posts, else the bookshelf, else nowhere
export async function writingHref() {
  if ((await getPosts()).length) return '/blog';
  if ((await getBooks()).length) return '/books';
  return null;
}

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// a book gets its own page only once there is something to read on it (a rating alone shows on the shelf)
export const hasReview = (b: { body?: string; data: { quote?: string } }) => Boolean(b.body?.trim() || b.data.quote);
