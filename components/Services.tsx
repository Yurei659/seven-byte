"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionCTA } from "@/components/ui/SectionCTA";

const icons = [
  <svg key="ai" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
  </svg>,
  <svg key="auto" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12h10M14 12l-3-3M14 12l-3 3" />
    <rect x="16" y="7" width="4" height="10" rx="1" />
  </svg>,
  <svg key="sys" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <rect x="3" y="4" width="18" height="6" rx="1" />
    <rect x="3" y="14" width="8" height="6" rx="1" />
    <rect x="13" y="14" width="8" height="6" rx="1" />
  </svg>,
];

export function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="services-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.07),transparent_48%)]" />
      <Container className="relative">
        <SectionLabel number="02" label="SERVICES" />
        <SectionReveal>
          <h2
            id="services-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
          >
            企業のためのスマートソリューション
          </h2>
        </SectionReveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <SectionReveal key={service.id} delay={index * 0.07}>
              <motion.article
                data-cursor="interactive"
                whileHover={reducedMotion ? undefined : { y: -5, scale: 1.01 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface/65 p-6 backdrop-blur-sm sm:p-7"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 glow-line transition-transform duration-500 group-hover:scale-x-100" />

                <div className="relative flex items-start justify-between gap-3">
                  <p className="font-display text-xs tracking-[0.28em] text-cyan">{service.id}</p>
                  <div className="h-16 w-16 shrink-0 transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20">
                    <ServiceIcon index={index} />
                  </div>
                </div>

                <div className="relative mt-2 flex items-center gap-3 text-foreground">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cyan transition-colors duration-300 group-hover:border-cyan/35 group-hover:bg-cyan/10">
                    {icons[index]}
                  </span>
                  <h3 className="font-jp text-lg font-medium tracking-tight sm:text-xl">
                    {service.title}
                  </h3>
                </div>

                <p className="relative mt-5 flex-1 font-jp text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <div className="relative mt-6 flex items-center gap-2 font-display text-[10px] tracking-[0.22em] text-muted/70 transition-colors duration-300 group-hover:text-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                  SYSTEM READY
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>

        <SectionCTA
          title="どのサービスから始めるべきか、一緒に整理します。"
          description="AI・業務自動化・システム開発のご相談は、お気軽にお問い合わせください。"
        />
      </Container>
    </section>
  );
}
