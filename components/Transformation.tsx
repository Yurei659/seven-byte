"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TRANSFORMATION_COLUMNS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function Transformation() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const midGlow = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0.15, 1, 0.25]);

  return (
    <section
      id="transformation"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="transformation-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.08),transparent_52%)]" />
        <div className="absolute inset-0 grid-overlay opacity-35" />
      </div>

      <Container className="relative">
        <SectionLabel number="04" label="TRANSFORMATION" />
        <SectionReveal>
          <h2
            id="transformation-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
          >
            BUSINESS TRANSFORMATION
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.06}>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            複雑な業務を整理し、データと仕組みをつなぎ、成長できる運用へ変えていきます。
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          <TransformPanel
            label="BEFORE"
            tone="muted"
            items={TRANSFORMATION_COLUMNS.before}
            delay={0}
          />
          <Arrow delay={0.1} />
          <motion.div style={{ opacity: midGlow }}>
            <TransformPanel
              label="SEVEN BYTE"
              tone="brand"
              items={TRANSFORMATION_COLUMNS.core}
              delay={0.14}
              emphasize
            />
          </motion.div>
          <Arrow delay={0.2} />
          <TransformPanel
            label="AFTER"
            tone="success"
            items={TRANSFORMATION_COLUMNS.after}
            delay={0.24}
          />
        </div>
      </Container>
    </section>
  );
}

function Arrow({ delay }: { delay: number }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className="flex items-center justify-center py-1 lg:px-1"
    >
      <span className="font-display text-xs tracking-[0.2em] text-cyan/70">↓</span>
      <span className="mx-2 hidden h-px w-8 bg-gradient-to-r from-primary/40 to-cyan/40 lg:inline-block" />
      <span className="hidden font-display text-xs tracking-[0.2em] text-cyan/70 lg:inline">→</span>
    </motion.div>
  );
}

function TransformPanel({
  label,
  items,
  tone,
  delay,
  emphasize = false,
}: {
  label: string;
  items: readonly string[];
  tone: "muted" | "brand" | "success";
  delay: number;
  emphasize?: boolean;
}) {
  const toneClass =
    tone === "brand"
      ? "border-primary/25 bg-primary/5"
      : tone === "success"
        ? "border-cyan/30 bg-cyan/5 shadow-[0_0_40px_rgba(34,211,238,0.06)]"
        : "border-white/10 bg-white/[0.03]";

  const labelClass =
    tone === "brand" ? "text-primary" : tone === "success" ? "text-cyan" : "text-muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border px-5 py-6 backdrop-blur-sm ${toneClass} ${
        emphasize ? "scale-[1.02]" : ""
      }`}
    >
      <p className={`font-display text-[10px] tracking-[0.28em] ${labelClass}`}>{label}</p>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 font-jp text-sm text-foreground">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                tone === "success" ? "bg-cyan" : tone === "brand" ? "bg-primary" : "bg-muted"
              }`}
            />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
