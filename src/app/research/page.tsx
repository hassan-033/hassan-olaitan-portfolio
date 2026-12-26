import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { EntryRow } from "@/components/ui/EntryRow";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { research } from "@/data/research";
import type { ResearchItem } from "@/data/types";
import { RESEARCH_STAGE } from "@/lib/research";

export const metadata: Metadata = pageMetadata({
  title: "Research",
  description:
    "Research by Hassan Olaitan in computational physics and machine learning: a final-year proposal in computational space physics, a text classification side project, and physics-informed neural networks. No results are claimed beyond what is shown.",
  path: "/research",
});

function entryProps(item: ResearchItem) {
  const stage = RESEARCH_STAGE[item.stage];
  return {
    badge: <StatusBadge status={item.status} />,
    meta: stage.label,
    title: item.title,
    href: `/research/${item.slug}`,
    summary: item.summary,
    rows: [
      { label: "Technical areas", value: item.areas.join(", ") },
      ...(item.contribution?.points?.[0]
        ? [{ label: "My contribution", value: item.contribution.points[0] }]
        : []),
    ],
    linkLabel: "Read more",
  };
}

export default function ResearchPage() {
  const [lead, ...others] = research;
  return (
    <>
      <PageHeader
        title="Research"
        intro={
          <p>
            My research asks how you know an answer is right. In machine learning that
            means seeing why a model gave it. In physics it means making the answer
            respect a law you already trust. In computational science it means settling
            the data and the method before reporting anything.
          </p>
        }
      />

      <Section labelledBy="direction-title" rule>
        <SectionSplit
          id="direction-title"
          title="How physics, computation and machine learning connect"
        >
          <Prose>
            <p>
              Physics supplies the constraints: laws and assumptions that an answer has to
              respect. Computation supplies the means to work with systems too complex to
              solve by hand. Machine learning supplies flexible models, which are only as
              useful as they are trustworthy.
            </p>
            <p>
              Two explorations sit at opposite ends of that idea. Explainability methods
              such as Layer-wise Relevance Propagation inspect a trained classifier after
              the fact, and a physics-informed network builds the law into training. The
              space physics proposal applies the same discipline to method: decide the
              data, the nowcasting and forecasting approaches and the models before
              reporting anything.
            </p>
          </Prose>
        </SectionSplit>
      </Section>

      {lead ? (
        <Section labelledBy="focus-title" rule>
          <h2 id="focus-title" className="mb-8">
            Current focus
          </h2>
          <EntryRow {...entryProps(lead)} large />
        </Section>
      ) : null}

      {others.length > 0 ? (
        <Section tone="surface" labelledBy="explorations-title">
          <h2 id="explorations-title" className="mb-8">
            Explorations
          </h2>
          <div className="space-y-12">
            {others.map((item) => (
              <EntryRow key={item.slug} {...entryProps(item)} />
            ))}
          </div>
        </Section>
      ) : null}

      <Section labelledBy="stages-title">
        <SectionSplit
          id="stages-title"
          title="Exploration and ongoing study"
          intro={
            <p>No result is claimed on any research page unless it is shown there.</p>
          }
        >
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {Object.values(RESEARCH_STAGE).map((s) => (
              <div key={s.label} className="border-t border-line pt-4">
                <dt className="font-medium">{s.label}</dt>
                <dd className="mt-1 text-small text-slate-strong">{s.meaning}</dd>
              </div>
            ))}
          </dl>
        </SectionSplit>
      </Section>
    </>
  );
}
