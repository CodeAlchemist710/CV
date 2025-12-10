"use client";

import { Suspense, lazy, memo } from "react";
import { LetterReveal, Typewriter } from "./AnimatedText";
import { ScrollIndicator } from "./ScrollIndicator";
import { ErrorBoundary3D } from "@/components/ErrorBoundary";
import { useReducedMotion } from "@/hooks/usePerformance";

const Background3D = lazy(() => import("./Background3D").then(m => ({ default: m.Background3D })));
const Particles = lazy(() => import("./Particles").then(m => ({ default: m.Particles })));

const Loading = () => <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />;

export const Hero = memo(function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="hero" className="relative h-screen w-full max-w-[100vw] overflow-hidden bg-linear-to-br from-background via-background to-muted">
      <div className="absolute inset-0 overflow-hidden">
        <ErrorBoundary3D fallback={<Loading />}>
          <Suspense fallback={<Loading />}>
            {!reducedMotion && <Background3D />}
            {!reducedMotion && <Particles />}
          </Suspense>
        </ErrorBoundary3D>
      </div>
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-center">
          <LetterReveal text="Luca Hess" />
        </h1>
        
        <p className="text-xl md:text-2xl text-secondary mb-8 text-center">
          <Typewriter texts={["Software Developer", "UI/UX Designer", "Creative Coder", "Problem Solver"]} />
        </p>
        
        <p className="text-lg text-secondary/80 max-w-md text-center">
          Building digital experiences with code and creativity
        </p>
      </div>

      <ScrollIndicator />
    </section>
  );
});
