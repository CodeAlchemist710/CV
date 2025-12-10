"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { navItems } from "./types";
import { useActiveSection } from "./useActiveSection";
import { MobileMenu } from "./MobileMenu";
import { QuickActions } from "./QuickActions";

export function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const activeSection = useActiveSection();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 150);
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const activeIndex = navItems.findIndex((item) => item.id === activeSection);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
      >
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1 px-2 py-2 rounded-full bg-background/60 backdrop-blur-xl border border-white/10 shadow-lg">
          <div className="relative flex items-center">
            <motion.div
              className="absolute h-8 bg-primary/20 rounded-full"
              initial={false}
              animate={{ width: 100, x: activeIndex * 104 + 4 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
            {navItems.map((item) => (
              <NavButton key={item.id} item={item} isActive={activeSection === item.id} onClick={() => scrollTo(item.id)} />
            ))}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-3 rounded-full bg-background/60 backdrop-blur-xl border border-white/10"
          aria-label="Toggle menu"
        >
          <HamburgerIcon open={mobileOpen} />
        </button>
      </motion.nav>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} activeSection={activeSection} onNavigate={scrollTo} />
      <QuickActions />
    </>
  );
}

function NavButton({ item, isActive, onClick }: { item: (typeof navItems)[0]; isActive: boolean; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative px-4 py-2 text-sm font-medium z-10"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{ color: isActive ? "var(--primary)" : "var(--foreground)" }}
    >
      <span className="flex items-center gap-1.5">
        <Image src={item.icon} alt="" width={16} height={16} className="dark:invert opacity-70" />
        <span>{item.label}</span>
      </span>

      <motion.div
        className="absolute bottom-0 left-1/2 h-0.5 bg-primary rounded-full"
        initial={{ width: 0, x: "-50%" }}
        animate={{ width: hovered && !isActive ? "60%" : 0 }}
      />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            className="absolute top-full mt-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-muted rounded-lg text-xs whitespace-nowrap shadow-lg border border-white/10"
          >
            Go to {item.label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="w-5 h-4 flex flex-col justify-between">
      <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} className="w-full h-0.5 bg-foreground rounded-full origin-left" />
      <motion.span animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }} className="w-full h-0.5 bg-foreground rounded-full" />
      <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} className="w-full h-0.5 bg-foreground rounded-full origin-left" />
    </div>
  );
}
