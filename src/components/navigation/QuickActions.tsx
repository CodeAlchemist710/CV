"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed right-4 bottom-4 flex flex-col gap-2 z-40"
    >
      <ActionButton href="/cv.pdf" download icon="https://img.icons8.com/ios/50/document--v1.png" label="Download CV" />
      <ActionButton href="#contact" icon="https://img.icons8.com/ios/50/speech-bubble--v1.png" label="Contact" />
    </motion.div>
  );
}

function ActionButton({ href, icon, label, download }: { href: string; icon: string; label: string; download?: boolean }) {
  return (
    <motion.a
      href={href}
      download={download}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="group relative p-3 rounded-full bg-primary shadow-lg shadow-primary/25"
    >
      <Image src={icon} alt={label} width={20} height={20} className="invert" />
      <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-muted rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
    </motion.a>
  );
}
