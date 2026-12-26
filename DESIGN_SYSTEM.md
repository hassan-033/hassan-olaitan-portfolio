# Design system

Status: Phase 1 (foundation). Source of truth for values: `src/styles/tokens.css`.
A live reference renders at `/design-system` (temporary, noindex).

## Principles

- Light mode only for the first release. No dark-mode toggle, no `prefers-color-scheme` styles.
- White is dominant. Navy gives structure. Teal is a restrained accent. Amber is rare. Teal and amber never compete on the same element.
- Typography, whitespace and composition carry the identity. No gradients, glass, glow, 3D objects, badge walls or dashboard styling.
- Tailwind's default colours, type sizes, radii and shadows are reset. Only tokens below exist as utilities, so off-system values cannot be used by accident.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| `white` | #FFFFFF | Dominant background |
| `navy` | #142B4A | Brand, headings, navigation, primary buttons, select section backgrounds |
| `slate` | #64748B | Supporting text, metadata, borders (text on white only) |
| `teal` | #168C83 | Markers, active states, focus ring, interactive fills |
| `amber` | #C69A50 | Rare editorial detail: a rule, a quotation mark, a highlight |

Derived roles (computed or tuned from the palette, not new brand colours):

| Token | Hex | Why it exists |
| --- | --- | --- |
| `slate-strong` | #475569 | Small text on tinted surfaces and secondary UI where `slate` is too close to the limit |
| `teal-text` | #0F766E | Teal as small text or links on white |
| `on-navy-muted` | #CBD5E1 | Secondary text on navy |
| `surface` | #F6F8FA | Faint tint for quiet section backgrounds |
| `line` | slate mixed 30% into white | Hairlines and dividers |

Distribution guide: white 70%, navy 18%, slate 8%, teal 3%, amber 1%.

### Contrast decisions (WCAG AA)

Run `npm run contrast`. It reads the hex values from `tokens.css` and checks every allowed pairing. Results at the end of Phase 1: all pass.

- Navy on white 14.25:1. White on navy 14.25:1.
- Slate on white 4.76:1. Passes AA for small text. On the tinted `surface` it drops to 4.55:1, so small text there uses `slate-strong` (7.12:1). Brand slate is unchanged.
- Teal on white 4.11:1. Fails AA for small text. Decision: teal is used only for non-text UI (markers, borders, focus ring, which need 3:1) and large text. Small teal text and links use `teal-text` (5.47:1). Brand teal is unchanged.
- Amber on white 2.58:1. Fails for text. Decision: amber is never text on white. It appears as decorative rules and a quotation border, and as text or a focus ring on navy (5.52:1).
- Slate on navy 2.99:1. Fails. Secondary text on navy uses `on-navy-muted` (9.59:1).
- Teal on navy 3.47:1. Passes for markers only, not for text.
- Focus ring: teal on white (4.11:1), amber on navy (5.52:1). Both exceed the 3:1 needed for UI components.
- Borders and dividers (`line`) are decorative. Any border that identifies an input or control in Phase 5 must reach 3:1 and will use `slate`, not `line`.

## Typography

- Headings and long-form reading: Newsreader (serif). Body, UI and metadata: Inter (sans).
- Loaded with `next/font/local`, `display: swap`, latin subset, variable weight. Only the normal Newsreader and Inter files are preloaded. Newsreader italic is used only for quotations and is not preloaded.
- Headings use weight 500 and `text-wrap: balance`. Base styles for `h1` to `h4` live in `base.css`, so components pick the element for semantics and do not restyle it.

| Token | Size | Line height | Use |
| --- | --- | --- | --- |
| `text-caption` | 13px | 1.4 | Status labels, figure notes |
| `text-small` | 14px | 1.5 | Metadata, supporting text |
| `text-body` | 17px | 1.6 | Interface text |
| `text-reading` | 19px | 1.7 | Long-form serif text |
| `text-lead` | 22px | 1.5 | Page introductions |
| `text-h4` | 20px | 1.35 | |
| `text-h3` | 24px | 1.3 | |
| `text-h2` | 28 to 40px fluid | 1.2 | |
| `text-h1` | 36 to 60px fluid | 1.1 | |
| `text-display` | 44 to 88px fluid | 1.04 | Home hero only |

