"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { SERVICES } from "@/lib/constants";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

function ServiceChapter({
  index,
  onActivate,
}: {
  index: number;
  onActivate: (index: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.55 });
  const reducedMotion = useReducedMotion();
  const { serviceIndex } = useExperience();
  const service = SERVICES[index];
  const active = serviceIndex === index;

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <article
      ref={ref}
      className="flex min-h-[62svh] items-center py-10 sm:min-h-[68vh] lg:min-h-[88vh]"
      aria-labelledby={`service-title-${service.id}`}
      onFocus={() => onActivate(index)}
    >
      <motion.div
        data-cursor="interactive"
        onMouseEnter={() => onActivate(index)}
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "w-full max-w-xl transition-[opacity,transform,filter] duration-500",
          active
            ? "opacity-100"
            : index === serviceIndex + 1
              ? "opacity-40"
              : "opacity-25",
        )}
      >
        <div className="flex items-baseline gap-4">
          <p className="font-display text-4xl tracking-tight text-primary/80 sm:text-5xl">
            {service.id}
          </p>
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-primary/50 to-transparent" />
        </div>

        <p className="mt-6 font-display text-[10px] tracking-[0.28em] text-cyan">
          {service.concept}
        </p>

        <h3
          id={`service-title-${service.id}`}
          className={cn(
            "mt-3 font-jp text-2xl font-medium tracking-tight transition-colors sm:text-3xl",
            active ? "text-foreground" : "text-foreground/70",
          )}
        >
          {service.title}
        </h3>

        <p className="mt-5 max-w-md font-jp text-sm leading-relaxed text-muted sm:text-base">
          {service.description}
        </p>

        <dl
          className={cn(
            "mt-8 grid gap-5 border-t border-white/8 pt-6 transition-opacity duration-400 sm:grid-cols-3",
            active ? "opacity-100" : "opacity-0 lg:opacity-40",
          )}
        >
          <div>
            <dt className="font-display text-[9px] tracking-[0.2em] text-muted/55">
              PROBLEM
            </dt>
            <dd className="mt-2 font-jp text-xs leading-relaxed text-muted">
              {service.problem}
            </dd>
          </div>
          <div>
            <dt className="font-display text-[9px] tracking-[0.2em] text-primary">
              SOLUTION
            </dt>
            <dd className="mt-2 font-jp text-xs leading-relaxed text-muted">
              {service.solution}
            </dd>
          </div>
          <div>
            <dt className="font-display text-[9px] tracking-[0.2em] text-cyan">
              RESULT
            </dt>
            <dd className="mt-2 font-jp text-xs leading-relaxed text-foreground">
              {service.result}
            </dd>
          </div>
        </dl>

        <div
          className={cn(
            "mt-8 transition-opacity duration-300",
            active ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <Button href="#contact" variant="ghost" arrow className="min-h-11 px-0 py-2 text-xs">
            詳しく見る
          </Button>
        </div>
      </motion.div>
    </article>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { serviceIndex, setServiceIndex } = useExperience();

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden"
      aria-labelledby="services-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.06),transparent_48%)]" />

      <Container className="relative">
        <div className="pt-24 sm:pt-28">
          <SectionLabel number="02" label="SERVICES" />
          <h2
            id="services-title"
            className="max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.55rem]"
          >
            企業のためのスマートソリューション
          </h2>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            課題を理解し、最適な仕組みを設計し、成果につながるシステムへ。
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 lg:grid-cols-[140px_minmax(0,1fr)] lg:gap-10">
          {/* Left index rail — desktop sticky editorial */}
          <div className="top-28 hidden h-fit lg:sticky lg:block" aria-hidden={false}>
            <nav aria-label="サービス一覧" className="space-y-1">
              {SERVICES.map((service, index) => {
                const active = index === serviceIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setServiceIndex(index);
                      document
                        .getElementById(`service-title-${service.id}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={cn(
                      "group flex w-full items-center gap-3 py-3 text-left transition-colors",
                      active ? "text-foreground" : "text-muted/45 hover:text-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "font-display text-sm tracking-[0.12em] transition-colors",
                        active ? "text-cyan" : "text-muted/40",
                      )}
                    >
                      {service.id}
                    </span>
                    <span
                      className={cn(
                        "h-px flex-1 transition-all duration-300",
                        active ? "bg-cyan/50" : "bg-white/8 group-hover:bg-white/15",
                      )}
                    />
                  </button>
                );
              })}
            </nav>
            <p className="mt-8 font-display text-[9px] tracking-[0.24em] text-muted/50">
              LAYER {String(serviceIndex + 1).padStart(2, "0")} / 03
            </p>
          </div>

          <div>
            {/* Mobile chapter indicators */}
            <div className="mb-4 flex gap-2 lg:hidden" aria-hidden>
              {SERVICES.map((s, i) => (
                <span
                  key={s.id}
                  className={cn(
                    "h-px flex-1 transition-colors",
                    i === serviceIndex ? "bg-cyan" : i < serviceIndex ? "bg-primary/40" : "bg-white/10",
                  )}
                />
              ))}
            </div>

            {SERVICES.map((_, index) => (
              <ServiceChapter
                key={SERVICES[index].id}
                index={index}
                onActivate={setServiceIndex}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
