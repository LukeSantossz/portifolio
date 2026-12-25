// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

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
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss(), fontsourceBlockDisplay()] },
  // The whole site shares one Tailwind-generated stylesheet (a few pages, one
  // bundle) — inlining it removes a render-blocking network round trip
  // instead of trading it for a cacheable external file nothing else reuses.
  build: { inlineStylesheets: 'always' },
});
