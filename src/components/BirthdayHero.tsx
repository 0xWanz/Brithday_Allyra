"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { birthday } from "@/data/birthday";
import GlowingHeart from "./GlowingHeart";

function formatDateLabel(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  return d
    .toLocaleDateString("id-ID", { month: "long", day: "numeric" })
    .toUpperCase();
}

export default function BirthdayHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heartRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const heartY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(heartRef.current, {
        yPercent: -16,
        rotate: 6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Ucapan selamat ulang tahun"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 sm:pb-28 sm:pt-32"
    >
      {/* ambient light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 32%, rgba(255,143,190,0.16) 0%, transparent 62%), radial-gradient(60% 50% at 82% 78%, rgba(163,77,206,0.2) 0%, transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[46%] -z-0 w-[118vw] -translate-x-1/2 -translate-y-1/2 select-none text-center font-display text-[26vw] font-bold leading-none tracking-[-0.04em] text-cream/[0.015]"
      >
        {birthday.name}
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex items-center gap-3 sm:mb-9"
        >
          <span className="hairline w-8 sm:w-14" />
          <span className="eyebrow whitespace-nowrap">
            {formatDateLabel(birthday.birthdayDate)}
          </span>
          <span className="hairline w-8 sm:w-14" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.42em" }}
          transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 text-[0.68rem] font-medium uppercase text-rose-soft/85 sm:mb-4 sm:text-[0.8rem]"
        >
          {birthday.heroTitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3.6rem,17vw,11rem)] font-medium leading-[0.88] tracking-[-0.045em] text-cream"
        >
          <span className="text-gradient-rose">{birthday.name}</span>
          <span className="text-rose">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-[29rem] text-[0.94rem] leading-[1.8] text-cream/65 text-pretty sm:mt-8 sm:text-[1.03rem]"
        >
          {birthday.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 sm:mt-11"
        >
          <a
            href="#countdown"
            className="no-tap-highlight group inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-rose/40 bg-rose/[0.10] px-7 py-3.5 text-[0.76rem] font-medium uppercase tracking-[0.24em] text-cream transition-all duration-300 hover:border-rose/65 hover:bg-rose/[0.18] active:scale-[0.98]"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose" />
            </span>
            {birthday.heroCta}
          </a>
        </motion.div>
      </motion.div>

      {/* heart */}
      <motion.div
        ref={heartRef}
        style={{ y: heartY }}
        initial={{ opacity: 0, scale: 0.7, filter: "blur(18px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-[3%] top-[20%] z-0 hidden opacity-70 lg:block xl:right-[7%]"
      >
        <GlowingHeart className="h-[11rem] w-[11rem] xl:h-[14.5rem] xl:w-[14.5rem]" />
      </motion.div>

      {/* mobile heart behind the title */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.62, scale: 1 }}
        transition={{ duration: 1.8, delay: 1 }}
        className="pointer-events-none absolute left-1/2 top-[33%] -z-0 h-[16rem] w-[16rem] -translate-x-1/2 sm:h-[19rem] sm:w-[19rem] lg:hidden"
      >
        <GlowingHeart className="h-full w-full" pulse={false} />
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#countdown"
        aria-label={birthday.scrollLabel}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.6 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2.5 text-cream/40 transition-colors hover:text-cream/70"
      >
        <span className="text-[0.58rem] uppercase tracking-[0.34em]">
          {birthday.scrollLabel}
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-rose to-transparent"
            animate={reduced ? undefined : { y: [-16, 40] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <ChevronDown className="h-3.5 w-3.5" aria-hidden />
      </motion.a>
    </section>
  );
}
