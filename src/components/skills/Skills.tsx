"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { SkillCard } from "./SkillCard";
import { CategoryFilter } from "./CategoryFilter";
import { skills, Skill, SkillCategory } from "./types";

// Dynamic import kept exactly as is
const SkillOrbit = dynamic(() => import("./SkillOrbit").then(m => ({ default: m.SkillOrbit })), { ssr: false, loading: () => <div className="h-[300px]" /> });

export function Skills() {
  const [category, setCategory] = useState<SkillCategory | "all">("all");
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  const filtered = useMemo(() => 
    category === "all" ? skills : skills.filter(s => s.category === category),
    [category]
  );

  return (
    <section id="skills" className="py-20 w-full flex flex-col items-center">
      
      {/* 1. Controlled Max Width */}
      <div className="w-full max-w-6xl px-4">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Skills & Expertise
          </h2>
          <p className="text-secondary text-base md:text-lg">
            Technologies I work with
          </p>
        </motion.div>

        {/* 2. Glass Container with Balanced Padding (p-6 md:p-10) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-6 md:p-10 bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          {/* Decorative Gradient */}
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none opacity-50 rounded-3xl" />
          
          <div className="relative z-10 flex flex-col items-center">
            
            {/* --- Orbit Section --- */}
            <div className="w-full mb-12 flex flex-col items-center">
              <div className="w-full max-w-2xl">
                <SkillOrbit skills={filtered} onSkillHover={setHoveredSkill} />
              </div>
              
              {/* Active Skill Info (Fixed height to prevent jumping) */}
              <div className="h-12 mt-6 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {hoveredSkill ? (
                    <motion.div 
                      key={hoveredSkill.id}
                      initial={{ opacity: 0, y: 5 }} 
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10"
                    >
                      <Image 
                        src={hoveredSkill.icon} 
                        alt={hoveredSkill.name} 
                        width={24} 
                        height={24} 
                        className="dark:invert"
                        unoptimized 
                      />
                      <span className="font-bold text-sm md:text-base text-foreground">{hoveredSkill.name}</span>
                      <span className="text-xs md:text-sm text-secondary border-l border-secondary/20 pl-3">
                        {hoveredSkill.proficiency}% Proficiency
                      </span>
                    </motion.div>
                  ) : (
                    <span className="text-sm text-secondary/50 italic">Hover over an icon to see details</span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* --- Filter Section --- */}
            <div className="mb-8 w-full flex justify-center">
               <CategoryFilter selected={category} onSelect={setCategory} />
            </div>

            {/* --- Grid Section --- */}
            <LayoutGroup>
              <motion.div 
                layout 
                className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>

          </div>
        </motion.div>
      </div>
    </section>
  );
}