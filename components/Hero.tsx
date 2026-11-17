"use client";

import { motion, useReducedMotion } from "framer-motion";
import DotGrid from "./DotGrid";
import MagneticButton from "./MagneticButton";
import { PILL_ROW } from "@/lib/config";
import { EASE } from "@/lib/motion";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="home-hero relative" aria-labelledby="hero-title">
      <DotGrid className="hidden md:block" />

      <div className="container-lab relative w-full">
        <div className="max-w-[1040px]">
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.8, ease: EASE, delay: reduced ? 0 : 0.05 }}
            data-reveal
          >
            <div className="flex items-center" aria-hidden="true">
              {PILL_ROW.avatars.map((letter, index) => (
                <span
                  key={letter}
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-bg bg-pill text-[12px] text-text"
                  style={{
                    marginLeft: index === 0 ? 0 : -10,
                    zIndex: PILL_ROW.avatars.length - index,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
            <span className="sr-only">CareCert, Carbonly and Exilink.</span>
            <span className="pill-ghost">{PILL_ROW.pill}</span>
          </motion.div>

          <h1 id="hero-title" className="display h-hero mt-7 md:mt-9">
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
            The lab researches, fine-tunes and evaluates local AI for Australia&apos;s
            regulated industries, then ships it as products you can check.
          </motion.p>

          <div className="mt-9">
            <MagneticButton href="/research" className="cta-glow">
              Read our research
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
