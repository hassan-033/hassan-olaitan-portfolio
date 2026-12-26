import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutJsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { aboutBlocks, aboutIntro } from "@/data/about";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Background, interests and approach: a final-year Physics with Electronics student who builds AI-enabled software and studies explainable and physics-informed machine learning.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd()} />
      <PageHeader title="About" intro={<p>{aboutIntro}</p>} />
      {aboutBlocks.map((block) => (
        <Section key={block.id} labelledBy={block.id} rule>
          <SectionSplit id={block.id} title={block.title}>
            <Prose>
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {block.subsections?.map((s) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  {s.paragraphs.map((p) => (
                    <p key={p} className="mt-3">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </Prose>
          </SectionSplit>
        </Section>
      ))}
    </>
  );
}
