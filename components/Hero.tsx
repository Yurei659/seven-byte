"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollProgressRef.current = latest;
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const coreY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden pt-20"
      aria-label="Hero"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),transparent_55%)]" />
        <div className="absolute inset-0 grid-overlay opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <Container className="relative grid min-h-[calc(100svh-5rem)] items-center gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-5 font-display text-[11px] tracking-[0.32em] text-cyan sm:text-xs"
          >
            SEVEN BYTE — TECHNOLOGY & INNOVATION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-jp text-[2rem] leading-[1.25] font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[3.35rem]"
          >
            ビジネスを変革する
            <br />
            テクノロジー
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="mt-6 max-w-md font-jp text-sm leading-relaxed text-muted sm:text-base"
          >
            AI・業務自動化・システム開発で、企業の未来をつくる。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="#services">サービスを見る</Button>
            <Button href="#contact" variant="secondary">
              お問い合わせ
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: coreY }}
          className="relative z-0 mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none"
          aria-label="Digital Core 3D visualization"
        >
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_70%)] blur-2xl" />
          <DigitalCoreCanvas
            intensity="hero"
            scrollProgressRef={scrollProgressRef}
            interactive
            className="absolute inset-0"
          />
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-display text-[10px] tracking-[0.35em] text-muted">
          SCROLL TO EXPLORE
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-cyan/70 to-transparent" />
      </motion.div>
    </section>
  );
}
