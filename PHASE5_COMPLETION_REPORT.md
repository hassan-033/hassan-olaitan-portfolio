# Phase 5 completion report

Scope: SEO, metadata, Open Graph images, structured data, the Contact page, accessibility, performance and launch readiness. Audit: see `PHASE5_AUDIT.md`. Phase 5 changes are content-neutral: every Phase 1 to 4 page has the same visible text and the same title and description as before, apart from the additions listed under "Existing files changed".

## 1. Work completed

### Technical SEO
- **One metadata helper** (`src/lib/metadata.ts`) builds title, description, canonical, Open Graph and Twitter fields for every page. All 12 page types use it, so titles, canonicals and social tags cannot drift. Result: 17 indexable URLs with 17 unique titles and 17 unique descriptions, each with a canonical, `og:title`, `og:description`, `og:url`, `og:image` (with width, height and alt), `twitter:card=summary_large_image` and `twitter:image`.
- **Production domain.** None is verified: the repository has no deployment configuration, and the placeholder `example.com` was wrong. `src/lib/site-url.ts` reads `NEXT_PUBLIC_SITE_URL`, then Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. With neither, canonicals stay relative, the sitemap is empty, JSON-LD omits URLs, and `npm run build` prints a warning. No domain was invented. See the launch checklist below.
- **`robots.txt`** (`src/app/robots.ts`): allows all, disallows `/design-system`, and lists the sitemap when a URL is configured.
- **XML sitemap** (`src/app/sitemap.ts`): 16 URLs today (7 sections, 4 case studies, 3 research pages, 2 venture pages), generated from the data files so new entries appear automatically. `/thinking` and articles are added only once an article exists. Tested with a temporary fixture.
- **Indexing directives.** `/thinking` is `noindex, follow` while it is only an empty state, and flips to indexable automatically when the first piece is published. `/design-system` now returns 404 in production builds.
- **Favicon** (`src/app/icon.svg`) in the brand colours. **Security headers** (`nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`) in `next.config.ts`.

### Open Graph images
- One generator, `src/lib/og.tsx`: 1200 by 630 PNG, white ground, navy Newsreader title, Inter supporting text, one short amber rule, a small teal marker beside the name, and a slate hairline footer. No gradients, imagery or decoration.
- 17 images, one per indexable page: home, About, Work, Experience, Research, Ventures, Thinking, Contact, plus per-item images for the 4 case studies, 3 research pages and 2 venture pages. Articles get their own image automatically.
- Static font files (Newsreader 500, Inter 400 and 600, SIL OFL, licences included) live in `src/assets/og`. Every image exports `alt`, `size` and `contentType`. `brand.ts` holds the colours the images need, and `npm run contrast` now fails if they drift from the CSS tokens.
- Checked: every image returns 200 as `image/png` at 1200 by 630. I viewed the home image and a long-title image, and both render cleanly.

### Structured data
- Home: `Person` and `WebSite` in one graph. About: `Person`. Articles: `Article` (tested with a fixture).
- Only facts already visible on the site: name, description, location (Kaduna, Nigeria), email, LinkedIn and GitHub, and six areas of work. No employers, credentials, awards, publications or affiliations. `url` and `@id` appear only when a site URL is configured.
- Validation: each block parses as JSON, uses schema.org types, and matches visible content. Google's Rich Results Test could not be run from this environment.

### Contact page
Replaced the placeholder: an invitation, email, LinkedIn and GitHub, location, four collaboration routes (recruiters and engineering managers, founders and clients, researchers and collaborators, partners) and a short note on how to start. There is no form, because the repository has no working submission mechanism and none was added. Copy for the researcher route refers to the final-year proposal, not to completed ionospheric work.

### Accessibility
| Issue found in the audit | Fix |
| --- | --- |
| Horizontal page scroll between about 640 and 900 px on every page (footer email could not wrap; WCAG 1.4.10) | Footer columns rebalanced; email can wrap |
| Further overflow on the FleetIQ venture page (grid column could not shrink around a table) | `min-w-0` on the split-layout columns |
| Scrollable diagrams and tables not keyboard-reachable (axe `scrollable-region-focusable`) | They are named regions with `tabindex=0` |
| Evidence and structure tables hid their key column behind horizontal scroll on phones | Tables now fit narrow screens and wrap |
| Repeated link text ("Read more", "Read the case study"), flagged by Lighthouse SEO | Each link now has a hidden title suffix |
| Navigation, footer and in-page links about 21 px tall (WCAG 2.2 target size) | Padded to at least 24 px |
| Skip link left a large outline on `main` | `main` is a target only; no ring |

