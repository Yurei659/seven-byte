"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_STEPS } from "@/lib/experience";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { useIsMobile } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function ExperienceProgress() {
  const { section } = useExperience();
  const isMobile = useIsMobile();

  if (isMobile || section === "home") return null;

  const activeIndex = EXPERIENCE_STEPS.findIndex((step) => step.id === section);

  return (
    <nav
      aria-label="体験の進行状況"
      className="pointer-events-none fixed left-5 top-1/2 z-[40] hidden -translate-y-1/2 flex-col gap-3 xl:flex"
    >
      {EXPERIENCE_STEPS.map((step, index) => {
        const active = step.id === section;
        const passed = activeIndex > index;
        return (
          <a
            key={step.id}
            href={`#${step.id}`}
            className="pointer-events-auto group flex items-center gap-3"
          >
            <span
              className={cn(
                "font-display text-[10px] tracking-[0.2em] transition-colors",
                active ? "text-cyan" : passed ? "text-foreground/70" : "text-muted/50",
              )}
            >
              {step.number}
            </span>
            <span className="relative h-8 w-px overflow-hidden bg-white/10">
              <motion.span
                className="absolute inset-x-0 top-0 bg-gradient-to-b from-cyan to-primary"
                animate={{ height: active || passed ? "100%" : "0%" }}
                transition={{ duration: 0.35 }}
              />
            </span>
            <span
              className={cn(
                "font-display text-[10px] tracking-[0.18em] transition-opacity",
                active ? "opacity-100 text-foreground" : "opacity-0 group-hover:opacity-70 text-muted",
              )}
            >
              {step.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
