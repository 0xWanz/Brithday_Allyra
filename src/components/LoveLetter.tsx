"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { birthday } from "@/data/birthday";
import Reveal from "./Reveal";

type Phase = "closed" | "opening" | "open";

export default function LoveLetter() {
  const [phase, setPhase] = useState<Phase>("closed");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (phase !== "opening") return;
    const t = window.setTimeout(() => setPhase("open"), reduced ? 120 : 620);
    return () => window.clearTimeout(t);
  }, [phase, reduced]);

  const open = phase === "open";

  return (
    <section
      id="letter"
      aria-label={birthday.letter.title}
      className="relative overflow-hidden px-5 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 50% at 50% 42%, rgba(163,77,206,0.16) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="hairline w-8" />
              <span className="eyebrow">{birthday.letter.eyebrow}</span>
              <span className="hairline w-8" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,6vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.02em] text-cream text-balance">
              {birthday.letter.title}
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-12 flex min-h-[19rem] items-center justify-center sm:mt-16 sm:min-h-[24rem]">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40, transition: { duration: 0.35 } }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[24rem]"
              >
                <button
                  type="button"
                  onClick={() => setPhase("opening")}
                  aria-label={birthday.ui.openLetter}
                  aria-expanded={phase !== "closed"}
                  className="no-tap-highlight group relative block w-full active:scale-[0.99]"
                >
                  <motion.div
                    animate={
                      reduced || phase === "opening"
                        ? { y: 0, rotate: 0 }
                        : { y: [0, -8, 0], rotate: [-0.6, 0.6, -0.6] }
                    }
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative aspect-[1.52] w-full [perspective:1200px]"
                  >
                    {/* glow */}
                    <div
                      aria-hidden
                      className="absolute -inset-8 rounded-[3rem] opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-90"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 60%, rgba(255,143,190,0.4), rgba(163,77,206,0.28) 48%, transparent 72%)",
                      }}
                    />

                    {/* envelope back */}
                    <div className="absolute inset-0 rounded-[14px] border border-rose/25 bg-gradient-to-br from-[#40204A] via-[#331838] to-[#24112B] shadow-[0_34px_80px_-26px_rgba(0,0,0,0.95)]" />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-white/10"
                    />

                    {/* inner paper edge */}
                    <div className="absolute inset-x-4 top-3 h-[86%] rounded-[6px] bg-[#F6E9F1] shadow-inner" />

                    {/* bottom pocket */}
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-[14px]"
                      style={{
                        background:
                          "linear-gradient(150deg, #4A2453 0%, #361C41 45%, #2A1332 100%)",
                        clipPath: "polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-[14px] opacity-70"
                      style={{
                        background:
                          "linear-gradient(210deg, rgba(255,143,190,0.22) 0%, transparent 42%)",
                        clipPath: "polygon(0 100%, 0 0, 50% 52%, 0 100%)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-[14px] opacity-70"
                      style={{
                        background:
                          "linear-gradient(330deg, rgba(163,77,206,0.3) 0%, transparent 42%)",
                        clipPath: "polygon(100% 100%, 100% 0, 50% 52%, 100% 100%)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[14px]"
                      style={{
                        boxShadow:
                          "inset 0 10px 22px -14px rgba(0,0,0,0.9), inset 0 -1px 0 rgba(255,247,251,0.14)",
                      }}
                    />
                    {/* crisp fold lines */}
                    <svg
                      aria-hidden
                      viewBox="0 0 100 66"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d="M1 1 L50 44 L99 1"
                        fill="none"
                        stroke="rgba(255,247,251,0.16)"
                        strokeWidth="0.35"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M0 65 L50 44 L100 65"
                        fill="none"
                        stroke="rgba(255,247,251,0.1)"
                        strokeWidth="0.35"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>

                    {/* top flap */}
                    <motion.div
                      aria-hidden
                      className="absolute inset-x-0 top-0 origin-top"
                      style={{ transformStyle: "preserve-3d", zIndex: 30 }}
                      animate={{ rotateX: phase === "closed" ? 0 : -168 }}
                      transition={{
                        duration: reduced ? 0 : 0.75,
                        ease: [0.65, 0, 0.35, 1],
                      }}
                    >
                      <div
                        className="relative aspect-[1.52] w-full"
                        style={{
                          background:
                            "linear-gradient(180deg, #5A2B63 0%, #3E1E49 65%, #331638 100%)",
                          clipPath: "polygon(0 0, 100% 0, 50% 66%)",
                          borderRadius: "14px 14px 0 0",
                          boxShadow: "0 10px 24px -12px rgba(0,0,0,0.8)",
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-60"
                          style={{
                            background:
                              "linear-gradient(120deg, rgba(255,184,213,0.25), transparent 55%)",
                            clipPath: "polygon(0 0, 100% 0, 50% 66%)",
                          }}
                        />
                      </div>
                    </motion.div>

                    {/* wax seal */}
                    <motion.div
                      className="absolute left-1/2 top-[52%] z-40 -translate-x-1/2 -translate-y-1/2"
                      animate={{
                        scale: phase === "closed" ? 1 : 0.6,
                        opacity: phase === "closed" ? 1 : 0,
                      }}
                      transition={{ duration: 0.35 }}
                    >
                      <div
                        className="relative flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16"
                        style={{
                          background:
                            "radial-gradient(circle at 34% 26%, #FFE9F3 0%, #FFA8CC 34%, #E2649A 66%, #A63F63 100%)",
                          boxShadow:
                            "0 10px 22px -8px rgba(0,0,0,0.85), 0 0 26px -4px rgba(255,143,190,0.75), inset 0 -2px 6px rgba(90,20,45,0.55), inset 0 2px 4px rgba(255,255,255,0.55)",
                        }}
                      >
                        <span
                          aria-hidden
                          className="absolute inset-[3px] rounded-full border border-white/30"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-[7px] rounded-full border border-[#8E2F52]/25"
                        />
                        <Heart
                          className="h-5 w-5 text-[#4A1B33] sm:h-6 sm:w-6"
                          fill="currentColor"
                          aria-hidden
                        />
                      </div>
                    </motion.div>

                    {/* hint */}
                    <span className="absolute -bottom-11 left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.66rem] uppercase tracking-[0.28em] text-cream/55 transition-colors group-hover:text-rose-soft">
                      {birthday.letter.hint}
                    </span>
                  </motion.div>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, y: 36, scale: 0.97, rotateX: reduced ? 0 : 8 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full"
              >
                <div className="relative overflow-hidden rounded-[18px] bg-[linear-gradient(165deg,#FFFBFD_0%,#FFF4F9_55%,#FBEAF2_100%)] px-6 py-9 pb-10 text-[#2A1420] shadow-[0_40px_100px_-30px_rgba(255,143,190,0.5)] sm:px-12 sm:py-14 sm:pb-14">
                  {/* paper grain + edge */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.5] mix-blend-multiply"
                    style={{
                      backgroundImage: "url('/noise.png')",
                      backgroundSize: "150px 150px",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_0_80px_rgba(190,130,160,0.12)]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-rose/40 via-orchid/30 to-rose/20 sm:w-1.5"
                  />

                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="text-[0.6rem] font-medium uppercase tracking-[0.28em] text-[#7A4358]/85 sm:text-[0.64rem]">
                        {birthday.ui.letterMeta}
                      </span>
                      <Heart
                        className="h-4 w-4 text-[#D0577F]"
                        fill="currentColor"
                        aria-hidden
                      />
                    </div>

                    <div className="space-y-4 sm:space-y-5">
                      {birthday.letter.paragraphs.map((p, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{
                            duration: 0.85,
                            delay: 0.25 + i * 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={
                            i === 0
                              ? "max-w-[32rem] font-display text-[1.45rem] italic leading-snug text-[#2A1420] sm:text-[1.8rem]"
                              : i === birthday.letter.paragraphs.length - 1
                                ? "max-w-[32rem] font-display text-[1.05rem] italic leading-relaxed text-[#8C3B5C] sm:text-[1.15rem]"
                                : "max-w-[32rem] text-[0.95rem] leading-[1.85] text-[#3A2233]/85 sm:text-[1.02rem]"
                          }
                        >
                          {p}
                        </motion.p>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.3 + birthday.letter.paragraphs.length * 0.22,
                      }}
                      className="mt-9 flex flex-col items-start gap-5 border-t border-[#E7C9D8] pt-6 sm:flex-row sm:items-end sm:justify-between"
                    >
                      <div>
                        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#7A4358]/80">
                          {birthday.letter.closing}
                        </p>
                        <p className="mt-1 font-hand text-[2rem] leading-none text-[#B34A70] sm:text-[2.5rem]">
                          {birthday.nickname}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPhase("closed")}
                        className="no-tap-highlight flex min-h-[38px] items-center justify-center gap-2 rounded-full border border-[#C98FA9] bg-white/60 px-4 py-2 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-[#7A3F58] transition hover:border-[#B4718F] hover:bg-white active:scale-95"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden />
                        {birthday.ui.sealAgain}
                      </button>
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
