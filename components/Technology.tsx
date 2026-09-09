"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { TECH_FLOW } from "@/lib/constants";
import { TECH_NODE_COPY } from "@/lib/experience";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { cn } from "@/lib/utils";

function TechNode({
  index,
  label,
  onActivate,
  active,
}: {
  index: number;
  label: string;
  onActivate: (index: number) => void;
  active: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { amount: 0.65 });
  const reducedMotion = useReducedMotion();
  const copy = TECH_NODE_COPY[label];

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      aria-current={active ? "step" : undefined}
      className={cn(
        "group relative flex w-full flex-col text-left transition-opacity duration-400",
        active ? "opacity-100" : "opacity-40 hover:opacity-70",
      )}
    >
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "relative z-10 flex h-3 w-3 shrink-0 items-center justify-center border transition-colors",
            active
              ? "border-cyan bg-cyan/30 shadow-[0_0_12px_rgba(34,211,238,0.35)]"
              : "border-primary/40 bg-background",
          )}
        >
          <span className={cn("h-1 w-1", active ? "bg-cyan" : "bg-primary/50")} />
        </span>
        <div className="min-w-0 flex-1 border-b border-white/8 pb-4 pt-1">
          <p className="font-display text-[10px] tracking-[0.24em] text-muted/60">
            {String(index + 1).padStart(2, "0")} · {copy?.concept ?? "NODE"}
          </p>
          <p
            className={cn(
              "mt-1 font-display text-sm tracking-[0.18em] transition-colors sm:text-base",
              active ? "text-foreground" : "text-muted",
            )}
          >
            {label}
          </p>
          <motion.p
            initial={false}
            animate={
              reducedMotion
                ? { opacity: active ? 1 : 0, height: active ? "auto" : 0 }
                : { opacity: active ? 1 : 0, height: active ? "auto" : 0 }
            }
            className="overflow-hidden font-jp text-xs leading-relaxed text-muted sm:text-sm"
          >
            <span className="mt-2 block pb-1">{copy?.description}</span>
          </motion.p>
        </div>
      </div>
    </button>
  );
}

export function Technology() {
  const { techStage, setTechStage } = useExperience();
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="technology"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="technology-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05),transparent_55%)]" />
      <Container className="relative">
        <SectionLabel number="06" label="TECHNOLOGY" />
        <SectionReveal>
          <h2
            id="technology-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.55rem]"
          >
            アイデアを、仕組みに変える。
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.06}>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            構想から成長まで。AIと自動化、システム開発を一つの流れとして設計します。
          </p>
        </SectionReveal>

        <div className="relative mt-14 grid gap-10 lg:grid-cols-[1fr_minmax(0,0.85fr)] lg:gap-16">
          {/* Continuous circuit */}
          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-4 left-[5px] top-4 w-px bg-gradient-to-b from-primary/25 via-cyan/35 to-primary/25"
            />
            {!reducedMotion && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute left-[5px] top-4 w-px origin-top bg-gradient-to-b from-cyan to-primary"
                animate={{
                  height: `${((techStage + 1) / TECH_FLOW.length) * 92}%`,
                }}
                transition={{ duration: 0.4 }}
              />
            )}
            {!reducedMotion && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-[2px] h-2 w-2 bg-cyan"
                animate={{
                  top: `calc(${(techStage / Math.max(TECH_FLOW.length - 1, 1)) * 88}% + 1rem)`,
                }}
                transition={{ duration: 0.45 }}
                style={{ boxShadow: "0 0 10px rgba(34,211,238,0.5)" }}
              />
            )}

            <ol className="relative space-y-1">
              {TECH_FLOW.map((item, index) => (
                <li key={item}>
                  <TechNode
                    index={index}
                    label={item}
                    onActivate={setTechStage}
                    active={techStage === index}
                  />
                </li>
              ))}
            </ol>
          </div>

          {/* Contextual panel — desktop */}
          <div className="hidden lg:block">
            <div className="sticky top-32 border-l border-white/10 pl-8">
              <p className="font-display text-[10px] tracking-[0.28em] text-cyan">
                ACTIVE NODE
              </p>
              <p className="mt-4 font-display text-2xl tracking-[0.16em] text-foreground">
                {TECH_FLOW[techStage]}
              </p>
              <p className="mt-2 font-display text-[10px] tracking-[0.22em] text-primary">
                {TECH_NODE_COPY[TECH_FLOW[techStage]]?.concept}
              </p>
              <p className="mt-6 max-w-sm font-jp text-sm leading-relaxed text-muted">
                {TECH_NODE_COPY[TECH_FLOW[techStage]]?.description}
              </p>
              <div className="mt-10 flex items-center gap-3" aria-hidden>
                <span className="h-px w-12 signal-line" />
                <span className="font-display text-[9px] tracking-[0.24em] text-muted/50">
                  IDEA — GROWTH
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
