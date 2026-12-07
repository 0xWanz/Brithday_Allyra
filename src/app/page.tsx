"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthday } from "@/data/birthday";
import Intro from "@/components/Intro";
import Navigation from "@/components/Navigation";
import MusicPlayer from "@/components/MusicPlayer";
import ParticleBackground from "@/components/ParticleBackground";
import AmbientBackground from "@/components/AmbientBackground";
import CursorGlow from "@/components/CursorGlow";
import BirthdayHero from "@/components/BirthdayHero";
import PhotoGallery from "@/components/PhotoGallery";
import LoveLetter from "@/components/LoveLetter";
import Reasons from "@/components/Reasons";
import FinalSurprise from "@/components/FinalSurprise";
import BalloonFlight from "@/components/BalloonFlight";

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [balloons, setBalloons] = useState(false);

  // Keep the page still while the intro overlay is on screen.
  useEffect(() => {
    document.body.classList.toggle("is-locked", showIntro);
    return () => document.body.classList.remove("is-locked");
  }, [showIntro]);

  // Balloons fly once, then unmount so nothing keeps animating in the background.
  useEffect(() => {
    if (!balloons) return;
    const t = window.setTimeout(() => setBalloons(false), 24000);
    return () => window.clearTimeout(t);
  }, [balloons]);

  const enter = () => {
    setEntered(true);
    setShowIntro(false);
    setBalloons(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <div className="relative min-h-screen">
      <AmbientBackground intensified={entered} />
      <ParticleBackground density={entered ? 1 : 0.75} />
      <CursorGlow enabled={entered} />

      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-rose focus:px-4 focus:py-2 focus:text-sm focus:text-night"
      >
        {birthday.ui.skipToContent}
      </a>

      <AnimatePresence>{showIntro && <Intro onEnter={enter} />}</AnimatePresence>

      <BalloonFlight run={balloons} />

      <Navigation visible={entered} />
      <MusicPlayer enabled={entered} />

      <motion.main
        id="main"
        className="relative z-10"
        initial={false}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        aria-hidden={!entered}
        inert={!entered}
      >
        <BirthdayHero />
        <PhotoGallery />

        {/* divider */}
        <div aria-hidden className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-rose/30 to-transparent" />

        <LoveLetter />
        <Reasons />
        <FinalSurprise />

        <footer className="relative z-10 px-5 pb-28 pt-4 text-center sm:pb-24">
          <div className="mx-auto max-w-md">
            <div className="hairline mx-auto w-16" />
            <p className="font-hand text-[1.6rem] leading-tight text-rose-soft/70">
              {birthday.ui.footerLine} {birthday.name}.
            </p>
            <p className="mt-3 text-[0.58rem] uppercase tracking-[0.3em] text-cream/35">
              {birthday.final.footer}
            </p>
            <p className="mt-1.5 text-[0.55rem] uppercase tracking-[0.24em] text-cream/20">
              {birthday.name} · {new Date(birthday.birthdayDate).getFullYear()}
            </p>
            <a
              href="#home"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.58rem] uppercase tracking-[0.24em] text-cream/50 transition-colors hover:border-rose/30 hover:text-cream/80"
            >
              {birthday.ui.footerLink}
            </a>
          </div>
        </footer>
      </motion.main>
    </div>
  );
}
