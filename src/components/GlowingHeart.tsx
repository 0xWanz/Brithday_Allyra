"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const HEART_PATH =
  "M50 89.5C50 89.5 6 61 6 34.5C6 18.5 18.5 8 32 8C41 8 47.5 12.8 50 18.6C52.5 12.8 59 8 68 8C81.5 8 94 18.5 94 34.5C94 61 50 89.5 50 89.5Z";

/**
 * Layered SVG heart with a soft glow and inner highlight.
 * Gradient ids are namespaced per instance with useId(), otherwise multiple
 * hearts on the page would collide and lose their fill.
 */
export default function GlowingHeart({
  className = "",
  pulse = true,
  interactive = false,
}: {
  className?: string;
  pulse?: boolean;
  interactive?: boolean;
}) {
  const reduced = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const bodyId = `heartBody-${uid}`;
  const sheenId = `heartSheen-${uid}`;
  const glowId = `heartGlow-${uid}`;

  return (
    <div className={`relative ${className}`}>
      {/* outer bloom (soft radial gradient, no expensive blur filter) */}
      <div
        aria-hidden
        className="absolute -inset-[42%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,143,190,0.42), rgba(163,77,206,0.20) 42%, transparent 70%)",
        }}
      />
      <motion.div
        aria-hidden
        className="absolute -inset-[10%] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,217,234,0.35), transparent 62%)",
        }}
        animate={
          reduced || !pulse
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.svg
        viewBox="0 0 100 100"
        role="img"
        aria-label="hati yang menyala"
        className="relative h-full w-full"
        animate={
          reduced || !pulse ? undefined : { scale: [1, 1.055, 1, 1.035, 1] }
        }
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.14, 0.28, 0.42, 1],
        }}
        style={{ transformOrigin: "center" }}
        whileHover={interactive && !reduced ? { scale: 1.06 } : undefined}
      >
        <defs>
          <linearGradient id={bodyId} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FFD9EA" />
            <stop offset="38%" stopColor="#FF8FBE" />
            <stop offset="72%" stopColor="#E8649B" />
            <stop offset="100%" stopColor="#A34DCE" />
          </linearGradient>
          <radialGradient id={sheenId} cx="34%" cy="26%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FFE3EF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* soft outer body */}
        <path
          d={HEART_PATH}
          fill={`url(#${bodyId})`}
          opacity="0.35"
          filter={`url(#${glowId})`}
          transform="translate(0,0) scale(1.02)"
          style={{ transformOrigin: "50% 50%" }}
        />
        {/* main body */}
        <path d={HEART_PATH} fill={`url(#${bodyId})`} />
        {/* glass sheen */}
        <path d={HEART_PATH} fill={`url(#${sheenId})`} />
        {/* rim light */}
        <path
          d={HEART_PATH}
          fill="none"
          stroke="rgba(255,247,251,0.55)"
          strokeWidth="0.9"
        />
        {/* inner sparkle */}
        <g opacity="0.7">
          <path
            d="M50 37.5 L51.9 44 L58 45.8 L51.9 47.6 L50 54 L48.1 47.6 L42 45.8 L48.1 44 Z"
            fill="rgba(255,247,251,0.92)"
          />
        </g>
      </motion.svg>
    </div>
  );
}