Reading measure: `max-w-measure` is 68ch (target 60 to 75). Use the `Prose` component for long-form text.

## Spacing, layout, shape, motion

- Spacing: Tailwind's 4px scale, plus role tokens `--gutter` (20, 32, 48px by breakpoint) and `--section-space` (56, 80, 104px).
- Widths: `max-w-page` 72rem, `max-w-narrow` 48rem, `max-w-measure` 68ch.
- Radii: `sm` 2px, `md` 4px, `pill`. Restrained on purpose; no large rounded cards.
- Shadow: one quiet `raised` elevation, used rarely.
- Motion: durations `--duration-fast` 120ms, `--duration-base` 200ms, `--duration-slow` 400ms; easing `ease-standard`. `prefers-reduced-motion` collapses all transitions and animations globally. No content depends on animation.
- Focus: 2px outline, 3px offset, on every `:focus-visible`; amber inside `data-tone="navy"` sections.

## Primitives (Phase 1)

| Component | Purpose |
| --- | --- |
| `Container` | Page width and gutters |
| `Section` | Semantic `<section>` with `white`, `surface` or `navy` tone and consistent vertical space |
| `Prose` | Long-form reading wrapper |
| `Button` | Primary, secondary and link variants; renders button, internal Link or plain anchor |
| `StatusBadge` | Visible status label. Text carries meaning; tone and fill are secondary cues |
| `StatusKey` | Plain-language explanation of every status |
| `SkipLink` | First focusable element, jumps to `#main` |

## Layout components (Phase 2)

| Component | Purpose |
| --- | --- |
| `Header` | Name left, primary navigation right; links wrap under the name on small screens |
| `NavLinks` | Client component that marks the current page (`aria-current`, teal underline) |
| `Footer` | Name, footer navigation, email and any real profile links |
| `PageTransition` / `template.tsx` | Fade-in on client navigation only; off for reduced motion |
| `SectionSplit` | Heading in the left four columns, content in the right eight; stacked below `lg` |
| `ArrowLink` | Text link with a small arrow that nudges on hover |
| `ProjectCard` | Top navy rule, status badge, category, title, summary, technologies as plain text |
| `AudiencePathways` | Four audience routes under hairlines |

Homepage rhythm: white sections separated by hairlines (`Section rule`), one tinted `surface` section (Areas of exploration), one navy section (Where this is going). Amber appears once on the page, as a short rule in the navy section.

## Case study and diagram components (Phase 3)

| Component | Purpose |
| --- | --- |
| `PageHeader` | `h1` plus serif lead for inner pages |
| `ProjectEntry` | Work-page entry: status and stack on the left; problem, context, contribution, approach and current status as a definition list on the right |
| `CaseStudyView` | Fixed order: header with role and period, status, problem, context, contribution, architecture, decisions, implementation, evidence table, scope and limits |
| `DataTable` | Accessible table with a caption, column and row headers; scrolls inside its own container |
| `TimelineRow` | Period on the left, content on the right |
| `diagrams/kit` | `DiagramFrame`, `Node`, `Group`, `Arrow`, `Label` for SVG diagrams |

Diagram rules: white boxes with navy outlines for built parts; dashed slate outlines for anything synthetic, simulated, explored or unconfirmed; surface-tinted groups for boundaries. Shape (solid or dashed) carries the meaning, not colour. Text is 13 units in the viewBox and the frame never shrinks below `--container-diagram` (46rem); narrower screens scroll the diagram sideways.

## Phase 4 components

