import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignClass} gap-4 sm:gap-5`}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="hairline w-6 sm:w-10" />
          <span className="eyebrow">{eyebrow}</span>
          <span className="hairline w-6 sm:w-10" />
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="font-display text-[clamp(2rem,6.2vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-cream text-balance">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={0.16}>
          <p className="max-w-xl text-[0.95rem] leading-relaxed text-cream/55 sm:text-base text-pretty">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
