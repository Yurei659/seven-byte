"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { TECH_FLOW } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useInView } from "@/lib/useInView";

const TechnologyFlow = dynamic(
  () => import("@/components/3d/TechnologyFlow").then((mod) => mod.TechnologyFlow),
  { ssr: false, loading: () => <SceneFallback label="AI → BUSINESS" /> },
);

export function Technology() {
  const { ref, visible } = useInView<HTMLDivElement>("180px");

  return (
    <section
      id="technology"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="technology-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.07),transparent_55%)]" />
      <Container className="relative">
        <SectionLabel number="03" label="TECHNOLOGY" />
        <SectionReveal>
          <h2
            id="technology-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            テクノロジーを、ビジネスの力へ。
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.1} className="mt-10">
          <div className="glass relative overflow-hidden rounded-2xl">
            <div ref={ref} className="relative h-[280px] sm:h-[360px] lg:h-[420px]">
              {visible ? <TechnologyFlow /> : <SceneFallback label="AI → BUSINESS" />}
            </div>
            <div className="relative z-10 grid grid-cols-2 gap-3 border-t border-white/5 px-4 py-5 sm:grid-cols-5 sm:px-8">
              {TECH_FLOW.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                  className="text-center"
                >
                  <p className="font-display text-[11px] tracking-[0.24em] text-foreground sm:text-xs">
                    {item}
                  </p>
                  {index < TECH_FLOW.length - 1 && (
                    <p className="mt-2 hidden font-display text-[10px] text-cyan sm:block">↓</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
