"use client";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SectionCTA } from "@/components/ui/SectionCTA";

export function Vision() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="vision-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1),transparent_55%)]" />

      <Container className="relative">
        <div className="grid max-w-3xl items-end gap-10 lg:max-w-none lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <SectionLabel number="07" label="VISION" />
            <SectionReveal>
              <h2
                id="vision-title"
                className="max-w-xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
              >
                テクノロジーは、
                <br />
                企業の可能性を広げる。
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <div className="mt-6 max-w-lg space-y-4 font-jp text-sm leading-relaxed text-muted sm:text-base">
                <p>テクノロジーは、一部の大企業だけのものではありません。</p>
                <p>
                  AI、Automation、System。正しく組み合わせることで、
                  あらゆる企業が、もっと自由に、もっと速く、もっと強くなれる。
                </p>
                <p className="text-foreground">
                  Seven Byteは、未来の成長につながる仕組みを一緒につくります。
                </p>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.14} className="mt-8">
              <p className="font-display text-[10px] tracking-[0.28em] text-cyan">
                AI + AUTOMATION + SYSTEM = GROWTH
              </p>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.1} className="relative hidden lg:block">
            <div className="rounded-2xl border border-white/10 bg-surface/30 p-6">
              <p className="font-display text-[10px] tracking-[0.28em] text-muted">
                CORE STATE
              </p>
              <p className="mt-3 font-display text-sm tracking-[0.18em] text-foreground">
                CORE_GROWTH
              </p>
              <p className="mt-4 font-jp text-sm leading-relaxed text-muted">
                分離していたノードがつながり、構造へ広がり、成長の形になります。
              </p>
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
