"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
}

export function ProfileImage({ src, alt }: ProfileImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ rotateY: 15, rotateX: -5 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative w-64 h-64 mx-auto"
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary animate-spin-slow" 
           style={{ animationDuration: "8s" }} />
      <div className="absolute inset-1 rounded-xl bg-background overflow-hidden">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    </motion.div>
  );
}
