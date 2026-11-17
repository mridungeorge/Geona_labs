"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  once?: boolean;
};

/**
 * Generic reveal: opacity 0, +22px, 0.98 scale, 6px blur to rest over 0.85s.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.2,
  once = true,
}: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22, scale: 0.98, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once, amount, margin: "0px 0px -40px 0px" }}
      transition={{ duration: reduced ? 0 : 0.85, ease: EASE, delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
