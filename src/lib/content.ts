import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/projects";
import type { CaseStudy, Project } from "@/data/types";

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

/** Route to a project's case study, or undefined if it has none. */
export function caseStudyHref(slug: string): string | undefined {
  return getCaseStudy(slug) ? `/work/${slug}` : undefined;
}
