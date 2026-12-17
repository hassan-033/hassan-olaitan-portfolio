import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { thinking } from "@/data/thinking";

export function ThinkingSection() {
  return (
    <Section labelledBy="thinking-title" rule>
      <SectionSplit id="thinking-title" title="Thinking">
        {thinking.length === 0 ? (
          <div>
            <p className="max-w-measure font-serif text-lead">
              Essays and notes are in preparation. Nothing is published yet.
            </p>
            <div className="mt-6">
              <ArrowLink href="/thinking">About this section</ArrowLink>
            </div>
          </div>
        ) : (
          <ul className="space-y-8">
            {thinking.map((piece) => (
              <li key={piece.slug} className="border-t border-line pt-5">
                <p className="text-small text-slate-strong">{piece.date}</p>
                <h3 className="mt-1">{piece.title}</h3>
                <p className="mt-2 max-w-measure">{piece.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </SectionSplit>
    </Section>
  );
}
