"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo } from "react";
import { AdaptiveDpr, AdaptiveEvents, Preload } from "@react-three/drei";
import { DigitalCore } from "@/components/3d/DigitalCore";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useIsMobile, useMousePosition, useReducedMotion, useWebGLSupport } from "@/lib/hooks";

type DigitalCoreCanvasProps = {
  className?: string;
  intensity?: "hero" | "compact" | "vision";
  scrollProgress?: number;
  interactive?: boolean;
};

function CoreScene({
  intensity,
  scrollProgress,
  interactive,
}: {
  intensity: "hero" | "compact" | "vision";
  scrollProgress: number;
  interactive: boolean;
}) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const mouse = useMousePosition(interactive && !isMobile && !reducedMotion);

  return (
    <>
      <color attach="background" args={["#00000000"]} />
      <ambientLight intensity={0.35} />
      <DigitalCore
        mouse={interactive && !reducedMotion ? mouse : { x: 0, y: 0 }}
        scrollProgress={scrollProgress}
        intensity={intensity}
        reduced={isMobile || reducedMotion}
      />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <Preload all />
    </>
  );
}

export function DigitalCoreCanvas({
  className = "",
  intensity = "hero",
  scrollProgress = 0,
  interactive = true,
}: DigitalCoreCanvasProps) {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();

  const dpr = useMemo<[number, number]>(() => {
    if (isMobile) return [1, 1.25];
    return [1, 1.75];
  }, [isMobile]);

  if (!webgl) {
    return <SceneFallback className={className} />;
  }

  return (
    <div className={`relative h-full w-full ${className}`}>
      <Suspense fallback={<SceneFallback />}>
        <Canvas
          dpr={dpr}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 0, 4.2], fov: 42 }}
          style={{ background: "transparent" }}
        >
          <CoreScene
            intensity={intensity}
            scrollProgress={scrollProgress}
            interactive={interactive}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
