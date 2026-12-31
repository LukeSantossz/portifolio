# AI Labs Pro — design guidelines for this portfolio

Source of truth for visual decisions in this repo, compiled from the AI Labs Pro
materials Lucas keeps in Drive (main guide "Estratégias visuais para a harness",
Guias/, Materiais visuais/, Transcrições/) and the kits already in `.claude/skills/`.
Read this together with `DESIGN.md` before any visual change.

## 1. Guides that apply to this site

| Guide | Where | What it contributes |
| --- | --- | --- |
| Estratégias visuais para a harness (main guide) | Drive root | Synthesis: model converges on the average; fix with explicit rules, real references, visual iteration |
| Guide to Build Claude Code Websites That Look Premium | Guias/premium-websites.md | 3 files (DESIGN.md, UI skill, CLAUDE.md), 7 rules, screenshot iteration loop, audit |
| How to Build Good UX in the Age of AI | Guias/good-ux-ai-age.md | "AI slop" definition, font as fastest anti-slop lever, dominant color (60-10-30), one orchestrated page load, squint test, 5-second test |
| A Designer's Guide to Claude Code | Guias/designers-guide-claude-code.md | Brief → tokens → review; lean CLAUDE.md |
| marketing-ui | .claude/skills/marketing-ui | Break the default; several NAMED full-HTML mockups then pick; design.md AFTER the landing; one signature moment per page |
| design-md-planner + references/anti-slop.md, style-directions.md, color-craft.md, typography.md | .claude/skills/design-md-planner | Named directions with tradeoffs; every token must finish "because ___"; sacrifice test |
| ai-slop-detector + references/patterns.md | .claude/skills/ai-slop-detector | Scanner + constellation verdicts, incl. editorial-luxe ("anti-slop slop"), its dark dev-tool sibling, and 2026 "tasteful middle" |
| design-orchestrator + references | claude-design-skills kit | Route by constraint; for "looks like every other AI site": audit first, then fix, then diversify; one motion engine |
| parallel-variations (item 19) | Materiais visuais/claude-design.zip | 2–4 variations on an explicit axis, each named, compared side by side |
| prompt-templates item 09, template 4 | Materiais visuais/prompt-templates.md | Anti-pattern list; wordmark test; no stats row directly under the hero; asymmetric grid |

## 2. Why it looks AI-generated

- The model drifts to the safest, most average design ("converging on the distribution"). A better adjective does not fix it; explicit constraints, real references and visual iteration do.
- Slop is a distribution problem, not a quality problem. Polished slop is still slop. **One authored decision beats ten avoided clichés.** (`design-md-planner/references/anti-slop.md`)
- Avoiding the purple SaaS look often lands in the next template: the cream/paper + ink editorial look ("editorial_palette", the cream/serif/terracotta house style marketing-ui names), or the 2026 "tasteful middle". The `ai-slop-detector` SKILL.md calls this the look "models flee to once told to avoid the first [purple SaaS] — it's the same convergence in a better suit."
- **A single pattern is almost never slop.** What marks AI slop is *convergence*: multiple generic defaults co-occurring with no evidence of a deliberate choice. Judge by constellation — flag a section when several signals cluster, not when one shows up alone (`ai-slop-detector/SKILL.md`). A bone palette, a serif/body pairing, or one warm accent on its own is Low confidence at most; never let `editorial_palette` alone carry a verdict (`ai-slop-detector/references/patterns.md`).
- Test for any token: can you finish "this value is what it is because ___" with something other than "it looked good"? (`design-md-planner/references/anti-slop.md`)
- A system with no sacrifice in it is a default, not a direction. Every named style direction in `style-directions.md` states what it gives up; a direction with no stated sacrifice hasn't actually committed to anything.
- Distinction worth keeping: "**choosing** a conventional answer is design; **arriving** at it is slop" (`design-md-planner/references/anti-slop.md`) — familiarity itself isn't the problem, defaulting into it without deciding is.

## 3. Process (order matters)

