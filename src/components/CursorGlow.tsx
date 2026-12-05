"use client";

import { useEffect, useRef } from "react";

/**
 * Soft rose glow that follows the cursor on precise-pointer devices only.
 * Uses a single rAF loop with transform interpolation — no React re-renders.
 */
export default function CursorGlow({ enabled }: { enabled: boolean }) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const dot = dotRef.current;
    const glow = glowRef.current;
    if (!dot || !glow) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.opacity = "1";
      glow.style.opacity = "1";
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      glow.style.opacity = "0";
    };

    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(255,143,190,0.22), rgba(163,77,206,0.12) 45%, transparent 70%)",
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-rose-soft opacity-0 mix-blend-screen transition-opacity duration-300"
        style={{ boxShadow: "0 0 14px 3px rgba(255,143,190,0.75)" }}
      />
    </div>
  );
}
