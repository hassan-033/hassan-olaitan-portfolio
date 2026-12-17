import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { Prose } from "@/components/ui/Prose";

export function Introduction() {
  return (
    <Section labelledBy="intro-title" rule>
      <SectionSplit id="intro-title" title="How I work">
        <Prose>
          <p>
            I start with the problem rather than the tool: what is going wrong, for whom,
            and what a correct answer would look like. Then I build the smallest thing
            that can show whether the idea holds.
          </p>
          <p>
            One decision from my SysServe internship shows the approach. In a system that
            answers fleet questions from a database, the language model translates the
            question into a query, and SQL does the arithmetic. Numerical and financial
            calculations are never left to the model.
          </p>
        </Prose>
      </SectionSplit>
    </Section>
  );
}
