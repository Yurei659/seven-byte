"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { BUSINESS_PROBLEMS } from "@/lib/constants";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

function ProblemItem({ problem, index }: { problem: string; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { amount: 0.7 });
  const reducedMotion = useReducedMotion();

  return (
    <motion.li
      ref={ref}
      animate={
        reducedMotion
          ? undefined
          : {
              opacity: active ? 1 : 0.36,
              x: active ? 0 : -12,
            }
      }
      transition={{ duration: 0.35 }}
      className="group flex min-h-20 items-center gap-4 border-b border-white/8 py-5"
    >
      <span className="font-display text-[10px] tracking-[0.2em] text-cyan">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="font-jp text-base text-foreground sm:text-lg">{problem}</span>
      <span
        aria-hidden
        className="ml-auto h-px w-8 bg-gradient-to-r from-primary/60 to-cyan/20 transition-all duration-300 group-hover:w-14"
      />
    </motion.li>
  );
}

export function Problems() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const { setSection } = useExperience();

  useEffect(() => {
    if (inView) setSection("problems");
  }, [inView, setSection]);

  return (
    <section
      id="problems"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="problems-title"
    >
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />
      <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionLabel number="03" label="BUSINESS CHALLENGES" />
          <SectionReveal>
            <h2
              id="problems-title"
              className="font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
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

        <div>
          <ul>
            {BUSINESS_PROBLEMS.map((problem, index) => (
              <ProblemItem key={problem} problem={problem} index={index} />
            ))}
          </ul>
          <SectionReveal delay={0.12}>
            <p className="mt-8 font-jp text-xl font-medium text-foreground sm:text-2xl">
              Seven Byte が解決します。
            </p>
          </SectionReveal>
        </div>
      </Container>
    </section>
  );
}
