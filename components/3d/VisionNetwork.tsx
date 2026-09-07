"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { DigitalCore } from "@/components/3d/DigitalCore";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useIsMobile, useWebGLSupport } from "@/lib/hooks";
import { createSeededRandom } from "@/lib/utils";

function NetworkShell({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = reduced ? 90 : 180;
    const random = createSeededRandom(77);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.1 + random() * 0.8;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [reduced]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#94A3B8"
        size={0.02}
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function VisionScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <DigitalCore mouse={{ x: 0.15, y: 0.08 }} scrollProgress={0.55} intensity="vision" reduced={reduced} />
      <NetworkShell reduced={reduced} />
      <ambientLight intensity={0.3} />
    </>
  );
}

export function VisionNetwork() {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();

  if (!webgl) {
    return <SceneFallback label="FUTURE NETWORK" />;
  }

  return (
    <div className="h-full w-full">
      <Suspense fallback={<SceneFallback label="FUTURE NETWORK" />}>
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.6]}
          camera={{ position: [0, 0, 5], fov: 42 }}
          gl={{ antialias: !isMobile, alpha: true, premultipliedAlpha: false }}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <VisionScene reduced={isMobile} />
          <AdaptiveDpr pixelated />
        </Canvas>
      </Suspense>
    </div>
  );
}
