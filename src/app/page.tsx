"use client";

import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { Timeline } from "@/components/timeline/Timeline";
import { Education } from "@/components/education/Education";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Education />
      <Contact />
    </div>
  );
}
