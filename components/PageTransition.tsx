"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { EASE } from "@/lib/motion";

/**
 * Route transition: cross-fade with a 12px vertical slide.
 * Lives in app/template.tsx, which remounts on navigation.
 */
/**
 * Module-level flag: the first page load is not a route transition, so it must
 * paint immediately instead of starting at opacity 0. Subsequent template
 * mounts are real navigations and do animate.
 */
let hasNavigated = false;

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [isFirstMount] = useState(() => !hasNavigated);

  useEffect(() => {
    hasNavigated = true;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  const still = isFirstMount;

  return (
    <AnimatePresence mode="wait" initial={!still}>
      <motion.div
        key={pathname}
        initial={still ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
