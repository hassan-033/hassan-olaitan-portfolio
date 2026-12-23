import { ArrowLink } from "@/components/ui/ArrowLink";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import type { ArticleBlock, ThinkingPiece } from "@/data/types";
import { topicLabel } from "@/data/thinking-topics";
import { formatDate } from "@/lib/format";
import { readingMinutes } from "@/lib/thinking";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "heading":
      return <h2>{block.text}</h2>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
          {block.cite ? (
            <footer className="mt-2 font-sans text-small not-italic">{block.cite}</footer>
          ) : null}
        </blockquote>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </Tag>
      );
    }
  }
}

/** Reading-optimised article template. Used by /thinking/[slug] once pieces exist. */
export function ArticleView({ piece }: { piece: ThinkingPiece }) {
  return (
    <>
      <Section labelledBy="page-title" width="narrow">
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-small text-slate-strong">
          <span>{topicLabel(piece.topic)}</span>
          <time dateTime={piece.date}>{formatDate(piece.date)}</time>
          <span>{readingMinutes(piece)} min read</span>
        </p>
        <h1 id="page-title" className="mt-4">
          {piece.title}
        </h1>
        <p className="mt-6 max-w-measure font-serif text-lead text-slate-strong">
          {piece.summary}
        </p>
      </Section>
      <Section width="narrow" rule labelledBy="page-title">
        <Prose>
          {piece.body.map((block, i) => (
            <Block key={`${i}-${block.type}`} block={block} />
          ))}
        </Prose>
      </Section>
      <Section width="narrow" rule labelledBy="more-title">
        <h2 id="more-title" className="sr-only">
          More
        </h2>
        {piece.related && piece.related.length > 0 ? (
          <ul className="mb-8 space-y-2">
            {piece.related.map((r) => (
              <li key={r.href}>
                <a href={r.href} className="text-teal-text underline hover:text-navy">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <ArrowLink href="/thinking">All writing</ArrowLink>
      </Section>
    </>
  );
}
