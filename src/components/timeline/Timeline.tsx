"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { TimelineCard } from "./TimelineCard";
import { experiences } from "./types";

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 100,
    damping: 30,
  });

  return (
    <section id="timeline" className="py-20 w-full flex flex-col items-center">
      
      {/* 1. Controlled Max Width */}
      <div className="w-full max-w-6xl px-4">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Experience
          </h2>
          <p className="text-secondary text-base md:text-lg">
            My professional journey
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // 2. Balanced Padding: Matches Education/Contact styling (p-6 md:p-10)
          className="relative rounded-3xl p-6 md:p-10 bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          {/* Decorative Gradient */}
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none opacity-50 rounded-3xl" />
          
          <div ref={containerRef} className="relative z-10">
            
            {/* Timeline spine (Desktop Only) */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/5 dark:bg-white/5 -translate-x-1/2 hidden md:block">
              <motion.div
                className="w-full bg-linear-to-b from-primary to-accent origin-top"
                style={{ height: lineHeight }}
              />
            </div>

            {/* Timeline items */}
            {/* Adjusted spacing to gap-12/16 to feel cleaner inside the new padding */}
            <div className="flex flex-col gap-12 md:gap-16">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative">
                  
                  {/* Timeline dot (Centered on Desktop) */}
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 hidden md:flex items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      // Added bg-white dark:bg-black to ensure the line behind it is hidden
                      className={`w-4 h-4 rounded-full border-2 border-primary bg-white dark:bg-neutral-900 ${exp.isCurrent ? "ring-4 ring-primary/20" : ""}`}
                    >
                      {exp.isCurrent && (
                        <motion.div
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 rounded-full bg-primary"
                        />
                      )}
                    </motion.div>
                  </div>

                  <TimelineCard experience={exp} index={index} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}