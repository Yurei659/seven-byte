"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SceneFallback } from "@/components/3d/SceneFallback";

const DigitalCoreCanvas = dynamic(
  () =>
    import("@/components/3d/DigitalCoreCanvas").then((mod) => mod.DigitalCoreCanvas),
  {
    ssr: false,
    loading: () => <SceneFallback />,
  },
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollProgressRef.current = latest;
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -48]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reducedMotion ? 1 : 0]);
  const coreY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 64]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden pt-20"
      aria-label="Hero"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_58%)]" />
        <div className="absolute inset-0 grid-overlay opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <Container className="relative grid min-h-[calc(100svh-5rem)] items-center gap-8 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 max-w-xl">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mb-5 font-display text-[11px] tracking-[0.28em] text-cyan sm:text-xs"
          >
            SEVEN BYTE — TECHNOLOGY & INNOVATION
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="font-jp text-[1.95rem] leading-[1.3] font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[3.2rem]"
          >
            ビジネスを変革するテクノロジー。
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-md font-jp text-sm leading-relaxed text-muted sm:text-base"
          >
            AI・業務自動化・システム開発で、
            <br className="hidden sm:block" />
            企業の未来を、もっとスマートに。
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-5 font-jp text-xs tracking-wide text-muted/80 sm:text-sm"
          >
            {SITE.coreMessage}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="#services">サービスを見る</Button>
            <Button href="#about" variant="secondary">
              Seven Byteについて
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: coreY }}
          className="relative z-0 mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none"
          aria-label="Digital Core — 企業の中核を象徴する3Dビジュアル"
        >
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_70%)] blur-2xl" />
          <DigitalCoreCanvas
            intensity="hero"
            scrollProgressRef={scrollProgressRef}
            interactive
            className="absolute inset-0"
          />
        </motion.div>
      </Container>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.7 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden
      >
        <span className="font-display text-[10px] tracking-[0.32em] text-muted">
          SCROLL
        </span>
        <span className="h-7 w-px bg-gradient-to-b from-cyan/65 to-transparent" />
      </motion.div>
    </section>
  );
}
