"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  base: number;
  phase: number;
  speed: number;
  hue: string;
};

type Heart = {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
  rot: number;
  rotSpeed: number;
};

type Shooter = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

const HEART_COLORS = ["#FF8FBE", "#FFB8D5", "#C77CE8", "#FFD9EA"];
const STAR_COLORS = ["#FFF7FB", "#FFD9EA", "#E7C6FF"];

/**
 * Full-viewport canvas: twinkling stars, slow floating hearts and the
 * occasional shooting star. Lightweight (no dependency), pauses when the
 * tab is hidden and renders a single static frame for reduced-motion users.
 */
export default function ParticleBackground({
  density = 1,
}: {
  density?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let hearts: Heart[] = [];
    let shooters: Shooter[] = [];
    let raf = 0;
    let last = 0;
    let nextShooterAt = 2200;
    let running = true;

    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.round(
        Math.min(160, Math.max(46, (width * height) / 14000)) * density,
      );
      const heartCount = Math.round(
        Math.min(18, Math.max(6, width / 90)) * density,
      );

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(0.4, 1.7),
        base: rand(0.18, 0.72),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.35, 1.15),
        hue: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }));

      hearts = Array.from({ length: isMobile ? Math.round(heartCount * 0.7) : heartCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: rand(5, 13),
        speed: rand(6, 18),
        drift: rand(0.25, 0.9),
        phase: Math.random() * Math.PI * 2,
        alpha: rand(0.12, 0.34),
        rot: rand(-0.35, 0.35),
        rotSpeed: rand(-0.25, 0.25),
      }));
    };

    const drawHeart = (
      x: number,
      y: number,
      size: number,
      rot: number,
      alpha: number,
      color: string,
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 1.6;
      ctx.beginPath();
      const s = size / 16;
      ctx.moveTo(0, 4 * s);
      ctx.bezierCurveTo(-8 * s, -3 * s, -6 * s, -11 * s, 0, -6 * s);
      ctx.bezierCurveTo(6 * s, -11 * s, 8 * s, -3 * s, 0, 4 * s);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = reduced
          ? s.base
          : s.base * (0.55 + 0.45 * Math.sin(t * 0.0012 * s.speed + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.25) {
          ctx.globalAlpha = twinkle * 0.32;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const h of hearts) {
        const sway = reduced ? 0 : Math.sin(t * 0.0006 + h.phase) * 12;
        drawHeart(
          h.x + sway * h.drift,
          h.y,
          h.size,
          h.rot + (reduced ? 0 : Math.sin(t * 0.0004 + h.phase) * 0.12),
          h.alpha,
          HEART_COLORS[Math.floor(Math.abs(h.phase) * 7) % HEART_COLORS.length],
        );
      }

      for (const sh of shooters) {
        const p = sh.life / sh.maxLife;
        const grad = ctx.createLinearGradient(
          sh.x,
          sh.y,
          sh.x - sh.vx * 0.06,
          sh.y - sh.vy * 0.06,
        );
        grad.addColorStop(0, `rgba(255,247,251,${0.85 * (1 - p)})`);
        grad.addColorStop(1, "rgba(255,143,190,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 0.06, sh.y - sh.vy * 0.06);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    let accumulated = 0;
    const tick = (t: number) => {
      if (!running) return;
      const dt = Math.min(t - last, 60);
      last = t;
      // ~30fps: plenty for drifting stars, half the CPU of a 60fps loop
      accumulated += dt;
      if (accumulated < 32) {
        raf = requestAnimationFrame(tick);
        return;
      }
      accumulated = 0;

      if (!reduced) {
        for (const h of hearts) {
          h.y -= (h.speed * dt) / 1000;
          h.rot += (h.rotSpeed * dt) / 1000;
          if (h.y < -30) {
            h.y = height + 20;
            h.x = Math.random() * width;
          }
        }

        nextShooterAt -= dt;
        if (nextShooterAt <= 0) {
          shooters.push({
            x: rand(width * 0.15, width * 0.85),
            y: rand(0, height * 0.4),
            vx: rand(340, 620) * (Math.random() > 0.5 ? 1 : -1),
            vy: rand(140, 260),
            life: 0,
            maxLife: rand(700, 1100),
          });
          nextShooterAt = rand(5000, 11000);
        }
        for (const sh of shooters) {
          sh.life += dt;
          sh.x += (sh.vx * dt) / 1000;
          sh.y += (sh.vy * dt) / 1000;
        }
        shooters = shooters.filter((sh) => sh.life < sh.maxLife);
      }

      render(t);
      raf = requestAnimationFrame(tick);
    };

    build();
    render(0);

    if (!reduced) {
      raf = requestAnimationFrame((t) => {
        last = t;
        tick(t);
      });
    }

    const onResize = () => {
      build();
      render(performance.now());
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduced) {
        cancelAnimationFrame(raf);
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(onResize, 180);
    };

    window.addEventListener("resize", debouncedResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", debouncedResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
