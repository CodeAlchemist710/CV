"use client";

import { useSpring, animated } from "@react-spring/web";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Stat } from "./types";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  
  const spring = useSpring({
    val: inView ? value : 0,
    config: { tension: 50, friction: 20 },
  });

  return (
    <animated.span ref={ref}>
      {spring.val.to((v) => `${Math.floor(v)}${suffix}`)}
    </animated.span>
  );
}

interface StatsCounterProps {
  stats: Stat[];
}

export function StatsCounter({ stats }: StatsCounterProps) {
  return (
    <div className="flex gap-3 mt-4 justify-center md:justify-start">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center w-24 py-3 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 shadow-sm">
          <div className="text-xl font-bold text-primary">
            <Counter value={stat.value} suffix={stat.suffix} />
          </div>
          <div className="text-xs text-secondary mt-1 whitespace-nowrap">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
