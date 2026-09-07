"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useIsMobile, useWebGLSupport } from "@/lib/hooks";

function MiniOrb({ hue }: { hue: "blue" | "cyan" }) {
  const ref = useRef<THREE.Group>(null);
  const color = hue === "blue" ? "#3B82F6" : "#22D3EE";

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.45;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.25;
  });

  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive={color}
          emissiveIntensity={0.9}
          metalness={0.75}
          roughness={0.2}
          wireframe
        />
      </mesh>
      <mesh scale={0.45}>
        <icosahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>
      <ambientLight intensity={0.4} />
      <pointLight position={[1.5, 1, 2]} intensity={1.1} color={color} />
    </group>
  );
}

export function ServiceOrb({ index }: { index: number }) {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();
  const hue = index % 2 === 0 ? "blue" : "cyan";

  if (!webgl) {
    return (
      <div className="flex h-full w-full items-center justify-center" aria-hidden>
        <div className="h-12 w-12 rounded-full border border-cyan/30 bg-primary/10" />
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-12 w-12 rounded-full border border-cyan/30" />
          </div>
        }
      >
        <Canvas
          dpr={[1, isMobile ? 1.1 : 1.4]}
          camera={{ position: [0, 0, 2.4], fov: 40 }}
          gl={{ antialias: false, alpha: true }}
        >
          <MiniOrb hue={hue} />
        </Canvas>
      </Suspense>
    </div>
  );
}
