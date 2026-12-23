import type { Status } from "@/data/types";
import { STATUS, STATUS_ORDER } from "@/lib/status";
import { StatusBadge } from "./StatusBadge";

/** Explains statuses in plain words. Shows all by default; pass `statuses` to show a subset. */
export function StatusKey({ statuses = STATUS_ORDER }: { statuses?: Status[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {statuses.map((key) => (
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
