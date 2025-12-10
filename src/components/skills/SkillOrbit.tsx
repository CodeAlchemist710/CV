"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Float, Billboard } from "@react-three/drei";
import { useRef, useState, Suspense } from "react";
import * as THREE from "three";
import { Skill } from "./types";

function SkillIcon({ skill, index, total, onHover }: { skill: Skill; index: number; total: number; onHover: (s: Skill | null) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const angle = (index / total) * Math.PI * 2;
  const radius = 3.5;
  const texture = useLoader(THREE.TextureLoader, skill.icon);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * 0.2 + angle;
    groupRef.current.position.x = Math.cos(t) * radius;
    groupRef.current.position.z = Math.sin(t) * radius;
    groupRef.current.position.y = Math.sin(t * 2) * 0.3;
  });

  return (
    <Float speed={1.5} floatIntensity={0.3}>
      <group
        ref={groupRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); onHover(skill); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); onHover(null); document.body.style.cursor = 'auto'; }}
        scale={hovered ? 1.4 : 1}
      >
        <Billboard>
          <mesh>
            <planeGeometry args={[0.8, 0.8]} />
            <meshBasicMaterial map={texture} transparent alphaTest={0.1} />
          </mesh>
        </Billboard>
      </group>
    </Float>
  );
}

function Scene({ skills, onSkillHover }: { skills: Skill[]; onSkillHover: (s: Skill | null) => void }) {
  return (
    <>
      {skills.map((skill, i) => (
        <SkillIcon key={skill.id} skill={skill} index={i} total={skills.length} onHover={onSkillHover} />
      ))}
    </>
  );
}

interface SkillOrbitProps {
  skills: Skill[];
  onSkillHover: (skill: Skill | null) => void;
}

export function SkillOrbit({ skills, onSkillHover }: SkillOrbitProps) {
  return (
    <div className="h-[300px] w-full">
      <Canvas
        camera={{ position: [0, 2, 7], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.5} />
        <Suspense fallback={null}>
          <Scene skills={skills} onSkillHover={onSkillHover} />
        </Suspense>
      </Canvas>
    </div>
  );
}
