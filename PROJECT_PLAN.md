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
`lucide-react` (arrow icons). `motion` was used for the page fade in Phases 2 to 4 and removed in Phase 5 after measuring about 33 KB gzip for a 200 ms effect; the fade now uses the Web Animations API.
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
3. About, work, case studies, experience. **Done, accepted.**
4. Research, ventures, thinking. **Done, accepted (revised).**
5. Contact, SEO, accessibility, performance, launch readiness. **Done; see `PHASE5_COMPLETION_REPORT.md`.**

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

- **D23 One detail model per section, optional fields.** `ResearchItem` and `Venture` gained optional section fields (`overview`, `question`, `context`, `methodology`, `computational`, `contribution`, `statusNote`, `observations`, `limitations`, `future`, `resources` for research; `overview`, `problem`, `users`, `structure`, `contribution`, `exists`, `remaining`, `future` for ventures). Each is a `TextBlock` (paragraphs and/or points). A section renders only when it has content, so there are no empty headings.
- **D24 Shared detail machinery.** `DetailSections` renders the sections, `OnThisPage` builds the in-page navigation from whatever sections exist, `lib/detail.ts` turns fields into sections, `EntryRow` is the index-page entry. Research and venture templates differ only in which fields they read.
- **D25 Ventures reuse the existing status system.** FleetIQ is Prototype and Learning Hub Africa is In development. The proposed Idea, Exploration, Prototype, In development and Operating classification maps onto existing labels (Planned, Research, Prototype, In development, Completed), so nothing was added. `StatusKey` gained an optional `statuses` prop so the Ventures page can show the relevant subset; the default is unchanged.
- **D26 Space physics is the lead research entry.** It is first in `research.ts`, shown under "Current focus", and its stage is Ongoing study. The other two stay Exploration. Only the stage definitions are shown for those two labels.
- **D27 Thinking is an article system with an empty state.** `ThinkingPiece` now has topic, ISO date, body blocks (paragraph, heading, subheading, quote, list), optional reading-time override and related links. Reading time is computed from the body. `/thinking/[slug]` is generated from `src/data/thinking.ts`, which is empty, so no article routes exist yet. The six topic scopes in `thinking-topics.ts` are statements of what each topic covers, not opinions.
- **D28 Canonical host unchanged.** New pages use relative canonical paths against the existing placeholder domain.

## Content verification

Phase 3 content was corrected after Hassan's review. Confirmed facts, removed claims and open items are tracked in `docs/CONTENT_VERIFICATION.md`, not on public pages. Public pages contain no `[TODO]` text.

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

## Phase 3 revision verification

- Corrections applied from the review: FleetIQ stack and contribution, SysServe specifics, Learning Hub Africa modules and stack, research strands, About claims, LinkedIn and GitHub links, public TODO removal.
- A scan of `src/` finds no `[TODO` text outside the placeholder helper, and no React, Vite, Recharts, Prisma or PostgreSQL references in project content.
- Lint, type-check and production build: pass. Routes and links re-crawled; see the summary in the revision hand-off.
- Not started: Phase 4.

## Phase 4 verification

- `npm run lint`, `npm run typecheck`, `npm run build`: pass. Prerendered: 3 research pages, 2 venture pages, plus `/research`, `/ventures`, `/thinking`. `/thinking/[slug]` generates nothing while the data file is empty.
- All new routes return 200; `/research/nope`, `/ventures/nope`, `/thinking/nope` return 404 (`dynamicParams = false`). Zero broken internal links across new and existing pages; no duplicate ids; every `aria-labelledby` and in-page anchor resolves; one `h1` per page; no skipped heading levels.
- The nine Phase 3 pages (home, About, Work, Experience, four case studies, design reference) were compared byte for byte against a build of the previous commit with scripts and asset hashes removed. All identical.
- A temporary article fixture confirmed the article template, date, topic, reading time, quote and list rendering, `og:type=article`, the article route and the Thinking list. The fixture was removed before packaging.
- No `[TODO` text and no founder, revenue, customer, stack or payment claims on any new page (the words appear only in negations such as "no customers" and "no claim is made about revenue").
- `/contact` is still the Phase 5 placeholder.
- Not done: visual, responsive and keyboard checks in a real browser; Lighthouse; Open Graph images; structured data; sitemap.

## Phase 4 revision

- Applied the three review corrections (PINN heading, LRP context wording, neutral Ventures introduction).
- Folded in the final-year proposal, the SIWES report and the CNN notebook; see `docs/CONTENT_VERIFICATION.md` for what changed and the conflicts to resolve.
- `ResearchItem` gained one optional field, `questionHeading`, so a research page can name its question section accurately (Research questions, Research focus, Project focus). No other structure changed.
- Phase 3 content changed only where the new documents or the text classification correction required it: the SysServe and combined research case studies, the research project entry, one line on the home vision grid, one phrase on About, and two labels in the research diagram and SysServe diagram. Design system, routes, components and the Thinking article system are unchanged.
- Lint, type-check and production build pass; all 18 routes return 200 with zero broken links, no duplicate ids, no unresolved references and one `h1` per page; invalid slugs return 404.
- Phase 5 not started.

## Phase 5

- **D29 No domain is assumed.** `src/lib/site-url.ts` resolves the origin from `NEXT_PUBLIC_SITE_URL`, then Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. Without either, canonicals are relative, the sitemap is empty, JSON-LD omits URLs and the build warns.
- **D30 One metadata helper** (`pageMetadata`) for every page.
- **D31 Open Graph images** come from one generator (`src/lib/og.tsx`), one image per indexable page.
- **D32 Thinking is `noindex` and out of the sitemap while it has no articles**, and becomes indexable automatically.
- **D33 `/design-system` returns 404 in production builds.**
- **D34 `motion` removed.** Page fade rewritten with the Web Animations API; behaviour tested (first load, client navigation, reduced motion, no JavaScript).
- **D35 Contact is a page with a mailto link, not a form.** No submission backend exists.
- **D36 Structured data** is limited to facts visible on the site.
- Full details, verification and Lighthouse results: `PHASE5_AUDIT.md` and `PHASE5_COMPLETION_REPORT.md`.
