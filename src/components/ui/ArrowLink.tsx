import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/** Text link with a small arrow that nudges on hover. Internal routes only. */
export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-medium text-teal-text underline decoration-1 hover:text-navy",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5"
      />
    </Link>
  );
}
