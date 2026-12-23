import { ArrowLink } from "@/components/ui/ArrowLink";
import { DataTable } from "@/components/ui/DataTable";
import { DetailSections, OnThisPage } from "@/components/ui/DetailSections";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Venture } from "@/data/types";
import { getProject } from "@/lib/content";
import { present, textSection } from "@/lib/detail";
import { STATUS } from "@/lib/status";

/** Detail template for a venture. Sections without verified content are not rendered. */
export function VentureView({ venture }: { venture: Venture }) {
  const caseStudy = venture.caseStudySlug ? getProject(venture.caseStudySlug) : undefined;
  const structure = venture.structure ?? [];
  const hasNature = structure.some((s) => s.nature);

  const blocks = present([
    textSection(
      "overview",
      "Overview",
      venture.overview ?? { paragraphs: [venture.summary] },
    ),
    textSection("problem", "Problem and opportunity", venture.problem),
    textSection("users", "Intended users", venture.users),
    structure.length > 0
      ? {
          id: "structure",
          title: "Structure",
          children: hasNature ? (
            <DataTable
              caption={`${venture.title}: structure`}
              columns={["Part", "What it covers", "Nature"]}
              rows={structure.map((s) => [s.title, s.description, s.nature ?? ""])}
            />
          ) : (
            <ul className="max-w-measure space-y-3">
              {structure.map((s) => (
                <li key={s.title}>
                  <span className="font-medium">{s.title}.</span> {s.description}
                </li>
              ))}
            </ul>
          ),
        }
      : undefined,
    textSection("contribution", "My contribution", venture.contribution),
    {
      id: "stage",
      title: "Current stage",
      tone: "surface" as const,
      children: (
        <div className="space-y-3">
          <StatusBadge status={venture.status} />
          <p className="max-w-measure">{STATUS[venture.status].meaning}</p>
          <p className="max-w-measure">{venture.statusDetail}</p>
          <p className="max-w-measure font-medium">{venture.scopeNote}</p>
        </div>
      ),
    },
    textSection("exists", "What currently exists", venture.exists),
    textSection("remaining", "What remains to be developed", venture.remaining),
    textSection("future", "Future direction", venture.future),
    {
      id: "related",
      title: "Related",
      children: (
        <ul className="space-y-3">
          {caseStudy ? (
            <li>
              <ArrowLink href={`/work/${caseStudy.slug}`}>
                Engineering case study
              </ArrowLink>
            </li>
          ) : null}
          <li>
            <ArrowLink href="/ventures">All ventures</ArrowLink>
          </li>
        </ul>
      ),
    },
  ]);

  return (
    <>
      <PageHeader title={venture.title} intro={<p>{venture.summary}</p>}>
        <dl className="mt-10 grid gap-x-10 gap-y-5 text-small sm:grid-cols-3">
          <div>
            <dt className="font-medium text-slate-strong">Stage</dt>
            <dd className="mt-2">
              <StatusBadge status={venture.status} />
            </dd>
          </div>
          <div>
            <dt className="font-medium text-slate-strong">Category</dt>
            <dd className="mt-2">{venture.category}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-strong">My role</dt>
            <dd className="mt-2">{venture.role}</dd>
          </div>
        </dl>
        <OnThisPage items={blocks.map((b) => ({ id: b.id, title: b.title }))} />
      </PageHeader>
      <DetailSections blocks={blocks} />
    </>
  );
}
