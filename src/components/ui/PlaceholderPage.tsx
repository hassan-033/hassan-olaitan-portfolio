import { Section } from "@/components/ui/Section";

interface PlaceholderPageProps {
  title: string;
  description: string;
  /** Phase in which the real page is built. */
  phase: number;
}

/** Temporary page so every nav link resolves. Replaced by the real page in its phase. */
export function PlaceholderPage({ title, description, phase }: PlaceholderPageProps) {
  return (
    <Section labelledBy="page-title" width="narrow">
      <h1 id="page-title">{title}</h1>
      <p className="mt-6 max-w-measure font-serif text-lead">{description}</p>
      <p className="mt-6 text-small text-slate-strong">
        This page is built in Phase {phase} of the project.
      </p>
    </Section>
  );
}
