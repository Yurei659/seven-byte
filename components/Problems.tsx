"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { BUSINESS_PROBLEMS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { cn } from "@/lib/utils";

/** Asymmetric “chaos” placements — desktop editorial field */
const CHAOS_LAYOUT = [
  { x: 4, y: 8, rotate: -3.5 },
  { x: 48, y: 0, rotate: 2.2 },
  { x: 18, y: 38, rotate: 1.5 },
  { x: 58, y: 42, rotate: -2.8 },
  { x: 32, y: 72, rotate: 3.2 },
] as const;

function ProblemSignal({
  problem,
  index,
  progress,
  reduced,
}: {
  problem: string;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const layout = CHAOS_LAYOUT[index];

  // Phase mapping across scroll progress of the section
  // 0–0.2 chaos, 0.2–0.4 connect, 0.4–0.6 align, 0.6–0.8 converge, 0.8–1 resolve
  const x = useTransform(progress, [0, 0.25, 0.5, 0.72, 1], [
    `${layout.x}%`,
    `${layout.x * 0.7 + 10}%`,
    `${8 + index * 2}%`,
    `${4}%`,
    `${4}%`,
  ]);
  const y = useTransform(progress, [0, 0.25, 0.5, 0.72, 1], [
    `${layout.y}%`,
    `${layout.y * 0.85 + 4}%`,
    `${index * 16}%`,
    `${index * 14}%`,
    `${index * 14}%`,
  ]);
  const rotate = useTransform(progress, [0, 0.35, 0.55, 1], [
    layout.rotate,
    layout.rotate * 0.4,
    0,
    0,
  ]);
  const opacity = useTransform(progress, [0, 0.08, 0.85, 1], [0.55, 1, 1, 0.85]);
  const lineWidth = useTransform(progress, [0.15, 0.35, 0.55], ["0%", "55%", "0%"]);

  if (reduced) {
    return (
      <li className="flex items-center gap-4 border-b border-white/8 py-4">
        <span className="font-display text-[10px] tracking-[0.2em] text-cyan">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-jp text-base text-foreground sm:text-lg">{problem}</span>
        <span aria-hidden className="ml-auto h-1.5 w-1.5 bg-primary/60" />
      </li>
    );
  }

  return (
    <motion.li
      style={{ left: x, top: y, rotate, opacity }}
      className="absolute flex w-[min(100%,280px)] items-center gap-3 sm:w-[300px]"
    >
      <span className="node-dot shrink-0 opacity-80" />
      <span className="font-display text-[9px] tracking-[0.18em] text-muted/60">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="font-jp text-sm text-foreground sm:text-base">{problem}</span>
      <motion.span
        aria-hidden
        style={{ width: lineWidth }}
        className="absolute -bottom-3 left-4 h-px bg-gradient-to-r from-cyan/50 to-transparent"
      />
    </motion.li>
  );
}

export function Problems() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const resolveOpacity = useTransform(scrollYProgress, [0.72, 0.88], [0, 1]);
  const fieldOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.75, 0.9], [0.3, 1, 1, 0.5]);

  return (
    <section
      id="problems"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="problems-title"
    >
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-25" />
      <Container className="relative">
        <div className="max-w-2xl">
          <SectionLabel number="03" label="BUSINESS CHALLENGES" />
          <SectionReveal>
            <h2
              id="problems-title"
              className="font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.55rem]"
            >
              企業の課題を、
              <br />
              テクノロジーで解決する。
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <p className="mt-6 max-w-md font-jp text-sm leading-relaxed text-muted sm:text-base">
              業務の複雑さを丁寧に整理し、AI・自動化・システムを最適な形でつなぎます。
            </p>
          </SectionReveal>
        </div>

        {reducedMotion ? (
          <ul className="mt-14 max-w-xl">
            {BUSINESS_PROBLEMS.map((problem, index) => (
              <ProblemSignal
                key={problem}
                problem={problem}
                index={index}
                progress={scrollYProgress}
                reduced
              />
            ))}
          </ul>
        ) : (
          <>
            {/* Mobile: compact vertical flow */}
            <ul className="mt-12 space-y-1 md:hidden">
              {BUSINESS_PROBLEMS.map((problem, index) => (
                <li
                  key={problem}
                  className={cn(
                    "flex items-center gap-3 border-l py-3 pl-4",
                    index % 2 === 0 ? "border-cyan/30 ml-0" : "border-primary/25 ml-4",
                  )}
                >
                  <span className="font-display text-[9px] tracking-[0.18em] text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-jp text-sm text-foreground">{problem}</span>
                </li>
              ))}
            </ul>

            {/* Desktop: chaos → order field */}
            <motion.div
              style={{ opacity: fieldOpacity }}
              className="relative mt-16 hidden h-[420px] md:block lg:h-[460px]"
              aria-hidden={false}
            >
              <ul className="absolute inset-0">
                {BUSINESS_PROBLEMS.map((problem, index) => (
                  <ProblemSignal
                    key={problem}
                    problem={problem}
                    index={index}
                    progress={scrollYProgress}
                    reduced={false}
                  />
                ))}
              </ul>
              <div className="pointer-events-none absolute right-[8%] top-1/2 h-32 w-32 -translate-y-1/2 rounded-full border border-primary/10" />
            </motion.div>
          </>
        )}

        <motion.p
          style={reducedMotion ? undefined : { opacity: resolveOpacity }}
          className="mt-10 font-jp text-xl font-medium text-foreground sm:mt-6 sm:text-2xl md:mt-4"
        >
          Seven Byte が解決します。
        </motion.p>
      </Container>
    </section>
  );
}
