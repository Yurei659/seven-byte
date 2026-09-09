"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const FIELD_LABELS = [
  { text: "AI", x: "58%", y: "22%" },
  { text: "DATA", x: "78%", y: "38%" },
  { text: "NODE", x: "62%", y: "68%" },
  { text: "SIGNAL", x: "88%", y: "58%" },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -48]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reducedMotion ? 1 : 0]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reducedMotion ? 1 : 0.2]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden pt-20"
      aria-label="Hero"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(59,130,246,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_70%,rgba(34,211,238,0.05),transparent_45%)]" />
        <div className="absolute inset-0 grid-overlay opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#06080e] to-transparent" />
      </div>

      {/* Digital Field overlays — behind text, above page bg */}
      <motion.div
        style={{ opacity: fieldOpacity }}
        className="pointer-events-none absolute inset-0 z-[1] hidden md:block"
        aria-hidden
      >
        <div className="absolute left-[42%] top-[28%] h-px w-[28%] signal-line opacity-40" />
        <div className="absolute left-[48%] top-[52%] h-px w-[22%] rotate-[-12deg] signal-line opacity-25" />
        <div className="absolute left-[38%] top-[18%] bottom-[22%] w-px bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
        {FIELD_LABELS.map((label) => (
          <span
            key={label.text}
            className="absolute font-display text-[9px] tracking-[0.28em] text-muted/45"
            style={{ left: label.x, top: label.y }}
          >
            {label.text}
          </span>
        ))}
        <span className="node-dot absolute left-[46%] top-[27%]" />
        <span className="node-dot absolute left-[54%] top-[51%] opacity-70" />
        <span className="absolute left-[44%] top-[72%] font-display text-[9px] tracking-[0.2em] text-cyan/40">
          0x7B · CORE
        </span>
      </motion.div>

      <Container className="relative grid min-h-[calc(100svh-5rem)] items-center gap-8 py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 max-w-xl"
        >
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mb-5 font-display text-[11px] tracking-[0.28em] text-cyan sm:text-xs"
          >
            AI・業務自動化・システム開発
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="font-jp text-[1.95rem] leading-[1.28] font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[3.15rem]"
          >
            ビジネスを、
            <br />
            次のステージへ。
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="mt-6 font-display text-sm tracking-[0.12em] text-cyan sm:text-base"
          >
            AI × 自動化 × システム開発
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-5 max-w-md font-jp text-xs leading-relaxed tracking-wide text-muted/85 sm:text-sm"
          >
            企業の業務をAIとテクノロジーで再設計し、
            <br className="hidden sm:block" />
            生産性・効率・成長を加速させる。
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="#contact" arrow>
              相談する
            </Button>
            <Button href="#services" variant="secondary" arrow>
              サービスを見る
            </Button>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 flex items-center gap-4"
            aria-hidden
          >
            <span className="h-px w-10 bg-primary/40" />
            <span className="font-display text-[9px] tracking-[0.28em] text-muted/60">
              DIGITAL PRECISION
            </span>
          </motion.div>
        </motion.div>

        {/* Spacer for Digital Field / Core crossing the right column */}
        <div className="relative hidden min-h-[420px] lg:block" aria-hidden>
          <div className="absolute inset-y-10 left-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        </div>
      </Container>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95, duration: 0.65 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden
      >
        <span className="font-display text-[10px] tracking-[0.32em] text-muted">
          SCROLL
        </span>
        <span className="h-7 w-px bg-gradient-to-b from-cyan/55 to-transparent" />
      </motion.div>
    </section>
  );
}
