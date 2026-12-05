"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthday } from "@/data/birthday";
import { useCountdown } from "@/hooks/useCountdown";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const card =
  "relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.11] px-1 py-4 sm:rounded-3xl sm:py-7";

export default function Countdown() {
  const { days, hours, minutes, seconds, isToday, ready, targetLabel, age } =
    useCountdown(birthday.birthdayDate);
  const reduced = useReducedMotion();

  const labels = birthday.countdown.labels;
  const units = [
    { value: days, label: labels.days, pad: 2 },
    { value: hours, label: labels.hours, pad: 2 },
    { value: minutes, label: labels.minutes, pad: 2 },
    { value: seconds, label: labels.seconds, pad: 2 },
  ];

  return (
    <section
      id="countdown"
      aria-label="Hitung mundur ulang tahun"
      className="relative overflow-hidden px-5 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose/20 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,143,190,0.22), rgba(163,77,206,0.16) 45%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={birthday.countdown.eyebrow}
          title={birthday.countdown.title}
          subtitle={birthday.countdown.subtitle}
        />

        <AnimatePresence>
          {ready && isToday && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-9 flex w-fit items-center gap-2.5 rounded-full border border-rose/30 bg-rose/10 px-5 py-2.5 text-[0.8rem] font-medium text-rose-soft sm:text-sm"
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              {birthday.countdown.todayMessage} ❤️
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.1} className="mt-10 sm:mt-14">
          <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-5">
            {units.map((unit, idx) => (
              <div
                key={unit.label}
                className={card}
                style={{
                  background:
                    "linear-gradient(165deg, rgba(52,28,60,0.92) 0%, rgba(31,16,38,0.94) 100%)",
                }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-80"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "radial-gradient(120% 90% at 50% 0%, rgba(255,143,190,0.14), transparent 70%)"
                        : "radial-gradient(120% 90% at 50% 100%, rgba(163,77,206,0.16), transparent 70%)",
                  }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div className="relative flex h-[1.9rem] items-center justify-center sm:h-[3.4rem] md:h-[4.2rem]">
                  {unit.label === labels.seconds && !reduced ? (
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${unit.label}-${unit.value}`}
                        initial={{ y: "55%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        exit={{ y: "-55%", opacity: 0, position: "absolute" }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-[clamp(1.6rem,6.4vw,3.5rem)] font-medium leading-none tabular-nums text-cream"
                      >
                        {ready ? String(unit.value).padStart(unit.pad, "0") : "00"}
                      </motion.span>
                    </AnimatePresence>
                  ) : (
                    <span className="font-display text-[clamp(1.6rem,6.4vw,3.5rem)] font-medium leading-none tabular-nums text-cream">
                      {ready ? String(unit.value).padStart(unit.pad, "0") : "00"}
                    </span>
                  )}
                </div>

                <span className="relative mt-2 text-[0.56rem] font-medium uppercase tracking-[0.16em] text-cream/70 sm:mt-3 sm:text-[0.65rem] sm:tracking-[0.26em]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 sm:mt-10">
          <p className="text-center text-[0.78rem] leading-relaxed text-cream/50 sm:text-[0.85rem]">
            {isToday ? (
              <>{birthday.countdown.nextLabel} · {targetLabel}</>
            ) : (
              <>
                {targetLabel}
                {age ? (
                  <span className="text-cream/25">
                    {" "}· {age} {birthday.ui.ageSuffix}
                  </span>
                ) : null}
              </>
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
