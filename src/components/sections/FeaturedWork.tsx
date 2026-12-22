import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { caseStudyHref } from "@/lib/content";

export function FeaturedWork() {
  const featured = projects.filter((p) => p.featured);
  return (
    <Section labelledBy="work-title" rule>
      <SectionSplit
        id="work-title"
        title="Selected work"
        intro={<p>Each entry shows its real status.</p>}
      >
        <div className="space-y-10">
          {featured.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={caseStudyHref(project.slug)}
            />
          ))}
          <ArrowLink href="/work">All work</ArrowLink>
        </div>
      </SectionSplit>
    </Section>
  );
}
