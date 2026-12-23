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
src/data/         typed content: projects, case-studies, about, research, ventures, experience, skills, thinking, site
src/lib/          cn helper, status definitions
src/styles/       tokens.css (design tokens), base.css (base and reading styles)
scripts/          check-contrast.mjs
```

## Adding content

Add an object to the relevant file in `src/data/`. A new case study is an object in `case-studies.ts` with the same slug as its project; its route is generated automatically. Every entry needs a `status` from `src/lib/status.ts`. Do not state anything the supplied content does not support; use `[TODO: ...]` instead.

## Docs

- `docs/CONTENT_VERIFICATION.md`: internal list of confirmed facts, removed claims and open items

- `PROJECT_PLAN.md`: objectives, architecture, dependencies, decisions, phases, open questions
- `DESIGN_SYSTEM.md`: tokens, contrast decisions, type scale, reference principles

## Current state

Phase 3 (About, Work, case studies, Experience) complete and corrected after review, pending approval. `/research`, `/ventures`, `/thinking` and `/contact` are placeholders built in Phases 4 and 5. `/design-system` is a temporary reference page.
