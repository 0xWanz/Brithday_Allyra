"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { birthday } from "@/data/birthday";
import SectionHeading from "./SectionHeading";

const ROTATIONS = [-2.4, 1.8, -1.4, 2.6, -2, 1.2];

export default function PhotoGallery() {
  const photos = birthday.gallery.photos;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length],
  );
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? i : (i - 1 + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    if (openIndex === null) {
      document.body.classList.remove("is-locked");
      return;
    }
    document.body.classList.add("is-locked");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    };
  }, [openIndex, close, next, prev]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <section
      id="memories"
      aria-label="Kenangan foto"
      className="relative px-5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={birthday.gallery.eyebrow}
          title={birthday.gallery.title}
          subtitle={birthday.gallery.subtitle}
        />

        <ul className="mt-12 grid grid-cols-2 gap-3.5 sm:mt-16 sm:grid-cols-3 sm:gap-7 lg:gap-9">
          {photos.map((photo, i) => (
            <motion.li
              key={photo.src}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 42, rotate: 0 }}
              whileInView={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, rotate: ROTATIONS[i % ROTATIONS.length] }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: (i % 3) * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                reduced
                  ? undefined
                  : { rotate: 0, y: -10, scale: 1.025, zIndex: 20 }
              }
              className="group relative"
              style={{ zIndex: 1 }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`${birthday.ui.openMemory}: ${photo.caption}`}
                className="no-tap-highlight flex h-full w-full flex-col rounded-[3px] bg-[linear-gradient(170deg,#FFFCFE,#FBF2F7)] p-2 pb-2.5 text-left shadow-[0_22px_45px_-20px_rgba(0,0,0,0.9)] transition-shadow duration-500 group-hover:shadow-[0_34px_60px_-20px_rgba(255,143,190,0.35)] sm:p-3 sm:pb-3.5"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#221428]">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 320px"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    loading={i < 2 ? "eager" : "lazy"}
                    priority={i === 0}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160D1C]/45 via-transparent to-transparent opacity-70"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-white/40 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>

                <div className="mt-2 px-0.5 text-left sm:mt-2.5">
                  {photo.date && (
                    <span className="block text-[0.5rem] font-medium uppercase tracking-[0.18em] text-[#160D1C]/40 sm:text-[0.55rem]">
                      {photo.date}
                    </span>
                  )}
                  <span className="mt-0.5 block font-hand text-[1.12rem] leading-[1.15] text-[#160D1C]/85 sm:text-[1.35rem]">
                    {photo.caption}
                  </span>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>

        <p className="mt-10 text-center text-[0.66rem] uppercase tracking-[0.3em] text-cream/25">
          {birthday.gallery.hint}
        </p>
      </div>

      <AnimatePresence>
        {active && openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0A0510]/92 px-4 py-6 backdrop-blur-xl"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label={birthday.ui.closePhoto}
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-cream/80 transition hover:bg-white/10 sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label={birthday.ui.prevPhoto}
              className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/75 transition hover:bg-white/12 sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label={birthday.ui.nextPhoto}
              className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/75 transition hover:bg-white/12 sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>

            <motion.figure
              key={active.src}
              className="relative w-full max-w-[min(26rem,calc((100svh-9.5rem)*0.8))]"
              onClick={(e) => e.stopPropagation()}
              drag={reduced ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) next();
                else if (info.offset.x > 70) prev();
              }}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="rounded-[4px] bg-[#FBF2F7] p-3 pb-3.5 shadow-[0_40px_120px_-30px_rgba(255,143,190,0.45)] sm:p-4 sm:pb-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#221428]">
                  <Image
                    src={active.src}
                    alt={active.caption}
                    fill
                    sizes="(max-width: 640px) 90vw, 420px"
                    className="object-cover"
                    quality={90}
                  />
                </div>
                <figcaption className="mt-3 px-0.5">
                  {active.date && (
                    <span className="block text-[0.55rem] font-medium uppercase tracking-[0.22em] text-[#160D1C]/40">
                      {active.date}
                    </span>
                  )}
                  <span className="mt-1 block font-hand text-[1.35rem] leading-snug text-[#160D1C]/85 sm:text-[1.55rem]">
                    {active.caption}
                  </span>
                </figcaption>
              </div>

              <div className="mt-4 flex items-center justify-center gap-3 text-[0.62rem] uppercase tracking-[0.28em] text-cream/40">
                <span>{String(openIndex + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-cream/15" />
                <span>{String(photos.length).padStart(2, "0")}</span>
              </div>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
