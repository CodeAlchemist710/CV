"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { ProjectFilter } from "./ProjectFilter";
import { projects, Project, ProjectCategory } from "./types";

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const list = category === "all" ? projects : projects.filter(p => p.category === category);
    return list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }, [category]);

  return (
    <section id="projects" className="py-20 w-full flex flex-col items-center">
      
      {/* 1. Controlled Max Width */}
      <div className="w-full max-w-6xl px-4">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Projects
          </h2>
          <p className="text-secondary text-base md:text-lg">
            A selection of my recent work
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // 2. Balanced Padding: Matches Education/Contact/Timeline styling
          className="relative rounded-3xl p-6 md:p-10 bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          {/* Decorative Gradient */}
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none opacity-50 rounded-3xl" />
          
          <div className="relative z-10 flex flex-col">
            
            {/* Filter Section */}
            <div className="mb-8 self-center w-full flex justify-center">
              <ProjectFilter selected={category} onSelect={setCategory} />
            </div>

            {/* Grid Section */}
            <LayoutGroup>
              <motion.div 
                layout 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={setSelectedProject}
                      featured={project.featured}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
            
          </div>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}