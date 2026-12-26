import type { ReactNode } from "react";

interface SectionSplitProps {
  /** id of the h2, used by the parent Section's aria-labelledby */
  id: string;
  title: string;
  intro?: ReactNode;
  /** Colour class for the title when on a dark section. */
  titleClassName?: string;
  children: ReactNode;
}

/** Editorial two-column layout: heading on the left, content on the right (stacked on small screens). */
export function SectionSplit({
  id,
  title,
  intro,
  titleClassName,
  children,
}: SectionSplitProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-4">
        <h2 id={id} className={titleClassName}>
          {title}
        </h2>
        {intro ? <div className="mt-4 text-slate-strong">{intro}</div> : null}
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  );
}
