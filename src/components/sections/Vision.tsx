import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { vision } from "@/data/vision";

export function Vision() {
  return (
    <Section tone="navy" labelledBy="vision-title">
      <SectionSplit
        id="vision-title"
        title="Where this is going"
        titleClassName="text-white"
      >
        <div className="h-px w-16 bg-amber" aria-hidden="true" />
        <p className="mt-6 max-w-measure font-serif text-lead">{vision.statement}</p>
        <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {vision.dimensions.map((d) => (
            <div key={d.name} className="border-t border-line-on-navy pt-4">
              <dt className="font-serif text-h4">{d.name}</dt>
              <dd className="mt-1 text-small text-on-navy-muted">{d.evidence}</dd>
            </div>
          ))}
        </dl>
      </SectionSplit>
    </Section>
  );
}
