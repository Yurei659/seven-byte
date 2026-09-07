"use client";

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useInView } from "@/lib/useInView";

const AboutScene = dynamic(
  () => import("@/components/3d/AboutScene").then((mod) => mod.AboutScene),
  { ssr: false, loading: () => <SceneFallback label="DATA → SOLUTION" /> },
);

export function About() {
  const { ref, visible } = useInView<HTMLDivElement>("180px");

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="about-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(34,211,238,0.06),transparent_50%)]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionLabel number="01" label="ABOUT SEVEN BYTE" />
          <SectionReveal>
            <h2
              id="about-title"
              className="font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
            >
              テクノロジーで、
              <br />
              ビジネスを変える。
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="mt-6 max-w-lg font-jp text-sm leading-relaxed text-muted sm:text-base">
              Seven Byteは、AI・業務自動化・システム開発を通じて、企業の課題をテクノロジーで解決する会社です。
            </p>
          </SectionReveal>
          <SectionReveal delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-display text-[10px] tracking-[0.28em] text-cyan">FOCUS</p>
                <p className="mt-2 font-jp text-sm text-foreground">AI・自動化・システム</p>
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[0.28em] text-cyan">POSITION</p>
                <p className="mt-2 font-jp text-sm text-foreground">企業のためのスマートソリューション</p>
              </div>
            </div>
          </SectionReveal>
        </div>

        <SectionReveal direction="right" className="relative">
          <div ref={ref} className="glass relative aspect-[4/3] overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan/10" />
            {visible ? <AboutScene /> : <SceneFallback label="DATA → SOLUTION" />}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/80 to-transparent p-5">
              <p className="font-display text-[10px] tracking-[0.3em] text-muted">
                DATA → INTELLIGENCE → SOLUTION
              </p>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
