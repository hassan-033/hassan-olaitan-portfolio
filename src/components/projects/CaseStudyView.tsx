import { CaseStudyDiagram } from "@/components/diagrams";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { DataTable } from "@/components/ui/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CaseStudy, Project } from "@/data/types";
import { STATUS } from "@/lib/status";

interface Props {
  project: Project;
  study: CaseStudy;
  /** Other case studies, for the closing navigation. */
  others: Array<{ slug: string; title: string }>;
}

const TOC = [
  { id: "problem", label: "Problem" },
  { id: "context", label: "Context" },
  { id: "contribution", label: "Contribution" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions" },
  { id: "implementation", label: "Implementation" },
  { id: "evidence", label: "Evidence" },
  { id: "limits", label: "Scope and limits" },
];

function Paragraphs({ items }: { items: string[] }) {
  return (
    <Prose>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </Prose>
  );
}

export function CaseStudyView({ project, study, others }: Props) {
  const status = STATUS[project.status];
  return (
    <>
      <PageHeader title={project.title} intro={<p>{project.summary}</p>}>
        <dl className="mt-10 grid gap-x-10 gap-y-4 text-small sm:grid-cols-3">
          <div>
            <dt className="font-medium text-slate-strong">Role</dt>
            <dd className="mt-1">{study.role}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-strong">Period</dt>
            <dd className="mt-1">{study.period}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-strong">Category</dt>
            <dd className="mt-1">{project.category}</dd>
          </div>
        </dl>
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small">
            {TOC.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="inline-block py-1 text-teal-text underline hover:text-navy"
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Section tone="surface" labelledBy="status-title">
        <SectionSplit id="status-title" title="Status">
          <StatusBadge status={project.status} />
          <p className="mt-4 max-w-measure">{status.meaning}</p>
          {project.statusDetail ? (
            <p className="mt-3 max-w-measure">{project.statusDetail}</p>
          ) : null}
          <p className="mt-3 max-w-measure font-medium">{project.scopeNote}</p>
        </SectionSplit>
      </Section>

      <Section labelledBy="problem">
        <SectionSplit id="problem" title="Problem">
          <Paragraphs items={study.problem} />
        </SectionSplit>
      </Section>

      <Section labelledBy="context" rule>
        <SectionSplit id="context" title="Context">
          <Paragraphs items={study.context} />
        </SectionSplit>
      </Section>

      <Section labelledBy="contribution" rule>
        <SectionSplit id="contribution" title="My contribution">
          <ul className="max-w-measure list-disc space-y-3 pl-5">
            {study.contribution.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </SectionSplit>
      </Section>

      <Section labelledBy="architecture" rule>
        <h2 id="architecture">Architecture</h2>
        <figure className="mt-8">
          <CaseStudyDiagram
            diagramKey={study.diagram.key}
            title={study.diagram.title}
            description="A written description follows the diagram."
          />
          <figcaption className="mt-4 max-w-measure text-small text-slate-strong">
            {study.diagram.caption}
          </figcaption>
        </figure>
      </Section>

      <Section tone="surface" labelledBy="decisions">
        <SectionSplit id="decisions" title="Technical approach and decisions">
          <ol className="space-y-10">
            {study.decisions.map((d) => (
              <li key={d.title} className="border-t border-line pt-5">
                <h3>{d.title}</h3>
                <div className="mt-3 max-w-measure space-y-3">
                  {d.reasoning.map((r) => (
                    <p key={r}>{r}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </SectionSplit>
      </Section>

      <Section labelledBy="implementation">
        <SectionSplit id="implementation" title="Implementation">
          <ul className="max-w-measure list-disc space-y-3 pl-5">
            {study.implementation.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          {project.technologies.length > 0 ? (
            <p className="mt-6 text-small text-slate-strong">
              Technologies: {project.technologies.join(", ")}
            </p>
          ) : null}
        </SectionSplit>
      </Section>

      <Section labelledBy="evidence" rule>
        <h2 id="evidence">{study.evidence.heading}</h2>
        {study.evidence.intro ? (
          <p className="mt-4 max-w-measure text-slate-strong">{study.evidence.intro}</p>
        ) : null}
        <div className="mt-8">
          <DataTable
            caption={study.evidence.heading}
            columns={study.evidence.columns}
            rows={study.evidence.rows}
          />
        </div>
        {study.evidence.notes?.map((n) => (
          <p key={n} className="mt-4 max-w-measure">
            {n}
          </p>
        ))}
      </Section>

      <Section tone="surface" labelledBy="limits">
        <SectionSplit id="limits" title="Scope and limits">
          <ul className="max-w-measure list-disc space-y-3 pl-5">
            {study.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </SectionSplit>
      </Section>

      <Section labelledBy="more-title">
        <SectionSplit id="more-title" title="Keep reading">
          <ul className="space-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <ArrowLink href={`/work/${o.slug}`}>{o.title}</ArrowLink>
              </li>
            ))}
            <li>
              <ArrowLink href="/work">All work</ArrowLink>
            </li>
          </ul>
        </SectionSplit>
      </Section>
    </>
  );
}
