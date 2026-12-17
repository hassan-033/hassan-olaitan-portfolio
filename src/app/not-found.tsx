import { Section } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <Section labelledBy="nf-title" width="narrow">
      <h1 id="nf-title">Page not found</h1>
      <p className="mt-6 max-w-measure font-serif text-lead">
        That page does not exist. Try the home page or the work section.
      </p>
      <div className="mt-8 flex gap-6">
        <ArrowLink href="/">Home</ArrowLink>
        <ArrowLink href="/work">Work</ArrowLink>
      </div>
    </Section>
  );
}
