// Hand-rolled RSS 2.0 feed for the blog, generated at build time (output:
// 'static', so this endpoint is prerendered like every page). Written
// directly against the spec instead of pulling in @astrojs/rss for one feed
// with no enclosures or custom namespaces to justify the dependency.
import type { APIRoute } from 'astro';
import { getPosts } from '../data/blog.ts';
import { site } from '../data/site.ts';

export const prerender = true;

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site: configuredSite }) => {
  const siteUrl = (configuredSite ?? new URL('https://lukesz-portifolio.vercel.app/')).href;
  const posts = await getPosts();

  const items = posts
    .map((post) => {
      const link = new URL(`blog/${post.id}/`, siteUrl).href;
      return `
    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
    </item>`;
    })
    .join('');

  const lastBuildDate = posts[0]?.data.pubDate.toUTCString() ?? new Date(0).toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}: Writing</title>
    <link>${new URL('blog/', siteUrl).href}</link>
    <atom:link href="${new URL('rss.xml', siteUrl).href}" rel="self" type="application/rss+xml" />
    <description>Short notes on retrieval and the engineering calls behind applied machine learning.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
