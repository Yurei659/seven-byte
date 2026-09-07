"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

const pillars = [
  { label: "Understand", ja: "業務を理解する" },
  { label: "Design", ja: "仕組みを設計する" },
  { label: "Build", ja: "システムを実装する" },
] as const;

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="about-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(34,211,238,0.05),transparent_52%)]" />
      <Container className="relative">
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <SectionLabel number="01" label="ABOUT" />
            <SectionReveal>
              <h2
                id="about-title"
                className="font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
              >
                テクノロジーで、
                <br />
                ビジネスの可能性を広げる。
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <div className="mt-6 max-w-lg space-y-4 font-jp text-sm leading-relaxed text-muted sm:text-base">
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
          </div>

          <SectionReveal direction="right" className="relative">
            <div className="relative">
              <div className="glass relative aspect-[5/4] overflow-hidden rounded-2xl sm:aspect-[4/3]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan/8" />
                <div className="absolute inset-0 grid-overlay opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-40 w-40 sm:h-52 sm:w-52">
                    <motion.div
                      className="absolute inset-0 rounded-full border border-cyan/25"
                      animate={reducedMotion ? undefined : { rotate: 360 }}
                      transition={
                        reducedMotion
                          ? undefined
                          : { duration: 28, ease: "linear", repeat: Infinity }
                      }
                    />
                    <motion.div
                      className="absolute inset-6 rounded-full border border-primary/30"
                      animate={reducedMotion ? undefined : { rotate: -360 }}
                      transition={
                        reducedMotion
                          ? undefined
                          : { duration: 22, ease: "linear", repeat: Infinity }
                      }
                    />
                    <div className="absolute inset-14 rounded-full bg-gradient-to-br from-primary/35 to-cyan/25 blur-md" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display text-[10px] tracking-[0.28em] text-muted">
                        UNDERSTAND
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/85 to-transparent p-5">
                  <p className="font-display text-[10px] tracking-[0.28em] text-muted">
                    DATA → INTELLIGENCE → SOLUTION
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {pillars.map((item, index) => (
                  <SectionReveal key={item.label} delay={0.1 + index * 0.05}>
                    <div className="rounded-xl border border-white/8 bg-surface/50 px-4 py-4">
                      <p className="font-display text-[10px] tracking-[0.24em] text-cyan">
                        {String(index + 1).padStart(2, "0")} · {item.label}
                      </p>
                      <p className="mt-2 font-jp text-sm text-foreground">{item.ja}</p>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </Container>
    </section>
  );
}
