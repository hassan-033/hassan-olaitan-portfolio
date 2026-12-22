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
Added in Phase 2: `motion` (page transitions only so far, loaded with `LazyMotion`, off when `prefers-reduced-motion` is set) and `lucide-react` (arrow icons).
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

1. Foundation and design system. **Done, approved.**
2. Global layout, navigation, home page. **Done, approved.**
3. About, work, case studies, experience. **Done, awaiting your review.**
4. Research, ventures, thinking.
5. Contact, responsive refinement, accessibility, SEO, performance, deployment.

- **D10 Navigation without a menu button.** Six short links wrap under the name on small screens. No hamburger, no JavaScript needed to navigate. A small client component only marks the current page with `aria-current`.
- **D11 Stub pages.** `/about`, `/work`, `/research`, `/ventures`, `/thinking`, `/contact` exist as noindex placeholders so no link is broken. Each says which phase builds it. `ProjectCard` has an optional `href` that stays unset until the detail routes exist in Phase 3.
- **D12 Page transition.** `app/template.tsx` fades content in on client-side navigation only. The first render, including server HTML, is never hidden, so nothing depends on animation or JavaScript to be readable. No scroll-reveal yet; I kept Phase 2 restrained.
- **D13 Section spacing reduced.** `--section-space` is now 56, 80 and 104px (was 72, 96, 128) after the first layout pass looked too airy between consecutive sections.
- **D14 Home copy is my draft.** Written from the CV and brief. "How I work" paragraph 2 comes from the SysServe CV bullet on SQL doing the arithmetic. Paragraph 1, the vision statement and the four area descriptions are general statements I wrote; please edit them into your own voice. The "Legacy" line is a TODO because nothing supplied covers it.
- **D15 Audience pathways.** Four links under the hero: recruiters to Work, founders and clients to Ventures, researchers to Research, partners to Contact.

- **D16 Experience gets its own route** (`/experience`, added to the navigation) because the Phase 3 scope lists it as a page. The home "Full experience" link now points there instead of to About.
- **D17 Work and case studies share one data model.** Each `Project` carries four short answers (problem, context, contribution, approach) used on `/work`. Depth lives in `src/data/case-studies.ts`, keyed by the same slug, rendered by one `CaseStudyView`. A project with no case study (Ramlad) has no detail route. Adding a case study means adding a data object and, if it needs a new diagram, one component and one key.
- **D18 Computational physics and ML is a case study under `/work`**, as a project with status Research. Phase 4 will build the Research page and link to it, so the content is not duplicated.
- **D19 Diagrams are hand-built SVG** (`components/diagrams/`) from a small kit (Node, Group, Arrow, Label). Colours come from tokens through utility classes. Each has a title, a short accessible description and a written caption. They scroll inside their own container below 46rem (`min-w-diagram`) instead of shrinking the text.
- **D20 Evidence tables.** Each case study has one table that separates what is built, tested, deployed, simulated or only a concept. This is where SysServe's "tested locally, not deployed" and FleetIQ's "synthetic and simulated" are stated most precisely.
- **D21 Home changes (only these).** Experience link in the navigation and footer; featured project titles link to their case studies; FleetIQ and Learning Hub cards now show their technologies; "Full experience" link target. Verified by diffing the home HTML against Phase 2.
- **D22 Shared pieces.** `TimelineRow` (home and Experience), `PageHeader`, `DataTable`, `ProjectEntry`, `CaseStudyView`, `lib/content.ts` helpers.

## Content to verify (Phase 3)

Written by me from your CV, the brief and what you told me in earlier conversations. Please read these closely; anything I inferred is listed.

- SysServe: the six decision paragraphs explain reasons that are general engineering rationale for each choice in your CV. Check they match your actual reasoning. The four-step Dify workflow (intent classifier, branch, SQL generator, result interpreter) and the benchmark query categories come from your earlier notes, not the CV. Which components were adopted, and the synchronisation approach chosen, are visible TODOs.
- FleetIQ: technologies (React, TypeScript, Vite, Tailwind CSS, Recharts) come from your build specification; confirm they match what was built. The contribution wording ("product concept, specification and front-end prototype") should say exactly what you wrote versus generated.
- Learning Hub Africa: stack (Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL), the on-campus scope decision and the payments item come from your earlier notes, not the CV. Payments appear as "status to confirm".
- Computational physics and ML: the explanations of LRP and PINNs describe the methods in general. Your specific equations, datasets and checks are visible TODOs.
- About: everything is my draft. Two statements to confirm: that you are working through physics from first principles with two coursemates, starting with classical mechanics, and the sentence about education. I left out personal reading interests and venture details you have not made public.
- Visible placeholders now on public pages: Ramlad dates and live link, education research focus, FleetIQ and research dates, SysServe adoption and synchronisation, Learning Hub live modules and timetable checking, PINN equations and checks, Legacy.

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

## Phase 2 verification

- `npm run lint`, `npm run typecheck`, `npm run build`: pass.
- All eight pages return 200 from the production server. Every internal link found on every page resolves (0 broken).
- Home page: one `h1`, `h2` per section, `h3` for entries, every `aria-labelledby` resolves, one `header`, one `main`, one `footer`, three labelled `nav` regions. Server HTML contains no hidden (`opacity: 0`) content.
- Home page client JavaScript: about 209 KB gzip across 11 files, most of it the Next.js and React runtime. I will audit it in Phase 5 with Lighthouse.
- Visible placeholders on the home page: Ramlad dates and the Legacy line.
- Not done: visual check, responsive check and keyboard test in a real browser (none available to me); Lighthouse.

## Phase 3 verification

- `npm run lint`, `npm run typecheck`, `npm run build`: pass. Four case studies are prerendered; unknown slugs return 404 (`dynamicParams = false`).
- 14 routes checked: all return 200 except the two expected 404s (`/work/nope` and `/work/ramlad-global-technologies`, which has no case study). Zero broken internal links; every in-page anchor resolves; no duplicate ids; every `aria-labelledby` resolves; one `h1` per page.
- Home HTML diffed against the Phase 2 build: only the changes listed in D21.
- FleetIQ's status block states synthetic data and simulated AI; SysServe's states the work was not deployed. Both appear before the problem statement.
- `/about`, `/work`, `/experience` and the case studies are indexable with per-page titles, descriptions and canonical paths. The canonical host is still the placeholder `example.com` until a production URL is set. `/research`, `/ventures`, `/thinking`, `/contact` remain noindex placeholders.
- Not done: visual and responsive check, keyboard test and screen-reader check in a real browser; Lighthouse; Open Graph images and structured data (Phase 5).
