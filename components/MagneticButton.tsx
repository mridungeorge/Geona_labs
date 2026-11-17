"use client";

import Link from "next/link";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { EASE } from "@/lib/motion";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

const MAX_PULL = 40;
const STRENGTH = 0.3;
const RADIUS = 40;

/**
 * CTA that leans towards the pointer (bounded at 40px) and springs back.
 * Touch devices and reduced-motion visitors get a perfectly still button.
 */
export default function MagneticButton({ href, children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 190, damping: 16, mass: 0.42 });
  const springY = useSpring(y, { stiffness: 190, damping: 16, mass: 0.42 });

  const canHover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || !canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;

    const nearX = Math.max(0, Math.abs(dx) - rect.width / 2);
    const nearY = Math.max(0, Math.abs(dy) - rect.height / 2);
    if (Math.hypot(nearX, nearY) > RADIUS + 60) return;

    const clamp = (value: number) =>
      Math.max(-MAX_PULL, Math.min(MAX_PULL, value));
    x.set(clamp(dx * STRENGTH));
    y.set(clamp(dy * STRENGTH));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className="inline-flex"
    >
      <motion.div style={{ x: springX, y: springY }} whileTap={{ scale: 0.98 }}>
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: reduced ? 1 : [1, 1.03, 1], opacity: 1 }}
          transition={{
            scale: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.4, ease: EASE, times: [0, 0.55, 1] },
            opacity: { duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.4, ease: EASE },
          }}
        >
          <Link href={href} className={className}>
            {children}
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
