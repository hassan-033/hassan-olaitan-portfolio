import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLink } from "./ArrowLink";

interface EntryRowProps {
  badge: ReactNode;
  meta?: string;
  title: string;
  href: string;
  summary: string;
  rows: Array<{ label: string; value: string }>;
  linkLabel: string;
  /** Larger title for the entry that deserves most prominence. */
  large?: boolean;
}

/** Index-page entry: identity on the left; summary and short labelled answers on the right. */
export function EntryRow({
  badge,
  meta,
  title,
  href,
  summary,
  rows,
  linkLabel,
  large = false,
}: EntryRowProps) {
  const Heading = "h3";
  return (
    <article className="grid gap-6 border-t border-navy pt-6 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">{badge}</div>
        {meta ? <p className="mt-3 text-small text-slate-strong">{meta}</p> : null}
        <Heading className={large ? "mt-2 text-h2" : "mt-2 text-h3"}>
          <Link href={href} className="underline-offset-4 hover:underline">
            {title}
          </Link>
        </Heading>
      </div>
      <div className="lg:col-span-7">
        <p className="max-w-measure">{summary}</p>
        {rows.length > 0 ? (
          <dl className="mt-5 space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-1 md:grid-cols-4 md:gap-6">
                <dt className="text-small font-medium text-slate-strong">{r.label}</dt>
                <dd className="text-small md:col-span-3">{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-6">
          <ArrowLink href={href}>
            {linkLabel}
            <span className="sr-only">: {title}</span>
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
