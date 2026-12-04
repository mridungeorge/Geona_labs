"use client";

import { motion, useReducedMotion } from "framer-motion";
import DotGrid from "./DotGrid";
import MagneticButton from "./MagneticButton";
import StatusBadge from "./StatusBadge";
import RepoLinks from "./RepoLinks";
import Link from "next/link";
import { HVAC, HVAC_REPOS, MODEL, SITE } from "@/src/config/site";
import { EASE } from "@/lib/motion";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="home-hero relative" aria-labelledby="hero-title">
      <DotGrid className="hidden md:block" />

      <div className="container-lab relative w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <motion.p
            className="text-[14px] text-[var(--muted)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.8, ease: EASE, delay: reduced ? 0 : 0.05 }}
            data-reveal
          >
            {SITE.location}
          </motion.p>

          <h1 id="hero-title" className="display h-hero mt-7 !text-[clamp(38px,4.8vw,68px)] md:mt-9">
            <span className="block">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.95, ease: EASE, delay: reduced ? 0 : 0.12 }}
                data-reveal
              >
                Applied AI research,
              </motion.span>
            </span>
            <span className="block">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.95, ease: EASE, delay: reduced ? 0 : 0.3 }}
                data-reveal
              >
                proven on the ground
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="subhead mt-7"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.85, ease: EASE, delay: reduced ? 0 : 0.28 }}
            data-reveal
          >
            Local AI research for Australia&apos;s regulated industries, built to be checked.
          </motion.p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="/research" className="cta-glow">
              Read our research
            </MagneticButton>
            <Link href="#products" className="legal-link !text-[15px] !text-[var(--text)]">
              See the products
            </Link>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
        <motion.aside
          className="card min-w-0 p-6 md:p-7"
          aria-label={`${HVAC.name}, featured project`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.85, ease: EASE, delay: reduced ? 0 : 0.4 }}
          data-reveal
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="display text-[clamp(22px,2.2vw,30px)]">{HVAC.name}</h2>
            <StatusBadge status={HVAC.status} />
          </div>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted)]">
            {HVAC.pipeline}
          </p>
          <dl className="mt-6">
            <dt className="text-[12px] text-[var(--muted)]">Hardware</dt>
            <dd className="mt-1.5 text-[15px] text-white">{HVAC.hardware}</dd>
          </dl>
          <div className="mt-5">
            <RepoLinks links={HVAC_REPOS} />
          </div>
        </motion.aside>

        <motion.aside
          className="card min-w-0 p-6 md:p-7"
          aria-label={MODEL.name}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.85, ease: EASE, delay: reduced ? 0 : 0.5 }}
          data-reveal
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="display text-[clamp(22px,2.2vw,30px)]">{MODEL.name}</h2>
            <StatusBadge status="In progress" />
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
            {MODEL.facts.map((fact) =>
              fact.value ? (
                <div key={fact.label}>
                  <dt className="text-[12px] text-[var(--muted)]">{fact.label}</dt>
                  <dd className="mt-1.5 text-[15px] text-white">{fact.value}</dd>
                </div>
              ) : null,
            )}
            <div>
              <dt className="text-[12px] text-[var(--muted)]">{MODEL.eval.columns[0]}</dt>
              <dd className="mt-1.5 text-[15px] text-[var(--muted)]">
                {MODEL.eval.rows[0].values[0] ?? "Pending"}
              </dd>
            </div>
          </dl>
        </motion.aside>
        </div>
        </div>
      </div>
    </section>
  );
}