Also confirmed: focus rings are visible on every stop in a keyboard test; the skip link moves focus to `main`; `prefers-reduced-motion` disables the page fade; content is readable with JavaScript disabled; the palette passes WCAG AA (`npm run contrast`, 21 checks).

### Performance
- Measured, not guessed: the `motion` library cost about 33 KB gzip, 16% of all client JavaScript, for a 200 ms page fade. It was replaced with the browser's Web Animations API and removed from `package.json`. Behaviour is unchanged and was tested: no animation on first load, one fade on client navigation, none under reduced motion, and content is visible without JavaScript. Total client JavaScript fell from 210 KB to 178 KB gzip.
- No images are loaded on any page, fonts are self-hosted, preloaded and `display: swap`, and layout shift is 0 everywhere. No other performance change was made.

## 2. Lighthouse results

**Conditions.** Lighthouse 13.9.1 (npm release installed in this environment), axe-core 4.14.1, headless Chromium 158 on Linux, production build served locally over HTTP with `NEXT_PUBLIC_SITE_URL` set to the local address so canonicals matched the tested origin. Mobile uses Lighthouse's default simulated slow 4G and 4x CPU slowdown; desktop uses its desktop preset. Each page had one discarded warm-up run, then the median of 3 runs on mobile (range shown) and 1 run on desktop. The sandbox shares CPU, so small variations are noise, and the first load after launching a fresh browser scored 73 to 81 on the home page before the warm-up policy was adopted. These are lab results on a local server with no CDN or network latency, not field data.

### Mobile
| Page | Performance (range) | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | 99 (96–100) | 100 | 100 | 100 | 0.83 s | 0.83 s | 135 ms | 0 |
| /about | 99 (98–100) | 100 | 100 | 100 | 0.83 s | 0.83 s | 106 ms | 0 |
| /work | 99 (94–100) | 100 | 100 | 100 | 0.83 s | 0.83 s | 108 ms | 0 |
| /research | 100 (99–100) | 100 | 100 | 100 | 0.82 s | 0.82 s | 66 ms | 0 |
| /ventures | 99 (96–100) | 100 | 100 | 100 | 0.81 s | 0.81 s | 125 ms | 0 |
| /thinking | 99 (98–99) | 100 | 100 | 66 | 0.81 s | 0.81 s | 132 ms | 0 |
| /experience | 100 (100–100) | 100 | 100 | 100 | 0.81 s | 0.81 s | 77 ms | 0 |
| /contact | 99 (97–99) | 100 | 100 | 100 | 0.82 s | 0.82 s | 111 ms | 0 |
| /work/fleet-intelligence-bridge | 99 (98–100) | 100 | 100 | 100 | 0.98 s | 0.98 s | 149 ms | 0 |
| /research/computational-space-physics | 99 (99–99) | 100 | 100 | 100 | 0.81 s | 0.81 s | 133 ms | 0 |
| /ventures/fleetiq | 99 (97–99) | 100 | 100 | 100 | 0.82 s | 0.82 s | 132 ms | 0 |

### Desktop
| Page | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | 100 | 100 | 100 | 100 | 0.22 s | 3 ms | 0 |
| /about | 100 | 100 | 100 | 100 | 0.23 s | 0 ms | 0 |
| /work | 100 | 100 | 100 | 100 | 0.22 s | 0 ms | 0 |
| /experience | 100 | 100 | 100 | 100 | 0.21 s | 0 ms | 0 |
| /research | 100 | 100 | 100 | 100 | 0.22 s | 0 ms | 0 |
| /ventures | 100 | 100 | 100 | 100 | 0.22 s | 1 ms | 0 |
| /thinking | 100 | 100 | 100 | 66 | 0.22 s | 0 ms | 0 |
| /contact | 100 | 100 | 100 | 100 | 0.22 s | 0 ms | 0 |

