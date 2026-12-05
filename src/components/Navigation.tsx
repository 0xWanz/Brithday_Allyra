"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { birthday } from "@/data/birthday";

const LINKS = [
  { id: "home", label: birthday.ui.nav.home },
  { id: "countdown", label: birthday.ui.nav.countdown },
  { id: "memories", label: birthday.ui.nav.memories },
  { id: "letter", label: birthday.ui.nav.letter },
  { id: "reasons", label: birthday.ui.nav.reasons },
  { id: "final", label: birthday.ui.nav.final },
];

export default function Navigation({ visible }: { visible: boolean }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!visible) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]) setActive(visibleEntries[0].target.id);
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: [0, 0.15, 0.4, 0.75] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("is-locked");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  if (!visible) return null;

  return (
    <>
      {/* scroll progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-rose via-rose-soft to-orchid"
        style={{ scaleX: progress }}
      />

      {/* top bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] flex items-center justify-between px-4 py-4 sm:px-7 sm:py-6">
        <a
          href="#home"
          aria-label={birthday.ui.backToTop}
          className="pointer-events-auto flex items-center gap-2 text-cream/50 transition-colors hover:text-cream"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-rose/25 bg-night/50 text-[0.7rem] font-display text-rose-soft backdrop-blur-md">
            {birthday.name.charAt(0)}
          </span>
          <span className="hidden text-[0.58rem] uppercase tracking-[0.32em] sm:block">
            {birthday.ui.brand}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label={birthday.ui.openMenu}
          aria-expanded={menuOpen}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-night/45 text-cream/70 backdrop-blur-md transition hover:border-rose/30 hover:text-cream lg:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden />
        </button>
      </div>

      {/* desktop side nav */}
      <nav
        aria-label={birthday.ui.sectionNav}
        className="fixed right-6 top-1/2 z-[55] hidden -translate-y-1/2 lg:block"
      >
        <ul className="flex flex-col items-end gap-4">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-label={link.label}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center gap-3 py-1"
                >
                  <span
                    className={`translate-x-2 text-[0.58rem] uppercase tracking-[0.24em] text-rose-soft/80 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100`}
                  >
                    {link.label}
                  </span>
                  <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-rose/25"
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-2 w-2 bg-rose shadow-[0_0_10px_2px_rgba(255,143,190,0.6)]"
                          : "h-1 w-1 bg-cream/25 group-hover:bg-cream/60"
                      }`}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={birthday.ui.sectionNav}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[85] flex flex-col bg-[#0C0611]/96 px-7 py-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-[0.58rem] uppercase tracking-[0.32em] text-cream/40">
                {birthday.ui.brand}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={birthday.ui.closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/70"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <nav className="mt-14 flex flex-1 flex-col justify-center gap-1">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-baseline gap-4 border-b border-white/[0.06] py-4 font-display text-[1.9rem] text-cream/85"
                >
                  <span className="text-[0.6rem] font-sans tabular-nums text-rose/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <p className="font-hand text-[1.5rem] text-rose-soft/70">
              untuk {birthday.name} ❤
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
