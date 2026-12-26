import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/projects/CaseStudyView";
import { caseStudies } from "@/data/case-studies";
import { getCaseStudy, getProject } from "@/lib/content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title}: case study`,
    description: project.summary,
    path: `/work/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);
  if (!project || !study) notFound();

  const others = caseStudies
    .filter((c) => c.slug !== slug)
    .flatMap((c) => {
      const p = getProject(c.slug);
      return p ? [{ slug: c.slug, title: p.title }] : [];
    });

  return <CaseStudyView project={project} study={study} others={others} />;
}
