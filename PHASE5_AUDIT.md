# Phase 5 audit

Date of audit: 24 December 2026. Audited commit: `5524efc` (Phase 4 revised). Method: source inspection, a production build served locally, Lighthouse 13.9.1 mobile runs, axe-core (WCAG 2.0 to 2.2 A and AA plus best-practice rules) at four widths, and a horizontal-overflow sweep, all in headless Chromium 158 inside the build sandbox.

## 1. State of earlier phases

- Phase 4 final corrections are incorporated: "Research focus" on the PINN page, the softened LRP context wording, the neutral Ventures introduction, the text classification side-project framing, and the space physics content from the proposal. No action needed.
- All 18 routes build and return 200. Existing content and factual qualifications are intact and are the baseline Phase 5 must preserve.

## 2. Findings

### SEO and metadata

| # | Finding | Severity |
| --- | --- | --- |
| S1 | No production domain is verified. There is no deployment configuration in the repository. `site.url` is the placeholder `https://example.com`, and every canonical URL points at it. | High |
| S2 | No `robots.txt`, no sitemap. | High |
| S3 | No Open Graph or Twitter metadata on any page: no `og:title`, `og:image`, `twitter:card`. | High |
| S4 | No Open Graph images. | High |
| S5 | No structured data. | Medium |
| S6 | `/contact` is a placeholder marked `noindex`. | High |
| S7 | Home page has no canonical. Home and Contact share the default description. | Medium |
| S8 | `/thinking` is indexable while it contains only an empty state. | Low |
| S9 | `/design-system`, the Phase 1 review page, would ship in production. It is `noindex` but publicly reachable. | Medium |
| S10 | No favicon (`/favicon.ico` and any icon return 404). | Medium |
| S11 | Metadata objects are written by hand in each page, so titles, canonicals and social tags can drift. | Medium |
| S12 | No security headers. | Low |

### Accessibility (axe-core and manual)

| # | Finding | Severity |
| --- | --- | --- |
| A1 | Horizontal page scroll between about 640 and 900 px on every page. Cause: the footer email address (`hassanolaitan033@gmail.com`) cannot wrap in the narrow third footer column at the `md` breakpoint. This also breaks WCAG 1.4.10 reflow. | High |
| A2 | Scrollable regions (architecture diagrams, tables) are not keyboard-focusable, and axe flags `scrollable-region-focusable` on narrow screens. | High |
| A3 | Repeated link text ("Read more" on Research and Ventures, "Read the case study" on Work) lacks a distinguishing name. Lighthouse SEO flags `link-text` (SEO 91 on Research and Ventures). | Medium |
| A4 | Navigation, footer and in-page links are about 21 px tall, below the 24 px minimum target size in WCAG 2.2 (2.5.8). | Medium |
| A5 | `main` receives programmatic focus from the skip link and shows a full-width outline. | Low |
| A6 | Everything else axe checks is clean at 375 and 1280 px on ten representative pages. Heading order, landmarks, labels and reduced-motion handling are sound. The palette passes `npm run contrast`. | None |

### Performance (Lighthouse mobile, simulated slow 4G and 4x CPU, in a shared sandbox)

- The first load in a fresh browser is noisy: the home page scored 73 to 81 on cold runs and 99 on a warmed run (TBT 140 ms). Final results therefore use a warm-up run and the median of three runs.
- LCP is about 0.8 s and CLS is 0 on every page tested. These are good.
- Client JavaScript is about 174 KB gzip per page, mostly the Next.js and React runtime. Lighthouse flags partial unused JavaScript. A share of it is the `motion` library, used only for a 200 ms page fade.
- No images are loaded, so image optimisation is not applicable. Fonts are self-hosted, preloaded and use `display: swap`. Only the normal Newsreader and Inter files are preloaded.

## 3. Proposed implementation

1. **Domain.** Do not invent one. `lib/site-url.ts` will resolve the site URL from `NEXT_PUBLIC_SITE_URL`, then from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. If neither exists, canonicals stay relative, the sitemap is not emitted, JSON-LD omits `url`, and the build prints a warning. The placeholder is removed.
2. **Metadata helper.** One `pageMetadata()` function produces title, description, canonical, Open Graph and Twitter fields for every page, replacing the hand-written objects.
3. **Files.** Add `robots.ts`, `sitemap.ts` (static and data-driven routes, `/thinking` only when it has articles), `icon.svg`.
4. **Open Graph images.** One shared 1200 by 630 card generator in white, navy, slate, teal and amber, with Newsreader and Inter. Images for home (default), Work, Research, Ventures, and per-item images for case studies, research pages and venture pages.
5. **Structured data.** `Person` and `WebSite` on the home page, `Person` on About, `Article` for Thinking pieces when they exist. Only verified facts: name, description, location, email, LinkedIn and GitHub, and the areas already listed on the site.
6. **Contact page.** Email, LinkedIn and GitHub, four collaboration routes, and no form (the repository has no working submission mechanism, and none is added).
7. **Accessibility.** Fix A1 to A5.
8. **Production gating.** `/design-system` returns 404 in production builds. Thinking is `noindex` and left out of the sitemap while empty, and flips automatically when the first article is added. Basic security headers in `next.config.ts`.
9. **Performance.** Re-measure after the changes. Replace the `motion` page fade with a CSS transition only if measurement shows a real gain, and only if reduced-motion behaviour and first-load visibility are preserved.
10. **Verification.** ESLint, type-check, build with and without a site URL, route and link checks, metadata and JSON-LD checks, axe at four widths, Lighthouse median of three, screenshots viewed.

## 4. Not changing

Architecture, design system, route structure, content, factual qualifications, and the Thinking article system.
