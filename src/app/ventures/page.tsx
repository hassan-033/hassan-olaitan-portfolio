import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { EntryRow } from "@/components/ui/EntryRow";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatusKey } from "@/components/ui/StatusKey";
import { ventures } from "@/data/ventures";

export const metadata: Metadata = pageMetadata({
  title: "Ventures",
  description:
    "Initiatives by Hassan Olaitan: FleetIQ, an institutional fleet intelligence prototype, and Learning Hub Africa, an education platform in development. Each is shown at its real stage.",
  path: "/ventures",
});

export default function VenturesPage() {
  return (
    <>
      <PageHeader
        title="Ventures"
        intro={
          <p>
            Products and initiatives I have built or contribute to, each shown at its
            current stage. The stage labels describe how far each has progressed, from a
            prototype to a platform in development, and each page lists only what
            currently exists.
          </p>
        }
      />

      <Section labelledBy="initiatives-title" rule>
        <h2 id="initiatives-title" className="mb-8">
          Initiatives
        </h2>
        <div className="space-y-12">
          {ventures.map((v) => (
            <EntryRow
              key={v.slug}
              badge={<StatusBadge status={v.status} />}
              meta={v.category}
              title={v.title}
              href={`/ventures/${v.slug}`}
              summary={v.summary}
              rows={[
                { label: "My role", value: v.role },
                { label: "Where it stands", value: v.statusDetail },
              ]}
              linkLabel="Read more"
              large
            />
          ))}
        </div>
      </Section>

      <Section tone="surface" labelledBy="stages-title">
        <SectionSplit
          id="stages-title"
          title="Stages used here"
          intro={<p>The same labels are used across the site.</p>}
        >
          <StatusKey statuses={["planned", "prototype", "in-development"]} />
        </SectionSplit>
      </Section>

      <Section labelledBy="future-title">
        <SectionSplit id="future-title" title="Future initiatives">
          <p className="max-w-measure font-serif text-lead">
            New initiatives and experiments will be added here, each labelled with its
            stage from the start.
          </p>
        </SectionSplit>
      </Section>
    </>
  );
}
