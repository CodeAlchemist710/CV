"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef, MouseEvent, useState } from "react";
import { SocialLink } from "./types";

function SocialIcon({ link }: { link: SocialLink }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouse = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };

  return (
    <motion.a
      ref={ref}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="relative flex flex-col items-center gap-2 p-4 rounded-xl bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10"
    >
      <motion.div
        animate={{ rotate: hovered ? 0 : [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: hovered ? 0 : Infinity }}
        className="w-10 h-10 flex items-center justify-center dark:invert"
      >
        <Image src={link.icon} alt={link.name} width={32} height={32} unoptimized />
      </motion.div>
      <span className="text-sm font-medium">{link.name}</span>
      <motion.span
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
        className="text-xs text-secondary"
      >
        {link.handle}
      </motion.span>
    </motion.a>
  );
}

export function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {links.map((link) => (
        <SocialIcon key={link.id} link={link} />
      ))}
    </div>
  );
}
