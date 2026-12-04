"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { TRACKS, type Track } from "@/src/config/site";
import { useCountUp } from "@/lib/hooks";
import { EASE } from "@/lib/motion";
import StatusBadge from "./StatusBadge";
import RepoLinks from "./RepoLinks";

function TrackNumber({
  index,
  active,
  delay,
}: {
  index: number;
  active: boolean;
  delay: number;
}) {
  const reduced = useReducedMotion();
  const value = useCountUp(index + 1, active, 900);
  const label = String(value).padStart(2, "0");

  return (
    <motion.span
      className="track-number block"
      initial={{ opacity: 0 }}
      animate={active ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.5, ease: EASE, delay: reduced ? 0 : delay }}
    >
      {label}
    </motion.span>
  );
}

function TrackRow({
  track,
  index,
  active,
}: {
  track: Track;
  index: number;
  active: boolean;
}) {
  const reduced = useReducedMotion();
  const delay = index * 0.06;

  return (
    <motion.article
      id={track.id}
      className="track-row scroll-mt-28"
      initial={{ opacity: 0, y: 22 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: EASE, delay: reduced ? 0 : delay }}
      data-reveal
    >
      <span className="track-rule" aria-hidden="true" />
      <TrackNumber index={index} active={active} delay={delay} />

      <div className="min-w-0 track-body">
        <h3 className="display text-[clamp(22px,2.3vw,29px)] leading-tight">
          {track.title}
        </h3>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-white/70">
          {track.question}
        </p>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[13px] leading-relaxed">
          <span className="text-[11.5px] font-medium text-[var(--accent-light)]">
            First public output
          </span>
          {track.output ? (
            <span className="text-[var(--muted)]">{track.output}</span>
          ) : null}
          {track.links ? <RepoLinks links={track.links} /> : null}
        </p>
        {track.note ? (
          <p className="mt-3 max-w-[62ch] text-[13px] leading-relaxed text-[var(--muted)]">
            {track.note}
          </p>
        ) : null}
      </div>

      <div className="track-badge justify-self-start md:justify-self-end">
        <StatusBadge status={track.status} pulse={track.status === "In progress"} />
      </div>
    </motion.article>
  );
}

export default function TrackList() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <div ref={ref} className="flex flex-col">
      {TRACKS.map((track, index) => (
        <TrackRow
          key={track.id}
          track={track}
          index={index}
          active={inView}
        />
      ))}
      <div className="border-t border-[color:var(--line)]" />
    </div>
  );
}
