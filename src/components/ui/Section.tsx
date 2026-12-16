import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

interface SectionProps {
  /** Id of the heading inside, so the section has an accessible name. */
  labelledBy?: string;
  tone?: "white" | "surface" | "navy";
  width?: "page" | "narrow" | "measure";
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
  className,
  children,
}: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} data-tone={tone} className={cn(TONE[tone], className)}>
      <Container width={width} className="py-(--section-space)">
        {children}
      </Container>
    </section>
  );
}
