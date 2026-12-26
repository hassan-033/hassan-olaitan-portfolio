import Link from "next/link";
import type { Project } from "@/data/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ArrowLink } from "@/components/ui/ArrowLink";

interface ProjectEntryProps {
  project: Project;
  /** Case study route, when one exists. */
  href?: string;
}

const FIELDS = [
  { key: "problem", label: "Problem" },
  { key: "context", label: "Context" },
  { key: "contribution", label: "My contribution" },
  { key: "approach", label: "Technical approach" },
] as const;

/** Work-page entry: identity and status on the left, the project in four short answers on the right. */
export function ProjectEntry({ project, href }: ProjectEntryProps) {
  return (
    <article className="grid gap-6 border-t border-navy pt-6 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <StatusBadge status={project.status} />
        <p className="mt-3 text-small text-slate-strong">{project.category}</p>
        <h2 className="mt-2 text-h3">
          {href ? (
            <Link href={href} className="underline-offset-4 hover:underline">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h2>
        {project.technologies.length > 0 ? (
          <p className="mt-3 text-small text-slate-strong">
            {project.technologies.join(", ")}
          </p>
        ) : null}
      </div>
      <div className="lg:col-span-8">
        <dl className="space-y-4">
          {FIELDS.map((f) => (
            <div key={f.key} className="grid gap-1 md:grid-cols-4 md:gap-6">
              <dt className="text-small font-medium text-slate-strong">{f.label}</dt>
              <dd className="md:col-span-3">{project[f.key]}</dd>
            </div>
          ))}
          <div className="grid gap-1 md:grid-cols-4 md:gap-6">
            <dt className="text-small font-medium text-slate-strong">Current status</dt>
            <dd className="md:col-span-3">
              {project.statusDetail ?? project.scopeNote}
              {project.statusDetail ? (
                <span className="mt-1 block text-small text-slate-strong">
                  {project.scopeNote}
                </span>
              ) : null}
            </dd>
          </div>
        </dl>
        {href ? (
          <div className="mt-6">
            <ArrowLink href={href}>
              Read the case study
              <span className="sr-only">: {project.title}</span>
            </ArrowLink>
          </div>
        ) : (
          <p className="mt-6 text-small text-slate-strong">No case study yet.</p>
        )}
      </div>
    </article>
  );
}
