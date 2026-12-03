"use client";

import { useState } from "react";
import { CinematicCanvas } from "@/components/three/CinematicCanvas";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { CinemaHUD } from "@/components/CinemaHUD";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [sceneReady, setSceneReady] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Preloader sceneReady={sceneReady} />
      <SmoothScroll />
      <CustomCursor />

      {/* Fixed Three.js Monochrome WebGL Canvas */}
      <CinematicCanvas onReady={() => setSceneReady(true)} />

      {/* Subtle Noir Vignette & Film Grain */}
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      <Navbar />
      <CinemaHUD />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
