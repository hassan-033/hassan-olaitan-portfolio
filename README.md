# Hassan Olaitan: personal innovation platform

Next.js 16 (App Router), strict TypeScript, Tailwind CSS 4. Light mode only.

## Commands

```bash
npm install
npm run dev        # development server
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run contrast   # WCAG AA check of the palette in src/styles/tokens.css
npm run build      # production build
npm run start      # serve the build
```

## Structure

```
src/app/          routes, layout, fonts (self-hosted, next/font/local)
src/components/   ui/ primitives, layout/ header, footer, transition, sections/ home sections, projects/ cards
src/data/         typed content: projects, case-studies, about, research, ventures, experience, skills, thinking, thinking-topics, site
src/lib/          cn helper, status definitions
src/styles/       tokens.css (design tokens), base.css (base and reading styles)
scripts/          check-contrast.mjs
```

## Configuration

Set the public origin once the domain is confirmed (see `.env.example`):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

On Vercel with a production domain assigned this can be left unset. Without it the sitemap is empty and canonical and Open Graph URLs are not absolute; the build prints a warning.

## Adding content

Add an object to the relevant file in `src/data/`. A new research entry or venture is an object in `research.ts` or `ventures.ts`; its page is generated and sections without content are omitted. A new essay is an object in `thinking.ts` (title, slug, ISO date, summary, topic, body blocks); reading time is computed. A new case study is an object in `case-studies.ts` with the same slug as its project; its route is generated automatically. Every entry needs a `status` from `src/lib/status.ts`. Do not state anything the supplied content does not support; use `[TODO: ...]` instead.

## Docs

- `docs/CONTENT_VERIFICATION.md`: internal list of confirmed facts, removed claims and open items

- `PHASE5_AUDIT.md` and `PHASE5_COMPLETION_REPORT.md`: SEO, accessibility and performance audit, results and launch checklist
- `PROJECT_PLAN.md`: objectives, architecture, dependencies, decisions, phases, open questions
- `DESIGN_SYSTEM.md`: tokens, contrast decisions, type scale, reference principles

## Current state

All five phases complete. See `PHASE5_COMPLETION_REPORT.md` for results and the launch checklist. `/design-system` is a temporary reference page.
