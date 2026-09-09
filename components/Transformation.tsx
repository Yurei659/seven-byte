"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { TRANSFORMATION_COLUMNS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { cn } from "@/lib/utils";

const PHASES = [
  { key: "before", label: "BEFORE", items: TRANSFORMATION_COLUMNS.before },
  { key: "core", label: "SEVEN BYTE", items: TRANSFORMATION_COLUMNS.core },
  { key: "after", label: "AFTER", items: TRANSFORMATION_COLUMNS.after },
] as const;

function CoreItem({
  item,
  index,
  progress,
}: {
  item: string;
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const x = useTransform(progress, [0.28, 0.48], [(index - 2) * 48, 0]);
  const opacity = useTransform(progress, [0.28, 0.4, 0.58, 0.7], [0, 1, 1, 0]);

  return (
    <motion.li
      style={{ opacity, x }}
      className="flex items-center gap-3 font-display text-sm tracking-[0.2em] text-foreground"
    >
      <span className="h-px w-6 bg-primary/50" />
      {item}
      <span className="h-px w-6 bg-cyan/40" />
    </motion.li>
  );
}

export function Transformation() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const beforeOpacity = useTransform(scrollYProgress, [0.1, 0.25, 0.4], [1, 1, 0]);
  const coreLabelOpacity = useTransform(
    scrollYProgress,
    [0.28, 0.42, 0.58, 0.7],
    [0, 1, 1, 0],
  );
  const afterOpacity = useTransform(scrollYProgress, [0.58, 0.72, 0.95], [0, 1, 1]);
  const beforeX = useTransform(scrollYProgress, [0.2, 0.45], [0, -24]);
  const afterX = useTransform(scrollYProgress, [0.55, 0.75], [24, 0]);

  if (reducedMotion) {
    return (
      <section
        id="transformation"
        className="relative overflow-hidden py-24 sm:py-32"
        aria-labelledby="transformation-title"
      >
        <Container>
          <SectionLabel number="04" label="TRANSFORM" />
          <h2
            id="transformation-title"
            className="max-w-3xl font-jp text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            BUSINESS TRANSFORM
          </h2>
          <p className="mt-5 max-w-2xl font-jp text-sm text-muted sm:text-base">
            複雑な業務を整理し、データと仕組みをつなぎ、成長できる運用へ変えていきます。
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {PHASES.map((phase) => (
              <div key={phase.key} className="border-t border-white/10 pt-5">
                <p
                  className={cn(
                    "font-display text-[10px] tracking-[0.28em]",
                    phase.key === "core"
                      ? "text-primary"
                      : phase.key === "after"
                        ? "text-cyan"
                        : "text-muted",
                  )}
                >
                  {phase.label}
                </p>
                <ul className="mt-4 space-y-2">
                  {phase.items.map((item) => (
                    <li key={item} className="font-jp text-sm text-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="transformation"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="transformation-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.07),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />

      <Container className="relative">
        <SectionLabel number="04" label="TRANSFORM" />
        <SectionReveal>
          <h2
            id="transformation-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.55rem]"
          >
            BUSINESS TRANSFORM
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.06}>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            複雑な業務を整理し、データと仕組みをつなぎ、成長できる運用へ変えていきます。
          </p>
        </SectionReveal>

        <div className="mt-12 space-y-8 md:hidden">
          {PHASES.map((phase, pi) => (
            <div key={phase.key} className="border-l border-white/10 pl-5">
              <p
                className={cn(
                  "font-display text-[10px] tracking-[0.28em]",
                  pi === 1 ? "text-primary" : pi === 2 ? "text-cyan" : "text-muted",
                )}
              >
                {phase.label}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {phase.items.map((item) => (
                  <li key={item} className="font-jp text-sm text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative mt-16 hidden min-h-[340px] md:block lg:min-h-[380px]">
          <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/8 pb-4">
            <motion.p
              style={{ opacity: beforeOpacity }}
              className="font-display text-[10px] tracking-[0.3em] text-muted"
            >
              BEFORE
            </motion.p>
            <motion.p
              style={{ opacity: coreLabelOpacity }}
              className="font-display text-[10px] tracking-[0.3em] text-primary"
            >
              SEVEN BYTE
            </motion.p>
            <motion.p
              style={{ opacity: afterOpacity }}
              className="font-display text-[10px] tracking-[0.3em] text-cyan"
            >
              AFTER
            </motion.p>
          </div>

          <div className="relative mt-12 h-[280px]">
            <motion.ul
              style={{ opacity: beforeOpacity, x: beforeX }}
              className="absolute inset-0"
              aria-hidden
            >
              {TRANSFORMATION_COLUMNS.before.map((item, i) => (
                <li
                  key={item}
                  className="absolute font-jp text-sm text-muted"
                  style={{
                    left: `${8 + (i % 3) * 28 + (i % 2) * 6}%`,
                    top: `${12 + i * 16}%`,
                    transform: `rotate(${(i - 2) * 1.8}deg)`,
                  }}
                >
                  <span className="mr-2 inline-block h-1 w-1 bg-muted/50 align-middle" />
                  {item}
                </li>
              ))}
            </motion.ul>

            <ul className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              {TRANSFORMATION_COLUMNS.core.map((item, i) => (
                <CoreItem
                  key={item}
                  item={item}
                  index={i}
                  progress={scrollYProgress}
                />
              ))}
            </ul>

            <motion.ul
              style={{ opacity: afterOpacity, x: afterX }}
              className="absolute inset-0 flex flex-col justify-center gap-3 pl-[18%]"
            >
              {TRANSFORMATION_COLUMNS.after.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 font-jp text-sm text-foreground"
                >
                  <span className="node-dot" />
                  <span className="h-px w-8 bg-gradient-to-r from-cyan/50 to-transparent" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          <p className="mt-4 font-display text-[9px] tracking-[0.24em] text-muted/50">
            CHAOS → INTEGRATION → ORDER
          </p>
        </div>
      </Container>
    </section>
  );
}
