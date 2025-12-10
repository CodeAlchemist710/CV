"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import Image from "next/image";
import { navItems } from "./types";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function MobileMenu({ open, onClose, activeSection, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    let startY = 0;
    const onStart = (e: TouchEvent) => { startY = e.touches[0].clientY; };
    const onEnd = (e: TouchEvent) => {
      if (e.changedTouches[0].clientY - startY > 100) onClose();
    };
    document.addEventListener("touchstart", onStart);
    document.addEventListener("touchend", onEnd);
    return () => {
      document.removeEventListener("touchstart", onStart);
      document.removeEventListener("touchend", onEnd);
    };
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl rounded-t-3xl z-50 md:hidden border-t border-white/10"
          >
            <div className="flex justify-center py-3">
              <div className="w-12 h-1 bg-secondary/30 rounded-full" />
            </div>
            <nav className="px-6 pb-8 pt-2">
              <div className="grid grid-cols-2 gap-3">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center gap-3 p-4 rounded-2xl transition-colors ${
                      activeSection === item.id ? "bg-primary/20 text-primary" : "bg-muted hover:bg-muted/80"
                    }`}
                  >
                    <Image src={item.icon} alt="" width={24} height={24} className="dark:invert opacity-80" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
