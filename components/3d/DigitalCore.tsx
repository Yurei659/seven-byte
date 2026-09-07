"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

type DigitalCoreProps = {
  mouse: { x: number; y: number };
  scrollProgress?: number;
  progressRef?: MutableRefObject<number>;
  intensity?: "hero" | "compact" | "vision";
  reduced?: boolean;
};

function createFibonacciSphere(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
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
}: {
  count: number;
  radius: number;
  color: string;
}) {
  const positions = useMemo(() => createFibonacciSphere(count, radius), [count, radius]);
  const ref = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.08;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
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
}: {
  count: number;
  radius: number;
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
    ref.current.rotation.y -= delta * 0.05;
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
}: {
  radius: number;
  speed: number;
  tilt: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={[tilt, 0.2, 0]}>
      <torusGeometry args={[radius, 0.008, 12, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.45} />
    </mesh>
  );
}

function FloatingShards({ reduced }: { reduced: boolean }) {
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
    group.current.rotation.y = state.clock.elapsedTime * 0.12;
    group.current.children.forEach((child, i) => {
      child.position.y =
        shards[i].position[1] + Math.sin(state.clock.elapsedTime * shards[i].speed + i) * 0.08;
      child.rotation.x += 0.004;
      child.rotation.y += 0.006;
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
}: DigitalCoreProps) {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);

  const config = useMemo(() => {
    if (intensity === "compact") {
      return {
        nodeCount: reduced ? 80 : 140,
        radius: 1.05,
        scale: 0.72,
      };
    }
    if (intensity === "vision") {
      return {
        nodeCount: reduced ? 100 : 180,
        radius: 1.45,
        scale: 1.05,
      };
    }
    return {
      nodeCount: reduced ? 90 : 180,
      radius: 1.25,
      scale: 1,
    };
  }, [intensity, reduced]);

  useFrame((state) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    const progress = progressRef?.current ?? scrollProgress;

    const targetX = mouse.y * 0.18 + progress * 0.2;
    const targetY = mouse.x * 0.22 + t * 0.08;
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetX, 0.04);
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetY, 0.035);

    const breathe = 1 + Math.sin(t * 0.7) * 0.015;
    const scrollScale = 1 + progress * (intensity === "vision" ? 0.35 : 0.12);
    root.current.scale.setScalar(config.scale * breathe * scrollScale);

    if (inner.current) {
      inner.current.rotation.y -= 0.004;
      inner.current.rotation.x += 0.002;
    }

    if (glow.current) {
      const pulse = 0.55 + Math.sin(t * 1.4) * 0.12;
      (glow.current.material as THREE.MeshBasicMaterial).opacity = pulse * 0.28;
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

      <mesh>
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

      <mesh>
        <icosahedronGeometry args={[config.radius, 1]} />
        <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.12} />
      </mesh>

      <CoreNodes count={config.nodeCount} radius={config.radius} color="#22D3EE" />
      <ConnectionLines count={Math.floor(config.nodeCount * 0.55)} radius={config.radius * 0.92} />

      {!reduced && (
        <>
          <OrbitRing radius={1.55} speed={0.1} tilt={Math.PI / 2.4} color="#3B82F6" />
          <OrbitRing radius={1.75} speed={-0.07} tilt={Math.PI / 3.2} color="#22D3EE" />
          <OrbitRing radius={1.35} speed={0.05} tilt={Math.PI / 5} color="#64748B" />
        </>
      )}

      <FloatingShards reduced={reduced} />

      <pointLight position={[2.2, 1.4, 2]} intensity={1.1} color="#3B82F6" distance={8} />
      <pointLight position={[-2, -1.2, -1.5]} intensity={0.75} color="#22D3EE" distance={8} />
    </group>
  );
}
