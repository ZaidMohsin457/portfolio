"use client";

import React, { useEffect, useState, useCallback } from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import PublicationsSection from "@/components/sections/publications";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import { hasWebGL, WebGLErrorBoundary } from "@/components/webgl-boundary";

function MainPage() {
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setInteractive(!reduceMotion && hasWebGL());
  }, []);
  const disable3D = useCallback(() => setInteractive(false), []);
  return (
    <SmoothScroll>
      {interactive && (
        <WebGLErrorBoundary onFailure={disable3D}>
          <AnimatedBackground onFailure={disable3D} />
        </WebGLErrorBoundary>
      )}
      <main className={cn("bg-slate-100 dark:bg-transparent", interactive && "canvas-overlay-mode")}>
        <HeroSection interactive={interactive} />
        <SkillsSection interactive={interactive} />
        <ExperienceSection />
        <ProjectsSection />
        <PublicationsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
