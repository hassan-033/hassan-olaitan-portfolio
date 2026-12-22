import type { ReactNode } from "react";

/** One row of a dated list: period on the left, content on the right. */
export function TimelineRow({
  period,
  children,
}: {
  period: string;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-2 border-t border-line pt-5 md:grid-cols-4 md:gap-6">
      <p className="text-small text-slate-strong">{period}</p>
      <div className="md:col-span-3">{children}</div>
    </li>
  );
}
