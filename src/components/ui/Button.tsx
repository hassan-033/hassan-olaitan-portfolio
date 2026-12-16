import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "link";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-sm font-sans text-body font-medium " +
  "transition-colors duration-(--duration-base) ease-standard";

const VARIANT: Record<Variant, string> = {
  primary: "bg-navy px-6 py-3 text-white hover:bg-slate-strong",
  secondary: "border border-navy px-6 py-3 text-navy hover:bg-surface",
  link: "text-teal-text underline decoration-1 hover:text-navy",
};

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};
type LinkProps = CommonProps & { href: string };

function isLink(props: ButtonProps | LinkProps): props is LinkProps {
  return props.href !== undefined;
}

/** Renders a <button>, an internal <Link>, or a plain <a> (external, mailto, tel, hash). */
export function Button(props: ButtonProps | LinkProps) {
  const classes = cn(BASE, VARIANT[props.variant ?? "primary"], props.className);

  if (isLink(props)) {
    const isInternal = props.href.startsWith("/") && !props.href.startsWith("//");
    return isInternal ? (
      <Link href={props.href} className={classes}>
        {props.children}
      </Link>
    ) : (
      <a href={props.href} className={classes}>
        {props.children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classes}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}
