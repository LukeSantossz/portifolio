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

## Round 2 implementation

Built Mockup A ("Swiss Grid, Engineered") across the whole site — home (Nav, Hero,
Work, Experience, About, Contact, Footer, MobileActionBar) and every subpage (blog
index, blog post, 404). `DESIGN.md` was rewritten in full to describe the new system;
`.claude/skills/ui-rules/SKILL.md` was updated to match (token renames, the new accent
job list, the collapsed weight ladder) since it is the enforcement doc CLAUDE.md points
to and would otherwise go stale against the system it's meant to enforce.

### Punch list, item by item

1. **Accent was an unmodified Tailwind default.** Fixed. `--color-accent` is now
   `#C5351F`, "blueprint redline" — the pen color used to mark corrections on an
   engineering drawing — not a step on Tailwind's blue scale. Beyond the color itself,
   round 1's accent also had an *inflation* problem the original audit didn't name
   explicitly: it was the hover/active color for ghost buttons, social-link icons, the
   nav underline, the scroll-progress bar, the disclosure marker, the footer "back to
   top" link, and the contact form's success message — eight-plus simultaneous jobs for
   one hue, which is exactly the "accent inflation" tell (`anti-slop.md`). Round 2 moved
   all of those to `ink` (state shown by weight/rotation/underline, not color) and wrote
   down the accent's full, countable job list in `DESIGN.md`: the primary button, the
   hero availability dot, the hero's dimension-line proof strip, the focus ring, and
   inline blog-prose links. Five jobs, all named, none added by reflex.
2. **Hero proof row was the uniform-card template.** Fixed. The three figures are no
   longer `rounded-md border border-hairline bg-surface p-6` boxes — they're dimensioned
   off a 1px ruler with individual leader ticks (`align-items: end` keeps every figure's
   baseline level regardless of caption length, so the ticks land even), styled as plain
   typeset copy with no border, fill, or shadow. The Skills chips (the other
   `uniform_card` site mentioned in round 1) were left as bordered chips deliberately —
   they're a genuinely discrete, comparable set (a flat list of technology names), which
   is exactly the case `patterns.md` says a card is fine for; the proof figures were not
   that case, which is why only they changed shape.
3. **No signature moment.** Fixed, two ways that work together as one moment: (a) the
   grid-as-ruler device (static, content-independent — the three proof figures dimensioned
   off a drafting ruler), and (b) a single hero-load entrance (six elements stagger into
   place over ~360–580ms, `transform` only, respecting `prefers-reduced-motion`). Nothing
   else on the page animates on load or on scroll — `reveal.ts` is still the same no-op
   stub it was in round 1.
4. **Flush-left, no authored composition.** Fixed at the system level, not per-section:
   the hero runs name/role/value/actions in columns 1–8 against a separate social-link
   rail in columns 9–12 (the "flush-left with a wide right column" commitment the guides
   ask for), and every section header (Work/Experience/About/Contact) runs its caption
   label in columns 1–2 against the title/intro offset to columns 3–10, instead of both
   starting at the same left edge. The 12-column grid itself is now a visible `gap-6`
   grid in the markup, not an implicit `max-w-6xl` wrapper.
5. **Type weight ladder had an intermediate (600).** Fixed by collapsing every weight
   on the site to two, far apart (400/700), plus one genuine extreme (800) spent in
   exactly one place per page — the display `<h1>`. Every `font-medium` became
   `font-normal` and every `font-semibold` became `font-bold` sitewide; `font-weight: 600`
   in `global.css` (buttons, prose headings/strong) became `700`.

### Known issues named in the brief, and how each was handled

- **Top 01–12 index row reads as decoration.** Dropped entirely — it didn't connect to
  any content. The *bottom* ruler (under the proof strip) was kept: it's load-bearing for
  the leader-line device (the three figures' ticks land on it), so it earns its place as
  part of the one signature moment rather than existing as a second, redundant ruler.
- **Tracked-out uppercase mono micro-labels.** None added. The ruler's column numerals
  are mono but are plain numerals with no letter-spacing and no uppercase text — the
  sanctioned "mono for a column of numbers" use, not a label.
- **Cramped proof captions.** Fixed by dropping the fixed `34ch` cap mockup A shipped
  with and letting each caption's measure come from its actual grid column (a third of
  the rail on desktop, full width on mobile) with `leading-[1.6]` and a larger `gap-y-10`
  between figures, instead of constraining width and line-height independently of the
  layout that already bounds it.
