"use client";

import { AdaptiveDpr, AdaptiveEvents, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo, type MutableRefObject } from "react";
import { DigitalCore } from "@/components/3d/DigitalCore";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useIsMobile, useMousePosition, useReducedMotion, useWebGLSupport } from "@/lib/hooks";

type DigitalCoreCanvasProps = {
  className?: string;
  intensity?: "hero" | "compact" | "vision";
  scrollProgress?: number;
  scrollProgressRef?: MutableRefObject<number>;
  interactive?: boolean;
};

function CoreScene({
  intensity,
  scrollProgress,
  scrollProgressRef,
  interactive,
}: {
  intensity: "hero" | "compact" | "vision";
  scrollProgress: number;
  scrollProgressRef?: MutableRefObject<number>;
  interactive: boolean;
}) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const mouse = useMousePosition(interactive && !isMobile && !reducedMotion);

  return (
    <>
      <ambientLight intensity={0.35} />
      <DigitalCore
        mouse={interactive && !reducedMotion ? mouse : { x: 0, y: 0 }}
        scrollProgress={scrollProgress}
        progressRef={scrollProgressRef}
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
  scrollProgressRef,
  interactive = true,
}: DigitalCoreCanvasProps) {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();

  const dpr = useMemo<[number, number]>(() => {
    if (isMobile) return [1, 1.2];
    return [1, 1.6];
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
            premultipliedAlpha: false,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 0, 4.2], fov: 42 }}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <CoreScene
            intensity={intensity}
            scrollProgress={scrollProgress}
            scrollProgressRef={scrollProgressRef}
            interactive={interactive}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
