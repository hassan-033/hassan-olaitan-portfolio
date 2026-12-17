import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { areas } from "@/data/areas";

export function AreasOfExploration() {
  return (
    <Section tone="surface" labelledBy="areas-title">
      <SectionSplit id="areas-title" title="Areas of exploration">
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {areas.map((area) => (
            <li key={area.title} className="border-t border-line pt-5">
              <h3>{area.title}</h3>
              <p className="mt-3 text-slate-strong">{area.description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ArrowLink href="/research">Research</ArrowLink>
        </div>
      </SectionSplit>
    </Section>
  );
}
