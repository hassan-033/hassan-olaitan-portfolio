"use client";

import { useEffect, type ReactNode } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { MOTION } from "@/lib/motion";

// The first render (server HTML and hydration) is never hidden, so content is readable
// without JavaScript. Only later client-side navigations fade in.
let hasMounted = false;

export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const animate = hasMounted && !reduce;

  useEffect(() => {
    hasMounted = true;
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        initial={animate ? { opacity: 0, y: MOTION.offset } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration, ease: MOTION.ease }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
