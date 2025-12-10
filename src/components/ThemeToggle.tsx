"use client";

import { useTheme } from "next-themes";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useState, useRef, memo } from "react";
import { Sphere } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/usePerformance";
import { ErrorBoundary3D } from "./ErrorBoundary";

const ThemeIcon = memo(function ThemeIcon({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const frameCount = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    frameCount.current++;
    if (frameCount.current % 2 === 0) {
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.5, 16, 16]}>
      <meshStandardMaterial
        color={isDark ? "#fbbf24" : "#3b82f6"}
        emissive={isDark ? "#f59e0b" : "#1d4ed8"}
        emissiveIntensity={0.4}
      />
    </Sphere>
  );
});

function ThemeIcon2D({ isDark }: { isDark: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center text-xl">
      {isDark ? "🌙" : "☀️"}
    </div>
  );
}

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  if (!mounted) return <div className="w-10 h-10" />;

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      initial={reducedMotion ? false : { scale: 0 }}
      animate={{ scale: 1, rotate: reducedMotion ? 0 : isDark ? 180 : 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="w-10 h-10 rounded-full bg-muted hover:bg-secondary/20 transition-colors cursor-pointer"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {reducedMotion ? (
        <ThemeIcon2D isDark={isDark} />
      ) : (
        <ErrorBoundary3D fallback={<ThemeIcon2D isDark={isDark} />}>
          <Canvas camera={{ position: [0, 0, 2] }} dpr={1} frameloop="demand">
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <ThemeIcon isDark={isDark} />
          </Canvas>
        </ErrorBoundary3D>
      )}
    </motion.button>
  );
}
