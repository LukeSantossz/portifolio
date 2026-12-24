---
name: ui-rules
description: Hard UI enforcement rules for this portfolio's light editorial design system (DESIGN.md). Use before and after any change that touches src/styles/global.css, a .astro component's classes, or Tailwind utility usage, to check the change against the token palette, type scale, spacing scale, and the three-button-variant limit.
---

# UI rules

Enforcement checklist for `DESIGN.md`. If a change in this repo touches markup classes or
`src/styles/global.css`, run it against every rule below before calling the change done.

## Color

- Only the tokens in `DESIGN.md`'s Color table: `paper`, `surface`, `ink`, `slate`,
  `hairline`, `accent`, `accent-hover`, `accent-tint`. No new hex literal in a component —
  add a token first if one is genuinely missing.
- The accent fills a surface in exactly two places: the primary button, and a critical
  highlight called out by copy. Everywhere else, accent is text/border/focus-ring only.
- No gradients, anywhere, for any reason.
- Every text/background pairing must clear WCAG AA (≥4.5:1). The primary button's white
  text on accent fill measures 6.7:1 — verify any new fill/text pairing the same way before
  shipping it, don't assume.

## Typography

- Archivo for display, headings, body. IBM Plex Mono only for metrics, dates, and
  technical tags (stack chips, version strings).
- Four sizes, no fifth: Display, Heading, Body, Caption (see `DESIGN.md`). A one-off size
  between two steps is a sign the layout needs a different step, not a new token.
- Mono is never the default for a sentence, a label on every field, or a paragraph. If more
  than one or two mono-tracked micro-labels appear on one screen, that's the "tracked-out
  micro-label" tell — convert the extras to plain Archivo caption text.

## Spacing

- 8px steps only: 8, 16, 24, 32, 48, 64, 96, 128. Reject any 12px/20px/28px/36px value —
  round to the nearest step.
- Section padding: 96px desktop, 48px mobile. No section invents its own rhythm.

## Components

- Buttons: exactly three variants — primary (solid accent), secondary (hairline
  outline/surface), ghost (text link). A fourth variant needs a DESIGN.md update first, not
  a one-off class.
- Boundaries are a 1px hairline (`--color-hairline`), never a drop shadow or a brutalist
  offset shadow.
- No decorative grain, no particle canvas, no scrolling marquee, no fabricated heritage
  copy ("Est. 20XX", "Atelier").

## Before shipping a UI change

1. Diff every new class against the Color, Typography and Spacing rules above.
2. If the change is visible (not just a refactor), run the `ai-slop-detector` skill against
   the touched files to catch convergence the checklist above won't — gradients,
   glassmorphism, oversized bleed type, and the editorial-template tells (film grain,
   fabricated heritage, purple-prose copy) all cluster rather than appearing alone.
3. Confirm `npm run build` and `npm run check` still pass.
