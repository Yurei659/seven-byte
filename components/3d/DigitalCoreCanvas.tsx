"use client";

import { AdaptiveDpr, AdaptiveEvents, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo, type MutableRefObject } from "react";
import { DigitalCore } from "@/components/3d/DigitalCore";
import { SceneFallback } from "@/components/3d/SceneFallback";
import {
  useDocumentVisible,
  useIsMobile,
  useMousePositionRef,
  useReducedMotion,
  useWebGLSupport,
} from "@/lib/hooks";
import type { CoreState } from "@/lib/experience";

type DigitalCoreCanvasProps = {
  className?: string;
  intensity?: "hero" | "compact" | "vision";
  scrollProgress?: number;
  scrollProgressRef?: MutableRefObject<number>;
  interactive?: boolean;
  coreState?: CoreState;
  contactCalm?: boolean;
};

function CoreScene({
  intensity,
  scrollProgress,
  scrollProgressRef,
  interactive,
  coreState,
  contactCalm,
  paused,
}: {
  intensity: "hero" | "compact" | "vision";
  scrollProgress: number;
  scrollProgressRef?: MutableRefObject<number>;
  interactive: boolean;
  coreState: CoreState;
  contactCalm: boolean;
  paused: boolean;
}) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const mouseRef = useMousePositionRef(interactive && !isMobile && !reducedMotion);
  const zeroRef = useMousePositionRef(false);

  return (
    <>
      <ambientLight intensity={0.32} />
      <DigitalCore
        mouseRef={interactive && !reducedMotion ? mouseRef : zeroRef}
        scrollProgress={scrollProgress}
        progressRef={scrollProgressRef}
        intensity={intensity}
        reduced={isMobile || reducedMotion}
        coreState={reducedMotion ? "CORE_IDLE" : coreState}
        contactCalm={contactCalm}
        paused={paused}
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
  coreState = "CORE_IDLE",
  contactCalm = false,
}: DigitalCoreCanvasProps) {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();
  const visible = useDocumentVisible();

  const dpr = useMemo<[number, number]>(() => {
    if (isMobile) return [1, 1.1];
    return [1, 1.5];
  }, [isMobile]);

  if (!webgl) {
    return <SceneFallback className={className} />;
  }

  return (
    <div className={`relative h-full w-full ${className}`}>
      <Suspense fallback={<SceneFallback />}>
        <Canvas
          dpr={dpr}
          frameloop={visible ? "always" : "never"}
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
            coreState={coreState}
            contactCalm={contactCalm}
            paused={!visible}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
