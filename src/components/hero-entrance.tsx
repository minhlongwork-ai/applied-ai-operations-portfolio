"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function HeroEntrance({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      initial={{ y: 24 }}
      animate={{ y: 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </m.div>
  );
}
