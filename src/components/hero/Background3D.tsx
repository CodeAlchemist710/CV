"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useMemo, memo } from "react";
import * as THREE from "three";
import { useReducedMotion, useInView } from "@/hooks/usePerformance";

const Shape = memo(function Shape({ position, geometry, color, speed = 1 }: { 
  position: [number, number, number]; 
  geometry: "torus" | "octahedron" | "icosahedron";
  color: string;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={0.6}>
        {geometry === "torus" && <torusGeometry args={[1, 0.4, 16, 32]} />}
        {geometry === "octahedron" && <octahedronGeometry args={[1]} />}
        {geometry === "icosahedron" && <icosahedronGeometry args={[1, 0]} />}
        <MeshDistortMaterial color={color} metalness={0.6} roughness={0.15} distort={0.2} speed={2} emissive={color} emissiveIntensity={0.1} />
      </mesh>
    </Float>
  );
});

const MouseParallax = memo(function MouseParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.2, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.1, 0.05);
  });

  return <group ref={groupRef}>{children}</group>;
});

const Scene = memo(function Scene() {
  const shapes = useMemo(() => [
    { position: [-3, 2, -2] as [number, number, number], geometry: "torus" as const, color: "#9f7aea", speed: 1 },
    { position: [3, -1, -3] as [number, number, number], geometry: "octahedron" as const, color: "#4facfe", speed: 0.8 },
    { position: [-2, -2, -1] as [number, number, number], geometry: "icosahedron" as const, color: "#f093fb", speed: 1.2 },
    { position: [2, 2, -4] as [number, number, number], geometry: "torus" as const, color: "#4fd1c5", speed: 0.6 },
    { position: [0, 0, -5] as [number, number, number], geometry: "icosahedron" as const, color: "#b794f4", speed: 0.9 },
  ], []);

  return (
    <MouseParallax>
      {shapes.map((props, i) => <Shape key={i} {...props} />)}
    </MouseParallax>
  );
});

export function Background3D() {
  const reducedMotion = useReducedMotion();
  const [ref, inView] = useInView();

  if (reducedMotion) {
    return <div ref={ref} className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />;
  }

  return (
    <div ref={ref} className="absolute inset-0">
      {inView && (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <directionalLight position={[-5, -5, -5]} intensity={0.4} />
          <Scene />
        </Canvas>
      )}
    </div>
  );
}
