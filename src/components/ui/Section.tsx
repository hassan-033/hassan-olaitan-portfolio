import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

interface SectionProps {
  /** Id of the heading inside, so the section has an accessible name. */
  labelledBy?: string;
  tone?: "white" | "surface" | "navy";
  width?: "page" | "narrow" | "measure";
  /** Hairline above the content, to separate consecutive white sections. */
  rule?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE = {
  white: "bg-white text-navy",
  surface: "bg-surface text-navy",
  navy: "bg-navy text-white",
} as const;

export function Section({
  labelledBy,
  tone = "white",
  width = "page",
  rule = false,
  className,
  children,
}: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={cn(TONE[tone], className)}
    >
      <Container width={width}>
        <div className={cn("py-(--section-space)", rule && "border-t border-line")}>
          {children}
        </div>
      </Container>
    </section>
  );
}
