"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { TECH_FLOW } from "@/lib/constants";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useIsMobile, useWebGLSupport } from "@/lib/hooks";
import { createSeededRandom } from "@/lib/utils";

function FlowParticles({
  points,
  reduced,
}: {
  points: THREE.Vector3[];
  reduced: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const count = reduced ? 28 : 56;
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const progressRef = useRef({ count: -1, data: new Float32Array(0) });

  useFrame((_, delta) => {
    if (!ref.current || points.length < 2) return;

    if (progressRef.current.count !== count) {
      const random = createSeededRandom(91);
      progressRef.current = {
        count,
        data: Float32Array.from({ length: count }, () => random()),
      };
    }

    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const prog = progressRef.current.data;

    for (let i = 0; i < count; i += 1) {
      prog[i] = (prog[i] + delta * (0.08 + (i % 5) * 0.01)) % 1;
      const scaled = prog[i] * (points.length - 1);
      const index = Math.floor(scaled);
      const next = Math.min(index + 1, points.length - 1);
      const t = scaled - index;
      const current = points[index];
      const target = points[next];
      attr.setXYZ(
        i,
        THREE.MathUtils.lerp(current.x, target.x, t),
        THREE.MathUtils.lerp(current.y, target.y, t) + Math.sin(prog[i] * Math.PI * 2 + i) * 0.05,
        THREE.MathUtils.lerp(current.z, target.z, t),
      );
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#22D3EE"
        size={0.04}
        transparent
        opacity={0.85}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function TechnologyFlowScene({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    const span = reduced ? 2.6 : 3.4;
    return TECH_FLOW.map((_, i) => {
      const t = i / (TECH_FLOW.length - 1);
      return new THREE.Vector3((t - 0.5) * span * 2, Math.sin(t * Math.PI) * 0.35, 0);
    });
  }, [reduced]);

  const lineGeo = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(nodes);
  }, [nodes]);

  const connectionLine = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color: "#3B82F6",
      transparent: true,
      opacity: 0.45,
    });
    return new THREE.Line(lineGeo, material);
  }, [lineGeo]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={group}>
      <primitive object={connectionLine} />
      {nodes.map((node, index) => (
        <mesh key={TECH_FLOW[index]} position={node}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color={index === nodes.length - 1 ? "#22D3EE" : "#3B82F6"}
            emissive={index === nodes.length - 1 ? "#22D3EE" : "#2563EB"}
            emissiveIntensity={1.1}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      ))}
      <FlowParticles points={nodes} reduced={reduced} />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 2, 3]} intensity={1} color="#3B82F6" />
    </group>
  );
}

export function TechnologyFlow() {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();

  if (!webgl) {
    return <SceneFallback label="IDEA → GROWTH" />;
  }

  return (
    <div className="h-full w-full">
      <Suspense fallback={<SceneFallback label="IDEA → GROWTH" />}>
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.55]}
          camera={{ position: [0, 0, isMobile ? 5.6 : 5.4], fov: 40 }}
          gl={{ antialias: !isMobile, alpha: true, premultipliedAlpha: false }}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <TechnologyFlowScene reduced={isMobile} />
          <AdaptiveDpr pixelated />
        </Canvas>
      </Suspense>
    </div>
  );
}
