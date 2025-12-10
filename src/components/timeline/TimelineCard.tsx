"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { Experience } from "./types";

interface TimelineCardProps {
  experience: Experience;
  index: number;
}

export function TimelineCard({ experience, index }: TimelineCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isLeft = index % 2 === 0;

  return (
    <div className={`w-full md:flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`w-full md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8" : "md:pl-8"}`}
      >
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => setExpanded(!expanded)}
          className="relative w-full px-5 py-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-shadow"
        >
          {experience.isCurrent && (
            <div className="absolute top-4 right-4 px-3 py-1 text-xs font-medium bg-foreground text-background rounded-full">
              Current
            </div>
          )}

          <div className="flex items-start gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.1, rotateZ: 5 }}
              className="w-14 h-14 flex items-center justify-center rounded-xl bg-white/50 dark:bg-muted overflow-hidden shadow-sm"
            >
              <Image src={experience.logo} alt={experience.company} width={40} height={40} unoptimized />
            </motion.div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-bold">{experience.role}</h3>
              <p className="text-primary font-medium">{experience.company}</p>
              <p className="text-sm text-secondary">{experience.startDate} — {experience.endDate}</p>
            </div>
          </div>

          <p className="text-secondary mb-4" style={{ marginLeft: '12px' }}>{experience.description}</p>

          <div className="flex flex-wrap gap-2 mb-4" style={{ marginLeft: '12px' }}>
            {experience.technologies.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1 }}
                className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-black/10 dark:border-white/10" style={{ marginLeft: '12px' }}>
                  <p className="text-sm font-medium mb-2">Key Achievements</p>
                  <ul className="space-y-2">
                    {experience.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="text-sm text-secondary flex items-start gap-2"
                      >
                        <span className="text-primary mt-1">•</span>
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button className="text-xs text-secondary mt-2 hover:text-primary transition-colors" style={{ marginLeft: '12px' }}>
            {expanded ? "Show less" : "Show achievements"}
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
