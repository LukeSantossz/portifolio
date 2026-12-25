// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Tailwind CSS v4 is wired through the @tailwindcss/vite plugin (Astro 7 / Vite 8).
// `site` is the production URL — required for absolute canonical/OG URLs and the
// generated sitemap.
export default defineConfig({
  site: 'https://lukesz-portifolio.vercel.app/',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Inline the latin woff2 font files (Archivo, IBM Plex Mono) as data:
      // URIs so they're available on first paint, with no fallback-to-webfont
      // swap — that swap caused the layout shift that failed the Lighthouse
      // CLS budget. latin-ext/vietnamese subsets and .woff files are left out
      // (return undefined) so they keep Vite's default size-based inlining.
      assetsInlineLimit: (filePath, _content) =>
        filePath.endsWith('.woff2') && filePath.includes('latin') && !filePath.includes('latin-ext')
          ? true
          : undefined,
    },
  },
  // The whole site shares one Tailwind-generated stylesheet (a few pages, one
  // bundle) — inlining it removes a render-blocking network round trip
  // instead of trading it for a cacheable external file nothing else reuses.
  build: { inlineStylesheets: 'always' },
});
