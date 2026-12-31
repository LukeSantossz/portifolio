// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { execSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));

// Sitemap <lastmod>: prefer the real Git history of the content that feeds a
// page, so the date reflects an actual content change rather than the build
// clock. Falls back to the file's own mtime, then to the build time, for a
// shallow clone (some CI/Vercel configurations) where the commit that last
// touched a path fell outside the fetched history.
/** @param {string[]} paths */
function lastModFor(paths) {
  try {
    const out = execSync(`git log -1 --format=%cI -- ${paths.map((p) => `"${p}"`).join(' ')}`, {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    if (out) return out;
  } catch {
    // Not a Git checkout, or Git unavailable — fall through to mtime.
  }
  const mtimes = paths
    .map((p) => {
      try {
        return statSync(join(ROOT, p)).mtime.getTime();
      } catch {
        return null;
      }
    })
    .filter((/** @type {number | null} */ t) => t !== null);
  if (mtimes.length > 0) return new Date(Math.max(...mtimes)).toISOString();
  return new Date().toISOString();
}

const HOME_SOURCES = [
  'src/pages/index.astro',
  'src/data/site.ts',
  'src/data/about.ts',
  'src/data/experience.ts',
  'src/data/sections.ts',
  'src/data/skills.ts',
  'src/content/projects',
];
const BLOG_INDEX_SOURCES = ['src/pages/blog/index.astro', 'src/content/blog', 'src/data/blog.ts'];

/** @param {string | URL} url */
function lastmodForUrl(url) {
  const path = new URL(url).pathname;
  if (path === '/') return lastModFor(HOME_SOURCES);
  if (path === '/blog/' || path === '/blog') return lastModFor(BLOG_INDEX_SOURCES);
  const postMatch = path.match(/^\/blog\/([^/]+)\/?$/);
  if (postMatch) {
    return lastModFor([`src/content/blog/${postMatch[1]}.md`, 'src/pages/blog/[...slug].astro']);
  }
  return null;
}

// @fontsource ships its @font-face rules with font-display: swap, which paints
// text in the fallback font first and reflows it in once the webfont loads —
// that reflow is what caused the CLS spike. Patching it to font-display: block
// makes the browser hold the (invisible) first paint for the webfont instead,
// so there's only ever one layout, regardless of which fallback font the OS
// provides. Patched at build time via transform since the source lives in
// node_modules and must not be edited directly.
function fontsourceBlockDisplay() {
  return {
    name: 'fontsource-block-display',
    /** @param {string} code @param {string} id */
    transform(code, id) {
      if (!id.includes('@fontsource') || !id.endsWith('.css')) return null;
      return code.replace(/font-display:\s*swap/g, 'font-display: block');
    },
  };
}

// Tailwind CSS v4 is wired through the @tailwindcss/vite plugin (Astro 7 / Vite 8).
// `site` is the production URL — required for absolute canonical/OG URLs and the
// generated sitemap.
export default defineConfig({
  site: 'https://lukesz-portifolio.vercel.app/',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const lastmod = lastmodForUrl(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss(), fontsourceBlockDisplay()] },
  // The whole site shares one Tailwind-generated stylesheet (a few pages, one
  // bundle) — inlining it removes a render-blocking network round trip
  // instead of trading it for a cacheable external file nothing else reuses.
  build: { inlineStylesheets: 'always' },
});
