"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { Education } from "./types";

interface EducationCardProps {
  education: Education;
  index: number;
}

export function EducationCard({ education, index }: EducationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative p-6 sm:p-8 rounded-3xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)] overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row gap-6">
        {/* Logo Column */}
        <motion.div
          whileHover={{ rotateY: 180 }}
          transition={{ duration: 0.6 }}
          className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-accent/20 shadow-inner"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Image 
            src={education.logo} 
            alt="" 
            width={36} 
            height={36} 
            className="dark:invert opacity-80 w-8 h-8 sm:w-9 sm:h-9" 
          />
        </motion.div>

        {/* Content Column */}
        <div className="flex-1 min-w-0">
          
          {/* Header Section: Degree & GPA grouped together */}
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h3 className="font-display text-xl sm:text-2xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
              {education.degree}
            </h3>
          </div>
          
          <p className="text-foreground font-medium text-base sm:text-lg mb-4">
            {education.field}
          </p>

          {/* Meta Data (School & Date) */}
          <div className="flex flex-wrap gap-y-2 gap-x-6 text-secondary text-sm mb-6">
            <div className="flex items-center gap-2">
              <Image src="https://img.icons8.com/ios/50/university.png" alt="" width={16} height={16} className="dark:invert opacity-60" />
              <span>{education.institution}</span>
            </div>
            <div className="flex items-center gap-2">
              <Image src="https://img.icons8.com/ios/50/calendar--v1.png" alt="" width={16} height={16} className="dark:invert opacity-60" />
              <span>{education.startDate} — {education.endDate}</span>
            </div>
          </div>

          {/* Coursework tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {education.coursework.map((course) => (
              <span 
                key={course} 
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-muted/80 text-foreground border border-black/5 dark:border-white/5"
              >
                {course}
              </span>
            ))}
          </div>

          {/* Expandable achievements */}
          <div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="group flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors focus:outline-none"
            >
              <div className="relative">
                <Image 
                  src="https://img.icons8.com/ios/50/trophy--v1.png" 
                  alt="" 
                  width={16} 
                  height={16} 
                  className="opacity-80 transition-transform group-hover:scale-110" 
                  style={{ filter: "invert(37%) sepia(74%) saturate(1846%) hue-rotate(200deg)" }} 
                />
              </div>
              <span className="group-hover:underline decoration-primary/30 underline-offset-4">
                {expanded ? "Hide achievements" : `View ${education.achievements.length} key achievements`}
              </span>
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-4 space-y-3 pb-2">
                    {education.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-sm text-secondary leading-relaxed"
                      >
                        <div className="mt-1 min-w-3">
                           <Image 
                             src="https://img.icons8.com/ios-filled/50/star--v1.png" 
                             alt="" 
                             width={12} 
                             height={12} 
                             style={{ filter: "invert(37%) sepia(74%) saturate(1846%) hue-rotate(200deg)" }} 
                           />
                        </div>
                        <span>{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}