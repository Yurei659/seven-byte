"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function FinalCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="final-cta-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-25" />

      <Container className="relative text-center">
        <SectionReveal>
          <div className="relative mx-auto max-w-3xl">
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15"
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [0.94, 1.06, 0.94], opacity: [0.25, 0.45, 0.25] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }
            />

            <p className="relative font-display text-[10px] tracking-[0.32em] text-cyan">
              NEXT STAGE
            </p>

            <h2
              id="final-cta-title"
              className="relative mx-auto mt-6 font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              あなたのビジネスを、
              <br />
              次のステージへ。
            </h2>

            <p className="relative mx-auto mt-7 max-w-lg font-jp text-sm leading-relaxed text-muted sm:text-base">
              AI・自動化・システム開発について、
              <br />
              まずはお気軽にご相談ください。
            </p>

            <div className="relative mt-10">
              <Button href="#contact" variant="strong" arrow className="min-h-12 px-10 text-base">
                無料で相談する
              </Button>
            </div>

            <div
              className="relative mx-auto mt-14 flex items-center justify-center gap-4"
              aria-hidden
            >
              <span className="h-px w-10 bg-primary/35" />
              <span className="font-display text-[9px] tracking-[0.28em] text-muted/50">
                AI → AUTOMATION → SYSTEM → GROWTH
              </span>
              <span className="h-px w-10 bg-cyan/30" />
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
