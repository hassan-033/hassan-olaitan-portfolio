import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pathways } from "@/data/pathways";

/** Fast routes for each audience. Plain links under hairlines, not cards. */
export function AudiencePathways() {
  return (
    <nav aria-labelledby="pathways-title" className="mt-16">
      <h2
        id="pathways-title"
        className="text-small font-sans font-medium text-slate-strong"
      >
        Where to start
      </h2>
      <ul className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {pathways.map((p) => (
          <li key={p.href} className="border-t border-navy pt-4">
            <p className="text-small text-slate-strong">{p.audience}</p>
            <Link
              href={p.href}
              className="group mt-2 inline-flex items-center gap-2 font-serif text-h4 text-navy no-underline hover:underline"
            >
              {p.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
