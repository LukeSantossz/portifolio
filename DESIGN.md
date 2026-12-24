# Visual system: Lucas Gonçalves portfolio

## Intent

**Swiss Grid, Engineered** — a Swiss Editorial system (Müller-Brockmann, Ruder, Gerstner,
Vignelli's Unigrid; Pentagram, Bureau Borsche) adapted off its usual warm-paper anchor onto
a cool engineering-grey canvas, for applied AI/ML work that reads as precise and
evidence-led under recruiter time pressure. The grid is not hidden scaffolding — it is
exposed as a drafting ruler, and the hero's three proof figures are dimensioned off it with
leader lines, like callouts on an engineering drawing, instead of being boxed into cards.
Lucas's distinctive identity — the field-report voice, the evidence-first index, the
mono-for-metrics convention — carries forward unchanged from round 1. What changed in round
2: the canvas moved from warm paper to cool grey, the accent moved from an unmodified
Tailwind blue to a named real-world referent, the three hero stats stopped being uniform
cards, and the grid became visible instead of implicit.

## Principles

- **The grid is the design, not a guideline.** Twelve columns, 24px gutters
  (`gap-6`, on the 8px scale). Committing to it — rather than treating it as an invisible
  convenience — is what keeps every section from reading as "flush-left, evenly spaced,"
  round 1's main layout complaint.
- **Evidence over decoration.** A number appears with the conditions that produced it, or it
  does not appear.
- **One signal color, two jobs.** The accent marks the primary CTA and exactly one critical
  highlight per page; everywhere else is neutral grayscale — see Color below for the full
  count.
- **Whitespace before density.** One focal point per screen. Add space before adding a rule,
  a border, or a card.
- **No decorative noise.** No gradients, no film grain, no glassmorphism, no glow, no
  floating particle canvas behind text. If a texture doesn't carry information, it doesn't
  ship.

## Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Canvas | `--color-canvas` | `#F2F3F5` | page background — the cool grey of technical drafting stock (vellum/grid paper), chosen specifically to not repeat round 1's warm-paper attractor |
| Elevated surface | `--color-surface` | `#FFFFFF` | the Work record, form inputs |
| Primary text | `--color-ink` | `#15171A` | headings, primary button fill — 16.2:1 on canvas |
| Secondary text | `--color-slate` | `#53585F` | body copy, captions — 6.5:1 on canvas |
| Hairline | `--color-hairline` | `#D6D9DE` | borders, rules — never a drop shadow |
| Accent | `--color-accent` | `#C5351F` | "blueprint redline" — the pen color used to mark corrections on an engineering drawing. 4.9:1 on canvas as text |
| Accent hover | `--color-accent-hover` | `#A32A17` | the same redline, pressed darker |
| Accent tint | `--color-accent-tint` | `#FBEAE6` | soft highlight background (text selection only), never body fill |
| Alert | `--color-alert` | `#B91C1C` | form error text, 5.8:1 on canvas |

**Why canvas isn't paper.** Round 1's `#F8F7F4` warm off-white paired with the bone/ink
naming convention risked drifting toward the "editorial_palette" attractor the AI Labs Pro
guides warn about (bone + ink + one earthy accent). `#F2F3F5` is cool and grey rather than
warm and cream on purpose — it reads as drafting stock, not stationery.

**Why the accent is blueprint redline, not a framework default.** Round 1's accent
(`#1D4ED8` / `#1E40AF` / `#EFF6FF`) was, unmodified, Tailwind's `blue-700` / `blue-800` /
`blue-50` — the exact failure the guides name first ("no color straight from a framework's
default palette"). `#C5351F` is anchored to a real referent instead: the red grease pencil
or redline pen used to mark corrections and dimensions on a technical drawing. It is not a
Tailwind token at any step, and it is not the indigo/violet range either — a different hue
family, chosen for what it means on an engineering drawing, not because it was the next
color in a palette.

**Every place the accent appears (the full count, so it stays countable):**
1. Primary button fill (`.btn-primary`) and its hover state — the one CTA job.
2. The hero availability dot — one critical highlight ("I am reachable now").
3. The hero's dimension-line proof strip — the numbered tags (`01`/`02`/`03`) and the ruler
   the three proof figures sit on. This is the signature moment, and it reuses the accent's
   own referent: these *are* the red marks on the drawing.
4. The keyboard focus ring and the contact form's focus border — accessibility-critical
   state, not decoration; invisible to a mouse user.
5. Inline links inside long-form blog prose — the one place body copy needs a
   distinguishable "this is clickable" signal.

Nothing else uses it. Round 1 also colored nav-link underlines, the scroll-progress bar,
every hover state (ghost buttons, social icons, the footer "Back to top" link, the
disclosure marker), and the contact form's success message with the accent — eight-plus
places for one hue, which is exactly the "accent inflation" tell the guides name (the same
accent on a dot, a button, a link, a metric and a border reads as decoration, not signal).
Round 2 moved every one of those to `ink` (state shown by weight, rotation, or underline
instead of color), so the accent stays under the ~5% ceiling with a countable, defensible
job list instead of growing by reflex.

No gradients. No film grain. No glassmorphism. No glow. The accent never fills a surface
outside a primary button; default state is grayscale.

## Typography

Archivo still carries display, headings and body; IBM Plex Mono is still reserved for
metrics, dates and technical tags. This is an intentional *non-change* from round 1: the
footer colophon (`sections.ts`) states "Built with Astro. Archivo and IBM Plex Mono," which
is locked content, so swapping faces would make the page's own copy wrong. It's also not a
compromise — the round-1 punch list explicitly refuted this pairing as a slop concern
(Archivo is a named Swiss Editorial grotesque in its own right; IBM Plex Mono is the
sanctioned mono-for-metrics choice, not the "whole UI voice" tell).

**What did change: the weight ladder.** Round 1 ran Display 700 / Heading 600 / Body 400 /
Caption 400 — a 600 heading sitting as an intermediate between two decided endpoints, which
is exactly what `typography.md` warns against ("400 and 700 reads as a decision; 400/500/600
reads as indecision"). Round 2 collapses every weight on the page to two, far apart, plus
one genuine extreme reserved for a single use:

| Role | Size / line-height / weight |
| --- | --- |
| Display | 44–76px / 0.98 / **800** — the name (hero `<h1>`), and the one `<h1>` on each subpage (blog post title, blog index title, 404 title). Used once per page. |
| Heading | 32px / 1.15 / **700** — section titles (Work, Experience, About, Contact) |
| Body | 16px / 1.6 / **400** | regular text; `700` for emphasis (the hero role line, record titles, metric values) |
| Caption | 14px / 1.45 / **400** | labels, dates, tags |

Four sizes, no fifth. Two weights far apart (400/700) carry the whole site; 800 is the
genuine extreme, spent in exactly one place per page (the display headline), never as a
default for "heading."

Optical tracking stays negative on display (−0.03em to −0.04em) and ~0 on body. No
tracked-out uppercase mono micro-labels anywhere — the one place round 2 uses mono outside
metrics is the ruler-tick row under the hero (plain numerals, no letter-spacing, no
uppercase text), which is numerals doing the sanctioned "mono for a column of numbers" job,
not a label.

## Grid

The 12-column grid is load-bearing, not a hidden convenience: `grid-cols-12`, `gap-6` (24px,
on the spacing scale), inside the existing `max-w-6xl` rail. Two places make it visible
rather than implicit:

- **The hero** commits to asymmetry at the system level: the name/role/value/actions sit in
  columns 1–8/9, the social links sit in a separate right-hand rail in columns 9–12. This is
  the "flush-left with a wide right column" commitment the guides ask for, instead of round
  1's single centered text block.
- **Every section header** (Work, Experience, About, Contact) runs the caption label in
  columns 1–2 and the title/intro offset to columns 3–10 — so the page doesn't read as
  "everything starts at the same left edge with the same rhythm," round 1's other named
  layout complaint.
- **The hero's signature moment**: a 1px ruler spans the full width under the three proof
  figures, with a row of mono column numbers (01–12, hidden below `md`) running beneath it.
  Each proof figure drops a 1px leader tick to that ruler (`align-items: end` keeps every
  figure's baseline level regardless of caption length), so the three numbers are
  *dimensioned off the grid* — callouts on a drawing — rather than boxed into the uniform
  hairline cards round 1 used. Only this one device uses the "exposed ruler" idea; it isn't
  repeated elsewhere on the page, so it stays a signature moment instead of a motif.

Spacing: 8px base (8, 16, 24, 32, 48, 64, 96, 128), unchanged from round 1. Section padding
96px desktop / 48px mobile.

## Motion

One signature moment per page: the hero's six top elements (availability line, name, role,
value statement, actions + social rail, proof strip) stagger into place on first paint —
~360ms each, staggered 40–60ms apart, so the whole sequence resolves under 600ms. The
animation moves `transform: translateY(10px → 0)` only, with **no opacity fade** — every
element is visible at full opacity from the first frame, just offset a few pixels, so the
entrance doesn't hold the largest paragraph in the hero invisible while it waits for an
animation to finish (confirmed against Lighthouse's LCP-breakdown trace, which flagged
exactly this when the first draft faded through `opacity: 0`). Everything below the hero is
static the instant it paints, same as round 1. Respects `prefers-reduced-motion`.

## Components

- **Buttons, three variants, no more.** Primary: solid accent fill, white text (6.7:1+,
  verify per pairing). Secondary: hairline outline on the surface color, ink text. Ghost: ink
  text with an underline, no border, no fill — round 1's ghost buttons were accent-colored at
  rest, which was one of the accent-inflation sites; round 2 moves them to ink, the same as
  Mockup A.
- **Borders, not shadows.** A 1px hairline marks a boundary. No floating drop-shadow boxes.
- **Cards stay rare.** A card is for content that is genuinely a discrete, comparable unit (a
  Work record, a skills chip group, the no-JS contact-form fallback). The hero's three proof
  figures are explicitly *not* cards anymore — see Grid above.
- **The sticky nav is solid, not glass.** Round 1's `bg-paper/95 backdrop-blur-sm` header is
  gone; the header is a flat `bg-canvas` with a hairline bottom border. Translucency bought
  nothing here (the content scrolling under it is never visually interesting enough to want
  a frosted peek) and it was a named hard constraint to remove.

## What this direction gives up

Stated plainly, per the mockup this was built from: **warmth, decorative flourish, and any
tolerance for misalignment.** Every element has to land on the grid or it reads as a mistake,
not a choice — there is no free-form layout fallback. The hero's dimension-line captions
needed real iteration to keep readable at three different measures (full-width on mobile,
a third of the rail on desktop) without going back to a fixed character cap that reads
cramped. A warmer, more "personal" register (the kind round 1's paper canvas gestured at) is
the explicit trade against reading as more precise and less templated.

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
- WCAG AA floor: ≥4.5:1 for body text, measured not assumed. Interactive fills (white text
  on accent) clear 5.4:1+; the accent as text on canvas clears 4.9:1.
- No gradients, no decorative grain or particle fields, no glassmorphism, no glow.
- The accent has a countable job list (see Color) — before adding a new accent usage, count
  how many places it already appears; if the answer isn't "this is the CTA or the one
  critical highlight," it doesn't get the accent.
- No tracked-out mono micro-labels on every piece of text — mono is for metrics, dates, tags
  and the ruler's column numerals, not narration.
- Four type sizes, two weights far apart (400/700) plus one genuine extreme (800) reserved
  for the single display headline per page — never a third intermediate weight.

Enforcement detail for these rules lives in `.claude/skills/ui-rules/SKILL.md`.