1. Keep the three files separate: DESIGN.md (system), UI skill (enforcement), CLAUDE.md (project context only, lean). "Combining them is the single most common reason Claude's UI quality degrades over time." (`Guias/premium-websites.md`)
2. **Explore before locking tokens.** Generate several FULL HTML mockups with explicitly different NAMED directions (not "3 versions"), screenshot each, compare side by side, pick one, and say what it gives up. Only then write/update DESIGN.md — "`design.md` comes **after** the landing is generated, not before — strict tokens up front kill the creativity that makes a landing page work" (`.claude/skills/marketing-ui/SKILL.md`).
3. Directions come from the style-directions catalogue (15 named directions) as real names with lineage and tradeoffs (e.g. Swiss Editorial, Clinical Precision, Terminal Precision, Nordic Calm, Editorial Print, Luxury Minimal, Archival Institutional, Utility Dense, Soft Technical). Blending two is fine; blending three cancels out. Note: **Terminal Precision is specified as dark-only in `style-directions.md`** — there is no named light variant of it in the catalogue; a light, dense, precision-coded direction should be built from Utility Dense or Clinical Precision instead, not labeled a "Terminal Precision light variant."
4. Iterate with screenshots: paste the current screenshot back with three specific changes anchored to the image ("the eye goes to X instead of Y"). Visual feedback beats verbal feedback. One section at a time. Worked example from the source: *"Here is the current hero. The eye is going to the gradient instead of the headline. Move the focal point back to the headline. Reduce the gradient intensity. Make the headline 56px instead of 48px."* (`Guias/premium-websites.md`)
5. Audit before done: one focal point per section, spacing on the scale, no orphan colors, no unapproved gradients; squint test ("blur the screenshot... is there one dominant focal point, or is everything fighting for attention?", `Guias/good-ux-ai-age.md` Part 4.3); run ai-slop-detector and judge by constellation; anti-slop checklist. For a hero specifically, also run the 5-second test: "What is this app for? What would you do first? What do you remember?" (`Guias/good-ux-ai-age.md` Part 11.1).
6. Replace adjectives ("modern", "clean", "pop", "impressive") with constraints. "Adjectives are creative requests. Constraints are enforceable rules." (`Guias/premium-websites.md`)
7. When the complaint is "this looks like every other AI site," follow the design-orchestrator order exactly: **audit first (no edits), get agreement on the punch list, fix top-severity first, then diversify so the fix isn't a different generic, then re-run the anti-slop scan.** "Do not skip step 1. Rewriting before diagnosing produces a second generic page." (`claude-design-skills/skill/design-orchestrator/references/plans.md`, Plan #3)

## 4. Anti-slop rules for this portfolio

### Color

- No indigo/violet/purple default primary (`#6366F1`–`#9333EA` range); no decorative or text gradients (`bg-clip-text` over a gradient); no slate-900/950 navy dark background.
- **No color straight from a framework default palette** — this includes blues: a reflex `#6366F1`/indigo accent is the headline tell, but an unmodified Tailwind `blue-700`/`blue-800`/`blue-50` is the same mistake in a different hue family (`design-md-planner/references/anti-slop.md`).
- No R=G=B greys — tint neutrals toward the brand hue (chroma ~0.005–0.02 in OKLCH); no pure `#FFFFFF` background or `#000000` text — move off the endpoints (`design-md-planner/references/color-craft.md`).
- **Find a color, don't pick one.** Anchor the main hue to a named real-world referent and write it in DESIGN.md prose (e.g. "the vibrant earthy red of oxidized iron"), not just a functional token name like "ink" or "slate" with no lineage (`design-md-planner/references/color-craft.md`).
- One accent with one job, under ~5% of pixels (`design-md-planner/references/anti-slop.md`). Note the tension with `good-ux-ai-age.md`'s 60-10-30 rule (dominant 60 / neutral 30 / accent 10): resolve this explicitly in DESIGN.md rather than splitting the difference — for a portfolio this low-conversion, low-surface-area page, the stricter ~5% ceiling is the safer default since the accent's only job is marking the primary CTA and a critical highlight, not covering "large surfaces."
- Accent inflation is a tell on its own: the same accent hue on a bullet dot, a button, a link, a metric, and a border simultaneously reads as decoration, not signal (`design-md-planner/references/anti-slop.md`, "accent inflation"). Count every place the accent appears before shipping it.
- Work in OKLCH; author the ramp with a perceptual lightness curve and a slight hue bend across steps; ship hex (`design-md-planner/references/color-craft.md`).