| Component | Purpose |
| --- | --- |
| `EntryRow` | Index entry for research and ventures: badge and title left; summary and short labelled answers right; `large` for the lead entry |
| `DetailSections` | Renders detail-page sections in order, with `rule` separators and a tinted surface for the status section |
| `OnThisPage` | In-page navigation built from the sections that exist |
| `ResearchView`, `VentureView` | Detail templates. Missing sections are omitted, never shown empty |
| `ThinkingList`, `ThinkingEmptyState`, `ArticleView` | Thinking index, empty state and reading template |

Thinking pages use the same serif reading style as `Prose` at a 68ch measure. The empty state has no sample writing and no decorative placeholder; it states scope, format and where to read in the meantime.

## Phase 5 additions

- **Open Graph card** (`src/lib/og.tsx`): 1200 by 630, white ground, navy Newsreader title, slate Inter text, one short amber rule, a small teal marker beside the name, slate hairline footer. No gradients or imagery. Colours come from `src/lib/brand.ts`, which `npm run contrast` checks against the tokens.
- **Scrollable regions**: diagrams and tables are named regions (`role="region"`, `aria-label`, `tabindex="0"`), so keyboard users can scroll them.
- **Target size**: navigation, footer and in-page links are padded to at least 24 px tall (WCAG 2.2, 2.5.8).
- **Main**: receives focus from the skip link and shows no ring; it is a target, not a control.

## Status labels

Short on cards, explained on detail pages (`meaning` in `src/lib/status.ts`).

| Label | Use |
| --- | --- |
| Completed | Finished and delivered as described |
| Tested locally | Built and tested in a development or internship setting; not a deployed production system. Added to your list so SysServe is not overstated |
| In development | Being built now |
| Prototype | Working demonstration of an idea. FleetIQ pages must also say plainly: synthetic data and simulated AI |
| Research | Exploration or ongoing study; no results claimed |
| Planned | Not started |
| Status to confirm | Placeholder only. Must be gone before launch |

## Reference principles

Examined in this session. "Checked" means I read live or published material about the site during Phase 1. "From brief" means I have not re-checked it yet and the principle comes from the brief; I will check these before they influence Phase 3 and 4 pages.

**Stripe Press (checked). Apply to: Home, About.**
Takes: it reads as a catalogue of objects, not a website; each idea is presented as something worth attention, with calm whitespace. Custom serif typography is treated as the identity. Surfaces are solid blocks of colour, no gradients.
Applied here: serif headlines at large scale, solid navy sections, no gradients, ideas shown as individual entries with room around them.
Not taken: book-commerce structure, its palette.

**Pentagram (checked). Apply to: Work, project cards, case studies.**
Takes: a visible grid as the organising structure; work framed as artefacts to be examined; project listings that can be viewed as tiles or as a list; very little interface chrome around the work.
Applied here: cards use a single top rule and text, no boxes or shadows; the same grid for every project.
Not taken: agency client lists, filtering by client type.

**Bartosz Ciechanowski (from brief). Apply to: Research, Work case studies.**
Takes: the diagram does the explaining; interactive where it clarifies. Plan: hand-built inline SVG diagrams in Phase 3 and 4.
Not taken: minimal navigation.

**Works in Progress (from brief). Apply to: Thinking.**
Takes: reading comfort: measure, leading, rhythm. Applied now as `Prose`: 68ch, 19px serif, 1.7 line height.
Not taken: news-magazine density.

**Rauno Freiberg (from brief). Apply to: micro-interactions.**
Takes: small, purposeful interaction detail. Applied now only as colour transitions on buttons. Nothing hides content behind interaction.

**Distill (from brief). Apply to: Research detail pages.**
Takes: explaining complex technical ideas with diagrams placed in the text. Not taken: academic formality.

## Phase 1 limits

- No browser is available in my build environment, so I have not looked at pages visually or tested keyboard navigation in a browser. I verified markup, generated CSS, contrast values and HTTP responses. Please review `/design-system` in your own browser at phone and desktop widths and send screenshots of anything that feels off.
