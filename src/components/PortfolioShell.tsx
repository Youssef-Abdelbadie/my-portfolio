"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLampTheme } from "@/context/LampThemeContext";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PullCordIntro } from "@/components/ui/PullCordIntro";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AboutBento } from "@/components/sections/AboutBento";
import { ProjectShowcase3D } from "@/components/sections/ProjectShowcase3D";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/ui/Footer";

export function PortfolioShell() {
  const { hasPulledIntro } = useLampTheme();

  return (
    <>
      <CustomCursor />
      <PullCordIntro />
      <SmoothScroll />

      <div className="relative min-h-screen overflow-x-clip">
        {/* Subtle atmospheric film grain */}
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-0 opacity-35 dark:opacity-25"
        />

        <Navbar />

        <motion.main
          initial={false}
          animate={{
            opacity: hasPulledIntro ? 1 : 0,
            scale: hasPulledIntro ? 1 : 0.985,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <Hero />
          <AboutBento />
          <ProjectShowcase3D />
          <ExperienceTimeline />
          <ContactSection />
          <Footer />
        </motion.main>
      </div>
    </>
  );
}
