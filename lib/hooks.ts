"use client";

import { useEffect, useRef, useState } from "react";

type Connection = {
  saveData?: boolean;
  effectiveType?: string;
};

/**
 * True when the browser asks us not to spend motion or bandwidth.
 * Read live from the media query rather than a one-off snapshot.
 */
export function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function prefersReducedMotionNow() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function connection(): Connection | undefined {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as Navigator & { connection?: Connection }).connection;
}

export function useCountUp(target: number, active: boolean, duration = 1500) {
  // Start at the final value so server-rendered HTML and no-JS readers see the
  // real number; the animation restarts from 0 once the element is in view.
  const [value, setValue] = useState(target);
  const reduced = useReducedMotionSafe();
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    if (reduced) {
      setValue(target);
      return;
    }
    started.current = true;
    setValue(0);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, duration, reduced, target]);

  return value;
}

export function useTypewriter(lines: readonly string[], active: boolean) {
  const reduced = useReducedMotionSafe();
  const full = lines.join("\n");
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setShown(full);
      return;
    }

    setShown("");
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      index += 1;
      setShown(full.slice(0, index));
      if (index < full.length) timer = setTimeout(step, 16);
    };

    timer = setTimeout(step, 220);
    return () => clearTimeout(timer);
  }, [active, full, reduced]);

  const typed = shown.length > 0 ? shown.split("\n") : [""];
  const rows = lines.map((_, index) => typed[index] ?? "");
  const typingLine = Math.max(0, typed.length - 1);

  return { rows, typingLine, done: shown.length === full.length };
}
