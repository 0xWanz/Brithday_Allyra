"use client";

/**
 * Ambient background: layered radial gradients (no blur filters), a soft
 * vignette and a tiled grain texture. All cheap to composite, even on phones.
 */
export default function AmbientBackground({ intensified }: { intensified: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#22112A_0%,#160D1C_48%,#0D0712_100%)]" />

      <div
        className="absolute -left-[28%] top-[-22%] h-[70vmax] w-[70vmax] rounded-full opacity-[0.5]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,143,190,0.30), rgba(255,143,190,0.10) 45%, transparent 78%)",
          animation: "ambient-drift 34s ease-in-out infinite",
          willChange: "transform",
        }}
      />
      <div
        className="absolute -right-[26%] top-[10%] h-[64vmax] w-[64vmax] rounded-full opacity-[0.55]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(163,77,206,0.32), rgba(163,77,206,0.10) 48%, transparent 78%)",
          animation: "ambient-drift 42s ease-in-out infinite reverse",
          willChange: "transform",
        }}
      />
      <div
        className="absolute bottom-[-28%] left-[16%] h-[66vmax] w-[66vmax] rounded-full transition-opacity duration-[2000ms]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,184,213,0.26), rgba(255,184,213,0.07) 50%, transparent 78%)",
          opacity: intensified ? 0.55 : 0.34,
          animation: "ambient-drift 50s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_38%,rgba(8,4,11,0.62)_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.22] mix-blend-soft-light"
        style={{
          backgroundImage: "url('/noise.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "160px 160px",
        }}
      />
    </div>
  );
}
