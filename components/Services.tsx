"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { SERVICES } from "@/lib/constants";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionCTA } from "@/components/ui/SectionCTA";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";

function ServiceSlide({
  index,
  onActivate,
}: {
  index: number;
  onActivate: (index: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.55 });
  const reducedMotion = useReducedMotion();
  const service = SERVICES[index];

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <article
      ref={ref}
      className="flex min-h-[70svh] items-center py-12 sm:min-h-[78vh] sm:py-16 lg:min-h-[95vh]"
      aria-labelledby={`service-title-${service.id}`}
    >
      <motion.div
        data-cursor="interactive"
        onMouseEnter={() => onActivate(index)}
        initial={reducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "w-full max-w-xl rounded-2xl border border-white/10 bg-surface/50 p-6 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-cyan/25 hover:shadow-[0_18px_60px_rgba(0,0,0,0.2)] sm:p-8",
          inView ? "opacity-100" : "opacity-45",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-display text-xs tracking-[0.28em] text-cyan">{service.id}</p>
          <div className="h-16 w-16 sm:h-20 sm:w-20">
            <ServiceIcon index={index} />
          </div>
        </div>
        <h3
          id={`service-title-${service.id}`}
          className="mt-4 font-jp text-2xl font-medium tracking-tight text-foreground sm:text-3xl"
        >
          {service.title}
        </h3>
        <p className="mt-5 font-jp text-sm leading-relaxed text-muted sm:text-base">
          {service.description}
        </p>
        <dl className="mt-7 grid gap-4 border-t border-white/8 pt-6 sm:grid-cols-3">
          <div>
            <dt className="font-display text-[9px] tracking-[0.2em] text-muted/60">PROBLEM</dt>
            <dd className="mt-2 font-jp text-xs leading-relaxed text-muted">{service.problem}</dd>
          </div>
          <div>
            <dt className="font-display text-[9px] tracking-[0.2em] text-primary">SOLUTION</dt>
            <dd className="mt-2 font-jp text-xs leading-relaxed text-muted">{service.solution}</dd>
          </div>
          <div>
            <dt className="font-display text-[9px] tracking-[0.2em] text-cyan">RESULT</dt>
            <dd className="mt-2 font-jp text-xs leading-relaxed text-foreground">{service.result}</dd>
          </div>
        </dl>
        <div className="mt-7">
          <Button href="#contact" variant="ghost" className="px-0 py-2 text-xs">
            詳しく見る&nbsp; →
          </Button>
        </div>
        <p className="mt-8 font-display text-[10px] tracking-[0.24em] text-muted/70">
          {String(index + 1).padStart(2, "0")} / 03 · SYSTEM LAYER
        </p>
      </motion.div>
    </article>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { serviceIndex, setServiceIndex } = useExperience();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const railProgress = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden"
      aria-labelledby="services-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.07),transparent_48%)]" />

      <Container className="relative">
        <div className="pt-24 sm:pt-28">
          <SectionLabel number="02" label="SERVICES" />
          <h2
            id="services-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
          >
            企業のためのスマートソリューション
          </h2>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            課題を理解し、最適な仕組みを設計し、成果につながるシステムへ。
          </p>
        </div>

        <div className="relative mt-10 grid gap-8 lg:grid-cols-[180px_1fr]">
          <div className="top-28 hidden h-fit lg:sticky lg:block">
            <p className="font-display text-xs tracking-[0.28em] text-cyan">
              {String(serviceIndex + 1).padStart(2, "0")} / 03
            </p>
            <div className="mt-6 space-y-4">
              {SERVICES.map((service, index) => {
                const active = index === serviceIndex;
                return (
                  <div key={service.id} className="flex items-start gap-3">
                    <div className="relative mt-1 h-10 w-px overflow-hidden bg-white/10">
                      <motion.span
                        className="absolute inset-x-0 top-0 bg-gradient-to-b from-cyan to-primary"
                        animate={{ height: active ? "100%" : index < serviceIndex ? "100%" : "0%" }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>
                    <div>
                      <p
                        className={cn(
                          "font-display text-[11px] tracking-[0.18em] transition-colors",
                          active ? "text-foreground" : "text-muted/55",
                        )}
                      >
                        {service.id}
                      </p>
                      <p
                        className={cn(
                          "mt-1 font-jp text-sm transition-colors",
                          active ? "text-foreground" : "text-muted/50",
                        )}
                      >
                        {service.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            {!reducedMotion && (
              <motion.div
                className="mt-8 h-px origin-left bg-gradient-to-r from-cyan/70 to-transparent"
                style={{ scaleX: railProgress }}
              />
            )}
          </div>

          <div>
            {SERVICES.map((_, index) => (
              <ServiceSlide key={SERVICES[index].id} index={index} onActivate={setServiceIndex} />
            ))}
          </div>
        </div>

        <div className="pb-20">
          <SectionCTA
            title="どのサービスから始めるべきか、一緒に整理します。"
            description="AI・業務自動化・システム開発のご相談は、お気軽にお問い合わせください。"
          />
        </div>
      </Container>
    </section>
  );
}
