"use client";

import { useFrame } from "@react-three/fiber";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useIsMobile, useWebGLSupport } from "@/lib/hooks";
import { createSeededRandom } from "@/lib/utils";

function DataTransformScene({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const particles = useMemo(() => {
    const count = reduced ? 40 : 80;
    const random = createSeededRandom(42);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (random() - 0.5) * 3.2;
      positions[i * 3 + 1] = (random() - 0.5) * 2.4;
      positions[i * 3 + 2] = (random() - 0.5) * 1.8;
    }
    return positions;
  }, [reduced]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh position={[-1.1, 0, 0]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial
          color="#111827"
          emissive="#1E3A8A"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.25}
          wireframe
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#2563EB"
          emissiveIntensity={0.9}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[1.1, 0, 0]}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#0891B2"
          emissiveIntensity={0.85}
          metalness={0.75}
          roughness={0.2}
          wireframe
        />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#22D3EE"
          size={0.025}
          transparent
          opacity={0.7}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} intensity={1} color="#3B82F6" />
      <pointLight position={[-2, -1, 1]} intensity={0.7} color="#22D3EE" />
    </group>
  );
}

export function AboutScene() {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();

  if (!webgl) {
    return <SceneFallback label="DATA → SOLUTION" />;
  }

  return (
    <div className="h-full w-full">
      <Suspense fallback={<SceneFallback label="DATA → SOLUTION" />}>
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.6]}
          camera={{ position: [0, 0, 4], fov: 40 }}
          gl={{ antialias: !isMobile, alpha: true, premultipliedAlpha: false }}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <DataTransformScene reduced={isMobile} />
          <AdaptiveDpr pixelated />
        </Canvas>
      </Suspense>
    </div>
  );
}
