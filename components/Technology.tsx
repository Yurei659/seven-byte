"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { TECH_FLOW } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { SectionCTA } from "@/components/ui/SectionCTA";
import { useInView } from "@/lib/useInView";

const TechnologyFlow = dynamic(
  () => import("@/components/3d/TechnologyFlow").then((mod) => mod.TechnologyFlow),
  { ssr: false, loading: () => <SceneFallback label="IDEA → GROWTH" /> },
);

export function Technology() {
  const { ref, visible } = useInView<HTMLDivElement>("180px");

  return (
    <section
      id="technology"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="technology-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_55%)]" />
      <Container className="relative">
        <SectionLabel number="03" label="TECHNOLOGY" />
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

        <SectionReveal delay={0.1} className="mt-10">
          <div className="glass relative overflow-hidden rounded-2xl">
            <div ref={ref} className="relative h-[260px] sm:h-[340px] lg:h-[400px]">
              {visible ? <TechnologyFlow /> : <SceneFallback label="IDEA → GROWTH" />}
            </div>
            <div className="relative z-10 grid grid-cols-2 gap-2 border-t border-white/5 px-3 py-5 sm:grid-cols-3 sm:gap-3 sm:px-6 lg:grid-cols-6">
              {TECH_FLOW.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                  className="text-center"
                >
                  <p className="font-display text-[10px] tracking-[0.2em] text-foreground sm:text-[11px]">
                    {item}
                  </p>
                  {index < TECH_FLOW.length - 1 && (
                    <p className="mt-2 hidden font-display text-[10px] text-cyan/80 lg:block">↓</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionCTA
          title="アイデアを、実行可能な仕組みへ。"
          description="現状の業務課題から、最適な実装ステップをご提案します。"
        />
      </Container>
    </section>
  );
}
