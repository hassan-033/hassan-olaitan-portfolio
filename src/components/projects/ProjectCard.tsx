import Link from "next/link";
import type { Project } from "@/data/types";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface ProjectCardProps {
  project: Project;
  /** Link to the detail page. Omitted until detail routes exist (Phase 3). */
  href?: string;
}

/** Project entry: a top rule and text, no box or shadow. Status is always visible. */
export function ProjectCard({ project, href }: ProjectCardProps) {
  return (
    <article className="border-t border-navy pt-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <StatusBadge status={project.status} />
        <p className="text-small text-slate-strong">{project.category}</p>
      </div>
      <h3 className="mt-4">
        {href ? (
          <Link href={href} className="underline-offset-4 hover:underline">
            {project.title}
          </Link>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-3 max-w-measure">{project.summary}</p>
      {project.technologies.length > 0 ? (
        <p className="mt-3 text-small text-slate-strong">
          {project.technologies.join(", ")}
        </p>
      ) : null}
    </article>
  );
}
