import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ProjectEntry } from "@/components/projects/ProjectEntry";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { StatusKey } from "@/components/ui/StatusKey";
import { projects } from "@/data/projects";
import { caseStudyHref } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Technical projects and professional work by Hassan Olaitan: AI engineering, fleet intelligence, education technology and research. Each project shows its real status.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Work"
        intro={
          <p>
            Projects and professional work, each answered the same way: the problem, the
            context, what I contributed, how it works and where it stands today.
          </p>
        }
      />
      <Section labelledBy="projects-title" rule>
        <h2 id="projects-title" className="sr-only">
          Projects
        </h2>
        <div className="space-y-16">
          {projects.map((project) => (
            <ProjectEntry
              key={project.slug}
              project={project}
              href={caseStudyHref(project.slug)}
            />
          ))}
        </div>
      </Section>
      <Section tone="surface" labelledBy="status-key-title">
        <SectionSplit
          id="status-key-title"
          title="What the status labels mean"
          intro={<p>The same labels are used across the site.</p>}
        >
          <StatusKey />
        </SectionSplit>
      </Section>
    </>
  );
}
