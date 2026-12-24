import { DetailSections, OnThisPage } from "@/components/ui/DetailSections";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { ResearchItem } from "@/data/types";
import { getProject } from "@/lib/content";
import { present, textSection } from "@/lib/detail";
import { RESEARCH_STAGE } from "@/lib/research";
import { STATUS } from "@/lib/status";

/** Detail template for a research entry. Sections without verified content are not rendered. */
export function ResearchView({ item }: { item: ResearchItem }) {
  const stage = RESEARCH_STAGE[item.stage];
  const caseStudy = item.caseStudySlug ? getProject(item.caseStudySlug) : undefined;

  const resultPoints = [...(item.observations?.points ?? []), ...item.results];
  const resultsBlock = textSection("results", "Results and observations", {
    paragraphs: item.observations?.paragraphs,
    points: resultPoints,
  });

  const blocks = present([
    textSection("overview", "Overview", item.overview ?? { paragraphs: [item.summary] }),
    textSection("question", item.questionHeading ?? "Research question", item.question),
    textSection("context", "Scientific context", item.context),
    textSection("methodology", "Methodology", item.methodology),
    textSection("computational", "Computational approach", item.computational),
    textSection("contribution", "My contribution", item.contribution),
    {
      id: "status",
      title: "Current status",
      tone: "surface" as const,
      paragraphs: item.statusNote?.paragraphs,
      points: item.statusNote?.points,
      children: (
        <div className="mt-6 space-y-3">
          <StatusBadge status={item.status} />
          <p className="max-w-measure text-small text-slate-strong">
            {STATUS[item.status].meaning}
          </p>
          <p className="max-w-measure text-small text-slate-strong">
            <span className="font-medium">{stage.label}.</span> {stage.meaning}
          </p>
        </div>
      ),
    },
    resultsBlock,
    textSection("limitations", "Limitations", item.limitations),
    textSection("future", "Future directions", item.future),
    item.resources && item.resources.length > 0
      ? {
          id: "resources",
          title: "References and resources",
          children: (
            <ul className="max-w-measure space-y-2">
              {item.resources.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="text-teal-text underline hover:text-navy">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          ),
        }
      : undefined,
    {
      id: "related",
      title: "Related",
      children: (
        <ul className="space-y-3">
          {caseStudy ? (
            <li>
              <ArrowLink href={`/work/${caseStudy.slug}`}>
                Engineering case study: {caseStudy.title}
              </ArrowLink>
            </li>
          ) : null}
          <li>
            <ArrowLink href="/research">All research</ArrowLink>
          </li>
        </ul>
      ),
    },
  ]);

  return (
    <>
      <PageHeader title={item.title} intro={<p>{item.summary}</p>}>
        <dl className="mt-10 grid gap-x-10 gap-y-5 text-small sm:grid-cols-3">
          <div>
            <dt className="font-medium text-slate-strong">Status</dt>
            <dd className="mt-2">
              <StatusBadge status={item.status} />
            </dd>
          </div>
          <div>
            <dt className="font-medium text-slate-strong">Stage</dt>
            <dd className="mt-2">{stage.label}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-strong">Technical areas</dt>
            <dd className="mt-2">{item.areas.join(", ")}</dd>
          </div>
        </dl>
        <OnThisPage items={blocks.map((b) => ({ id: b.id, title: b.title }))} />
      </PageHeader>
      <DetailSections blocks={blocks} />
    </>
  );
}
