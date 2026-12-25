# CLAUDE.md

Project memory for Claude Code. Read this before making changes.

This is a **static Astro 7 portfolio** (single page, `output: 'static'`, Tailwind v4 via
PostCSS, TypeScript strict) that presents each project as a case study and deploys to
Vercel.

## Architecture

- **Content is decoupled from components.** Copy lives in `src/data/*.ts` and
  `src/content/projects/*.md`, never hard-coded in `.astro` files.
- **Components are grouped by role:** `src/components/{sections,ui,layout}/`.
- **Verify with the gates:** `npm run build` + `npm run check` + the Lighthouse budget
  + a manual checklist; no unit harness (presentation-only policy, see
  `docs/adr/0001-presentation-only-verification-policy.md`).
- **Commits:** Conventional Commits — `type(scope): imperative subject`, types
  `feat|fix|docs|style|refactor|perf|test|chore|build|ci|revert`; no co-author or
  AI-attribution trailers.

## Content rules

All facts and figures trace back to the audited CV and `CONTENT-SOURCE.md`. Never
introduce a claim that isn't backed by one of those. Forbidden terms — do not reintroduce
any of these into `src/data/*.ts` or `src/content/projects/*.md`:

- Project/product names that were withdrawn or never shipped publicly: `Collegiary`,
  `AI Studio`, `AutoMQ`, `PeanutCast`, `ai-college-compass`
- Infra this portfolio does not claim: `AWS`, `Cloud Run`, `LightGBM`, `XGBoost`,
  `Terraform`
- Framing the CV deliberately drops: years-of-experience or seniority-level claims
  ("X years of experience", "senior", "junior")

## Design system

Visual direction, tokens, type scale and spacing live in `DESIGN.md` — read it before
touching `src/styles/global.css` or any component's classes. Hard enforcement rules
(what to check before and after a UI change) are in
`.claude/skills/ui-rules/SKILL.md`. Keep design tokens out of this file; `DESIGN.md` is
the single source for them.
