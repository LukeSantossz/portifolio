---
name: ui-rules
description: Hard UI enforcement rules for this portfolio's light editorial design system (DESIGN.md). Use before and after any change that touches src/styles/global.css, a .astro component's classes, or Tailwind utility usage, to check the change against the token palette, type scale, spacing scale, and the three-button-variant limit.
---

# UI rules

Enforcement checklist for `DESIGN.md`. If a change in this repo touches markup classes or
`src/styles/global.css`, run it against every rule below before calling the change done.

## Color

- Only the tokens in `DESIGN.md`'s Color table: `canvas`, `surface`, `ink`, `slate`,
  `hairline`, `accent`, `accent-hover`, `accent-tint`, `alert`. No new hex literal in a
  component — add a token first if one is genuinely missing.
- The accent has a countable job list (see `DESIGN.md` Color): the primary button fill, the
  hero availability dot, the hero's dimension-line proof strip, the focus ring / form focus
  border, and inline blog-prose links. Before adding a new accent usage, count how many
  places it already appears — if the answer isn't on that list, use `ink` instead (state
  shown by weight, rotation, or underline, not color).
- No gradients, anywhere, for any reason. No glassmorphism (`backdrop-blur` + translucent
  fill) — the nav and subpage header are solid `bg-canvas` with a hairline border, not a
  frosted sticky bar.
- Every text/background pairing must clear WCAG AA (≥4.5:1). The primary button's white
  text on accent fill measures 5.4:1+, the accent as text on canvas clears 4.9:1 — verify
  any new fill/text pairing the same way before shipping it, don't assume.

## Typography

- Archivo for display, headings, body. IBM Plex Mono only for metrics, dates, and
  technical tags (stack chips, version strings), plus the hero proof strip's callout
  numbers.
- Four sizes, no fifth: Display, Heading, Body, Caption (see `DESIGN.md`). A one-off size
  between two steps is a sign the layout needs a different step, not a new token.
- Two weights far apart — 400 and 700 — plus one genuine extreme, 800, reserved for the
  single display `<h1>` per page. Never a third intermediate weight (500/600): that reads as
  indecision, not a decision. `font-medium`/`font-semibold` should not appear in this
  codebase — use `font-normal`/`font-bold`, and `font-extrabold` only on a page's one
  display headline.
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
