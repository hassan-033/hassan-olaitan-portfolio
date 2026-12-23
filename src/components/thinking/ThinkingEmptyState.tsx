import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { thinkingTopics } from "@/data/thinking-topics";

const METADATA = [
  "Title and summary",
  "Date of publication",
  "Topic",
  "Reading time",
  "Related links",
];

/** Shown while nothing is published. States scope and format; contains no sample writing. */
export function ThinkingEmptyState() {
  return (
    <>
      <Section labelledBy="topics-title" rule>
        <SectionSplit
          id="topics-title"
          title="What will be published here"
          intro={<p>Writing is in preparation. Nothing is published yet.</p>}
        >
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {thinkingTopics.map((t) => (
              <li key={t.key} className="border-t border-line pt-5">
                <h3 className="text-h4">{t.label}</h3>
                <p className="mt-3 text-slate-strong">{t.scope}</p>
              </li>
            ))}
          </ul>
        </SectionSplit>
      </Section>

      <Section tone="surface" labelledBy="format-title">
        <SectionSplit
          id="format-title"
          title="How each piece will appear"
          intro={<p>Set for comfortable reading on a phone as well as a desktop.</p>}
        >
          <p className="max-w-measure">Every piece will carry:</p>
          <ul className="mt-4 max-w-measure list-disc space-y-2 pl-5">
            {METADATA.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </SectionSplit>
      </Section>

      <Section labelledBy="meanwhile-title">
        <SectionSplit id="meanwhile-title" title="In the meantime">
          <p className="max-w-measure font-serif text-lead">
            Until the first piece is published, the clearest account of how I work is in
            the case studies and the research pages. Please come back as writing is added.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <ArrowLink href="/work">Work</ArrowLink>
            </li>
            <li>
              <ArrowLink href="/research">Research</ArrowLink>
            </li>
            <li>
              <ArrowLink href="/about">About</ArrowLink>
            </li>
          </ul>
        </SectionSplit>
      </Section>
    </>
  );
}
