"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import LabMark from "./LabMark";
import MobileMenu from "./MobileMenu";
import { NAV } from "@/src/config/site";
import { EASE } from "@/lib/motion";

export default function Header() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.header
      className="header-bar"
      data-open={open}
      data-scrolled={scrolled}
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
      style={{ zIndex: open ? 70 : 50 }}
    >
      <div className="container-lab grid grid-cols-[auto_1fr_auto] items-center gap-3">
        <Link
          href="/"
          aria-label="Reddara Labs, home"
          className="inline-flex items-center gap-3 rounded-full"
          tabIndex={open ? -1 : undefined}
          style={{
            opacity: open ? 0 : 1,
            pointerEvents: open ? "none" : "auto",
            transition: "opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span className="logo-button">
            <LabMark size={38} />
          </span>
          <span className="hidden text-[13.5px] font-medium tracking-[-0.01em] text-white min-[420px]:block">
            Reddara Labs
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden justify-center min-[900px]:flex">
          <div className="nav-pill">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={active ? "page" : undefined}
                  tabIndex={open ? -1 : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-dots"
                      className="nav-dots"
                      aria-hidden="true"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34, mass: 0.6 }
                      }
                    >
                      <span />
                      <span />
                      <span />
                    </motion.span>
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Link
            href="/contact"
            className="pill-dark hidden min-[560px]:inline-flex"
            tabIndex={open ? -1 : undefined}
            style={{
              opacity: open ? 0 : 1,
              pointerEvents: open ? "none" : "auto",
              transition: "opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            Work with us
          </Link>

          <button
            type="button"
            className="burger min-[900px]:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            data-open={open}
            style={{ position: "relative", zIndex: 71 }}
          >
            <motion.span
              animate={open ? { y: 5.5, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: reduced ? 0 : 0.32, ease: EASE }}
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
            />
            <motion.span
              animate={open ? { y: -5.5, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ duration: reduced ? 0 : 0.32, ease: EASE }}
            />
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </motion.header>
  );
}
