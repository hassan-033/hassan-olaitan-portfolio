import type { ReactNode } from "react";
import { Section } from "./Section";

interface PageHeaderProps {
  title: string;
  intro: ReactNode;
  /** Extra content under the intro, e.g. an on-this-page list. */
  children?: ReactNode;
}

/** Consistent opening for inner pages: h1 and a serif lead paragraph. */
export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <Section labelledBy="page-title">
      <h1 id="page-title">{title}</h1>
      <div className="mt-6 max-w-measure font-serif text-lead">{intro}</div>
      {children}
    </Section>
  );
}
