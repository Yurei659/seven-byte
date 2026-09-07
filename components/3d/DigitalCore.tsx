"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { CORE_STATE_CONFIG, type CoreState } from "@/lib/experience";

type DigitalCoreProps = {
  mouse: { x: number; y: number };
  scrollProgress?: number;
  progressRef?: MutableRefObject<number>;
  intensity?: "hero" | "compact" | "vision";
  reduced?: boolean;
  coreState?: CoreState;
};

function createFibonacciSphere(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * radiusAtY * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * radius;
  }

  return positions;
}

function CoreNodes({
  count,
  radius,
  color,
  speedRef,
}: {
  count: number;
  radius: number;
  color: string;
  speedRef: MutableRefObject<number>;
}) {
  const positions = useMemo(() => createFibonacciSphere(count, radius), [count, radius]);
  const ref = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speedRef.current;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

function ConnectionLines({
  count,
  radius,
  opacityRef,
  speedRef,
}: {
  count: number;
  radius: number;
  opacityRef: MutableRefObject<number>;
  speedRef: MutableRefObject<number>;
}) {
  const geometry = useMemo(() => {
    const points = createFibonacciSphere(count, radius);
    const vertices: number[] = [];
    const maxLinks = Math.min(count, 48);

    for (let i = 0; i < maxLinks; i += 1) {
      const a = i;
      const b = (i + 7) % count;
      const c = (i + 13) % count;
      vertices.push(
        points[a * 3],
        points[a * 3 + 1],
        points[a * 3 + 2],
        points[b * 3],
        points[b * 3 + 1],
        points[b * 3 + 2],
        points[a * 3],
        points[a * 3 + 1],
        points[a * 3 + 2],
        points[c * 3],
        points[c * 3 + 1],
        points[c * 3 + 2],
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return geo;
  }, [count, radius]);

  const ref = useRef<THREE.LineSegments>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * speedRef.current * 0.55;
    const material = ref.current.material as THREE.LineBasicMaterial;
    material.opacity = THREE.MathUtils.lerp(material.opacity, opacityRef.current, 0.08);
  });

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#3B82F6" transparent opacity={0.22} />
    </lineSegments>
  );
}

function OrbitRing({
  radius,
  speed,
  tilt,
  color,
  speedMulRef,
}: {
  radius: number;
  speed: number;
  tilt: number;
  color: string;
  speedMulRef: MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed * speedMulRef.current;
  });

  return (
    <mesh ref={ref} rotation={[tilt, 0.2, 0]}>
      <torusGeometry args={[radius, 0.008, 12, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.45} />
    </mesh>
  );
}

