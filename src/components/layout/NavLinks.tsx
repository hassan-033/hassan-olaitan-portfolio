"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

interface NavLinksProps {
  items: ReadonlyArray<{ href: string; label: string }>;
}

/** Client component only to mark the current page (aria-current). Links work without JS. */
export function NavLinks({ items }: NavLinksProps) {
  const pathname = usePathname();
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {items.map((item) => {
        const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "inline-block py-1 text-small font-medium underline-offset-8 transition-colors duration-(--duration-base) ease-standard hover:text-navy",
                current
                  ? "text-navy underline decoration-teal decoration-2"
                  : "text-slate-strong",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
