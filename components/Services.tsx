"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { SERVICES } from "@/lib/constants";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionCTA } from "@/components/ui/SectionCTA";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";

const serviceCopy = [
  "AIを活用して、\n企業の業務・意思決定・顧客対応をスマートに。",
  "繰り返し作業を自動化し、\n時間とコストを削減。",
  "企業ごとの課題に合わせた、\n柔軟で拡張性の高いシステムを開発。",
] as const;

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
      className="flex min-h-[85vh] items-center py-16 lg:min-h-[100vh]"
      aria-labelledby={`service-title-${service.id}`}
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "w-full max-w-xl rounded-2xl border border-white/10 bg-surface/50 p-6 backdrop-blur-sm sm:p-8",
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
        <p className="mt-5 whitespace-pre-line font-jp text-sm leading-relaxed text-muted sm:text-base">
          {serviceCopy[index]}
        </p>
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
            スクロールしながら、Seven Byteの3つの中核機能がシステムとして立ち上がります。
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
