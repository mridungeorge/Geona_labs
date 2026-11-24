"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { CONTACT, NAV } from "@/src/config/site";
import { EASE } from "@/lib/motion";

type Props = { open: boolean; onClose: () => void };

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export default function MobileMenu({ open, onClose }: Props) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      restoreFocus.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
          onClick={onClose}
        >
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="menu-sheet"
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: reduced ? 0 : 0.38, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2">
              <span className="text-[12px] font-medium text-[color:var(--ink-muted)]">
                Menu
              </span>
              <span className="h-11 w-11" aria-hidden="true" />
            </div>

            <motion.nav
              aria-label="Mobile"
              variants={list}
              initial={reduced ? false : "hidden"}
              animate="visible"
              className="flex flex-col"
            >
              {NAV.map((entry, index) => (
                <motion.div key={entry.href} variants={item}>
                  <Link
                    href={entry.href}
                    className="menu-link"
                    ref={index === 0 ? firstLinkRef : undefined}
                    onClick={onClose}
                  >
                    <span
                      className="display"
                      style={{ fontSize: "clamp(34px, 10vw, 46px)" }}
                    >
                      {entry.label}
                    </span>
                    <span className="idx">0{index + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.26 }}
              className="mt-8 flex flex-col gap-5"
            >
              <Link
                href="/contact"
                onClick={onClose}
                className="pill-dark w-full justify-center"
                style={{ height: 52, background: "var(--ink)" }}
              >
                Work with us
              </Link>
              <div className="flex flex-col gap-1">
                <span className="text-[13px] text-[color:var(--ink-muted)]">
                  {CONTACT.email}
                </span>
                <span className="text-[12px] text-[color:var(--ink-faint)]">
                  Melbourne, Australia
                </span>
              </div>
            </motion.div>

            <div className="mt-auto pt-8">
              <span className="text-[11.5px] text-[color:var(--ink-faint)]">
                Applied AI research, proven on the ground.
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
