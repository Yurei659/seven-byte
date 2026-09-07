"use client";

type AbstractIconProps = {
  index: number;
};

export function ServiceIcon({ index }: AbstractIconProps) {
  const hue = index % 2 === 0 ? "primary" : "cyan";
  const accent = hue === "primary" ? "border-primary/40 bg-primary/10" : "border-cyan/40 bg-cyan/10";
  const glow = hue === "primary" ? "shadow-[0_0_28px_rgba(59,130,246,0.18)]" : "shadow-[0_0_28px_rgba(34,211,238,0.16)]";

  return (
    <div className={`relative flex h-full w-full items-center justify-center ${glow}`} aria-hidden>
      <div className={`absolute h-14 w-14 rotate-45 rounded-md border ${accent} animate-float-soft`} />
      <div className="absolute h-8 w-8 rounded-full border border-white/15 bg-white/5" />
      <div
        className={`h-2.5 w-2.5 rounded-full ${
          hue === "primary" ? "bg-primary" : "bg-cyan"
        } animate-pulse-glow`}
      />
    </div>
  );
}
