import { notFound } from "next/navigation";
import { caseStudies } from "@/data/case-studies";
import { getProject } from "@/lib/content";
import { STATUS } from "@/lib/status";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Case study page by Hassan Olaitan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return renderOgCard({
    eyebrow: "Case study",
    title: project.title,
    subtitle: `${STATUS[project.status].label}. ${project.summary}`,
  });
}
