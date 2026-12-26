import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatusKey } from "@/components/ui/StatusKey";
import { projects } from "@/data/projects";
import { STATUS } from "@/lib/status";

// Internal reference for the design system. It returns 404 in production builds.
export const metadata: Metadata = {
  title: "Design system reference",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: "white", cls: "bg-white", role: "Dominant background" },
  { name: "navy", cls: "bg-navy", role: "Brand, headings, navigation, primary buttons" },
  { name: "slate", cls: "bg-slate", role: "Supporting text, metadata, borders" },
  { name: "teal", cls: "bg-teal", role: "Active states, markers, focus" },
  { name: "amber", cls: "bg-amber", role: "Rare editorial detail" },
  { name: "surface", cls: "bg-surface", role: "Quiet section tint (derived)" },
] as const;

const TYPE_SCALE = [
  { name: "display", cls: "font-serif text-display", sample: "Think beyond" },
  { name: "h1", cls: "font-serif text-h1", sample: "Build what matters" },
  { name: "h2", cls: "font-serif text-h2", sample: "Lead with purpose" },
  { name: "h3", cls: "font-serif text-h3", sample: "Selected work" },
  { name: "h4", cls: "font-serif text-h4", sample: "Areas of exploration" },
  {
    name: "lead",
    cls: "font-serif text-lead",
    sample: "A lead paragraph introduces a page in a larger serif.",
  },
  {
    name: "reading",
    cls: "font-serif text-reading",
    sample: "Long-form text is set in Newsreader at a comfortable measure.",
  },
  {
    name: "body",
    cls: "font-sans text-body",
    sample: "Interface text and metadata are set in Inter.",
  },
  {
    name: "small",
    cls: "font-sans text-small",
    sample: "Small text for supporting detail and metadata.",
  },
  {
    name: "caption",
    cls: "font-sans text-caption",
    sample: "Caption text for status labels and figure notes.",
  },
] as const;

export default function DesignSystemPage() {
  // Internal review page: available in development, not in production builds.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <Section labelledBy="ds-title">
        <h1 id="ds-title">Design system reference</h1>
        <p className="mt-4 max-w-measure font-serif text-lead text-slate-strong">
          Phase 1 review page. It renders the tokens and primitives that every later page
          uses.
        </p>
      </Section>

      <Section tone="surface" labelledBy="ds-colour">
        <h2 id="ds-colour">Colour</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SWATCHES.map((s) => (
            <li key={s.name}>
              <div
                className={`h-20 rounded-md border border-line ${s.cls}`}
                aria-hidden="true"
              />
              <p className="mt-3 text-body font-medium">--color-{s.name}</p>
              <p className="text-small text-slate-strong">{s.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="ds-type">
        <h2 id="ds-type">Type scale</h2>
        <ul className="mt-8 divide-y divide-line">
          {TYPE_SCALE.map((t) => (
            <li key={t.name} className="grid gap-2 py-5 md:grid-cols-[8rem_1fr] md:gap-8">
              <p className="text-small text-slate-strong">{t.name}</p>
              <p className={t.cls}>{t.sample}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="ds-status">
        <h2 id="ds-status">Status labels</h2>
        <p className="mt-4 max-w-measure text-slate-strong">
          Short on cards, explained on detail pages. The label text always carries the
          meaning.
        </p>
        <div className="mt-8">
          <StatusKey />
        </div>
        <p className="mt-8 max-w-measure text-small text-slate-strong">
          &ldquo;{STATUS.unconfirmed.label}&rdquo; is a placeholder state for data Hassan
          has not confirmed. It must not remain on any entry at launch.
        </p>
      </Section>

      <Section labelledBy="ds-buttons">
        <h2 id="ds-buttons">Buttons and links</h2>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/design-system">Primary</Button>
          <Button href="/design-system" variant="secondary">
            Secondary
          </Button>
          <Button href="/design-system" variant="link">
            Text link
          </Button>
        </div>
      </Section>

      <Section tone="navy" labelledBy="ds-navy">
        <h2 id="ds-navy" className="text-white">
          Navy section
        </h2>
        <p className="mt-4 max-w-measure text-on-navy-muted">
          Select sections use navy. Text is white or on-navy-muted; amber is reserved for
          a rare rule or highlight.
        </p>
        <div className="mt-6 h-px w-16 bg-amber" aria-hidden="true" />
        <div className="mt-8">
          <a href="#ds-navy" className="text-white underline">
            A link on navy shows an amber focus ring
          </a>
        </div>
      </Section>

      <Section labelledBy="ds-cards">
        <h2 id="ds-cards">Project card preview</h2>
        <p className="mt-4 max-w-measure text-slate-strong">
          Seeded from the typed data in <code>src/data/projects.ts</code>. The real card
          component arrives in Phase 3.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug} className="border-t border-navy pt-5">
              <StatusBadge status={p.status} />
              <h3 className="mt-4">{p.title}</h3>
              <p className="mt-1 text-small text-slate-strong">{p.category}</p>
              <p className="mt-3">{p.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="ds-prose">
        <h2 id="ds-prose">Long-form reading</h2>
        <Prose className="mt-8">
          <p>
            Reading text uses Newsreader at a measure of about 68 characters, with
            generous leading. This is the setting for the Thinking pages and case studies.
          </p>
          <h3>A subheading</h3>
          <p>
            Links look like <a href="#ds-prose">this</a>. Lists and quotations follow the
            same rhythm.
          </p>
          <blockquote>
            <p>A quotation uses italics and a single amber rule.</p>
          </blockquote>
        </Prose>
      </Section>

      <Container className="py-12">
        <Button href="/" variant="link">
          Back to home
        </Button>
      </Container>
    </>
  );
}
