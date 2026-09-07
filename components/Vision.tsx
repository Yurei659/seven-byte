"use client";

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { SectionCTA } from "@/components/ui/SectionCTA";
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
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1),transparent_55%)]" />

      <Container className="relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <SectionLabel number="04" label="VISION" />
            <SectionReveal>
              <h2
                id="vision-title"
                className="max-w-xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
              >
                テクノロジーを、もっと身近に。
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <div className="mt-6 max-w-lg space-y-4 font-jp text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  テクノロジーは、一部の大企業だけのものではありません。
                </p>
                <p>
                  AI、Automation、System。正しく組み合わせることで、
                  あらゆる企業が、もっと自由に、もっと速く、もっと強くなれる。
                </p>
                <p className="text-foreground">
                  Seven Byteは、その未来を一緒につくります。
                </p>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.12} className="relative">
            <div
              ref={ref}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/40"
            >
              <div className="relative h-[300px] sm:h-[380px] lg:h-[440px]">
                {visible ? <VisionNetwork /> : <SceneFallback label="FUTURE NETWORK" />}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
                  <p className="font-display text-[10px] tracking-[0.28em] text-cyan sm:text-xs">
                    DIGITAL CORE → ENTERPRISE NETWORK
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>

        <SectionCTA
          title="次の一歩を、テクノロジーで。"
          description="まずは課題と目標を共有ください。最適な進め方をご提案します。"
        />
      </Container>
    </section>
  );
}
