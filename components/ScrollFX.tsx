"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll layer, deliberately separate from the Framer Motion entrance system.
 *
 * Framer owns "appear once" (opacity/translate/filter on mount or first view).
 * GSAP owns "follow the scrollbar" (scrub) and one-shot draws. Keeping the two
 * on different elements avoids two engines fighting over one transform.
 *
 * GSAP is imported dynamically and booted after the page's `load` event, in an
 * idle slot. It never sits in the initial bundle and never competes with the
 * LCP paint; scroll effects are ready long before anyone scrolls.
 */
export default function ScrollFX() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    let idleHandle: number | undefined;
    let timer: number | undefined;
    let settleTimer: number | undefined;

    const run = () => {
      const boot = async () => {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);

        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduced) return;

        const desktop = window.matchMedia("(min-width: 768px)").matches;

        const ctx = gsap.context(() => {
          /* Reading progress, scrubbed 1:1 with the document. */
          if (barRef.current) {
            gsap.fromTo(
              barRef.current,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  start: 0,
                  end: "max",
                  scrub: 0.3,
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          /* Hero copy drifts up and softens as the page moves on. */
          if (desktop) {
            gsap.utils.toArray<HTMLElement>("[data-hero-parallax]").forEach((el) => {
              gsap.to(el, {
                y: -64,
                opacity: 0.55,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.5,
                },
              });
            });

            gsap.utils.toArray<HTMLElement>("[data-scroll-drift]").forEach((el) => {
              gsap.fromTo(
                el,
                { y: 26 },
                {
                  y: -26,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
            });
          }

          /* The hairline above each track draws itself the first time the row
             is seen. Runs once, so it never re-draws on scroll-back. */
          gsap.utils.toArray<HTMLElement>(".track-rule").forEach((rule) => {
            const row = rule.parentElement;
            if (!row) return;
            gsap.fromTo(
              rule,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });
        });

        revert = () => ctx.revert();

        /* Fonts and the route transition both move layout; recompute once the
           dust settles so start/end positions are honest. */
        const settle = () => ScrollTrigger.refresh();
        if (document.fonts?.ready) document.fonts.ready.then(settle);
        settleTimer = window.setTimeout(settle, 450);
      };

      void boot();
    };

    const schedule = () => {
      const idle = window.requestIdleCallback;
      if (typeof idle === "function") {
        idleHandle = idle(run, { timeout: 2500 });
      } else {
        timer = window.setTimeout(run, 900);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      disposed = true;
      window.removeEventListener("load", schedule);
      if (idleHandle !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timer !== undefined) window.clearTimeout(timer);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      revert?.();
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
