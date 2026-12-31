// Generates public/og-image-v7.png (1200x630) — the social-share card.
// Run with `npm run og`. Rendered as layered sharp text (real Archivo / IBM
// Plex Mono glyphs via fontfile, not a system-font fallback) composited over
// an SVG background, so the asset matches the live site's design tokens and
// Swiss Grid / drafting-ruler language exactly.
//
// Versioned filename (v7): social platforms cache og:image aggressively by
// URL, so a redesign needs a new path to bust stale previews. The old
// public/og-image.png is left in place for any link that already points at
// it; src/data/site.ts now points ogImage at this file instead.
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const OUT = resolve(ROOT, 'public/og-image-v7.png');

const W = 1200;
const H = 630;
const MARGIN = 96; // section-padding step, see DESIGN.md spacing scale

// Identity/copy is duplicated here on purpose: this script is plain .mjs and
// cannot import the TypeScript config, so keep these in sync with
// src/data/site.ts by hand.
const NAME = 'Lucas Gonçalves';
const HEADLINE_LINE_1 = 'AI Engineer |';
const HEADLINE_LINE_2 = 'LLM Agents · RAG · AI Guardrails & Evaluation';
const AVAILABILITY = 'Marília-SP, Brazil (UTC-3) · Open to remote roles';
const URL_LABEL = 'lukesz-portifolio.vercel.app';

// Design tokens — see src/styles/global.css @theme. Not reading the CSS file
// directly to keep this script dependency-free; values are copied by hand.
const C = {
  canvas: '#f2f3f5',
  ink: '#15171a',
  slate: '#53585f',
  hairline: '#d6d9de',
  accent: '#c5351f',
};

const FONT = {
  archivo: resolve(ROOT, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2'),
  mono: resolve(ROOT, 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'),
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Renders one line of real webfont glyphs to a transparent-background PNG
// layer via libvips' text+fontfile support (Pango under the hood), so the
// output doesn't depend on which fonts happen to be installed on the build
// host. The Pango <span> markup bakes the fill color directly into the
// glyphs. Deliberately omits sharp's text `width`/`height` box: passing
// either makes libvips auto-fit (stretch) the string to fill that box
// instead of honoring the point size in `font`, which is what we want here
// (predictable sizes measured from the output, not implicit stretching).
async function textLayer({ text: str, font, fontfile, color }) {
  const markup = `<span foreground="${color}">${esc(str)}</span>`;
  const buf = await sharp({
    text: { text: markup, fontfile, font, rgba: true },
  })
    .png()
    .toBuffer();
  const { width, height } = await sharp(buf).metadata();
  return { buf, width, height };
}

function backgroundSvg(rulerY) {
  const contentLeft = MARGIN;
  const contentRight = W - MARGIN;
  const contentWidth = contentRight - contentLeft;
  const cols = 12;
  const colWidth = contentWidth / cols;
  const tickTop = rulerY - 14;

  // The hero's signature device, reused here per DESIGN.md: the 12-column
  // grid exposed as a drafting ruler with leader ticks, instead of a card or
  // decorative background fill. Ticks stay ink (not accent) — the accent's
  // one job on this card is the availability dot above, matching its single
  // listed job on the live hero (DESIGN.md Color, item 2).
  let ticks = '';
  for (let i = 0; i <= cols; i += 1) {
    const x = contentLeft + i * colWidth;
    ticks += `<line x1="${x}" y1="${tickTop}" x2="${x}" y2="${rulerY}" stroke="${C.ink}" stroke-width="1" opacity="0.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${C.canvas}"/>
    <circle cx="${contentLeft + 5}" cy="131" r="5" fill="${C.accent}"/>
    <line x1="${contentLeft}" y1="${rulerY}" x2="${contentRight}" y2="${rulerY}" stroke="${C.hairline}" stroke-width="1"/>
    ${ticks}
  </svg>`;
}

async function main() {
  const [availability, name, headline1, headline2, url] = await Promise.all([
    textLayer({ text: AVAILABILITY, font: 'Archivo 26', fontfile: FONT.archivo, color: C.slate }),
    textLayer({ text: NAME, font: 'Archivo ExtraBold 90', fontfile: FONT.archivo, color: C.ink }),
    textLayer({ text: HEADLINE_LINE_1, font: 'Archivo Bold 36', fontfile: FONT.archivo, color: C.ink }),
    textLayer({ text: HEADLINE_LINE_2, font: 'Archivo Bold 36', fontfile: FONT.archivo, color: C.ink }),
    textLayer({ text: URL_LABEL, font: 'IBM Plex Mono 22', fontfile: FONT.mono, color: C.slate }),
  ]);

  // Stack top-to-bottom off each previous element's measured height, so a
  // copy change (a longer headline, say) can't silently overlap the next
  // line the way fixed pixel offsets would.
  const availabilityTop = 112;
  const nameTop = availabilityTop + availability.height + 36;
  const headline1Top = nameTop + name.height + 40;
  const headline2Top = headline1Top + headline1.height + 8;
  const rulerY = headline2Top + headline2.height + 96;
  const urlTop = rulerY + 22;

  await sharp(Buffer.from(backgroundSvg(rulerY)))
    .composite([
      { input: availability.buf, left: MARGIN + 24, top: availabilityTop },
      { input: name.buf, left: MARGIN - 4, top: nameTop },
      { input: headline1.buf, left: MARGIN - 2, top: headline1Top },
      { input: headline2.buf, left: MARGIN - 2, top: headline2Top },
      { input: url.buf, left: MARGIN - 2, top: urlTop },
    ])
    .png()
    .toFile(OUT);

  console.log(`Wrote ${OUT}`);
}

await main();
