"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

const ServiceOrb = dynamic(
  () => import("@/components/3d/ServiceOrb").then((mod) => mod.ServiceOrb),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-12 w-12 rounded-full border border-cyan/20" />
      </div>
    ),
  },
);

const icons = [
  <svg key="ai" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
  </svg>,
  <svg key="auto" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 12h10M14 12l-3-3M14 12l-3 3" />
    <rect x="16" y="7" width="4" height="10" rx="1" />
  </svg>,
  <svg key="sys" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="3" y="4" width="18" height="6" rx="1" />
    <rect x="3" y="14" width="8" height="6" rx="1" />
    <rect x="13" y="14" width="8" height="6" rx="1" />
  </svg>,
  <svg key="smart" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M12 3l2.2 6.2L21 12l-6.8 2.8L12 21l-2.2-6.2L3 12l6.8-2.8L12 3z" />
  </svg>,
];

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="services-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08),transparent_45%)]" />
      <Container className="relative">
        <SectionLabel number="02" label="SERVICES" />
        <SectionReveal>
          <h2
            id="services-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            企業のためのスマートソリューション
          </h2>
        </SectionReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <SectionReveal key={service.id} delay={index * 0.06}>
              <motion.article
                data-cursor="interactive"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-surface/70 p-6 shadow-[0_0_0_1px_rgba(59,130,246,0.04)] backdrop-blur-sm sm:p-8"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-line opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xs tracking-[0.28em] text-cyan">{service.id}</p>
                    <div className="mt-5 flex items-center gap-3 text-foreground">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cyan">
                        {icons[index]}
                      </span>
                      <h3 className="font-display text-lg tracking-[0.12em] sm:text-xl">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-5 max-w-sm font-jp text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>
                  <div className="h-24 w-24 shrink-0 sm:h-28 sm:w-28">
                    <ServiceOrb index={index} />
                  </div>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
