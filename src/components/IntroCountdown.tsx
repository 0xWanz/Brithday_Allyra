"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthday } from "@/data/birthday";
import { useCountdown } from "@/hooks/useCountdown";

/**
 * Compact live countdown for the opening page.
 * Same hook as the old full-section version, tighter footprint so it fits
 * above the CTA on a phone without pushing the button off screen.
 */
export default function IntroCountdown() {
  const { days, hours, minutes, seconds, isToday, ready, targetLabel, age } =
    useCountdown(birthday.birthdayDate);
  const reduced = useReducedMotion();

  const units = [
    { label: birthday.countdown.labels.days, value: days },
    { label: birthday.countdown.labels.hours, value: hours },
    { label: birthday.countdown.labels.minutes, value: minutes },
    { label: birthday.countdown.labels.seconds, value: seconds },
  ];

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 sm:mb-4 sm:gap-x-3">
        <span className="hairline hidden w-8 sm:block" />
        <span className="text-center text-[0.55rem] font-medium uppercase leading-relaxed tracking-[0.18em] text-rose-soft/75 sm:text-[0.64rem] sm:tracking-[0.26em]">
          {birthday.countdown.eyebrow}
        </span>
        <span className="hairline hidden w-8 sm:block" />
      </div>

      {ready && isToday ? (
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-rose/35 bg-rose/12 px-4 py-2 text-[0.76rem] font-medium text-rose-soft sm:text-[0.82rem]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          {birthday.countdown.todayMessage} ❤️
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
          {units.map((unit, idx) => (
            <div
              key={unit.label}
              className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.13] py-2.5 sm:rounded-2xl sm:py-3.5"
              style={{
                background:
                  idx % 2 === 0
                    ? "linear-gradient(165deg, rgba(56,30,64,0.92), rgba(31,16,38,0.95))"
                    : "linear-gradient(165deg, rgba(48,26,62,0.92), rgba(27,14,34,0.95))",
              }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    idx % 2 === 0
                      ? "radial-gradient(120% 90% at 50% 0%, rgba(255,143,190,0.16), transparent 70%)"
                      : "radial-gradient(120% 90% at 50% 100%, rgba(163,77,206,0.18), transparent 70%)",
                }}
              />

              <div className="relative flex h-[1.35rem] items-center justify-center sm:h-[1.75rem]">
                {unit.label === birthday.countdown.labels.seconds && !reduced ? (
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      initial={{ y: "55%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-55%", opacity: 0, position: "absolute" }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-[clamp(1.05rem,4.4vw,1.5rem)] font-medium leading-none tabular-nums text-cream"
                    >
                      {ready ? String(unit.value).padStart(2, "0") : "00"}
                    </motion.span>
                  </AnimatePresence>
                ) : (
                  <span className="font-display text-[clamp(1.05rem,4.4vw,1.5rem)] font-medium leading-none tabular-nums text-cream">
                    {ready ? String(unit.value).padStart(2, "0") : "00"}
                  </span>
                )}
              </div>

              <span className="relative mt-1.5 text-[0.42rem] font-medium uppercase tracking-[0.14em] text-cream/60 sm:text-[0.5rem] sm:tracking-[0.18em]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="mt-3 text-[0.6rem] uppercase tracking-[0.24em] text-cream/35 sm:text-[0.64rem]">
        {ready ? (
          <>
            {targetLabel}
            {age ? <span className="text-cream/25"> · {age} {birthday.ui.ageSuffix}</span> : null}
          </>
        ) : (
          <span className="opacity-0">memuat</span>
        )}
      </p>
    </div>
  );
}
