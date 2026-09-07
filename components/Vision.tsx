"use client";

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useInView } from "@/lib/useInView";

const VisionNetwork = dynamic(
  () => import("@/components/3d/VisionNetwork").then((mod) => mod.VisionNetwork),
  { ssr: false, loading: () => <SceneFallback label="FUTURE NETWORK" /> },
);

export function Vision() {
  const { ref, visible } = useInView<HTMLDivElement>("180px");

  return (
    <section
      id="vision"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="vision-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_55%)]" />

      <Container className="relative">
        <SectionLabel number="04" label="VISION" />
        <SectionReveal>
          <h2
            id="vision-title"
            className="max-w-4xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            テクノロジーで、
            <br />
            ビジネスの未来を変える。
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.12} className="mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/40">
            <div ref={ref} className="relative h-[320px] sm:h-[420px] lg:h-[520px]">
              {visible ? <VisionNetwork /> : <SceneFallback label="FUTURE NETWORK" />}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                <p className="font-display text-[10px] tracking-[0.32em] text-cyan sm:text-xs">
                  DIGITAL CORE → ENTERPRISE NETWORK
                </p>
                <p className="mt-3 max-w-md font-jp text-sm text-muted">
                  企業のためのスマートソリューション。テクノロジー＆イノベーション。
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
