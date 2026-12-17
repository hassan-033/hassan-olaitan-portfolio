import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Long-form reading wrapper: serif text at a comfortable measure. Styles live in base.css. */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("prose-reading", className)}>{children}</div>;
}