- **WCAG AA on every text/background pair.** Checked numerically, not assumed: ink on
  canvas 16.2:1, slate on canvas 6.5:1, accent-as-text on canvas 4.9:1, accent-hover on
  canvas 6.5:1, white on accent 5.4:1, white on accent-hover 7.2:1, alert on canvas 5.8:1.
  All clear the 4.5:1 floor (large non-text elements like the 1.3:1 hairline-on-canvas
  border are intentionally low-contrast decorative dividers, same as round 1 shipped).
- **Mobile: ruler ticks hidden below 720px, check no horizontal scroll.** Rebuilt with
  Tailwind's mobile-first responsive classes (`hidden md:grid` on the tick row,
  unprefixed `grid-cols-1` defaulting to a single stacked column) instead of mockup A's
  manual `@media (max-width: 720px)` overrides, so there's no width-dependent grid to
  overflow in the first place. Verified with Playwright at 320/360/390/430px:
  `scrollWidth === clientWidth` at all four widths (no horizontal overflow).

### Screenshots and iteration

Two iterations, both reviewed by opening the images (not just the build log):

- **r2-iter1**: implemented Mockup A's direction in Astro/Tailwind. Visually matched the
  mockup closely — asymmetric hero, dimension-line proof strip, solid (non-glass) nav.
  Lighthouse mobile performance came back at 94 on this build, one point under the ≥95
  gate.
- **Investigation**: `lcp-breakdown-insight` showed ~1.9s of "element render delay" on
  the hero's value-statement paragraph, and `render-blocking-insight` flagged a 51KB
  `Footer.css` chunk (Vite's arbitrary name for the site's one shared Tailwind bundle)
  costing ~860ms of render-blocking time. Both were real, fixable causes, not sandbox
  noise: the hero-load animation was fading elements in from `opacity: 0`, which held the
  LCP candidate without any painted pixels until its animation finished; and the site's
  only stylesheet was being fetched as a second render-blocking network round trip
  instead of shipping with the HTML.
- **Fix**: changed the hero entrance keyframe to animate `transform: translateY` only
  (no opacity change), so every element is visible at full opacity from the first frame
  and only slides a few pixels into place; and set `build.inlineStylesheets: 'always'` in
  `astro.config.mjs` (the whole site shares one Tailwind bundle across four pages, so
  inlining trades a few KB of per-page duplication for removing a request from the
  critical path entirely — a good trade at this page count).
- **r2-iter2**: re-captured all screenshots after the fix — visually identical to
  iter1 (the fix was load-time behavior, not layout), confirming the change didn't
  regress anything that had just been reviewed. Lighthouse mobile performance: 100
  (confirmed twice).
- **Self-check against `.claude/skills/ui-rules/SKILL.md`**: ran the skill's own
  checklist against every touched file. Found one real regression introduced in this
  round — `Hero.astro` used `mt-5` (20px) twice, `gap-y-10` (40px) once, and
  `mt-16 md:mt-20` (80px on desktop) and `pl-1 pt-1.5` (4px/6px) once each, none of
  which are on `DESIGN.md`'s named 8px-scale steps (8/16/24/32/48/64/96/128). Fixed to
  `mt-6`/`mt-4`, `gap-y-12`, `md:mt-24`, and `pl-2 pt-2` respectively. (The other
  off-scale hits the same grep turned up — `gap-3`/`mt-3`/`py-3`/`px-3`/`space-y-3` in
  Footer, Nav, About, Contact, Experience, PostCard, ProjectRecord, Work, and the blog
  post page — are all pre-existing round-1 code untouched by this round's diff, confirmed
  via `git diff`; left alone as out of scope for a visual-direction change.)
- **r2-iter3**: re-captured screenshots after the spacing fix — same layout, slightly
  more breathing room before the proof strip on desktop. Final Lighthouse pass, mobile
  and desktop presets, against this build: performance 100/100, accessibility 100/100,
  best-practices 96/96, SEO 100/100 (the one non-100: a 404 on
  `/_vercel/insights/script.js`, which only resolves on an actual Vercel deploy and
  404s under any local static server — pre-existing, unrelated to this round).
- Manual checks on all three iterations: `details[open]` count is 0 on load (projects
  start collapsed, per the hard constraint), `/blog/` returns 200, no horizontal scroll
  at 320/360/390/430px, hero answers who/what/proof/CTA without scrolling past the fold
  on desktop and within one scroll on mobile.

### Slop score, before/after

Ran `python3 .claude/skills/ai-slop-detector/scripts/scan.py src` before touching any
code and again after the final build:

| Category | Before | After | Explanation |
| --- | --- | --- | --- |
| `editorial_palette` | 31 | 30 | `bg-paper`/`text-paper` renamed to `bg-canvas`/`text-canvas` (not a listed palette word, so those hits dropped), but `text-ink`/`bg-ink` remain — "ink" is still a legitimate material name, explicitly refuted as actionable alone in the round-1 audit and in `patterns.md` ("never let editorial_palette alone carry a verdict"). Renaming it purely to deflate the scanner, with no Didone serif/grain/fake-heritage/tracked-mono-label present to corroborate it, would be gaming the tool rather than fixing a real signal. |
| `glassmorphism` | 2 | **0** | Fixed — the hard constraint. Nav and SubpageHeader's `bg-paper/95 backdrop-blur-sm` became solid `bg-canvas` with a hairline border. |
| `mono_ui_font` | 2 | 2 | IBM Plex Mono's family name still appears in the two `@fontsource` import lines (`Layout.astro`) — unavoidable given the font stays, and the round-1 audit already refuted this pairing (IBM Plex Mono is reserved for metrics/dates/tags only, not the whole UI voice). |
| `tilted_card` | 1 | 1 | The disclosure marker's `rotate(45deg)` on open (a plus-to-cross icon spin, the only rotation on the site) — a state affordance, not hero decoration; unchanged from round 1 and already explained there. |
| `centered_screen` | 1 | 1 | `min-h-screen` co-occurring with an unrelated `items-center` (a flex nav) on the same physical line — Astro components in this repo are written as single-line markup, so the pairing heuristic fires on proximity within one giant line rather than genuine centered-layout styling. False positive, same cause in both rounds. |
| `oversized_display` | 2 | 2 | Negative tracking on display type (`tracking-[-0.03em]`/`tracking-[-0.02em]`) — required by this site's own typography rules ("optical tracking: negative on display"), not a stray slop pattern. Same two lines as round 1 (Hero `<h1>`, Section `<h2>`), now at the updated tracking values. |
| **Total** | **39** | **36** | |

`dist` (built HTML/CSS) was also scanned both before and after. Before: 0 hits (Tailwind's
JIT output had no literal class-name text for the scanner to match). After enabling
`inlineStylesheets: 'always'` for the Lighthouse fix, the compiled CSS now lives inside
the HTML, so `dist` picks up the same two low-confidence, already-explained hits as
`src` (`editorial_palette` on `bg-canvas`/`text-ink` tokens, `centered_screen` on the
`min-h-screen` + flex-nav proximity) — not new signals, just the same ones becoming
visible to a text scanner once the CSS stopped being a separate compiled file.

No new slop categories were introduced (no gradients, no new cards, no centered-hero
layout, no copy clichés, no fabricated heritage or stats). The remaining six hits are
the same ones round 1 carried, each individually explained above and judged by
constellation, not in isolation — there is no Didone serif, no grain, no scrolling
ticker, no fake heritage copy, and no tracked-out mono label anywhere on the site, so
none of the theatrical constellations the guides warn about are present.

### Verification

- `npm run build` — passes (4 pages).
- `npm run check` (`check:copy` + `astro check`) — 0 errors, 0 warnings (only
  pre-existing `zod` deprecation hints in `content.config.ts`, unrelated to this round).
- Lighthouse (mobile + desktop presets, `http://127.0.0.1:PORT/` against the static
  build): performance 100/100, accessibility 100/100, best-practices 96/96, SEO 100/100 —
  all four categories clear the ≥95 gate on both form factors.
- `.claude/skills/ui-rules/SKILL.md` self-check — see the iteration log above for the
  one spacing-scale regression this caught and fixed.

### Review pass: three real issues found and fixed

A follow-up review against the live screenshots caught three things the first pass
missed — one a genuine functional bug, two visual-judgment calls the automated slop
scanner can't catch (it doesn't regex for "five equal boxes in a row").

1. **Horizontal overflow at 768px (tablet width), hero social-links row.** Root cause:
   the hero's right-hand social rail wrapper carried `md:flex-col md:items-end` to stack
   LinkedIn/GitHub/Email vertically in the narrow column-9–12 rail, but that modifier was
   on the *outer* wrapper `<div>`, which has exactly one child — the `<SocialLinks>`
   component's own root `<div class="flex items-center gap-6">`. A `flex-col` on a
   single-child container has no visible effect; the three links kept laying out in one
   horizontal row inside `SocialLinks`, and that row's natural width (252px) didn't fit
   the narrower 4-column rail at 768px (it only fit at 1440px by coincidence — the column
   is wide enough there). Fixed by passing the stacking classes to `SocialLinks` itself
   (`<SocialLinks variant="ghost" class="md:flex-col md:items-end md:gap-4" />`) so they
   land on the element that actually arranges the three links, and simplifying the outer
   wrapper to `md:flex md:justify-end` (position the rail; let the child's own flex
   properties do the stacking). Verified with Playwright across 320–1440px (20 widths) on
   `/`, `/blog/`, the blog post, and `/404` — zero overflow (`scrollWidth === clientWidth`)
   at every width on every page, where before the fix 768px alone overflowed by 5px.
