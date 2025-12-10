"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FloatingIcons } from "./FloatingIcons";
import { MagneticButton } from "./MagneticButton";
import { StatsCounter } from "./StatsCounter";
import { AboutData } from "./types";

const data: AboutData = {
  name: "Luca Hess",
  title: "Informatics Engineer",
  bio: [
    "I am dedicated to bridging the gap between complex logic and intuitive design. My focus is on building scalable, high-performance applications that solve real-world problems. I am driven by a continuous desire to learn and innovate. Whether it's mastering a new framework or optimizing backend architecture, I approach every challenge with precision and creativity.",
  ],
  image: "/images/pic2.png",
  stats: [
    { label: "Years Exp", value: 9, suffix: "+" },
    { label: "Projects", value: 50, suffix: "+" },
    { label: "Clients", value: 20, suffix: "+" },
  ],
  interests: [
    { icon: "https://img.icons8.com/fluency/48/linkedin.png", label: "LinkedIn", color: "#0A66C2" },
    { icon: "https://img.icons8.com/fluency/48/instagram-new.png", label: "Instagram", color: "#E4405F" },
    { icon: "https://img.icons8.com/3d-fluency/94/github.png", label: "GitHub", color: "#333333" },
  ],
  cvUrl: "/cv.pdf",
};

function ProfileImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      // Adjusted size to be responsive but not overwhelming
      className="relative w-64 h-64 sm:w-72 sm:h-72 shrink-0"
    >
      {/* Animated Glow Effects */}
      <div className="absolute inset-0 rounded-4xl bg-linear-to-br from-primary via-accent to-primary opacity-60 blur-2xl animate-spin-slow" />
      <div className="absolute inset-0 rounded-4xl bg-linear-to-tr from-accent via-primary to-accent opacity-40 blur-2xl animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "12s" }} />
      
      {/* Image Container */}
      <div className="absolute inset-2 rounded-3xl bg-white/20 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 overflow-hidden shadow-2xl">
        <Image 
          src={data.image} 
          alt={data.name} 
          fill 
          className="object-cover object-top hover:scale-105 transition-transform duration-700" 
        />
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 w-full flex flex-col items-center">
      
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
            About Me
          </h2>
          <p className="text-secondary text-base md:text-lg">
            Get to know the person behind the code
          </p>
        </motion.div>

        {/* 2. Glass Container with Balanced Padding */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-6 md:p-10 bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          {/* Decorative Gradient */}
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none opacity-50 rounded-3xl" />
          
          {/* Main Layout Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Image & Socials */}
            <div className="flex flex-col items-center gap-8">
              <ProfileImage />
              <div className="w-full flex justify-center">
                <FloatingIcons interests={data.interests} />
              </div>
            </div>

            {/* Right Column: Text Content */}
            <div className="flex flex-col items-start text-left w-full">
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-3">
                  {data.name}
                </h3>
                <p className="text-xl text-foreground/80 font-medium">
                  {data.title}
                </p>
              </motion.div>

              <div className="space-y-6 mb-8">
                {data.bio.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="text-secondary leading-relaxed text-base md:text-lg"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Stats Section */}
              <div className="w-full mb-10 py-6">
                <StatsCounter stats={data.stats} />
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <MagneticButton href={data.cvUrl}>
                  Download CV ↓
                </MagneticButton>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}