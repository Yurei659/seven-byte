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
    if (section === "contact") return 0.28;
    if (section === "about") return 0.55;
    if (isMobile) return 0.45;
    return 0.92;
  });

  const y = useTransform(smooth, [0, 1], [0, reducedMotion || isMobile ? 20 : 80]);
  const scale = useTransform(smooth, [0, 0.45, 1], [1, 0.96, section === "vision" ? 1.05 : 0.9]);

  const intensity = useMemo(() => {
    if (section === "contact") return "compact" as const;
    if (section === "vision") return "vision" as const;
    return "hero" as const;
  }, [section]);

  const interactive = section !== "contact" && !isMobile && !reducedMotion;

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none fixed z-[5]",
        isMobile
          ? "right-[-8%] top-[18%] h-[42vw] w-[42vw] min-h-[180px] min-w-[180px] max-h-[280px] max-w-[280px]"
          : "right-[2%] top-[18%] h-[min(58vh,560px)] w-[min(46vw,560px)]",
      )}
      style={{ opacity, y, scale }}
    >
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_70%)] blur-2xl" />
      <DigitalCoreCanvas
        intensity={intensity}
        interactive={interactive}
        coreState={coreState}
        className="absolute inset-0"
      />
    </motion.div>
  );
}