### Typography

- Fonts carry the page. "Your font choice is the single fastest way to make your app NOT look AI-generated." (`Guias/good-ux-ai-age.md` Part 7.2). Avoid Inter, Roboto, Open Sans, Lato, Arial, system stacks, Space Grotesk, Poppins, Montserrat, Century Gothic, Oswald, Bebas Neue by default; avoid the new defaults too (Geist, Instrument Serif, Bricolage Grotesque, Syne, Fraunces, Satoshi, General Sans, Cabinet Grotesk, Clash Display) unless chosen with a reason (`design-md-planner/references/typography.md`; `ai-slop-detector/references/patterns.md` — tightest 2026 cluster named there is "Space Grotesk, Instrument Serif, Geist, Syne, Fraunces").
- Two faces that differ by classification, divided by job not size — one carries the *voice*, the other the *apparatus* (`design-md-planner/references/typography.md`). A single face at one weight used everywhere, or two faces from the same classification (two grotesques), doesn't read as a pairing.
- **Two weights, far apart.** "400 and 700 reads as a decision. 400/500/600 reads as indecision." If a third weight is needed, make it a genuine extreme (300, 800, 900), not an intermediate (`design-md-planner/references/typography.md`). A type scale that runs 700/600/400 across display/heading/body sits on the wrong side of this rule — the 600 heading weight is an intermediate, not an extreme.
- Optical tracking: negative on display (−0.02 to −0.04em), positive on small uppercase labels (+0.06 to +0.12em), ~0 on body (`design-md-planner/references/typography.md`).
- Line-height inverse to size: 1.0–1.15 display, 1.2–1.35 headings, 1.5–1.7 body (`design-md-planner/references/typography.md`).
- Body measure 60–75ch — "the most-ignored typographic rule on the web" (`design-md-planner/references/typography.md`).
- No tracked-out uppercase mono micro-labels on every section (the `mono_microlabel` tell — `ai-slop-detector/references/patterns.md`); no mono as the whole UI voice unless it is the brand (the `mono_ui_font` tell, distinct from using mono for metrics/numerics, which is sanctioned — see below).
- **Mono for metrics is not itself a tell.** Tabular figures (`tnum`) are mandatory for any column of numbers, prices, or timers, and a neutral-sans-plus-mono pairing is one of the catalogue's reliable pairing structures (`design-md-planner/references/typography.md`). The slop pattern is mono set in tracked-out uppercase for *labels/eyebrows/nav*, not mono used on the numeral itself. Don't conflate the two when auditing.
- No serif-italic single accent word in the hero (the 2026 "tasteful middle" `serif_italic_accent` tell); no Didone-as-default (Playfair Display named as "the runaway #1," treat it like Inter — `ai-slop-detector/references/patterns.md`).

### Shape and surface

- Radius hierarchical or deliberately zero everywhere; never the default rounded-2xl ladder.
- Borders, tonal shifts and space over shadows; no glassmorphism; no glow. If a shadow is used at all: consistent light direction (top-down), a palette-derived color (not neutral black), at most 2–3 meaningful levels (`design-md-planner/references/anti-slop.md`).
- **Question the card: cards only for genuinely discrete, comparable objects.** A row of hairline stat cards reads as template — and this holds even when the numbers inside are real and specific; the tell is the uniform bordered-box unit repeating in a row, not the honesty of the content (`ai-slop-detector/references/patterns.md` — the "stat-banner row" judgment note explicitly separates "vague or invented" figures, which are slop, from "real, specific" figures, which "stay clean" on their own — but a uniform card *container* around them is still the generic unit `uniform_card` names).
- Reserve elevation for things actually above other things (modals, dropdowns, drag states); a static card is not floating (`design-md-planner/references/anti-slop.md`).

