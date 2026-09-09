"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useMemo } from "react";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useIsMobile } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const DigitalCoreCanvas = dynamic(
  () =>
    import("@/components/3d/DigitalCoreCanvas").then((mod) => mod.DigitalCoreCanvas),
  { ssr: false, loading: () => <SceneFallback /> },
);

export function PersistentCore() {
  const { section, coreState } = useExperience();
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 28, mass: 0.35 });

  const opacity = useTransform(smooth, () => {
    if (section === "contact") return 0.22;
    if (section === "about") return 0.48;
    if (section === "problems") return 0.55;
    if (isMobile) {
      if (section === "home") return 0.55;
      if (section === "services" || section === "technology") return 0.28;
      return 0.35;
    }
    if (section === "home") return 0.95;
    if (section === "services") return 0.85;
    if (section === "vision") return 0.9;
    return 0.72;
  });

  const y = useTransform(smooth, [0, 1], [0, reducedMotion || isMobile ? 12 : 64]);
  const scale = useTransform(smooth, [0, 0.4, 1], [
    1,
    section === "vision" ? 1.02 : 0.94,
    section === "vision" || section === "clients" ? 1.08 : 0.88,
  ]);

  const intensity = useMemo(() => {
    if (section === "contact") return "compact" as const;
    if (section === "vision" || section === "clients") return "vision" as const;
    return "hero" as const;
  }, [section]);

  const interactive = section !== "contact" && !isMobile && !reducedMotion;
  const contactCalm = section === "contact";

  // Mobile: Core integrates with chapter, not a fixed competitor over every text block
  const positionClass = isMobile
    ? section === "home"
      ? "right-[-12%] top-[12%] h-[48vw] w-[48vw] min-h-[200px] min-w-[200px] max-h-[300px] max-w-[300px]"
      : "right-[-18%] top-[22%] h-[36vw] w-[36vw] min-h-[140px] min-w-[140px] max-h-[220px] max-w-[220px]"
    : section === "home"
      ? "right-[-4%] top-[8%] h-[min(72vh,680px)] w-[min(58vw,680px)]"
      : section === "services" || section === "technology"
        ? "right-[0%] top-[16%] h-[min(56vh,540px)] w-[min(42vw,520px)]"
        : "right-[2%] top-[18%] h-[min(54vh,520px)] w-[min(44vw,520px)]";

  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none fixed z-[5] transition-[width,height,top,right] duration-700", positionClass)}
      style={{ opacity, y, scale }}
    >
      {/* Digital Field — soft atmosphere crossing the viewport */}
      <div className="absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_68%)] blur-2xl" />
      {!isMobile && (
        <div className="absolute inset-[-35%] opacity-40">
          <div className="absolute left-[8%] top-[30%] h-px w-[42%] signal-line opacity-50" />
          <div className="absolute right-[12%] top-[58%] h-px w-[28%] signal-line opacity-30" />
          <span className="node-dot absolute left-[18%] top-[28%]" />
          <span className="node-dot absolute right-[22%] top-[56%] opacity-60" />
        </div>
      )}
      <DigitalCoreCanvas
        intensity={intensity}
        interactive={interactive}
        coreState={coreState}
        contactCalm={contactCalm}
        className="absolute inset-0"
      />
    </motion.div>
  );
}
