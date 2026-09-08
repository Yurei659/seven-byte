"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { TECH_FLOW } from "@/lib/constants";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SectionCTA } from "@/components/ui/SectionCTA";
import { cn } from "@/lib/utils";

function TechStage({
  index,
  label,
  onActivate,
}: {
  index: number;
  label: string;
  onActivate: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.7 });

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <div ref={ref} className="relative flex min-h-[28vh] items-center justify-center py-8">
      <motion.div
        animate={{
          scale: inView ? 1.04 : 0.96,
          opacity: inView ? 1 : 0.35,
        }}
        transition={{ duration: 0.4 }}
        className={cn(
          "relative w-full max-w-sm rounded-2xl border px-6 py-8 text-center backdrop-blur-sm",
          inView
            ? "border-cyan/35 bg-cyan/5 shadow-[0_0_40px_rgba(34,211,238,0.08)]"
            : "border-white/10 bg-surface/40",
        )}
      >
        <p className="font-display text-[10px] tracking-[0.28em] text-muted">
          {String(index + 1).padStart(2, "0")}
        </p>
        <p className="mt-3 font-display text-sm tracking-[0.22em] text-foreground sm:text-base">
          {label}
        </p>
      </motion.div>
    </div>
  );
}

export function Technology() {
  const { techStage, setTechStage } = useExperience();

  return (
    <section
      id="technology"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="technology-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_55%)]" />
      <Container className="relative">
        <SectionLabel number="06" label="TECHNOLOGY" />
        <SectionReveal>
          <h2
            id="technology-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
          >
            アイデアを、仕組みに変える。
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.06}>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            構想から成長まで。AIと自動化、システム開発を一つの流れとして設計します。
          </p>
        </SectionReveal>

        <div className="relative mt-12">
          <div className="pointer-events-none absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-primary/20 via-cyan/40 to-primary/20" />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-8 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-cyan to-primary"
            animate={{
              height: `${((techStage + 1) / TECH_FLOW.length) * 100}%`,
            }}
            transition={{ duration: 0.45 }}
            style={{ maxHeight: "calc(100% - 4rem)" }}
          />

          <div className="relative z-10 space-y-2">
            {TECH_FLOW.map((item, index) => (
              <TechStage
                key={item}
                index={index}
                label={item}
                onActivate={setTechStage}
              />
            ))}
          </div>
        </div>

        <SectionCTA
          title="アイデアを、実行可能な仕組みへ。"
          description="現状の業務課題から、最適な実装ステップをご提案します。"
        />
      </Container>
    </section>
  );
}
