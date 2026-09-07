"use client";

type SceneFallbackProps = {
  label?: string;
  className?: string;
};

export function SceneFallback({
  label = "DIGITAL CORE",
  className = "",
}: SceneFallbackProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_55%)]" />
      <div className="relative h-40 w-40 sm:h-56 sm:w-56">
        <div className="absolute inset-0 rounded-full border border-cyan/20 animate-pulse-glow" />
        <div className="absolute inset-6 rounded-full border border-primary/25" />
        <div className="absolute inset-14 rounded-full bg-gradient-to-br from-primary/40 to-cyan/30 blur-md" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[10px] tracking-[0.35em] text-muted">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
