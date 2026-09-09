"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import {
  CONTACT_CALM,
  CORE_STATE_CONFIG,
  type CoreState,
  type SpatialMode,
} from "@/lib/experience";
import type { MouseCoords } from "@/lib/hooks";

type DigitalCoreProps = {
  mouseRef: MutableRefObject<MouseCoords>;
  scrollProgress?: number;
  progressRef?: MutableRefObject<number>;
  intensity?: "hero" | "compact" | "vision";
  reduced?: boolean;
  coreState?: CoreState;
  /** Elevate calm (contact section) without changing state enum */
  contactCalm?: boolean;
  paused?: boolean;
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

function spatialTarget(
  mode: SpatialMode,
  base: THREE.Vector3,
  index: number,
  count: number,
  radius: number,
  t: number,
  drift: number,
): THREE.Vector3 {
  const out = base.clone();
  if (drift < 0.01 || mode === "idle" || mode === "calm") return out;

  if (mode === "organic") {
    const cluster = index % 5;
    const cx = Math.cos((cluster / 5) * Math.PI * 2) * radius * 0.55;
    const cy = Math.sin(cluster * 1.7) * radius * 0.35;
    const cz = Math.sin((cluster / 5) * Math.PI * 2) * radius * 0.55;
    const jitter =
      Math.sin(t * (0.7 + (index % 7) * 0.11) + index) * 0.12 +
      Math.cos(t * 0.45 + index * 0.3) * 0.08;
    out.set(
      THREE.MathUtils.lerp(base.x, cx + jitter, drift),
      THREE.MathUtils.lerp(base.y, cy + jitter * 0.6, drift),
      THREE.MathUtils.lerp(base.z, cz - jitter * 0.4, drift),
    );
    return out;
  }

  if (mode === "orbit") {
    const ring = index % 3;
    const ringR = radius * (0.7 + ring * 0.28);
    const ang = (index / count) * Math.PI * 2 + t * (0.35 + ring * 0.15);
    const y = ((index % 5) - 2) * 0.12;
    out.set(
      THREE.MathUtils.lerp(base.x, Math.cos(ang) * ringR, drift),
      THREE.MathUtils.lerp(base.y, y, drift),
      THREE.MathUtils.lerp(base.z, Math.sin(ang) * ringR, drift),
    );
    return out;
  }

  if (mode === "grid") {
    const side = Math.ceil(Math.cbrt(count));
    const gx = (index % side) - (side - 1) / 2;
    const gy = (Math.floor(index / side) % side) - (side - 1) / 2;
    const gz = Math.floor(index / (side * side)) - (side - 1) / 2;
    const spacing = (radius * 1.35) / Math.max(side - 1, 1);
    out.set(
      THREE.MathUtils.lerp(base.x, gx * spacing, drift),
      THREE.MathUtils.lerp(base.y, gy * spacing, drift),
      THREE.MathUtils.lerp(base.z, gz * spacing * 0.85, drift),
    );
    return out;
  }

  // expand / growth
  const pulse = 1 + Math.sin(t * 0.55) * 0.08;
  const expand = 1 + drift * 0.55 * pulse;
  out.multiplyScalar(THREE.MathUtils.lerp(1, expand, drift));
  return out;
}

function SpatialNodes({
  count,
  radius,
  color,
  speedRef,
  modeRef,
  driftRef,
  reduced,
}: {
  count: number;
  radius: number;
  color: string;
  speedRef: MutableRefObject<number>;
  modeRef: MutableRefObject<SpatialMode>;
  driftRef: MutableRefObject<number>;
  reduced: boolean;
}) {
  const base = useMemo(() => createFibonacciSphere(count, radius), [count, radius]);
  const positions = useMemo(() => new Float32Array(base), [base]);
  const currentRef = useRef(positions);
  const ref = useRef<THREE.Points>(null);
  const baseVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    currentRef.current = new Float32Array(base);
  }, [base]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const attr = ref.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    const mode = modeRef.current;
    const drift = driftRef.current;
    const current = currentRef.current;

    for (let i = 0; i < count; i += 1) {
      baseVec.set(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]);
      const target = spatialTarget(mode, baseVec, i, count, radius, t, drift);
      const ix = i * 3;
      current[ix] = THREE.MathUtils.lerp(current[ix], target.x, 1 - Math.exp(-delta * 2.2));
      current[ix + 1] = THREE.MathUtils.lerp(current[ix + 1], target.y, 1 - Math.exp(-delta * 2.2));
      current[ix + 2] = THREE.MathUtils.lerp(current[ix + 2], target.z, 1 - Math.exp(-delta * 2.2));
    }

    attr.array.set(current);
    attr.needsUpdate = true;

    if (!reduced && mode !== "grid") {
      ref.current.rotation.y += delta * speedRef.current * (mode === "orbit" ? 0.35 : 0.7);
    } else if (mode === "grid") {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, 0, 0.04);
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={reduced ? 0.028 : 0.034}
        sizeAttenuation
        transparent
        opacity={0.88}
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
  signalRef,
}: {
  count: number;
  radius: number;
  opacityRef: MutableRefObject<number>;
  speedRef: MutableRefObject<number>;
  signalRef: MutableRefObject<number>;
}) {
  const geometry = useMemo(() => {
    const points = createFibonacciSphere(count, radius);
    const vertices: number[] = [];
    const maxLinks = Math.min(count, 42);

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
    ref.current.rotation.y -= delta * speedRef.current * 0.45;
    const material = ref.current.material as THREE.LineBasicMaterial;
    const pulse = 1 + Math.sin(performance.now() * 0.002) * 0.08 * signalRef.current;
    material.opacity = THREE.MathUtils.lerp(
      material.opacity,
      opacityRef.current * pulse,
      0.08,
    );
  });

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#3B82F6" transparent opacity={0.2} />
    </lineSegments>
  );
}

