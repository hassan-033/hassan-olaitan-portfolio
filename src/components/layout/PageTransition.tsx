"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { MOTION } from "@/lib/motion";

// The first render (server HTML and hydration) is never hidden, so content is readable without
// JavaScript. Only later client-side navigations fade in, and not at all under reduced motion.
// Uses the browser's Web Animations API, so no animation library is shipped.
let hasMounted = false;

export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hasMounted && el && !reduce && typeof el.animate === "function") {
      el.animate(
        [
          { opacity: 0, transform: `translateY(${MOTION.offset}px)` },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: MOTION.duration * 1000,
          easing: `cubic-bezier(${MOTION.ease.join(",")})`,
        },
      );
    }
    hasMounted = true;
  }, []);

  return <div ref={ref}>{children}</div>;
}
