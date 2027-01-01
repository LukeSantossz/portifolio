import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Curated projects shown on the landing page.
 * Add a project by creating a new Markdown file in `src/content/projects/`.
 * Each card is rendered from the frontmatter below — the Markdown body is
 * optional and reserved for a future detailed case-study page.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    // One-line outcome shown in the collapsed index row, condensed from
    // `result` below. The user/business outcome, not a test count.
    outcome: z.string().optional(),
    domain: z.string().optional(),
    // Whether this shipped at work, on my own time, or as research. A solo
    // project and a production system are different signals, and a reader
    // cannot tell them apart from the write-up alone.
    kind: z.enum(['professional', 'personal', 'research']).optional(),
    // Curated headline metric for the case-study showcase (the giant hero number).
    metric: z.string(), // e.g. "370 tests", "3rd / 1,300+"
    metricLabel: z.string().optional(), // short context under the metric
    // Depth case-study framework (six moves). problem (context), decision and
    // result are the spine; constraints + alternatives are what prove judgement.
    problem: z.string(), // 1. Context
    constraints: z.string().optional(), // 2. Constraints
    approach: z.string(), // 3. Central decision
    alternatives: z.string().optional(), // 4. Alternatives considered and rejected
    result: z.string(), // 5. Result (the always-visible punchline)
    // How the result was measured: dataset, split, baseline. A number without
    // its measurement conditions is not evidence, and this is the first thing
    // an engineering reviewer looks for.
    evaluation: z.string().optional(),
    retrospective: z.string().optional(), // 6. Retrospective: known limits / trade-offs
    // Forward-looking "what's next" line, mirrored from each repo's roadmap.
    roadmap: z.string().optional(),
    // Optional banner image, referenced as "/images/projects/<file>". Currently
    // unused: the index rows are typographic and render no artwork.
    image: z.string().optional(),
    stack: z.array(z.string()),
    // Accept a valid URL or an empty string (so unused links can stay in place).
    repoUrl: z.union([z.string().url(), z.literal('')]).optional(),
    demoUrl: z.union([z.string().url(), z.literal('')]).optional(),
    // External listing where this project is published as a reusable skill/integration
    // (e.g. an agent marketplace). Rendered as an extra record link when present.
    skillUrl: z.union([z.string().url(), z.literal('')]).optional(),
    // Informative project page (e.g. a GitHub Pages site), distinct from an
    // interactive demo. Rendered as an extra record link when present.
    pageUrl: z.union([z.string().url(), z.literal('')]).optional(),
    period: z.string().optional(),
    // Higher featured + lower order shows first.
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

/**
 * Personal blog — long-form technical notes.
 * Add a post by creating a Markdown file in `src/content/blog/`. Unlike
 * `projects` (frontmatter-only cards), each post's Markdown body IS the page,
 * rendered at `/blog/<slug>/`. Set `draft: true` to keep a post off the site.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Card excerpt + the page's meta/OG description.
    description: z.string(),
    // Publication date; drives the newest-first ordering. `coerce` accepts a
    // plain `YYYY-MM-DD` string in the frontmatter.
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // A draft is excluded from the section, the index, and the built routes.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
