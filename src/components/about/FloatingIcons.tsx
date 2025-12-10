"use client";

import { useSpring, animated } from "@react-spring/web";
import { useState } from "react";
import Image from "next/image";
import { Interest } from "./types";

function FloatingIcon({ icon, label, color }: Interest) {
  const [hovered, setHovered] = useState(false);
  
  const spring = useSpring({
    y: hovered ? -10 : 0,
    scale: hovered ? 1.2 : 1,
    config: { tension: 300, friction: 10 },
  });

  return (
    <animated.div
      style={{
        transform: spring.y.to((y) => `translateY(${y}px) scale(${spring.scale.get()})`),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center gap-2 cursor-pointer"
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shadow-lg"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {icon.startsWith('http') ? (
          <Image src={icon} alt={label} width={32} height={32} unoptimized />
        ) : (
          icon
        )}
      </div>
      <span className="text-xs text-secondary">{label}</span>
    </animated.div>
  );
}

interface FloatingIconsProps {
  interests: Interest[];
}

export function FloatingIcons({ interests }: FloatingIconsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-6 mt-8">
      {interests.map((interest) => (
        <FloatingIcon key={interest.label} {...interest} />
      ))}
    </div>
  );
}
