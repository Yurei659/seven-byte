"use client";

type AbstractIconProps = {
  index: number;
};

export function ServiceIcon({ index }: AbstractIconProps) {
  const isCyan = index % 2 === 1;
  const accent = isCyan ? "border-cyan/40 bg-cyan/10" : "border-primary/40 bg-primary/10";
  const glow = isCyan
    ? "shadow-[0_0_28px_rgba(34,211,238,0.16)]"
    : "shadow-[0_0_28px_rgba(59,130,246,0.18)]";
  const dot = isCyan ? "bg-cyan" : "bg-primary";

  return (
    <div className={`relative flex h-full w-full items-center justify-center ${glow}`} aria-hidden>
      {index === 0 && (
        <>
          <div className={`absolute h-14 w-14 rotate-45 rounded-md border ${accent} animate-float-soft`} />
          <div className="absolute h-8 w-8 rounded-full border border-white/15 bg-white/5" />
        </>
      )}
      {index === 1 && (
        <>
          <div className={`absolute h-16 w-16 rounded-full border ${accent} animate-float-soft`} />
          <div className={`absolute h-10 w-10 rounded-full border ${accent} opacity-70`} />
        </>
      )}
      {index === 2 && (
        <>
          <div className={`absolute h-12 w-16 rounded-lg border ${accent} animate-float-soft`} />
          <div className={`absolute h-8 w-10 translate-y-3 rounded-md border ${accent} opacity-70`} />
        </>
      )}
      {index === 3 && (
        <>
          <div className={`absolute h-14 w-14 rotate-[30deg] rounded-sm border ${accent} animate-float-soft`} />
          <div className={`absolute h-14 w-14 -rotate-[30deg] rounded-sm border ${accent} opacity-60`} />
        </>
      )}
      <div className={`h-2.5 w-2.5 rounded-full ${dot} animate-pulse-glow`} />
    </div>
  );
}
