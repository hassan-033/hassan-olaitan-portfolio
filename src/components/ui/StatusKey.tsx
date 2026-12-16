import { STATUS, STATUS_ORDER } from "@/lib/status";
import { StatusBadge } from "./StatusBadge";

/** Explains every status in plain words. Used on detail pages and the design reference. */
export function StatusKey() {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {STATUS_ORDER.map((key) => (
        <div key={key} className="flex flex-col items-start gap-2">
          <dt>
            <StatusBadge status={key} />
          </dt>
          <dd className="text-small text-slate-strong">{STATUS[key].meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
