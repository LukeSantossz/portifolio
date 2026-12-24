# Visual system: Lucas Gonçalves portfolio

## Intent

A **crisp, high-craft technical editorial** surface for applied AI/ML work: precise,
evidence-led, and readable under recruiter time pressure. Light paper over ink, not a dark
terminal; one engineering-blue accent marking state, not decoration. Lucas's distinctive
identity — the field-report voice, the evidence-first index, the mono-for-metrics
convention — carries forward unchanged. Only the surface changes: dark concrete to warm
paper, brutalist offset shadows to hairline rules.

## Principles

- **Evidence over decoration.** A number appears with the conditions that produced it, or it
  does not appear.
- **One signal color, and it is spent on purpose.** Cobalt marks the primary CTA and critical
  highlights only. Everywhere else is neutral grayscale/stone — roughly 90% of the page.
- **Whitespace before density.** One focal point per screen. Add space before adding a rule,
  a border, or a card.
- **No decorative noise.** No gradients, no film grain, no floating particle canvas behind
  text. If a texture doesn't carry information, it doesn't ship.

## Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Canvas | `--color-paper` | `#F8F7F4` | warm off-white page background |
| Elevated surface | `--color-surface` | `#FFFFFF` | cards, inputs, hover rows |
| Primary text | `--color-ink` | `#111110` | headings, primary button fill |
| Secondary text | `--color-slate` | `#52524E` | body copy, captions — ≥4.5:1 on paper |
| Hairline | `--color-hairline` | `#E4E2DC` | borders, rules — never a drop shadow |
| Accent | `--color-accent` | `#1D4ED8` | primary CTA + critical highlights only |
| Accent hover | `--color-accent-hover` | `#1E40AF` | |
| Accent tint | `--color-accent-tint` | `#EFF6FF` | soft highlight background, never body fill |

No gradients. No film grain. No floating particle canvas behind text. The accent never
fills a surface outside a primary button or a critical highlight; default state is
grayscale.

## Typography

Archivo carries display, headings and body — a distinctive grotesque, not Inter or Space
Grotesk. IBM Plex Mono is reserved for metrics, dates and technical tags; it does not
narrate, and it does not sit under every label as tracked-out micro-type.

| Role | Size / line-height / weight |
| --- | --- |
| Display | 48–56px / 1.05 / 700 |
| Heading | 32px / 1.15 / 600 |
| Body | 16px / 1.6 / 400 |
| Caption | 14px / 1.45 / 400 |

Four steps, no fifth. A screen that needs a size between two of these needs a reason, not a
new token.

## Spacing

8px base: 8, 16, 24, 32, 48, 64, 96, 128. Section padding is 96px desktop, 48px mobile.
Never a half-unit (12px, 20px, 28px…) — round to the nearest step on the scale instead.

## Components

- **Buttons, three variants, no more.** Primary: solid accent fill, white text. Secondary:
  hairline outline or surface fill, ink text. Ghost: text link, no border, no fill.
- **Borders, not shadows.** A 1px hairline marks a boundary. No floating drop-shadow boxes,
  no brutalist offset shadows.
- **Cards stay rare.** A card is for content that is genuinely a discrete unit (a project
  record, a form). Hairline + surface color, not a shadow, marks it.

## References

Three working engineer portfolios this system draws from directly (screenshots in
`../screenshots-review/`):

- **[Brittany Chiang](https://brittanychiang.com)** — the scannable two-column date-aligned
  experience list, the crisp hover state, and compact technology tags. Applied to the
  Experience timeline and the stack chips.
- **[Emil Kowalski](https://emilkowal.ski)** — radical whitespace, editorial typographic
  restraint, zero decorative noise, subtle micro-transitions. Applied to section rhythm and
  the reveal/hover motion budget.
- **[Lee Robinson](https://leerob.com)** — direct human positioning above the fold, and
  hairline-separated scannable lists with zero marketing clichés. Applied to the hero
  headline and the Work index.

## Hard rules

- Single focal point per screen.
- Whitespace before density.
- WCAG AA floor: ≥4.5:1 for body text. Interactive fills (white text on accent) clear
  6.7:1, measured, not assumed.
- No gradients.
- No decorative grain or particle fields.
- No tracked-out mono micro-labels on every piece of text — mono is for metrics, dates and
  tags, not narration.

Enforcement detail for these rules lives in `.claude/skills/ui-rules/SKILL.md`.
