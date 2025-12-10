"use client";

import { motion } from "framer-motion";
import { categories, ProjectCategory } from "./types";

interface ProjectFilterProps {
  selected: ProjectCategory | "all";
  onSelect: (category: ProjectCategory | "all") => void;
}

export function ProjectFilter({ selected, onSelect }: ProjectFilterProps) {
  return (
    <div className="flex justify-center mb-16">
      <div className="inline-flex flex-wrap justify-center gap-3 p-3 rounded-2xl bg-muted/50 backdrop-blur-sm border border-white/10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className="relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            {selected === cat.id && (
              <motion.div
                layoutId="activeProjectCategory"
                className="absolute inset-0 bg-primary/20 rounded-xl border border-primary/30"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${selected === cat.id ? "text-primary font-semibold" : "text-secondary hover:text-foreground"}`}>
              {cat.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
