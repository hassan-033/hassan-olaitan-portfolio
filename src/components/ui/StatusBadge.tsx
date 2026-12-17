import type { Status } from "@/data/types";
import { STATUS, type StatusTone } from "@/lib/status";
import { cn } from "@/lib/cn";

const MARKER: Record<StatusTone, { filled: string; outline: string }> = {
  teal: { filled: "bg-teal border-teal", outline: "border-teal" },
  navy: { filled: "bg-navy border-navy", outline: "border-navy" },
  slate: { filled: "bg-slate border-slate", outline: "border-slate" },
  pending: { filled: "border-slate", outline: "border-slate border-dashed" },
};

/**
 * Visible status label. The text always carries the meaning; the marker's tone and
 * fill are secondary cues, so colour is never the only signal.
 */
export function StatusBadge({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  const config = STATUS[status];
  const marker = MARKER[config.tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border border-line bg-white px-2.5 py-1",
        "font-sans text-caption font-medium text-navy",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-pill border",
          config.filled ? marker.filled : marker.outline,
        )}
      />
      {config.label}
    </span>
  );
}
