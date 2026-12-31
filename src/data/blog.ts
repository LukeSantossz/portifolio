/**
 * Shared helpers for the blog. Kept here (not inline) so the section, the index,
 * the card, and the post page all agree on fetching, reading time, and dates.
 */
import { getCollection } from 'astro:content';

/** Non-draft posts, newest first. Single source of truth for post ordering. */
export const getPosts = () =>
  getCollection('blog', ({ data }) => !data.draft).then((posts) =>
    posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()),
  );

/** Approximate reading time in whole minutes (~200 words per minute), min 1. */
export const readingTime = (body = ''): number =>
  Math.max(1, Math.round(body.trim().split(/\s+/).filter(Boolean).length / 200));

/**
 * Shared, locale-stable date label for post metadata, in the same MM/YYYY
 * format as the CV and the rest of the site (e.g. "06/2026"). Formatted in
 * UTC: `pubDate` is coerced from a `YYYY-MM-DD` string (parsed as UTC
 * midnight), so pinning the zone keeps the month stable across build
 * machines. The full day is still available to machines via the `datetime`
 * attribute on the rendered `<time>` element.
 */
export const formatDate = (date: Date): string => {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${month}/${date.getUTCFullYear()}`;
};
