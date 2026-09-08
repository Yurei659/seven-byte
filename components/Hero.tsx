"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -56]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, reducedMotion ? 1 : 0]);
  const textBlur = useTransform(scrollYProgress, [0, 0.8], [0, reducedMotion ? 0 : 4]);
  const textFilter = useTransform(textBlur, (v) => `blur(${v}px)`);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden pt-20"
      aria-label="Hero"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_58%)]" />
        <div className="absolute inset-0 grid-overlay opacity-45" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <Container className="relative grid min-h-[calc(100svh-5rem)] items-center gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
            filter: textFilter,
          }}
          className="relative z-10 max-w-xl"
        >
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mb-5 font-display text-[11px] tracking-[0.28em] text-cyan sm:text-xs"
          >
            AI・業務自動化・システム開発
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="font-jp text-[1.95rem] leading-[1.3] font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[3.2rem]"
          >
            ビジネスを、
            <br />
            次のステージへ。
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-md font-jp text-sm leading-relaxed text-muted sm:text-base"
          >
            <span className="font-display text-cyan">AI × 自動化 × システム開発</span>
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-5 font-jp text-xs tracking-wide text-muted/80 sm:text-sm"
          >
            企業の業務をAIとテクノロジーで再設計し、
            <br className="hidden sm:block" />
            生産性・効率・成長を加速させる。
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="#contact">相談する&nbsp; →</Button>
            <Button href="#services" variant="secondary">
              サービスを見る&nbsp; →
            </Button>
          </motion.div>
        </motion.div>

        <div className="relative hidden aspect-square w-full lg:block" aria-hidden />
      </Container>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.7 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden
      >
        <span className="font-display text-[10px] tracking-[0.32em] text-muted">
          SCROLL TO EXPLORE
        </span>
        <span className="h-7 w-px bg-gradient-to-b from-cyan/65 to-transparent" />
      </motion.div>
    </section>
  );
}