function SignalPackets({
  radius,
  signalRef,
  reduced,
}: {
  radius: number;
  signalRef: MutableRefObject<number>;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const count = reduced ? 4 : 8;
  const paths = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        speed: 0.35 + (i % 4) * 0.12,
        offset: i * 0.8,
        radius: radius * (0.85 + (i % 3) * 0.12),
        tilt: (i / count) * Math.PI,
      })),
    [count, radius],
  );

  useFrame((state) => {
    if (!group.current) return;
    const signal = signalRef.current;
    group.current.visible = signal > 0.08;
    group.current.children.forEach((child, i) => {
      const p = paths[i];
      const ang = state.clock.elapsedTime * p.speed * (0.6 + signal) + p.offset;
      child.position.set(
        Math.cos(ang) * p.radius,
        Math.sin(ang * 0.7 + p.tilt) * 0.35,
        Math.sin(ang) * p.radius,
      );
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = 0.35 + signal * 0.55;
    });
  });

  return (
    <group ref={group}>
      {paths.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function OrbitRing({
  radius,
  speed,
  tilt,
  color,
  speedMulRef,
  visible = true,
}: {
  radius: number;
  speed: number;
  tilt: number;
  color: string;
  speedMulRef: MutableRefObject<number>;
  visible?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current || !visible) return;
    ref.current.rotation.z += delta * speed * speedMulRef.current;
  });

  if (!visible) return null;

  return (
    <mesh ref={ref} rotation={[tilt, 0.2, 0]}>
      <torusGeometry args={[radius, 0.007, 10, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} />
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
    const count = reduced ? 5 : 9;
    return Array.from({ length: count }, (_, i) => ({
      position: [
        Math.cos((i / count) * Math.PI * 2) * (1.5 + (i % 3) * 0.1),
        Math.sin(i * 1.2) * 0.5,
        Math.sin((i / count) * Math.PI * 2) * (1.3 + (i % 2) * 0.16),
      ] as [number, number, number],
      scale: 0.035 + (i % 3) * 0.012,
      speed: 0.15 + (i % 4) * 0.04,
    }));
  }, [reduced]);

  useFrame((state) => {
    if (!group.current) return;
    const orbit = orbitRef.current;
    group.current.rotation.y = state.clock.elapsedTime * 0.1 * orbit;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, orbit, 0.06));
    group.current.children.forEach((child, i) => {
      child.position.y =
        shards[i].position[1] +
        Math.sin(state.clock.elapsedTime * shards[i].speed * orbit + i) * 0.07;
      child.rotation.x += 0.003 * orbit;
      child.rotation.y += 0.005 * orbit;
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
            emissiveIntensity={0.5}
            metalness={0.7}
            roughness={0.25}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

export function DigitalCore({
  mouseRef,
  scrollProgress = 0,
  progressRef,
  intensity = "hero",
  reduced = false,
  coreState = "CORE_IDLE",
  contactCalm = false,
  paused = false,
}: DigitalCoreProps) {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const nucleus = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const cameraOffset = useRef({ x: 0, y: 0 });

  const particleSpeedRef = useRef(0.08);
  const lineOpacityRef = useRef(0.2);
  const ringSpeedRef = useRef(1);
  const orbitRef = useRef(1);
  const modeRef = useRef<SpatialMode>("idle");
  const driftRef = useRef(0.1);
  const signalRef = useRef(0.25);
  const coreStateRef = useRef(coreState);
  const contactCalmRef = useRef(contactCalm);

  useEffect(() => {
    coreStateRef.current = coreState;
  }, [coreState]);

  useEffect(() => {
    contactCalmRef.current = contactCalm;
  }, [contactCalm]);

  const config = useMemo(() => {
    if (intensity === "compact") {
      return {
        nodeCount: reduced ? 56 : 100,
        radius: 1.0,
        scale: 0.7,
      };
    }
    if (intensity === "vision") {
      return {
        nodeCount: reduced ? 80 : 150,
        radius: 1.4,
        scale: 1.05,
      };
    }
    return {
      nodeCount: reduced ? 64 : 140,
      radius: 1.22,
      scale: 1,
    };
  }, [intensity, reduced]);

  useFrame((state, delta) => {
    if (!root.current || paused) return;
    const t = state.clock.elapsedTime;
    const progress = progressRef?.current ?? scrollProgress;
    const visual = CORE_STATE_CONFIG[coreStateRef.current];
    const calmBoost = contactCalmRef.current ? CONTACT_CALM : visual.calm;
    const calmFactor = reduced ? 0.5 : 1 - calmBoost * 0.7;

    const targetMode: SpatialMode = contactCalmRef.current
      ? "calm"
      : reduced && visual.mode !== "idle"
        ? visual.mode === "expand"
          ? "expand"
          : "idle"
        : visual.mode;

    modeRef.current = targetMode;
    driftRef.current = THREE.MathUtils.lerp(
      driftRef.current,
      contactCalmRef.current ? 0.05 : reduced ? visual.drift * 0.35 : visual.drift,
      0.05,
    );
    signalRef.current = THREE.MathUtils.lerp(
      signalRef.current,
      contactCalmRef.current ? 0.1 : visual.signal * calmFactor,
      0.06,
    );

    particleSpeedRef.current = THREE.MathUtils.lerp(
      particleSpeedRef.current,
      visual.particleSpeed * calmFactor * (contactCalmRef.current ? 0.35 : 1),
      0.06,
    );
    lineOpacityRef.current = THREE.MathUtils.lerp(
      lineOpacityRef.current,
      visual.lineOpacity * (contactCalmRef.current ? 0.55 : 1),
      0.06,
    );
    ringSpeedRef.current = THREE.MathUtils.lerp(
      ringSpeedRef.current,
      visual.ringSpeed * calmFactor * (contactCalmRef.current ? 0.3 : 1),
      0.06,
    );
    orbitRef.current = THREE.MathUtils.lerp(
      orbitRef.current,
      visual.shardOrbit * (contactCalmRef.current ? 0.7 : 1),
      0.05,
    );

    const mouse = mouseRef.current;
    const parallaxMul = reduced || contactCalmRef.current ? 0 : 1;
    cameraOffset.current.x = THREE.MathUtils.lerp(
      cameraOffset.current.x,
      mouse.x * 0.18 * parallaxMul,
      1 - Math.exp(-delta * 2.5),
    );
    cameraOffset.current.y = THREE.MathUtils.lerp(
      cameraOffset.current.y,
      mouse.y * 0.12 * parallaxMul,
      1 - Math.exp(-delta * 2.5),
    );

    const targetX = cameraOffset.current.y * 0.9 + progress * 0.12;
    const targetY =
      cameraOffset.current.x * 1.1 + t * visual.rotationSpeed * calmFactor;
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetX, 0.04);
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetY, 0.035);
    root.current.position.x = THREE.MathUtils.lerp(
      root.current.position.x,
      cameraOffset.current.x * 0.35,
      0.05,
    );
    root.current.position.y = THREE.MathUtils.lerp(
      root.current.position.y,
      cameraOffset.current.y * 0.25,
      0.05,
    );

    const breathe =
      1 +
      Math.sin(t * (0.5 + visual.particleSpeed)) *
        (0.01 + visual.glowIntensity * 0.018) *
        (contactCalmRef.current ? 0.4 : 1);
    const growthBoost =
      coreStateRef.current === "CORE_GROWTH" || intensity === "vision" ? 0.32 : 0.1;
    const scrollScale = 1 + progress * growthBoost;
    const targetScale =
      config.scale * visual.scale * breathe * scrollScale * (contactCalmRef.current ? 0.92 : 1);
    root.current.scale.setScalar(
      THREE.MathUtils.lerp(root.current.scale.x, targetScale, 0.06),
    );

    if (shell.current) {
      shell.current.scale.setScalar(
        THREE.MathUtils.lerp(shell.current.scale.x, visual.expand, 0.05),
      );
    }

    if (inner.current) {
      inner.current.rotation.y -= 0.003 * visual.rotationSpeed * 10 * calmFactor;
      inner.current.rotation.x += 0.0015 * calmFactor;
      const mat = inner.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        1.0 * visual.emissive * (contactCalmRef.current ? 0.7 : 1),
        0.06,
      );
    }

    if (nucleus.current) {
      const mat = nucleus.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        1.45 * visual.emissive * (contactCalmRef.current ? 0.65 : 1),
        0.06,
      );
    }

    if (glow.current) {
      const pulse =
        visual.glowIntensity * (contactCalmRef.current ? 0.55 : 1) +
        Math.sin(t * 1.15) * 0.06;
      (glow.current.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (glow.current.material as THREE.MeshBasicMaterial).opacity,
        pulse,
        0.08,
      );
    }

    // Subtle camera depth response
    if (!reduced && state.camera) {
      const cam = state.camera;
      const zTarget = 4.2 - mouse.x * 0.08 * parallaxMul - progress * 0.15;
      cam.position.x = THREE.MathUtils.lerp(cam.position.x, mouse.x * 0.12 * parallaxMul, 0.04);
      cam.position.y = THREE.MathUtils.lerp(cam.position.y, mouse.y * 0.08 * parallaxMul, 0.04);
      cam.position.z = THREE.MathUtils.lerp(cam.position.z, zTarget, 0.04);
      cam.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={root}>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#1E3A8A"
          emissiveIntensity={1.15}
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
          emissiveIntensity={1.7}
          metalness={0.4}
          roughness={0.15}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh ref={glow} scale={1.15}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.2} depthWrite={false} />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[config.radius, 1]} />
        <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.1} />
      </mesh>

      <SpatialNodes
        count={config.nodeCount}
        radius={config.radius}
        color="#22D3EE"
        speedRef={particleSpeedRef}
        modeRef={modeRef}
        driftRef={driftRef}
        reduced={reduced}
      />
      <ConnectionLines
        count={Math.floor(config.nodeCount * 0.5)}
        radius={config.radius * 0.9}
        opacityRef={lineOpacityRef}
        speedRef={particleSpeedRef}
        signalRef={signalRef}
      />
      <SignalPackets radius={config.radius} signalRef={signalRef} reduced={reduced} />

      {!reduced && (
        <>
          <OrbitRing
            radius={1.52}
            speed={0.09}
            tilt={Math.PI / 2.4}
            color="#3B82F6"
            speedMulRef={ringSpeedRef}
          />
          <OrbitRing
            radius={1.72}
            speed={-0.06}
            tilt={Math.PI / 3.2}
            color="#22D3EE"
            speedMulRef={ringSpeedRef}
          />
        </>
      )}

      <FloatingShards reduced={reduced} orbitRef={orbitRef} />

      <pointLight position={[2.2, 1.4, 2]} intensity={1.0} color="#3B82F6" distance={8} />
      <pointLight position={[-2, -1.2, -1.5]} intensity={0.7} color="#22D3EE" distance={8} />
    </group>
  );
}
