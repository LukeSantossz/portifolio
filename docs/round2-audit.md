# Round 2 audit — why round 1 still reads as AI-generated

Scope: `after-desktop-hero.png`, `after-mobile-hero.png`, `after-desktop-full.png`
(screenshots-review/), cross-checked against the live source (`DESIGN.md`,
`src/styles/global.css`, `src/components/sections/Hero.astro`,
`src/components/layout/Nav.astro`). Judged by constellation, per
`ai-slop-detector`: a single pattern is almost never slop; the verdict comes
from what clusters. Each item below states what's confirmed, what's refuted,
and the exact source rule it rests on. See `docs/AI-LABS-GUIDELINES.md` for the
rules themselves.

## Ranked punch list

### 1. The accent is an unmodified Tailwind default (highest severity — concrete, not a vibe)

`global.css`:
```
--color-accent: #1d4ed8;
--color-accent-hover: #1e40af;
--color-accent-tint: #eff6ff;
```
These are not close to Tailwind's blue scale — they **are** Tailwind's blue
scale: `#1d4ed8` is `blue-700`, `#1e40af` is `blue-800`, `#eff6ff` is
`blue-50`, verbatim, unmodified, for all three steps of the accent family.
This is the exact failure `anti-slop.md`'s checklist names first: "No color
straight from a framework's default palette." It isn't the indigo/violet tell
(`#6366F1`-range) specifically, but it's the same mistake in a different hue —
a color chosen by framework default rather than found. It also fails
`color-craft.md`'s naming test: DESIGN.md names the token "Accent" and defines
it only by job ("primary CTA + critical highlights only"), never by a real
referent the way the catalogue's worked example does ("the vibrant earthy red
of oxidized iron"). Paper, ink, slate, and hairline have the same gap — all
four are functional names with no lineage in prose.

**Fix direction:** pick a hue from a named real-world referent (see the
mockups for three candidates), build the ramp in OKLCH with a slight hue
bend, and write the referent into DESIGN.md prose.

### 2. The hero proof row is the uniform-card template, independent of the numbers' honesty

Three `rounded-md border border-hairline bg-surface p-6` boxes, identical
radius, identical padding, identical border weight, in a row, directly under
the hero CTAs (`Hero.astro:21`). This is `ai-slop-detector/references/patterns.md`'s
`uniform_card` tell, reinforced by position (directly-under-hero is exactly
where the "stats banner row" judgment note calls out). Two things are true at
once here, and the fix must not blur them:

- **Refuted:** the numbers themselves are not slop. `patterns.md` is explicit
  that "a row of *real, specific* figures... is honest and stays clean" —
  these are (~66x, 20%→0%, 96.7% TPR, each with its defending condition in the
  caption). Don't genericize the content.
- **Confirmed:** the *container* is the generic unit regardless. Three
  identically-bordered boxes in a row is the same shape whether the numbers
  inside are invented or real — `uniform_card` names the shape, not the
  content. And it isn't isolated: the same bordered-box unit reappears for
  the Skills chips lower on the page (`after-desktop-full.png`), which is what
  pushes this from "one card, maybe fine" to a cluster — "one medium signal
  applied pervasively" is explicitly a Medium-or-higher verdict trigger per
  `ai-slop-detector/SKILL.md`.

**Fix direction:** keep the figures and captions; change how three
simultaneous facts are laid out so they don't read as the stat-card template
— e.g. an asymmetric list, a single inline sequence, or figures integrated
into running text rather than boxed.

### 3. No designed signature moment anywhere on the page

`marketing-ui/SKILL.md` requires "one signature moment per page (an
orchestrated entrance / hero reveal)." There is none here: `Hero.astro` has no
animation classes, and `global.css`'s only keyframe (`record-in`) is a
0.35s reveal scoped to an already-open Work record on click, not a page-load
or hero moment. The page is static the instant it paints. This is a plain
absence against an explicit rule, not a judgment call.

**Fix direction:** one authored moment tied to Lucas's actual work, not a
generic fade-up — see each mockup's named signature moment.

### 4. Flush-left, evenly-spaced, no authored composition

Every section in `after-desktop-full.png` uses the same `max-w-6xl` / `px-6`
container, the same flush-left text start, and visually near-identical
vertical rhythm from Hero through Work through Experience through About
through Contact. This matches `anti-slop.md`'s named layout tells directly:
"everything centered... uniform grids... equal vertical rhythm — every
section at the same `py-24`" (here, the analog is every section opening
flush-left at the same inset with no section asserting its own rhythm). Note
for accuracy: `ai-slop-detector/references/patterns.md` doesn't have a single
named pattern for "flush-left + no signature moment" specifically (confirmed
absent from the catalogue) — this finding rests on `anti-slop.md`'s layout
section and the absence of the asymmetry commitment `style-directions.md`
asks every direction to state, not on a named `patterns.md` regex hit.

