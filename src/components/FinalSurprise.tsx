"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { birthday } from "@/data/birthday";
import GlowingHeart from "./GlowingHeart";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  color: string;
  life: number;
  maxLife: number;
  shape: "heart" | "petal" | "dot";
  gravity: number;
};

const COLORS = ["#FF8FBE", "#FFB8D5", "#FFD9EA", "#C77CE8", "#FFF7FB", "#A34DCE"];

function BurstCanvas({ fireKey }: { fireKey: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!fireKey) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = w / 2;
    const originY = h * 0.54;
    const count = reduced ? 24 : w < 640 ? 90 : 150;

    const particles: Particle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 13;
      return {
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        size: 3 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 0,
        maxLife: 150 + Math.random() * 90,
        shape: Math.random() > 0.55 ? "heart" : Math.random() > 0.4 ? "petal" : "dot",
        gravity: 0.16 + Math.random() * 0.1,
      };
    });

    let raf = 0;
    let frame = 0;

    const drawHeart = (p: Particle) => {
      const s = p.size / 8;
      ctx.beginPath();
      ctx.moveTo(0, 3 * s);
      ctx.bezierCurveTo(-6 * s, -2 * s, -4 * s, -8 * s, 0, -4.5 * s);
      ctx.bezierCurveTo(4 * s, -8 * s, 6 * s, -2 * s, 0, 3 * s);
      ctx.closePath();
      ctx.fill();
    };

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;

      for (const p of particles) {
        p.life += 1;
        if (p.life > p.maxLife) continue;
        alive += 1;

        p.vx *= 0.988;
        p.vy = p.vy * 0.988 + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;

        const fade = Math.min(1, (p.maxLife - p.life) / 45);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.shape === "heart" ? p.size * 1.4 : 0;

        if (p.shape === "heart") {
          drawHeart(p);
        } else if (p.shape === "petal") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.6, p.size * 1.15, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive > 0 && frame < 420) {
        raf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fireKey]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[75]"
    />
  );
}

export default function FinalSurprise() {
  const [revealed, setRevealed] = useState(false);
  const [fireKey, setFireKey] = useState(0);
  const reduced = useReducedMotion();

  const reveal = useCallback(() => {
    setRevealed(true);
    setFireKey((k) => k + 1);
  }, []);

  const reset = () => setRevealed(false);

  return (
    <section
      id="final"
      aria-label={birthday.final.title}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 55%, rgba(255,143,190,0.2) 0%, rgba(163,77,206,0.16) 38%, transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose/25 to-transparent"
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14, transition: { duration: 0.4 } }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="eyebrow">{birthday.final.eyebrow}</span>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,6.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-cream text-balance">
                {birthday.final.title}
              </h2>

              <motion.button
                type="button"
                onClick={reveal}
                aria-label={birthday.ui.openFinal}
                className="no-tap-highlight group relative mt-14 mb-10 flex flex-col items-center sm:mt-16"
                whileTap={{ scale: 0.94 }}
              >
                <motion.span
                  className="relative block h-[9.5rem] w-[9.5rem] sm:h-[12rem] sm:w-[12rem]"
                  animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <GlowingHeart className="h-full w-full" />
                </motion.span>

                <span className="mt-8 flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.3em] text-cream/55 transition-colors group-hover:text-rose-soft">
                  <motion.span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-rose"
                    animate={reduced ? undefined : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {birthday.final.hint}
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 2.4, filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8 h-16 w-16 sm:mb-10 sm:h-20 sm:w-20"
              >
                <GlowingHeart className="h-full w-full" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="eyebrow mb-5"
              >
                {birthday.final.eyebrow}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 26, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.45, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-gradient-rose text-[clamp(2rem,7.4vw,4.4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-balance"
              >
                {birthday.final.headline}
              </motion.h2>

              <div className="mt-8 space-y-3 sm:mt-10">
                {birthday.final.lines.map((line, i) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.9 + i * 0.3,
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      i === 0
                        ? "font-display text-[1.15rem] italic text-cream/85 sm:text-[1.4rem]"
                        : "mx-auto max-w-[31rem] text-[0.9rem] leading-relaxed text-cream/55 sm:text-base text-pretty"
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex flex-col items-center"
              >
                <span className="hairline w-16" />
                <p className="mt-6 font-hand text-[1.9rem] leading-tight text-rose-soft sm:text-[2.4rem]">
                  {birthday.final.signature}
                </p>
              </motion.div>

              <motion.button
                type="button"
                onClick={reset}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                whileHover={{ opacity: 1 }}
                transition={{ delay: 2.4, duration: 0.8 }}
                className="mt-12 flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.58rem] uppercase tracking-[0.24em] text-cream/60 transition-colors hover:border-rose/30"
              >
                <RotateCcw className="h-3 w-3" aria-hidden />
                {birthday.ui.playAgain}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BurstCanvas fireKey={fireKey} />

    </section>
  );
}