### Layout

- Structure follows content type (a portfolio is an index of evidence, not a SaaS landing).
- Avoid centered-everything, uniform three-column grids, uniform density, identical section padding everywhere ("equal vertical rhythm — every section at the same `py-24`" is a named tell — `design-md-planner/references/anti-slop.md`).
- Commit to asymmetry at system level if used (e.g. flush-left with a wide right column).
- No stats banner row inside or directly under the hero unless deliberately designed.
- Vary section rhythm on purpose: "spacing is the cheapest and most-ignored hierarchy tool available" (`design-md-planner/references/anti-slop.md`).

### Motion

- **One signature moment per page** (an orchestrated entrance / hero reveal); one scroll-trigger per section, max. "Scattered micro-interactions are the vibe-coded tell." (`.claude/skills/marketing-ui/SKILL.md`)
- No fade-up-on-scroll on every section; one motion engine.
- Transform + opacity only; respect `prefers-reduced-motion`.
- Named durations, not one curve for everything: fast ~120ms for state changes, medium ~200–250ms for transitions, slow ~400ms+ for surfaces entering (`design-md-planner/references/anti-slop.md`); total page-load animation under ~600ms, staggered rather than simultaneous — "one well-orchestrated page load creates more delight than scattered micro-interactions everywhere" (`Guias/good-ux-ai-age.md` Part 7.4).

### Language

- Specific copy only; no "supercharge / seamless / unlock / effortless / best-in-class / next-gen" (`ai-slop-detector/references/patterns.md`, `copy_cliche`). Specific copy is shorter, which changes the layout — vague copy is what forces the generic three-column grid in the first place (`design-md-planner/references/anti-slop.md`).
- Em-dashes are standard punctuation and are not themselves a tell — don't flag a single em-dash. What to avoid is em-dash-heavy rhythm stacked with other clichés, judged as a cluster, same as every other pattern here (`ai-slop-detector/references/patterns.md`: "Do not auto-flag em-dashes... they're standard, correct punctuation").

## 5. Professional / portfolio specifics

- Audience: recruiters and hiring managers scanning for seconds. Hero must answer who, what, proof, and the one action (Download CV) in ~5 seconds — run the literal 5-second test ("What is this app/person for? What would you do first? What do you remember?", `Guias/good-ux-ai-age.md` Part 11.1) and the squint test (Part 4.3) on the hero before shipping it.
- Restraint is a legitimate art direction; a portfolio does not need an Awwwards motion system.
- References are references, not output: copy one specific thing from each (Brittany Chiang: scannable date-aligned lists; Emil Kowalski: radical whitespace; Lee Robinson: direct positioning, hairline lists).
- Credibility: real figures with their conditions; no fabricated social proof. A row of real, defended numbers is not the problem — presenting them in the generic uniform-card unit is (see Shape and surface, above).

## 6. Content constraints (unchanged)

- CV v7 content stays as is. Headline: "AI Engineer | LLM Agents · RAG · AI Guardrails & Evaluation".
- Never: Collegiary, AI Studio, AutoMQ, PeanutCast, ai-college-compass, Cloud Run, AWS, Terraform, XGBoost, LightGBM; years/level of experience; "Internship"; "part-time".
- Projects start collapsed. No test-count headline metrics. weather-forecast project and CIAg stay. The résumé PDF is served at `public/Lucas_Goncalves_CV.pdf` (renamed from `my_resume.pdf` on 31/12/2026; `vercel.json` permanently redirects the old path); do not change its bytes without explicit approval.
- Gates: npm run check, npm run build, Lighthouse ≥ 95.