**Fix direction:** commit to asymmetry at the system level (a flush-left
column against a deliberately wider or narrower counterpart), and let section
padding vary on purpose rather than repeating one `py-*` value everywhere.

### 5. Type weight ladder includes an intermediate weight

DESIGN.md's scale is Display 700 / Heading 600 / Body 400 / Caption 400.
`typography.md`'s rule: "400 and 700 reads as a decision. 400/500/600 reads
as indecision... if you need a third [weight], make it a genuine extreme (300,
800, 900), not an intermediate." 600 sitting between 400 and 700 is exactly
the intermediate the rule warns against, even though the endpoints (400, 700)
are individually fine.

**Fix direction:** drop the heading weight to 700 (same as display) or push
it to an extreme (800), not leave it at the dialed-back middle.

### Explicitly refuted suspicions (don't fix these — they aren't broken)

- **"Warm off-white paper canvas = cream `editorial_palette` attractor."**
  Partially refuted. `editorial_palette` in `patterns.md` is bone/paper/ivory
  **plus an earthy accent** (oxblood, vermilion, terracotta, clay, rust,
  claret). This site pairs a paper canvas with a cool Tailwind blue accent,
  not an earthy one — it doesn't match the named editorial-luxe constellation
  at all (no Didone serif, no tracked mono micro-labels, no grain, no fake
  heritage copy — none of the theatrical layer the bucket actually requires).
  The canvas color itself is explicitly Low-confidence-at-most and "never
  lets `editorial_palette` alone carry a verdict" per the skill's own rule.
  The real problem with the paper canvas is #1 above (ungrounded, un-referent
  anchored, framework-adjacent tokens), not that it's cream.
- **"Archivo + IBM Plex Mono as defaults."** Refuted as a pairing. Archivo is
  a named, legitimate grotesque in `style-directions.md`'s own Swiss Editorial
  lineage (alongside Söhne, Neue Haas Grotesk, Public Sans), not a flagged
  default. IBM Plex Mono is in the sanctioned monospace library in
  `typography.md` and is not part of the "tightest 2026 cluster"
  (`Space Grotesk, Instrument Serif, Geist, Syne, Fraunces`) that
  `patterns.md` names as the current overused set.
- **"Mono metric values as a default tell."** Refuted. Mono set on a numeral
  (`~66x`, `96.7% TPR`) is the sanctioned use of monospace — tabular figures
  for a column of numbers — not the `mono_microlabel` tell, which is tracked-
  out uppercase mono on *labels/eyebrows*, a pattern this page doesn't use (the
  eyebrow labels here are plain caption-weight sans, not mono, not tracked,
  not uppercase). Keep mono on the metric values.

## The three mockups

Built in `/workspace/portfolio-update/mockups/`, screenshotted at 1440×900 and
390×844 in `screenshots-review/mockup-{a,b,c}-{desktop,mobile}.png`. Each
file's own header comment states its lineage, signature moment, and
sacrifice in full; summarized here only for the comparison.

- **Mockup A — "Swiss Grid, Engineered"** (`mockup-a-swiss-grid-engineered.html`).
  Swiss Editorial lineage, adapted off its usual warm-paper anchor onto a cool
  engineering grey. Public Sans + Space Mono. Signature moment: the 12-column
  grid is exposed as a drafting ruler, and the three proof figures are
  dimensioned off it with leader lines, like callouts on an engineering
  drawing, instead of boxed cards.
- **Mockup B — "Calibration Readout"** (`mockup-b-calibration-readout.html`).
  Clinical Precision lineage. IBM Plex Sans + JetBrains Mono, a clinical teal
  accent (not Tailwind blue). Signature moment: the hero reads as an
  instrument readout — a live status dot on the availability line, and the
  three proof figures sit on one continuous calibration axis with bracket-tick
  markers, which directly mirrors the content of the third figure itself
  (a domain-gate calibration).
- **Mockup C — "Field Ledger"** (`mockup-c-field-ledger.html`). Archival
  Institutional lineage. EB Garamond (old-style serif, not Didone) + Libre
  Franklin. Signature moment: the hero runs as a museum/library accession
  record (a running entry number, "No. 047"), and the three proof figures are
  three numbered ledger entries in a hairline-rule list — the same indexing
  device DESIGN.md already uses to describe the Work section, so the hero
  extends the site's existing "evidence-first index" philosophy rather than
  defaulting to a stat-card row.

## Comparison of the three mockups

