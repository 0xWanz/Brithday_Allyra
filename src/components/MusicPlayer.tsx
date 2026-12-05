"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { birthday } from "@/data/birthday";

/**
 * Floating glass music player.
 * Autoplay is attempted only after the user's first interaction
 * (the intro button); any rejection is surfaced as a clear play prompt.
 * When the page is scrolled it collapses to a small pill so it never
 * fights with the content, and expands again on hover / keyboard focus.
 */
export default function MusicPlayer({ enabled }: { enabled: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  const expanded = !scrolled || hovered;

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setPlaying(true);
      setBlocked(false);
    } catch {
      setPlaying(false);
      setBlocked(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    const timer = window.setTimeout(() => {
      void tryPlay();
    }, reduced ? 100 : 700);
    return () => window.clearTimeout(timer);
  }, [enabled, reduced, tryPlay]);

  // Tuck the player away while the page is moving so it never sits on top of
  // the content the reader is looking at; it glides back once scrolling stops.
  useEffect(() => {
    let idle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setScrolled(window.scrollY > 240);
      setHidden(true);
      clearTimeout(idle);
      idle = setTimeout(() => setHidden(false), 1500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      if (!audio.duration || Number.isNaN(audio.duration)) return;
      setProgress((audio.currentTime / audio.duration) * 100);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void tryPlay();
    else audio.pause();
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !audio.muted;
    audio.muted = next;
    setMuted(next);
  };

  return (
    <AnimatePresence>
      {enabled && (
        <motion.div
          key="music-player"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{
            opacity: hidden ? 0 : 1,
            y: hidden ? 88 : 0,
            filter: "blur(0px)",
            pointerEvents: hidden ? "none" : "auto",
          }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-3 z-40 sm:right-6"
          style={{ bottom: "max(0.9rem, env(safe-area-inset-bottom))" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(false);
          }}
        >
          <div className="glass-strong relative flex items-center gap-2 overflow-hidden rounded-full py-1.5 pl-1.5 pr-2 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85)] transition-[padding] duration-500 sm:gap-2.5">
            {/* progress line */}
            <span
              aria-hidden
              className="absolute inset-x-4 bottom-[3px] h-[2px] overflow-hidden rounded-full bg-white/10"
            >
              <span
                className="block h-full rounded-full bg-gradient-to-r from-rose-soft/80 to-orchid/80 transition-[width] duration-500 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </span>

            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? birthday.ui.pauseMusic : birthday.ui.playMusic}
              aria-pressed={playing}
              className="no-tap-highlight relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-night transition-transform duration-200 active:scale-95 sm:h-9 sm:w-9"
              style={{
                background: "linear-gradient(140deg,#FFD9EA,#FF8FBE 55%,#C77CE8)",
                boxShadow: "0 6px 18px -6px rgba(255,143,190,0.9)",
              }}
            >
              {blocked && !playing && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-full border border-rose-soft/70"
                  animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              {playing ? (
                <Pause className="h-4 w-4" strokeWidth={2.4} aria-hidden />
              ) : (
                <Play className="ml-0.5 h-4 w-4" strokeWidth={2.4} aria-hidden />
              )}
            </button>

            <div
              className={`h-5 w-5 shrink-0 items-end justify-center gap-[3px] ${
                scrolled ? "hidden" : "hidden sm:flex"
              }`}
              aria-hidden
            >
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="w-[2px] origin-bottom rounded-full bg-rose/80"
                  style={{
                    height: playing ? "100%" : "24%",
                    animation: playing
                      ? `eq 900ms ease-in-out ${i * 130}ms infinite alternate`
                      : "none",
                    opacity: playing ? 1 : 0.4,
                    transition: "height 300ms ease, opacity 300ms ease",
                  }}
                />
              ))}
            </div>

            <div
              className={`flex items-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                expanded ? "max-w-[11.5rem] opacity-100" : "max-w-0 opacity-0"
              }`}
              aria-hidden={!expanded}
            >
              <div className="flex min-w-0 flex-col pr-1.5">
                <span className="whitespace-nowrap text-[0.55rem] font-medium uppercase tracking-[0.24em] text-cream/40">
                  {blocked && !playing ? birthday.ui.playPrompt : birthday.ui.nowPlaying}
                </span>
                <span className="max-w-[8rem] truncate text-[0.74rem] leading-tight text-cream/85">
                  {birthday.music.title}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                tabIndex={expanded ? 0 : -1}
                aria-label={muted ? birthday.ui.unmuteMusic : birthday.ui.muteMusic}
                aria-pressed={muted}
                className="no-tap-highlight flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-cream/55 transition-colors hover:bg-white/10 hover:text-cream active:scale-95"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden />
                )}
              </button>
            </div>
          </div>

          <audio
            ref={audioRef}
            src={birthday.music.file}
            loop
            preload="none"
            playsInline
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
