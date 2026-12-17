# Project plan

## Objectives

A personal innovation platform for Hassan Olaitan: credible today, with room for research, ventures and products to grow without restructuring. Credibility comes from evidence. Nothing is invented; gaps are marked `[TODO: ...]`.

## Audiences

Recruiters and engineering managers (experience and technical work), founders and clients (capabilities), researchers and collaborators (scientific interests), partners (a clear way to start a conversation).

## Architecture

- Next.js 16 App Router, strict TypeScript, Tailwind CSS 4. Server Components by default.
- Routes: `/`, `/about`, `/work`, `/research`, `/ventures`, `/thinking`, `/contact`, plus `/work/[slug]`, `/research/[slug]`, `/ventures/[slug]` generated from data. Built in phases; only `/` (placeholder) and `/design-system` exist after Phase 1.
- Content lives in typed files in `src/data/`. Adding a project, research item or venture means adding an object there.
- Tokens in `src/styles/tokens.css`; base and reading styles in `src/styles/base.css`.
- Components: `ui/` (primitives), later `layout/`, `sections/`, `projects/`, `diagrams/`.
- Contact: `mailto:` plus visible profile links. No database, no form service.
- No database, authentication or CMS.

## Dependencies and why

Runtime: `next`, `react`, `react-dom`.
Dev: `typescript` (strict), `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss` and `@tailwindcss/postcss` (tokens and utilities), `eslint` and `eslint-config-next` (lint), `prettier` (formatting).
Not yet installed, planned for Phase 2: `motion` (page transitions and scroll reveals only, behind `prefers-reduced-motion`) and `lucide-react` (icons). I removed both after Phase 1 because nothing imports them yet.
Fonts are vendored files, not a dependency (see D3).

## Decisions

- **D1 Status set.** Seven values: completed, tested-locally, in-development, prototype, research, planned, unconfirmed. Your five example labels are all there. I added "Tested locally" because the brief requires SysServe to be described as internship work that is not deployed production, and "Completed" would overstate it. "Status to confirm" is a placeholder for Learning Hub Africa and Ramlad until you confirm; it must be gone before launch.
- **D2 Light mode only.** No toggle, no dark styles. `color-scheme: light` is set in CSS and in the viewport metadata.
- **D3 Fonts self-hosted via `next/font/local`.** My build environment cannot reach Google Fonts, so `next/font/google` could not build. I took the latin variable files for Newsreader and Inter from the Fontsource packages (SIL Open Font License; licences are in `src/app/fonts/`) and removed the packages. Result: same `next/font` benefits (preload, no layout shift, `display: swap`), no third-party request at runtime. We can switch to `next/font/google` on Vercel if you prefer. Newsreader italic is a separate, non-preloaded font because only quotations use it.
- **D4 Tailwind defaults reset.** Colours, font sizes, radii and shadows are reset in `@theme` so only tokens exist.
- **D5 TypeScript 5.9.** Version 7 was available; I pinned 5.x as the conservative choice and did not test 7 with Next 16.
- **D6 Data shape.** The brief's example uses `id`; I use `slug` because it drives the route. Added `summary`, `highlights`, `scopeNote`, `statusDetail`, `todo`. `technologies` is an empty list where you have not told me what was used, to avoid inventing it.
- **D7 `/design-system` route.** A temporary reference page so you can review Phase 1 in a browser. noindex. Remove or keep private before launch.
- **D8 Derived colour roles.** `slate-strong`, `teal-text`, `on-navy-muted`, `surface`, `line`. They fix contrast without changing the brand palette. See DESIGN_SYSTEM.md.
- **D9 No `src/hooks` content yet.** Folder exists; first hook (reduced-motion) arrives with motion in Phase 2.

## Phases

1. Foundation and design system. **Done, awaiting your review.**
2. Global layout, navigation, home page.
3. About, work, experience.
4. Research, ventures, thinking.
5. Contact, responsive refinement, accessibility, SEO, performance, deployment.

## Phase 1 verification

- `npm run lint`: pass. `npm run typecheck`: pass. `npm run build`: pass.
- `npm run contrast`: all allowed pairings pass AA.
- `/` and `/design-system` return 200 from the production server. Unbuilt routes return 404, as expected before Phase 2.
- Generated CSS contains the token utilities, `font-display: swap`, no dark-mode rules.
- Not done: visual check, responsive check and keyboard test in a real browser (none available to me). Lighthouse is not yet run; it is reported in Phase 5.

## Content source

Seeded from Hassan's CV (HASSAN_ADETOLA_OLAITAN.pdf), plus the original brief for FleetIQ. Where the CV says "contributed", the site says so. Statuses chosen from the CV's wording:

- Fleet Intelligence Bridge (SysServe): Tested locally. The CV states it was not deployed for regular use and that some experimental components were not adopted; both are on the page.
- Learning Hub Africa: In development. The CV says working modules exist but the platform is still being developed. Each module is also marked In development until you tell me which are live.
- Ramlad Global Technologies: Completed. The CV says the site was designed, developed and launched. Needs a live link and dates.
- Research items: Research (exploration). The CV lists no published or completed results. If the CNN/LRP or PINN work finished with results, tell me and I will update the status.
- FleetIQ: Prototype on synthetic data, from the brief. It is not in the CV, so it needs a technology list and screenshots from you.
- The CV phone number is not used on the site. The CV email is used as the contact address; say if you would rather use a contact form or a different address, since a public email attracts spam.
- The site uses "Hassan Olaitan" (per the brief); the CV uses "Hassan Adetola Olaitan". Tell me if you want the full name on About.
- "Status to confirm" is no longer used by any entry. It stays available for future placeholders.

## Open questions (still needed from Hassan)

- [ ] LinkedIn URL, GitHub URL, portfolio link (the CV shows the words but the links did not come through)
- [ ] Learning Hub Africa: which modules are live for real users; technologies used
- [ ] Ramlad Global Technologies: dates, live link, technologies
- [ ] Computational space physics: description of the final-year research direction
- [ ] CNN/LRP and PINN: any results, write-ups or notebook links; confirm exploration vs ongoing study
- [ ] FleetIQ: technologies used in the prototype, screenshots
- [ ] Thinking: one to three pieces, or confirm the empty state
- [ ] Headshot, screenshots, production domain, GitHub repo name
