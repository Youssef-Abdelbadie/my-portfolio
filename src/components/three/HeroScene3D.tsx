"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { useLampTheme } from "@/context/LampThemeContext";
import { useCursor } from "@/context/CursorContext";

function KineticArtifact({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const [boost, setBoost] = useState(0);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const speedMult = 1 + boost * 2.5 + (hovered ? 0.55 : 0);

    if (boost > 0.01) {
      setBoost((b) => Math.max(0, b - delta * 1.4));
    }

    if (groupRef.current) {
      // Smooth pointer parallax tilt
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.38;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.06
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.42 * speedMult;
      coreRef.current.rotation.x = Math.sin(t * 0.6) * 0.25;
      const targetScale = hovered ? 1.07 : 1;
      coreRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.08
      );
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.28 * speedMult;
      wireRef.current.rotation.z += delta * 0.18 * speedMult;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.45 * speedMult;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.14;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.35 * speedMult;
      ringBRef.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.45) * 0.18;
    }
  });

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      pts.push([Math.cos(angle) * 2.15, Math.sin(angle) * 0.6, Math.sin(angle) * 2.15]);
    }
    return pts;
  }, []);

  return (
    <Float speed={2.1} rotationIntensity={0.35} floatIntensity={0.65}>
      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setBoost(1)}
      >
        {/* Distorted metallic/glass core */}
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[1.15, 5]} />
          <MeshDistortMaterial
            color={isDark ? "#0891b2" : "#06b6d4"}
            emissive={isDark ? "#0e7490" : "#0891b2"}
            emissiveIntensity={hovered ? 0.65 : isDark ? 0.35 : 0.18}
            roughness={0.14}
            metalness={0.82}
            distort={hovered ? 0.42 : 0.28}
            speed={hovered ? 3.2 : 1.9}
          />
        </mesh>

        {/* Outer architectural wireframe cage */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color={isDark ? "#22d3ee" : "#0f172a"}
            wireframe
            transparent
            opacity={isDark ? 0.38 : 0.22}
          />
        </mesh>

        {/* Orbital Ring A - Electric Cyan */}
        <mesh ref={ringARef}>
          <torusGeometry args={[2.05, 0.026, 20, 100]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#22d3ee"
            emissiveIntensity={isDark ? 1.1 : 0.45}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Orbital Ring B - Warm Amber */}
        <mesh ref={ringBRef}>
          <torusGeometry args={[2.38, 0.02, 20, 100]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#fbbf24"
            emissiveIntensity={isDark ? 0.95 : 0.4}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Floating satellite nodes */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#22d3ee" : "#fbbf24"}
              emissive={idx % 2 === 0 ? "#06b6d4" : "#f59e0b"}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

class WebGLBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroScene3D() {
  const { theme } = useLampTheme();
  const { setCursor, resetCursor } = useCursor();
  const isDark = theme === "dark";

  const fallback = (
    <div className="flex h-full w-full items-center justify-center rounded-3xl border border-slate-900/10 bg-gradient-to-br from-cyan-500/15 via-transparent to-amber-500/15 dark:border-white/10">
      <div className="h-36 w-36 animate-pulse rounded-full bg-gradient-to-tr from-cyan-400 to-amber-400 opacity-50 blur-xl" />
    </div>
  );

  return (
    <div
      onMouseEnter={() => setCursor("drag", "ORBIT", "#06b6d4")}
      onMouseLeave={resetCursor}
      className="relative h-[360px] w-full sm:h-[440px] lg:h-[520px]"
    >
      <WebGLBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.2, 6.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <ambientLight intensity={isDark ? 0.55 : 0.9} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={isDark ? 1.8 : 2.1}
            color="#ffffff"
          />
          <pointLight
            position={[-4, -2, 3]}
            intensity={isDark ? 3.2 : 1.8}
            color="#06b6d4"
          />
          <pointLight
            position={[3.5, 2.5, -2]}
            intensity={isDark ? 2.8 : 1.5}
            color="#f59e0b"
          />

          <KineticArtifact isDark={isDark} />

          <Sparkles
            count={46}
            scale={5.5}
            size={2.2}
            speed={0.45}
            opacity={isDark ? 0.65 : 0.45}
            color={isDark ? "#22d3ee" : "#0891b2"}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.65}
            dampingFactor={0.07}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
