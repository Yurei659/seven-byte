"use client";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

const pillars = [
  { label: "Understand", ja: "業務を理解する", code: "01" },
  { label: "Design", ja: "仕組みを設計する", code: "02" },
  { label: "Build", ja: "システムを実装する", code: "03" },
] as const;

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="about-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(34,211,238,0.04),transparent_50%)]" />
      <Container className="relative">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <SectionLabel number="01" label="ABOUT" />
            <SectionReveal>
              <h2
                id="about-title"
                className="max-w-xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
              >
                テクノロジーで、
                <br />
                ビジネスの可能性を広げる。
              </h2>
            </SectionReveal>

            <div className="editorial-rule mt-8 max-w-md" />

            <SectionReveal delay={0.08}>
              <div className="mt-8 max-w-lg space-y-5 font-jp text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Seven Byteは、企業の業務課題に向き合うテクノロジーパートナーです。
                  AI・業務自動化・システム開発を通じて、日々の業務をよりスマートに整えます。
                </p>
                <p>
                  単にシステムを作るのではなく、業務を理解し、仕組みを設計し、
                  ビジネスそのものをより扱いやすく変えていきます。
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.14} className="mt-10">
              <p className="font-display text-[10px] tracking-[0.28em] text-muted/70">
                DATA → INTELLIGENCE → SOLUTION
              </p>
            </SectionReveal>
          </div>

          <SectionReveal direction="right" className="relative lg:pt-10">
            <div className="relative border-l border-white/10 pl-6 sm:pl-8">
              <span
                aria-hidden
                className="absolute -left-[3px] top-0 h-1.5 w-1.5 bg-cyan"
              />
              <ol className="space-y-8">
                {pillars.map((item, index) => (
                  <li key={item.label} className="relative">
                    {index < pillars.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute -left-[2.05rem] top-6 h-[calc(100%+0.5rem)] w-px bg-gradient-to-b from-primary/35 to-transparent sm:-left-[2.55rem]"
                      />
                    )}
                    <p className="font-display text-[10px] tracking-[0.24em] text-primary">
                      {item.code} · {item.label}
                    </p>
                    <p className="mt-2 font-jp text-base text-foreground sm:text-lg">
                      {item.ja}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </SectionReveal>
        </div>
      </Container>
    </section>
  );
}
