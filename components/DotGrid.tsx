"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/lib/hooks";

type Dot = {
  x: number;
  y: number;
  ox: number;
  oy: number;
};

const SPACING = 22;
const RADIUS = 120;
const PULL = 4;

/**
 * Canvas dot field behind the hero. Dots within 120px of the pointer brighten
 * and drift outward. Static on touch, stilled for reduced motion, paused when
 * the tab is hidden.
 */
export default function DotGrid({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const interactive = finePointer.matches && !reduced;

    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Align to the viewport-wide 22px poster grid.
      const offsetX = ((rect.left % SPACING) + SPACING) % SPACING;
      const offsetY = ((rect.top % SPACING) + SPACING) % SPACING;

      const next: Dot[] = [];
      for (let x = -offsetX; x < width + SPACING; x += SPACING) {
        for (let y = -offsetY; y < height + SPACING; y += SPACING) {
          next.push({ x, y, ox: 0, oy: 0 });
        }
      }
      dots = next;
    };

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (!interactive) {
        ctx.fillStyle = "rgba(255,255,255,0.10)";
        for (const dot of dots) {
          ctx.fillRect(dot.x - 0.7, dot.y - 0.7, 1.4, 1.4);
        }
        return;
      }

      const radiusSq = RADIUS * RADIUS;

      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distSq = dx * dx + dy * dy;

        if (pointer.active && distSq < radiusSq) {
          const dist = Math.sqrt(distSq) || 1;
          const force = 1 - dist / RADIUS;
          const tx = (dx / dist) * PULL * force;
          const ty = (dy / dist) * PULL * force;
          dot.ox += (tx - dot.ox) * 0.16;
          dot.oy += (ty - dot.oy) * 0.16;

          const alpha = 0.12 + force * 0.55;
          ctx.fillStyle = `rgba(159,208,187,${alpha.toFixed(3)})`;
          ctx.fillRect(dot.x + dot.ox - 0.9, dot.y + dot.oy - 0.9, 1.8, 1.8);
        } else {
          if (dot.ox !== 0 || dot.oy !== 0) {
            dot.ox += (0 - dot.ox) * 0.1;
            dot.oy += (0 - dot.oy) * 0.1;
            if (Math.abs(dot.ox) < 0.02) dot.ox = 0;
            if (Math.abs(dot.oy) < 0.02) dot.oy = 0;
          }
          ctx.fillStyle = "rgba(255,255,255,0.10)";
          ctx.fillRect(dot.x + dot.ox - 0.7, dot.y + dot.oy - 0.7, 1.4, 1.4);
        }
      }

      if (animate && visible && interactive) {
        raf = requestAnimationFrame(() => draw(true));
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (interactive) raf = requestAnimationFrame(() => draw(true));
      else draw(false);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible) start();
      else cancelAnimationFrame(raf);
    };

    const resizeObserver = new ResizeObserver(() => {
      build();
      draw(false);
    });

    build();
    start();
    resizeObserver.observe(canvas);

    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibility);
      finePointer.addEventListener("change", onVisibility);
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      finePointer.removeEventListener("change", onVisibility);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className={`dot-grid ${className}`} aria-hidden="true" />;
}
