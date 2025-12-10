"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion, useInView } from "@/hooks/usePerformance";

function ParticleField({ count = 80 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const smoothMouse = useRef({ x: 0, y: 0 });
  const { pointer, viewport } = useThree();

  const [positions, basePositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 4 - 2;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
    }
    return [pos, base];
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    const posAttr = meshRef.current.geometry.attributes.position;
    if (!posAttr) return;
    const arr = posAttr.array as Float32Array;

    // Smooth mouse position
    const targetX = (pointer.x * viewport.width) / 2;
    const targetY = (pointer.y * viewport.height) / 2;
    smoothMouse.current.x += (targetX - smoothMouse.current.x) * 0.08;
    smoothMouse.current.y += (targetY - smoothMouse.current.y) * 0.08;

    const time = performance.now() * 0.0003;
    const smoothDelta = Math.min(delta * 4, 0.15);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Gentle floating motion
      const floatX = Math.sin(time + i * 0.5) * 0.15;
      const floatY = Math.cos(time + i * 0.3) * 0.15;

      // Mouse repulsion
      const dx = smoothMouse.current.x - arr[i3];
      const dy = smoothMouse.current.y - arr[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      let pushX = 0, pushY = 0;
      if (dist < 2 && dist > 0.01) {
        const force = (1 - dist / 2) * 1.5;
        pushX = -(dx / dist) * force;
        pushY = -(dy / dist) * force;
      }

      // Smoothly interpolate to target position
      const targetX = basePositions[i3] + floatX + pushX;
      const targetY = basePositions[i3 + 1] + floatY + pushY;
      
      arr[i3] += (targetX - arr[i3]) * smoothDelta;
      arr[i3 + 1] += (targetY - arr[i3 + 1]) * smoothDelta;
    }
    
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial 
        size={0.08} 
        color="#8b5cf6" 
        transparent 
        opacity={0.6} 
        sizeAttenuation 
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export function Particles() {
  const reducedMotion = useReducedMotion();
  const [ref, inView] = useInView();

  if (reducedMotion) return <div ref={ref} />;

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none">
      {inView && (
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }} dpr={[1, 2]} gl={{ alpha: true }}>
          <ParticleField />
        </Canvas>
      )}
    </div>
  );
}
