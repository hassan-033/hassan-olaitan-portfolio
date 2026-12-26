import type { ReactNode } from "react";
import { Prose } from "./Prose";
import { Section } from "./Section";
import { SectionSplit } from "./SectionSplit";

export interface DetailBlockData {
  id: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
  /** Custom content shown after any paragraphs and points. */
  children?: ReactNode;
  tone?: "white" | "surface";
}

/** Renders detail-page sections in order. Callers pass only sections that have content. */
export function DetailSections({ blocks }: { blocks: DetailBlockData[] }) {
  return (
    <>
      {blocks.map((block) => (
        <Section
          key={block.id}
          labelledBy={block.id}
          tone={block.tone}
          rule={block.tone !== "surface"}
        >
          <SectionSplit id={block.id} title={block.title}>
            {block.paragraphs && block.paragraphs.length > 0 ? (
              <Prose>
                {block.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Prose>
            ) : null}
            {block.points && block.points.length > 0 ? (
              <ul
                className={`max-w-measure list-disc space-y-3 pl-5 ${block.paragraphs?.length ? "mt-5" : ""}`}
              >
                {block.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : null}
            {block.children}
          </SectionSplit>
        </Section>
      ))}
    </>
  );
}

/** In-page navigation for long pages. */
export function OnThisPage({ items }: { items: Array<{ id: string; title: string }> }) {
  return (
    <nav aria-label="On this page" className="mt-10">
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small">
        {items.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className="inline-block py-1 text-teal-text underline hover:text-navy"
            >
              {t.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
