"use client";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

const EQUATION = ["AI", "AUTOMATION", "SYSTEM"] as const;

export function Vision() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="vision-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(59,130,246,0.09),transparent_55%)]" />

      <Container className="relative">
        <div className="grid max-w-3xl items-end gap-12 lg:max-w-none lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionLabel number="07" label="VISION" />
            <SectionReveal>
              <h2
                id="vision-title"
                className="max-w-xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.7rem]"
              >
                テクノロジーは、
                <br />
                企業の可能性を広げる。
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <div className="mt-7 max-w-lg space-y-4 font-jp text-sm leading-relaxed text-muted sm:text-base">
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
          </div>

          <SectionReveal delay={0.1} className="relative">
            <div className="border-l border-white/10 pl-6 sm:pl-8">
              <p className="font-display text-[10px] tracking-[0.28em] text-muted/60">
                EQUATION
              </p>
              <ul className="mt-6 space-y-4">
                {EQUATION.map((term, i) => (
                  <li key={term} className="flex items-center gap-3">
                    <span className="font-display text-sm tracking-[0.2em] text-foreground">
                      {term}
                    </span>
                    {i < EQUATION.length - 1 && (
                      <span className="font-display text-xs text-cyan/60">+</span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="editorial-rule my-6 max-w-[140px]" />
              <p className="font-display text-sm tracking-[0.22em] text-cyan">
                BUSINESS GROWTH
              </p>
              <p className="mt-4 font-display text-[9px] tracking-[0.24em] text-muted/50">
                CORE_GROWTH
              </p>
            </div>
          </SectionReveal>
        </div>
      </Container>
    </section>
  );
}