2. **About → Skills was a card-of-cards.** Five `border border-hairline bg-surface p-4`
   panels (Languages / Frameworks / Cloud & Data / Tools / Soft Skills), each containing
   its own row of `border border-hairline` chip pills — the exact `uniform_card` tell
   `patterns.md` names, made worse by the nesting (a bordered box inside a bordered box,
   which the catalogue calls out as "a strong tell" on its own). The automated scanner
   doesn't catch this shape (its `uniform_card` regex only fires on `rounded-2xl` /
   `shadow-lg` literals, and this panel used neither), which is why it survived the first
   pass — it needed eyes on the screenshot, not a grep. Fixed by replacing the five-panel
   grid with a `divide-y divide-hairline border-y border-hairline` row list — the same
   device the "facts" `dl` immediately above it already uses (`Based in` / `Education` /
   `Focus` / `Languages` / `Email`) — so Skills now reads as a continuation of that list
   rather than a second, different, card-shaped component. The individual tool/skill
   chips were kept (same hairline-pill treatment reused for the Work index's `kind` badge
   and `Stack` tags and the blog topic tags): a flat, single-level row of short, genuinely
   discrete, comparable tokens is the legitimate case `patterns.md` describes ("cards only
   for genuinely discrete, comparable objects") — the problem was never the chip, it was
   the panel wrapping five of them like a feature-card grid.
3. **Contact → "Elsewhere" social icons were three identical bordered squares.**
   `h-10 w-10 border border-hairline bg-surface` × 3 in a row, directly under the "Get in
   touch" intro — structurally the same shape as the hero stat cards round 2 already
   fixed once (uniform bordered box, repeated, next to intro copy), just relocated to a
   different section. It was also 40×40px, under the 44px minimum tap target. Fixed by
   dropping the border and fill entirely (icon + `text-slate hover:text-ink`, no
   box at rest or on hover) and bumping to `h-11 w-11` (44×44px). `SocialLinks.astro`'s
   two variants are now both borderless — `ghost` (icon + text label, used in the Hero)
   and the (now misleadingly-named but kept for a minimal diff) `boxed` (icon-only, used
   in Contact) — so neither variant draws a card around a link; the component's own
   doc-comment was updated to say so explicitly, since the name doesn't match the
   behavior anymore.

Re-reviewed the full desktop and mobile screenshots end to end against
`docs/AI-LABS-GUIDELINES.md` after these three fixes looking specifically for anything
else reading as template: no gradients, no fourth button variant, no new mono
micro-labels, section padding and the type scale unchanged from the already-justified
system in `DESIGN.md`. Section rhythm (96px desktop / 48px mobile, identical across
Work/Experience/About/Contact) is technically the "equal vertical rhythm" pattern
`anti-slop.md` names as a tell — left alone on purpose: `DESIGN.md`'s own Spacing section
and `ui-rules` both state this as a deliberate, already-documented constraint ("Section
padding: 96px desktop, 48px mobile. No section invents its own rhythm"), not an
oversight, and re-opening it wasn't asked for in this pass and risks reintroducing
arbitrary one-off spacing values the 8px-scale rule exists to prevent.

**Re-verification after the review-pass fixes:**

- `npm run build` / `npm run check` — pass, 0 errors.
- Slop scan (`src`): 35 total (editorial_palette 29, centered_screen 1, mono_ui_font 2,
  tilted_card 1, oversized_display 2) — down from 36. The scanner's own regex for
  `uniform_card` (`rounded-2xl` / `shadow-lg`) never fired on the Skills panels or Contact
  icons in the first place (neither used radius or shadow), so this fix doesn't show up
  as a category drop; it was a visual-judgment fix the tool can't detect, not something
  the score was hiding.
- Playwright overflow sweep: 320/360/375/390/414/430/480/600/640/667/720/768/800/820/
  900/1024/1152/1280/1366/1440px × `/`, `/blog/`, the blog post, `/404` (80 checks) — zero
  horizontal overflow anywhere.
- Lighthouse, mobile + desktop presets: performance 100/100, accessibility 100/100,
  best-practices 96/96, SEO 100/100 (confirmed twice on mobile for stability) — unchanged
  from the prior pass, all four categories still clear ≥95 on both form factors.
- Manual: `details[open]` count 0 on load, `/blog/` returns 200, rendered copy unchanged
  (no `src/data/*.ts` or `src/content/**` edits this pass).
