// A short, machine-readable summary for AI crawlers and assistants, per the
// llms.txt convention (llmstxt.org). Generated from the same typed content
// as the page itself, so it can't drift from what the site actually says.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPosts, formatDate } from '../data/blog.ts';
import { site } from '../data/site.ts';

export const prerender = true;

export const GET: APIRoute = async ({ site: configuredSite }) => {
  const siteUrl = (configuredSite ?? new URL('https://lukesz-portifolio.vercel.app/')).href;
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const posts = await getPosts();

  const projectLines = projects
    .map((project) => {
      const summary = project.data.outcome ?? project.data.tagline;
      return project.data.repoUrl
        ? `- ${project.data.title}: ${summary} (${project.data.repoUrl})`
        : `- ${project.data.title}: ${summary}`;
    })
    .join('\n');

  const postLines =
    posts.length > 0
      ? posts
          .map((post) => `- ${post.data.title} (${formatDate(post.data.pubDate)}): ${new URL(`blog/${post.id}/`, siteUrl).href}`)
          .join('\n')
      : '- No posts published yet.';

  const body = `# ${site.name}

> ${site.headline}

${site.valueStatement}

${site.availability}

## Links

- Portfolio: ${siteUrl}
- CV: ${new URL(site.resumePath.replace(/^\//, ''), siteUrl).href}
- GitHub: ${site.github}
- LinkedIn: ${site.linkedin}
- Email: ${site.email}

## Projects

${projectLines}

## Writing

${postLines}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
