"use client";

import { motion } from "framer-motion";
import { EducationCard } from "./EducationCard";
import { CertificationBadge } from "./CertificationBadge";
import { education, certifications } from "./types";

export function Education() {
  return (
    <section id="education" className="py-20 w-full flex flex-col items-center">
      
      {/* 1. Controlled Max Width to prevent "huge" look */}
      <div className="w-full max-w-6xl px-4">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Education
          </h2>
          <p className="text-secondary text-base md:text-lg">
            Academic background & certifications
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // 2. Balanced Padding: Enough space to breathe, but not bloated
          className="relative rounded-3xl p-6 md:p-10 bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none opacity-50 rounded-3xl" />
          
          <div className="relative z-10 flex flex-col gap-12">
            
            {/* --- Degrees Section --- */}
            <div>
              {/* 3. Visual Alignment: Indented title to match card visual line */}
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6 text-primary" style={{ marginLeft: '12px' }}>
                Degrees & Programs
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {education.map((edu, i) => (
                  <EducationCard key={edu.id} education={edu} index={i} />
                ))}
              </div>
            </div>

            {/* Subtle Divider */}
            <div className="w-full h-px bg-black/5 dark:bg-white/5" />

            {/* --- Certifications Section --- */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2" style={{ marginLeft: '12px' }}>
                <h3 className="font-display text-xl md:text-2xl font-bold text-primary">
                  Certifications
                </h3>
                <p className="text-sm text-secondary font-medium pb-0.5">
                  Click badges to view details
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {certifications.map((cert, i) => (
                  <CertificationBadge key={cert.id} certification={cert} index={i} />
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}