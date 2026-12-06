"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Music2 } from "lucide-react";
import { birthday } from "@/data/birthday";
import GlowingHeart from "./GlowingHeart";
import IntroCountdown from "./IntroCountdown";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.25 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Renders a string, painting any ♡ glyph in the brand pink. */
function HeartText({ text }: { text: string }) {
  const parts = text.split("♡");
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <span className="not-italic text-rose">♡</span>}
        </span>
      ))}
    </>
  );
}

export default function Intro({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const reduced = useReducedMotion();
  // "Untuk {name} Ku Tersayang." -> name gets the gradient treatment
  const [greetingBefore, greetingAfter] = birthday.intro.greeting.split("{name}");

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onEnter, reduced ? 120 : 1250);
  };

  return (
    <motion.section
      className="fixed inset-0 z-[80] overflow-y-auto overflow-x-hidden px-5"
      aria-label="Pembuka kejutan ulang tahun"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* backdrop */}
      <motion.div
        aria-hidden
        className="fixed inset-0 bg-[#0B0610]"
        animate={leaving ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 1.1 }}
      />
      <div
        aria-hidden
        className="fixed inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 118%, rgba(163,77,206,0.42) 0%, transparent 58%), radial-gradient(90% 70% at 15% 6%, rgba(255,143,190,0.2) 0%, transparent 60%), radial-gradient(80% 80% at 88% 22%, rgba(255,184,213,0.14) 0%, transparent 62%)",
        }}
      />
      <div
        aria-hidden
        className="fixed left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]"
        style={{
          background:
            "conic-gradient(from 90deg, transparent 0deg, rgba(255,143,190,0.35) 60deg, transparent 120deg, rgba(163,77,206,0.35) 220deg, transparent 300deg)",
          filter: "blur(70px)",
        }}
      />

      {/* bloom flash on enter */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-1/2 top-1/2 h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,247,251,0.95) 0%, rgba(255,143,190,0.65) 35%, rgba(163,77,206,0.25) 62%, transparent 74%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={leaving ? { scale: 14, opacity: [0, 1, 0.85] } : { scale: 0, opacity: 0 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[38rem] flex-col items-center justify-center py-6 text-center max-[400px]:py-3 sm:py-16"
        variants={container}
        initial="hidden"
        animate={leaving ? "hidden" : "show"}
      >
        <motion.div variants={item} className="mb-4 sm:mb-8">
          <GlowingHeart className="h-11 w-11 sm:h-14 sm:w-14" />
        </motion.div>

        <motion.p
          variants={item}
          className="mb-4 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-rose-soft/85 sm:mb-5 sm:text-[0.68rem] sm:tracking-[0.3em]"
        >
          <HeartText text={birthday.intro.eyebrow} />
        </motion.p>

        <motion.h1
          variants={item}
          className="mx-auto max-w-[24rem] font-display text-[clamp(1.65rem,6.6vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-balance sm:max-w-[30rem]"
        >
          <span className="text-cream/70">{greetingBefore}</span>
          <span className="text-gradient-rose">{birthday.name}</span>
          <span className="text-cream/70">{greetingAfter}</span>
        </motion.h1>

        <motion.div variants={item} className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
          {birthday.intro.lines.map((line, i) => (
            <p
              key={line}
              className={
                i === birthday.intro.lines.length - 1
                  ? "mx-auto max-w-[24rem] font-display text-[clamp(0.92rem,3.3vw,1.1rem)] font-normal italic leading-[1.6] text-cream/62 text-pretty"
                  : "mx-auto max-w-[26rem] font-display text-[clamp(0.98rem,3.7vw,1.24rem)] font-normal leading-[1.65] text-cream/82 text-pretty"
              }
            >
              <HeartText text={line} />
            </p>
          ))}
        </motion.div>

        <motion.div variants={item} className="mt-6 w-full sm:mt-9">
          <IntroCountdown />
        </motion.div>

        <motion.div variants={item} className="mt-6 w-full sm:mt-9">
          <button
            type="button"
            onClick={handleEnter}
            aria-label={`${birthday.intro.cta} — mulai kejutannya`}
            className="group no-tap-highlight relative mx-auto flex min-h-[56px] w-full max-w-[18rem] items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-[0.95rem] font-medium tracking-[0.01em] text-[#2A0E1B] transition-transform duration-300 active:scale-[0.97] sm:w-auto sm:max-w-none"
            style={{
              background:
                "linear-gradient(100deg, #FFD9EA 0%, #FF9DC7 45%, #D79BE8 100%)",
              boxShadow:
                "0 14px 34px -18px rgba(255,143,190,0.8), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <span
              aria-hidden
              className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[120%]"
            />
            <span className="relative font-semibold">{birthday.intro.cta}</span>
            <ArrowRight
              className="relative h-[1.05rem] w-[1.05rem] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.2}
              aria-hidden
            />
          </button>

          <p className="mt-5 flex items-center justify-center gap-2 text-[0.66rem] uppercase tracking-[0.22em] text-cream/55">
            <Music2 className="h-3.5 w-3.5" aria-hidden />
            {birthday.intro.hint}
          </p>
        </motion.div>
      </motion.div>

      {/* corner marks */}
      <div aria-hidden className="pointer-events-none fixed inset-4 sm:inset-7">
        {[
          "left-0 top-0 border-l border-t",
          "right-0 top-0 border-r border-t",
          "bottom-0 left-0 border-b border-l",
          "bottom-0 right-0 border-b border-r",
        ].map((pos) => (
          <span
            key={pos}
            className={`absolute h-7 w-7 rounded-[3px] border-rose/25 ${pos}`}
          />
        ))}
      </div>
    </motion.section>
  );
}
