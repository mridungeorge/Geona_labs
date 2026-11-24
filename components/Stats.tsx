"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { STATS, type Stat } from "@/src/config/site";
import { useCountUp } from "@/lib/hooks";
import { EASE } from "@/lib/motion";

function StatCell({
  stat,
  index,
  active,
}: {
  stat: Stat;
  index: number;
  active: boolean;
}) {
  const reduced = useReducedMotion();
  const value = useCountUp(stat.value, active, 1500 + index * 80);
  const delay = 0.5 + index * 0.08;

  return (
    <motion.div
      className="stat-cell"
      initial={{ opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: reduced ? 0 : 0.75, ease: EASE, delay: reduced ? 0 : delay }}
      data-reveal
    >
      <span
        aria-hidden="true"
        className="display block text-[17px] leading-none text-[var(--accent-light)]"
      >
        {stat.glyph}
      </span>
      <span className="mt-3 flex items-baseline gap-0.5">
        <span className="display text-[clamp(40px,4.4vw,64px)] leading-none tabular-nums">
          {value}
        </span>
        {stat.suffix ? (
          <span className="display text-[clamp(20px,2.2vw,30px)] leading-none text-muted">
            {stat.suffix}
          </span>
        ) : null}
      </span>
      <span className="mt-2 block text-[12.5px] leading-snug text-[var(--muted)]">
        {stat.label}
      </span>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div ref={ref} className="stat-grid" aria-label="The lab at a glance">
      {STATS.map((stat, index) => (
        <StatCell key={stat.label} stat={stat} index={index} active={inView} />
      ))}
    </div>
  );
}