- **/thinking SEO 66** is expected: Lighthouse reports the deliberate `noindex` as "page is blocked from indexing". It becomes 100 when the first article is published.
- **Interaction to Next Paint** cannot be measured in a lab run. Total Blocking Time (66 to 149 ms on mobile, 0 to 3 ms on desktop) is the proxy.
- **Still flagged, not actionable in site code:** "unused JavaScript" (about 30 KB) and "legacy JavaScript" (about 14 KB) both point at the React and Next.js runtime chunk. "Render-blocking" is one 6 KB stylesheet (about 155 ms on the simulated slow connection). I did not enable experimental CSS inlining for this.

## 3. Verification

| Check | Result |
| --- | --- |
| ESLint, TypeScript, production build | Pass, with and without a site URL |
| Routes | 17 routes return 200; invalid slugs return 404; `/design-system` 404 in production |
| Internal links | 18 targets across all pages, 0 broken |
| Duplicate ids, unresolved `aria-labelledby`, broken in-page anchors, skipped heading levels, one `h1` per page | None |
| Metadata | Unique titles and descriptions; canonical, `og:url`, `og:image`, Twitter card present on all 17 |
| Structured data | Valid JSON, correct types, matches visible content |
| axe-core 4.x (WCAG 2.0 to 2.2 A and AA plus best practices) | 0 violations on 17 pages at 375 and 1280 px |
| Horizontal overflow at 320, 375, 768 and 1280 px | None on all 17 pages |
| Phase 1 to 4 regression | Visible text and title and description identical to the previous build on all 16 existing pages, except the hidden link-name suffixes |
| External links | GitHub profile returns 200. The LinkedIn profile, the three DOIs, IGS and NASA OMNIWeb could not be reached from this network-restricted environment and are unverified |
| Browser testing | Headless Chromium only. I viewed screenshots of the Contact page, a venture page, the structure table at phone width and two Open Graph images. Other pages were checked by script, not by eye |

## 4. Files and components

**New:** `PHASE5_AUDIT.md`, `PHASE5_COMPLETION_REPORT.md`, `.env.example`, `src/lib/{site-url,metadata,brand,og,structured-data}.ts(x)`, `src/components/seo/JsonLd.tsx`, `src/data/contact.ts`, `src/app/{robots,sitemap}.ts`, `src/app/icon.svg`, 12 `opengraph-image.tsx` files, `src/assets/og/` (3 font files and 2 licences).

**Existing files changed:** every page's metadata (now via the helper); `layout.tsx` (metadata base); `site.ts` (placeholder URL removed); `next.config.ts` (headers, URL warning); home, About and article pages (JSON-LD); `/contact` (rebuilt); `/design-system` (404 in production); `Footer`, `NavLinks`, `SectionSplit`, `DataTable`, `DetailSections`, `CaseStudyView`, `EntryRow`, `ProjectEntry` and diagram frame (accessibility); `PageTransition` (no library); `base.css` (main focus); `scripts/check-contrast.mjs`; `package.json` (`motion` removed). `PlaceholderPage` was deleted because nothing uses it.

## 5. Remaining limitations and unresolved items

1. **No production domain is confirmed.** Set `NEXT_PUBLIC_SITE_URL`, or deploy on Vercel with a production domain, before launch. Without it: empty sitemap, relative canonicals, and Next.js falls back to a localhost address for the absolute Open Graph image URLs.
2. **External links not verified** from this environment, except GitHub: LinkedIn and the five research references. Please click them once.
3. **Not tested:** real screen readers, Safari and Firefox, physical devices, and Google's Rich Results Test. Lab Lighthouse only.
4. **The accessible-name suffixes and scroll-region tab stops** add one keyboard stop per diagram or table even on wide screens where nothing scrolls.
5. **Open Graph previews** are cached by social networks, so a changed card may need a re-scrape after launch.
6. **Content still awaiting you** is unchanged from `docs/CONTENT_VERIFICATION.md`: SysServe deployment wording, supervisor naming, LRP on the trained model, and the other open items.
7. **Thinking** stays noindex and out of the sitemap until an article exists.

## 6. Launch checklist
1. Confirm the domain; set `NEXT_PUBLIC_SITE_URL` (or rely on Vercel's production URL) and rebuild.
2. Confirm the build log no longer prints the `[site]` warning.
3. Open `/robots.txt` and `/sitemap.xml` on the live site and submit the sitemap to Google Search Console.
4. Click LinkedIn, GitHub and each research reference.
5. Paste the home and one case-study URL into a social-card preview tool.
6. Run the Rich Results Test on the home page.
7. Review `docs/CONTENT_VERIFICATION.md` open items.
