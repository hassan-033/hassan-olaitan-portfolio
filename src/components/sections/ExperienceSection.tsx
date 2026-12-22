import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { TimelineRow } from "@/components/ui/TimelineRow";
import { education, experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Section labelledBy="experience-title">
      <SectionSplit
        id="experience-title"
        title="Experience"
        intro={<p>Most recent first.</p>}
      >
        <ol className="space-y-8">
          {experience.map((entry) => (
            <TimelineRow key={entry.organisation} period={entry.period}>
              <h3 className="text-h4">{entry.role}</h3>
              <p className="text-small text-slate-strong">{entry.organisation}</p>
              <p className="mt-3">{entry.summary}</p>
              {entry.scopeNote ? (
                <p className="mt-2 text-small text-slate-strong">{entry.scopeNote}</p>
              ) : null}
            </TimelineRow>
          ))}
          {education.map((entry) => (
            <TimelineRow key={entry.institution} period={entry.period}>
              <h3 className="text-h4">{entry.programme}</h3>
              <p className="text-small text-slate-strong">{entry.institution}</p>
            </TimelineRow>
          ))}
        </ol>
        <div className="mt-10">
          <ArrowLink href="/experience">Full experience</ArrowLink>
        </div>
      </SectionSplit>
    </Section>
  );
}
