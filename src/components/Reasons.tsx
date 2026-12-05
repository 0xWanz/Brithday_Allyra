"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Fingerprint,
  HandHeart,
  Heart,
  Laugh,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { birthday, type Reason } from "@/data/birthday";
import SectionHeading from "./SectionHeading";

const ICONS: Record<Reason["icon"], LucideIcon> = {
  smile: Smile,
  heart: Heart,
  laugh: Laugh,
  kindness: HandHeart,
  sparkle: Sparkles,
  you: Fingerprint,
};

function onMove(e: MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function Reasons() {
  const reduced = useReducedMotion();

  return (
    <section
      id="reasons"
      aria-label={birthday.reasonsSection.title}
      className="relative px-5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={birthday.reasonsSection.eyebrow}
          title={birthday.reasonsSection.title}
          subtitle={birthday.reasonsSection.subtitle}
        />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {birthday.reasons.map((reason, i) => {
            const Icon = ICONS[reason.icon] ?? Heart;
            return (
              <motion.li
                key={reason.title}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: (i % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.div
                  onMouseMove={onMove}
                  whileHover={reduced ? undefined : { y: -6 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.055] to-white/[0.022] p-6 transition-colors duration-500 hover:border-rose/30 sm:p-7"
                >
                  {/* pointer spotlight */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(255,143,190,0.14), transparent 68%)",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-orchid/10 blur-3xl transition-opacity duration-500 group-hover:bg-orchid/20"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose/20 bg-gradient-to-br from-rose/15 to-orchid/15 text-rose-soft transition-transform duration-500 group-hover:scale-110 group-hover:text-white">
                      <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.7} aria-hidden />
                    </span>
                    <span className="font-display text-[0.8rem] tabular-nums text-cream/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display text-[1.28rem] font-medium leading-snug text-cream sm:text-[1.42rem]">
                    {reason.title}
                  </h3>
                  <p className="relative mt-2.5 text-[0.88rem] leading-[1.75] text-cream/62 text-pretty sm:text-[0.92rem]">
                    {reason.description}
                  </p>

                  <span
                    aria-hidden
                    className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-rose/60 via-orchid/40 to-transparent transition-transform duration-700 group-hover:scale-x-100"
                  />
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
