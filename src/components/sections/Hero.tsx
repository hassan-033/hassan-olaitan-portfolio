import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { AudiencePathways } from "./AudiencePathways";

export function Hero() {
  return (
    <Section labelledBy="hero-title">
      <p className="text-small text-slate-strong">{site.location}</p>
      <h1 id="hero-title" className="mt-4 font-serif text-display">
        {site.name}
      </h1>
      <p className="mt-8 max-w-measure font-serif text-lead">
        I build AI-enabled software and web platforms, and study computational physics and
        explainable machine learning. Final-year Physics with Electronics student at AFIT,
        Kaduna.
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-serif text-h4 text-slate-strong">
        {site.positioning.map((word) => (
          <li key={word}>{word}</li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button href="/work">View selected work</Button>
        <Button href="/contact" variant="secondary">
          Get in touch
        </Button>
      </div>
      <AudiencePathways />
    </Section>
  );
}
