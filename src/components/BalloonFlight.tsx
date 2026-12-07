"use client";

import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Balloon = {
  left: number; // viewport %
  size: number; // px (width)
  delay: number; // s
  duration: number; // s
  drift: number; // px of lateral sway
  tilt: number; // deg
  colors: [string, string, string]; // body gradient
  depth: 0 | 1 | 2; // 0 = far/blurred, 2 = close
  shape: "balloon" | "heart";
  letter?: string;
};

const PALETTES: [string, string, string][] = [
  ["#FFE3EF", "#FF9AC6", "#E8639B"],
  ["#FFD9C9", "#FFB0A0", "#E87A73"],
  ["#F3DFFF", "#C79BE8", "#9B54C8"],
  ["#FFE9F3", "#FFB8D5", "#F080AC"],
  ["#F6E8FF", "#B98BE0", "#7E3FA8"],
  ["#FFF1F6", "#FFC9DE", "#EE8FB4"],
];

/**
 * Romantic balloon flight that plays once, right after the opening button.
 * Everything is transform/opacity only so it stays smooth on phones, and the
 * whole layer is pointer-events-none so it never blocks the page.
 */
export default function BalloonFlight({ run }: { run: boolean }) {
  const reduced = useReducedMotion();

  const balloons = useMemo<Balloon[]>(() => {
    // deterministic layout: same composition every time, tuned by hand
    // Kept mostly to the outer thirds so the hero copy stays readable,
    // with a couple of small blurred ones drifting through the middle for depth.
    const spec: Array<[number, number, number, number, number, number, 0 | 1 | 2]> = [
      [6, 96, 0.1, 13.2, 36, -6, 0],
      [10, 72, 0.9, 12.8, -26, 5, 1],
      [17, 122, 0.3, 14.6, 42, 4, 2],
      [24, 60, 1.6, 12.4, -22, -5, 0],
      [31, 90, 0.6, 13.8, 32, 6, 1],
      [38, 62, 2.0, 12.6, -24, -4, 0],
      [45, 48, 3.2, 12.2, 18, 5, 0],
      [55, 50, 3.8, 12.4, -18, -5, 0],
      [62, 74, 1.2, 13.5, 26, 4, 1],
      [69, 106, 0.5, 14.4, -36, -5, 2],
      [76, 62, 2.4, 12.6, 22, 5, 0],
      [84, 94, 1.5, 14.2, -32, -6, 2],
      [92, 68, 0.8, 13.0, 24, 4, 1],
      [94, 48, 2.8, 12.2, -16, 6, 0],
      [14, 80, 2.2, 13.8, 28, -4, 1],
      [88, 118, 1.1, 14.6, -38, 3, 2],
    ];
    const hearts = new Set([2, 8, 13]);
    // one letter per balloon, spread left-to-right so the sky reads A-L-L-Y-R-A
    const letters: Record<number, string> = { 1: "A", 3: "L", 5: "L", 9: "Y", 11: "R", 12: "A" };
    return spec.map(([left, size, delay, duration, drift, tilt, depth], i) => ({
      left,
      size,
      delay,
      duration,
      drift,
      tilt,
      depth,
      colors: PALETTES[i % PALETTES.length],
      shape: hearts.has(i) ? "heart" : "balloon",
      letter: letters[i],
    }));
  }, []);

  if (!run || reduced) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[78] overflow-hidden"
    >
      {balloons.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute bottom-[-26vh] will-change-transform ${!b.letter && i > 11 ? "hidden sm:block" : ""}`}
          style={{
            left: `clamp(${b.size / 2 + 6}px, ${b.left}%, calc(100% - ${b.size / 2 + 6}px))`,
            width: b.size,
            marginLeft: -b.size / 2,
            filter:
              b.depth === 0
                ? "blur(2.4px)"
                : b.depth === 1
                  ? "blur(0.7px)"
                  : "none",
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: "-148vh", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            ease: "linear",
            times: [0, 0.1, 0.86, 1],
          }}
        >
          {/* inner layer carries the sway so the two never fight each other */}
          <motion.div
            animate={{
              x: [0, b.drift, -b.drift * 0.55, b.drift * 0.3, 0],
              rotate: [b.tilt * 0.35, b.tilt, -b.tilt * 0.75, b.tilt * 0.45, 0],
            }}
            transition={{
              duration: b.duration * 0.55,
              delay: b.delay,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror",
            }}
            style={{ opacity: b.depth === 0 ? 0.9 : 1 }}
            className="relative"
          >
            <BalloonArt colors={b.colors} shape={b.shape} letter={b.letter} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

const BALLOON_PATH =
  "M32 3.5c14.4 0 25 10.9 25 24.6 0 13.2-11.2 25.6-22.6 32.5a4.6 4.6 0 0 1-4.8 0C18.2 53.7 7 41.3 7 28.1 7 14.4 17.6 3.5 32 3.5Z";

const HEART_PATH =
  "M32 63.5C18.4 54 6 44.6 6 30.6 6 19.4 14.2 11.5 24.2 11.5c4.4 0 6.9 2.2 7.8 4 .9-1.8 3.4-4 7.8-4 10 0 18.2 7.9 18.2 19.1 0 14-12.4 23.4-26 32.9Z";

function BalloonArt({
  colors,
  shape = "balloon",
  letter,
}: {
  colors: [string, string, string];
  shape?: "balloon" | "heart";
  letter?: string;
}) {
  const id = useId().replace(/:/g, "");
  const body = shape === "heart" ? HEART_PATH : BALLOON_PATH;
  return (
    <svg
      viewBox="0 0 64 132"
      className="h-auto w-full drop-shadow-[0_10px_24px_rgba(255,143,190,0.28)]"
      focusable="false"
    >
      <defs>
        <radialGradient id={`bg-${id}`} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="48%" stopColor={colors[1]} />
          <stop offset="100%" stopColor={colors[2]} />
        </radialGradient>
        <linearGradient id={`sh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#2A0E1B" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id={`gl-${id}`} cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor={colors[1]} stopOpacity="0.5" />
          <stop offset="55%" stopColor={colors[1]} stopOpacity="0.16" />
          <stop offset="100%" stopColor={colors[1]} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* halo */}
      <ellipse cx="32" cy="30" rx="31" ry="33" fill={`url(#gl-${id})`} />

      {/* body */}
      <path d={body} fill={`url(#bg-${id})`} />
      <path d={body} fill={`url(#sh-${id})`} />
      {/* glossy highlight */}
      <ellipse cx="23" cy="18" rx="7.5" ry="10" fill="#FFFFFF" opacity="0.35" transform="rotate(-22 23 18)" />

      {letter ? (
        <text
          x="32"
          y={shape === "heart" ? 35 : 34}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={shape === "heart" ? 21 : 24}
          fontWeight="600"
          fill="#3A0F25"
          fillOpacity="0.82"
          stroke="#FFF7FB"
          strokeOpacity="0.45"
          strokeWidth="0.7"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif", paintOrder: "stroke" }}
        >
          {letter}
        </text>
      ) : null}

      <g transform={shape === "heart" ? "translate(0 3.6)" : undefined}>
        {/* knot */}
        <path d="M28.6 59.6h6.8l-1.5 5.2h-3.8Z" fill={colors[2]} />
        {/* string */}
        <path
          d="M32 64.8c-5.5 11.6 5.8 18.4 0.6 29.4-3.9 8.2 2.6 15.4-0.2 24.4-1.6 5.2 1.2 9.4 0.8 12.6"
          fill="none"
          stroke="#FFD9E6"
          strokeOpacity="0.55"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}