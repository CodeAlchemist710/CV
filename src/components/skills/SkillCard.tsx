"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, MouseEvent } from "react";
import Image from "next/image";
import { Skill } from "./types";

function ProgressRing({ progress, color }: { progress: number; color: string }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width="88" height="88" className="absolute -top-2 -right-2">
      <circle cx="44" cy="44" r={radius} fill="none" stroke="currentColor" strokeWidth="4" className="text-black/5 dark:text-white/10" />
      <motion.circle
        cx="44" cy="44" r={radius} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"
        strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }} viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }} style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
      />
    </svg>
  );
}

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-10, 10]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, marginBottom: hovered ? 60 : 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ marginBottom: { duration: 0.2 } }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { reset(); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative px-5 py-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 cursor-pointer group shadow-[0_4px_16px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" style={{ background: `${skill.color}20` }} />
      
      <ProgressRing progress={skill.proficiency} color={skill.color} />
      
      <div className="w-12 h-12 mb-3 relative">
        <Image src={skill.icon} alt={skill.name} width={48} height={48} className="object-contain" unoptimized />
      </div>
      <div style={{ marginLeft: '12px' }}>
        <h3 className="font-semibold text-lg mb-1">{skill.name}</h3>
        <p className="text-sm text-secondary">{skill.proficiency}% • {skill.years}y exp</p>
      </div>
      
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute left-0 right-0 -bottom-2 translate-y-full p-3 rounded-xl bg-muted text-foreground border border-black/10 dark:border-white/10 shadow-xl text-sm z-50"
          >
            {skill.description}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
