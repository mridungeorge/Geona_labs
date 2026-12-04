"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  status: "In progress" | "Planned" | "Live" | "Research preview" | string;
  pulse?: boolean;
};

const tone: Record<string, string> = {
  "In progress": "badge badge-progress",
  Live: "badge badge-live",
  "Research preview": "badge badge-preview",
  Planned: "badge",
  Published: "badge badge-live",
  Rebuilding: "badge badge-preview",
  Building: "badge",
  Design: "badge",
};

export default function StatusBadge({ status, pulse = false }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className={tone[status] ?? "badge"}
      initial={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.1, ease: "easeInOut", times: [0, 0.4, 1] }}
      whileInView={
        pulse && !reduced
          ? { scale: [1, 1.045, 1], opacity: [0.85, 1, 0.85] }
          : undefined
      }
      viewport={{ once: true, amount: 0.6 }}
    >
      {status}
    </motion.span>
  );
}
