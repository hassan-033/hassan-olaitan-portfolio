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
src/data/         typed content: projects, research, ventures, experience, thinking, site
src/lib/          cn helper, status definitions
src/styles/       tokens.css (design tokens), base.css (base and reading styles)
scripts/          check-contrast.mjs
```

## Adding content

Add an object to the relevant file in `src/data/`. Every entry needs a `status` from `src/lib/status.ts`. Do not state anything the supplied content does not support; use `[TODO: ...]` instead.

## Docs

- `PROJECT_PLAN.md`: objectives, architecture, dependencies, decisions, phases, open questions
- `DESIGN_SYSTEM.md`: tokens, contrast decisions, type scale, reference principles

## Current state

Phase 2 (global layout, navigation, home page) complete, pending review. `/about`, `/work`, `/research`, `/ventures`, `/thinking` and `/contact` are placeholders built in Phases 3 to 5. `/design-system` is a temporary reference page.
