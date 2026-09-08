"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function FinalCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="final-cta-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />
      <Container className="relative">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/55 px-5 py-14 text-center backdrop-blur-md sm:px-10 sm:py-20">
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/10"
              animate={reducedMotion ? undefined : { scale: [0.92, 1.08, 0.92], opacity: [0.3, 0.55, 0.3] }}
              transition={reducedMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <p className="relative font-display text-[10px] tracking-[0.3em] text-cyan">
              NEXT STAGE
            </p>
            <h2
              id="final-cta-title"
              className="relative mx-auto mt-5 max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              あなたのビジネスを、
              <br />
              次のステージへ。
            </h2>
            <p className="relative mx-auto mt-6 max-w-lg font-jp text-sm leading-relaxed text-muted sm:text-base">
              AI・自動化・システム開発について、
              <br />
              まずはお気軽にご相談ください。
            </p>
            <div className="relative mt-9">
              <Button href="#contact" className="min-h-12 px-8">
                無料で相談する&nbsp; →
              </Button>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
