import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  as?: ElementType;
  /** "page" for full layouts, "narrow" for focused pages, "measure" for reading text. */
  width?: "page" | "narrow" | "measure";
  className?: string;
  children: ReactNode;
}

const WIDTH = {
  page: "max-w-page",
  narrow: "max-w-narrow",
  measure: "max-w-measure",
} as const;

export function Container({
  as: Tag = "div",
  width = "page",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full px-(--gutter)", WIDTH[width], className)}>
      {children}
    </Tag>
  );
}