| Criterion | Mockup A — Swiss Grid, Engineered | Mockup B — Calibration Readout | Mockup C — Field Ledger |
| --- | --- | --- | --- |
| (1) Doesn't read as AI/template | **Strong.** Cool canvas avoids `editorial_palette` entirely; accent (blueprint redline) is grounded, not framework-default; grid-as-ruler device isn't in any named slop catalogue. | **Strong.** Avoids purple and the Tailwind-blue mistake found in round 1; avoids `uniform_card` (axis + dots, not boxes). Residual risk: the status-panel-with-live-dot composition borrows from SaaS-dashboard conventions (Linear/Retool) — a different register being applied to a person, not a catalogued slop pattern but worth naming. | **Strong.** Explicitly not the editorial-luxe constellation — no Didone, no tracked mono micro-labels, no grain, no fake heritage copy, no marquee. Serif-forward personal sites carry a mild residual "this could itself become a genre" risk if overused sitewide, but nothing here matches a named pattern. |
| (2) Stays minimalist/lean/professional | **Yes** — the leanest of the three; grid discipline enforces restraint by construction. | **Yes**, but the status panel + axis adds more apparatus than A or C; reads slightly more "product UI," less "lean personal page." | **Mostly** — denser running prose and an italic value statement read as more considered/slower than terse, even though the layout itself is spare. |
| (3) Hero clarity in ~5s (who/what/proof/CTA) | **Excellent** — name, role, proof, and CTA all legible without scrolling past the fold on desktop. | **Excellent** — same four elements land in view; role is color-coded but also kept bold/sized, so it isn't color-only. | **Good, one beat slower** — the serif display and the engineering-record framing ("No. 047") are elegant but ask the reader to parse one extra signifier before the headline lands; the mockup's own header comment names this as the stated sacrifice. |
| (4) One authored signature moment | **Yes** — dimension-line callouts, general-purpose (works regardless of future content changes). | **Yes, and the tightest fit** — the calibration axis isn't a generic metaphor bolted on; it's literally what proof figure #3 describes. | **Yes** — ledger entries extend a device the site already uses for Work, so it's coherent with the rest of the page, not just the hero. |
| (5) Mobile | **Clean** after fixing one bug (ruler-ticks forced a 12-column grid at 390px width, causing horizontal scroll — fixed by hiding the tick row and adding `overflow-x: hidden` below 720px). | **Clean** — status panel stacks above hero content, axis markers stack vertically; longest scroll-to-proof of the three on mobile. | **Clean** — ledger entries collapse to a 2-column grid; serif body stays legible at mobile sizes in the captured screenshot. |
| (6) Feasible in Astro + Tailwind, Lighthouse ≥95 | **High confidence** — `grid-cols-12` is a native Tailwind utility; two self-hosted variable font families (same cost class as the current Archivo + IBM Plex Mono pair); no JS beyond what exists. | **High confidence** — slightly more custom CSS for the status panel and axis markers; the one animation (status dot pulse) is opacity-only and already respects `prefers-reduced-motion`. Two font families. | **High confidence** — simple grid/flex list for the ledger, no JS; two font families. Watch italic-serif contrast at small sizes during implementation (verified acceptable here, but worth re-checking against the final copy length). |

## Recommendation: Mockup A — "Swiss Grid, Engineered"

Recommend building round 2 from **Mockup A**. Reasoning:

- It fixes every item in the ranked punch list directly: the accent is
  grounded to a real referent instead of a framework default (#1), the proof
  figures are dimensioned off a ruler instead of boxed into uniform cards
  (#2), the grid-as-ruler is an authored signature moment where round 1 had
  none (#3), and committing to the grid is itself the asymmetry/rhythm
  decision item #4 asked for.
- Of the three, it has the clearest hero in the shortest time (criterion 3)
  and the lowest implementation risk (criterion 6) — a 12-column CSS grid is
  native to Tailwind, and swapping two font families for two others is the
  same class of change this repo already made once (concrete → paper, in the
  prior round).
- It is the most generalizable signature moment: unlike B's calibration axis
  (tied specifically to the domain-gate figure) or C's accession-record frame
  (tied to the "record" language already used elsewhere), A's grid-as-ruler
  device doesn't depend on any one proof figure's content, so it keeps
  working if the three figures ever change.

**What this sacrifices**, stated plainly per the mockup's own header comment:
warmth, decorative flourish, and tolerance for misalignment. Every element
has to land on the grid or it reads as a mistake rather than a choice, and
the long captions under each proof figure are harder to keep elegant inside
a fixed column span than they would be in a free-form layout — expect to
spend real iteration time on exactly those three captions once this is built
in Astro.

**Runner-up:** Mockup B, specifically because its signature moment is the
single tightest content-to-form match of the three (the calibration axis
literally mirrors the domain-gate-calibration figure it displays) — if Lucas
wants the proof strip to be the strongest authored idea on the page rather
than the grid, B is the one to build instead. Its cost is the dashboard-like
status panel reading slightly more "product" than "person."
