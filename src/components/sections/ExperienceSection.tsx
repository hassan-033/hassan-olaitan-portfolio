import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { ArrowLink } from "@/components/ui/ArrowLink";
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
            <li
              key={entry.organisation}
              className="grid gap-2 border-t border-line pt-5 md:grid-cols-4 md:gap-6"
            >
              <p className="text-small text-slate-strong">{entry.period}</p>
              <div className="md:col-span-3">
                <h3 className="text-h4">{entry.role}</h3>
                <p className="text-small text-slate-strong">{entry.organisation}</p>
                <p className="mt-3">{entry.summary}</p>
                {entry.scopeNote ? (
                  <p className="mt-2 text-small text-slate-strong">{entry.scopeNote}</p>
                ) : null}
              </div>
            </li>
          ))}
          {education.map((entry) => (
            <li
              key={entry.institution}
              className="grid gap-2 border-t border-line pt-5 md:grid-cols-4 md:gap-6"
            >
              <p className="text-small text-slate-strong">{entry.period}</p>
              <div className="md:col-span-3">
                <h3 className="text-h4">{entry.programme}</h3>
                <p className="text-small text-slate-strong">{entry.institution}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ArrowLink href="/about">Full background</ArrowLink>
        </div>
      </SectionSplit>
    </Section>
  );
}
