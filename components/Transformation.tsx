"use client";

import { motion } from "framer-motion";
import { TRANSFORM_FLOW } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function Transformation() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="transformation-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 grid-overlay opacity-40" />
      </div>

      <Container className="relative">
        <SectionReveal>
          <h2
            id="transformation-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            ビジネスを、もっとスマートに。
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.08}>
          <p className="mt-6 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            テクノロジーは、単なるツールではありません。ビジネスそのものを変える力です。
          </p>
        </SectionReveal>

        <div className="mt-14 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-0">
          {TRANSFORM_FLOW.map((step, index) => (
            <div key={step} className="flex flex-1 flex-col items-center md:flex-row">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`relative w-full rounded-2xl border px-4 py-6 text-center backdrop-blur-sm ${
                  index === 0
                    ? "border-white/10 bg-white/[0.03]"
                    : index === TRANSFORM_FLOW.length - 1
                      ? "border-cyan/30 bg-cyan/5 shadow-[0_0_40px_rgba(34,211,238,0.08)]"
                      : "border-primary/20 bg-primary/5"
                }`}
              >
                <p className="font-display text-[10px] tracking-[0.28em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p
                  className={`mt-3 font-display text-xs tracking-[0.16em] sm:text-[13px] ${
                    index === TRANSFORM_FLOW.length - 1 ? "text-cyan" : "text-foreground"
                  }`}
                >
                  {step}
                </p>
                {index === TRANSFORM_FLOW.length - 1 && (
                  <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_70%)]" />
                )}
              </motion.div>

              {index < TRANSFORM_FLOW.length - 1 && (
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.15 }}
                  className="flex h-8 w-px items-center justify-center md:h-auto md:w-8"
                >
                  <span className="hidden h-px w-full bg-gradient-to-r from-primary/50 to-cyan/50 md:block" />
                  <span className="block h-full w-px bg-gradient-to-b from-primary/50 to-cyan/50 md:hidden" />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
