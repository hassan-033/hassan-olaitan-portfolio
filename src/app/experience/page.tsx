import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { TimelineRow } from "@/components/ui/TimelineRow";
import { education, experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { caseStudyHref } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description:
    "Professional experience of Hassan Olaitan: AI engineering internship at SysServe, Learning Hub Africa, freelance web development, and education at AFIT.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Experience"
        intro={
          <p>
            Most recent first. Where work was developed and tested but not deployed, the
            entry says so.
          </p>
        }
      />
      <Section labelledBy="roles-title" rule>
        <SectionSplit id="roles-title" title="Roles">
          <ol className="space-y-10">
            {experience.map((entry) => {
              const href = entry.projectSlug
                ? caseStudyHref(entry.projectSlug)
                : undefined;
              return (
                <TimelineRow key={entry.organisation} period={entry.period}>
                  <h3>{entry.role}</h3>
                  <p className="text-small text-slate-strong">{entry.organisation}</p>
                  <p className="mt-4 max-w-measure">{entry.summary}</p>
                  {entry.points.length > 0 ? (
                    <ul className="mt-4 max-w-measure list-disc space-y-2 pl-5">
                      {entry.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  ) : null}
                  {entry.scopeNote ? (
                    <p className="mt-4 max-w-measure text-small text-slate-strong">
                      {entry.scopeNote}
                    </p>
                  ) : null}
                  {href ? (
                    <div className="mt-4">
                      <ArrowLink href={href}>Read the case study</ArrowLink>
                    </div>
                  ) : null}
                </TimelineRow>
              );
            })}
          </ol>
        </SectionSplit>
      </Section>
      <Section labelledBy="education-title" rule>
        <SectionSplit id="education-title" title="Education">
          <ol>
            {education.map((e) => (
              <TimelineRow key={e.institution} period={e.period}>
                <h3>{e.programme}</h3>
                <p className="text-small text-slate-strong">{e.institution}</p>
                <p className="mt-4 max-w-measure">{e.focus}</p>
              </TimelineRow>
            ))}
          </ol>
        </SectionSplit>
      </Section>
      <Section tone="surface" labelledBy="skills-title">
        <SectionSplit id="skills-title" title="Technical skills">
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} className="border-t border-line pt-4">
                <dt className="font-medium">{g.group}</dt>
                <dd className="mt-1 text-small text-slate-strong">
                  {g.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </SectionSplit>
      </Section>
    </>
  );
}