function FloatingShards({
  reduced,
  orbitRef,
}: {
  reduced: boolean;
  orbitRef: MutableRefObject<number>;
}) {
  const group = useRef<THREE.Group>(null);
  const shards = useMemo(() => {
    const count = reduced ? 6 : 10;
    return Array.from({ length: count }, (_, i) => ({
      position: [
        Math.cos((i / count) * Math.PI * 2) * (1.55 + (i % 3) * 0.12),
        Math.sin(i * 1.2) * 0.55,
        Math.sin((i / count) * Math.PI * 2) * (1.35 + (i % 2) * 0.18),
      ] as [number, number, number],
      scale: 0.04 + (i % 3) * 0.015,
      speed: 0.15 + (i % 4) * 0.04,
    }));
  }, [reduced]);

  useFrame((state) => {
    if (!group.current) return;
    const orbit = orbitRef.current;
    group.current.rotation.y = state.clock.elapsedTime * 0.12 * orbit;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, orbit, 0.06));
    group.current.children.forEach((child, i) => {
      child.position.y =
        shards[i].position[1] +
        Math.sin(state.clock.elapsedTime * shards[i].speed * orbit + i) * 0.08;
      child.rotation.x += 0.004 * orbit;
      child.rotation.y += 0.006 * orbit;
    });
  });

  return (
    <group ref={group}>
      {shards.map((shard, index) => (
        <mesh key={index} position={shard.position} scale={shard.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#3B82F6" : "#22D3EE"}
            emissive={index % 2 === 0 ? "#1d4ed8" : "#0891b2"}
            emissiveIntensity={0.55}
            metalness={0.7}
            roughness={0.25}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

export function DigitalCore({
  mouse,
  scrollProgress = 0,
  progressRef,
  intensity = "hero",
  reduced = false,
  coreState = "CORE_IDLE",
}: DigitalCoreProps) {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const nucleus = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);

  const particleSpeedRef = useRef(0.08);
  const lineOpacityRef = useRef(0.22);
  const ringSpeedRef = useRef(1);
  const orbitRef = useRef(1);
  const coreStateRef = useRef(coreState);

  useEffect(() => {
    coreStateRef.current = coreState;
  }, [coreState]);

  const config = useMemo(() => {
    if (intensity === "compact") {
      return {
        nodeCount: reduced ? 70 : 120,
        radius: 1.05,
        scale: 0.72,
      };
    }
    if (intensity === "vision") {
      return {
        nodeCount: reduced ? 90 : 170,
        radius: 1.45,
        scale: 1.05,
      };
    }
    return {
      nodeCount: reduced ? 80 : 160,
      radius: 1.25,
      scale: 1,
    };
  }, [intensity, reduced]);

  useFrame((state) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    const progress = progressRef?.current ?? scrollProgress;
    const visual = CORE_STATE_CONFIG[coreStateRef.current];
    const calmFactor = reduced ? 0.55 : 1 - visual.calm * 0.65;

    particleSpeedRef.current = THREE.MathUtils.lerp(
      particleSpeedRef.current,
      visual.particleSpeed * calmFactor,
      0.06,
    );
    lineOpacityRef.current = THREE.MathUtils.lerp(
      lineOpacityRef.current,
      visual.lineOpacity,
      0.06,
    );
    ringSpeedRef.current = THREE.MathUtils.lerp(
      ringSpeedRef.current,
      visual.ringSpeed * calmFactor,
      0.06,
    );
    orbitRef.current = THREE.MathUtils.lerp(orbitRef.current, visual.shardOrbit, 0.05);

    const targetX = mouse.y * 0.16 + progress * 0.16;
    const targetY = mouse.x * 0.2 + t * visual.rotationSpeed * calmFactor;
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetX, 0.04);
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetY, 0.035);

    const breathe = 1 + Math.sin(t * (0.55 + visual.particleSpeed)) * (0.012 + visual.glowIntensity * 0.02);
    const scrollScale = 1 + progress * (intensity === "vision" || coreStateRef.current === "CORE_GROWTH" ? 0.28 : 0.1);
    const targetScale = config.scale * visual.scale * breathe * scrollScale;
    const current = root.current.scale.x;
    root.current.scale.setScalar(THREE.MathUtils.lerp(current, targetScale, 0.06));

    if (shell.current) {
      const expand = visual.expand;
      shell.current.scale.setScalar(THREE.MathUtils.lerp(shell.current.scale.x, expand, 0.05));
    }

    if (inner.current) {
      inner.current.rotation.y -= 0.0035 * visual.rotationSpeed * 10 * calmFactor;
      inner.current.rotation.x += 0.0018 * calmFactor;
      const mat = inner.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, 1.05 * visual.emissive, 0.06);
    }

    if (nucleus.current) {
      const mat = nucleus.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, 1.5 * visual.emissive, 0.06);
    }

    if (glow.current) {
      const pulse = visual.glowIntensity + Math.sin(t * 1.25) * 0.08;
      (glow.current.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (glow.current.material as THREE.MeshBasicMaterial).opacity,
        pulse,
        0.08,
      );
    }
  });

  return (
    <group ref={root}>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#1E3A8A"
          emissiveIntensity={1.2}
          metalness={0.85}
          roughness={0.2}
          wireframe
        />
      </mesh>

      <mesh ref={nucleus}>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#22D3EE"
          emissiveIntensity={1.8}
          metalness={0.4}
          roughness={0.15}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh ref={glow} scale={1.15}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.22} depthWrite={false} />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[config.radius, 1]} />
        <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.12} />
      </mesh>

      <CoreNodes
        count={config.nodeCount}
        radius={config.radius}
        color="#22D3EE"
        speedRef={particleSpeedRef}
      />
      <ConnectionLines
        count={Math.floor(config.nodeCount * 0.55)}
        radius={config.radius * 0.92}
        opacityRef={lineOpacityRef}
        speedRef={particleSpeedRef}
      />

      {!reduced && (
        <>
          <OrbitRing
            radius={1.55}
            speed={0.1}
            tilt={Math.PI / 2.4}
            color="#3B82F6"
            speedMulRef={ringSpeedRef}
          />
          <OrbitRing
            radius={1.75}
            speed={-0.07}
            tilt={Math.PI / 3.2}
            color="#22D3EE"
            speedMulRef={ringSpeedRef}
          />
          <OrbitRing
            radius={1.35}
            speed={0.05}
            tilt={Math.PI / 5}
            color="#64748B"
            speedMulRef={ringSpeedRef}
          />
        </>
      )}

      <FloatingShards reduced={reduced} orbitRef={orbitRef} />

      <pointLight position={[2.2, 1.4, 2]} intensity={1.1} color="#3B82F6" distance={8} />
      <pointLight position={[-2, -1.2, -1.5]} intensity={0.75} color="#22D3EE" distance={8} />
    </group>
  );
}
