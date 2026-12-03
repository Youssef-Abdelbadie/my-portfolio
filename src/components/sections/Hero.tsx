"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLampTheme } from "@/context/LampThemeContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

const HeroScene3D = dynamic(
  () =>
    import("@/components/three/HeroScene3D").then((mod) => mod.HeroScene3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center sm:h-[440px] lg:h-[520px]">
        <div className="h-40 w-40 animate-pulse rounded-full bg-gradient-to-tr from-cyan-400/25 to-amber-400/25 blur-2xl" />
      </div>
    ),
  }
);

export function Hero() {
  const { hasPulledIntro } = useLampTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotate role titles every 2.8s
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex(
        (prev) => (prev + 1) % portfolioData.identity.rotatingRoles.length
      );
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // GSAP kinetic reveal once the pull-cord lights turn on
  useEffect(() => {
    if (!hasPulledIntro || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasPulledIntro]);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Ambient daylight / darkroom radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-amber-400/15 blur-[130px] dark:bg-cyan-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-cyan-400/12 blur-[120px] dark:bg-amber-500/10"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Kinetic Typography & Magnetic CTAs */}
        <div className="relative z-10 flex flex-col items-start lg:col-span-7">
          {/* Status Pill */}
          <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-900/10 bg-white/75 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-900/60">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wide text-slate-700 dark:text-slate-300 sm:text-xs">
              {portfolioData.identity.location} ·{" "}
              {portfolioData.identity.availability}
            </span>
          </div>

          {/* Name Eyebrow */}
          <div className="hero-stagger mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-cyan-700 uppercase dark:text-cyan-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Hello, I&apos;m {portfolioData.identity.fullName}</span>
          </div>

          {/* Bold Kinetic Display Headline */}
          <h1 className="hero-stagger font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl md:text-6xl xl:text-[4.25rem]">
            Building high-impact,{" "}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-amber-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-cyan-400 dark:to-amber-300">
              interactive
            </span>{" "}
            Full-Stack &amp; 3D web experiences.
          </h1>

          {/* Animated Rotating Role Titles */}
          <div className="hero-stagger mt-6 flex h-9 items-center gap-3 overflow-hidden">
            <span className="font-mono text-xs tracking-widest text-slate-500 uppercase dark:text-slate-400">
              ROLE //
            </span>
            <div className="relative h-8 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={portfolioData.identity.rotatingRoles[roleIndex]}
                  initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center font-mono text-base font-semibold text-slate-900 dark:text-cyan-300 sm:text-lg"
                >
                  {portfolioData.identity.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-lg">
            Final-year SIM student at Alexandria University &amp; DEPI Software
            Engineering alumnus crafting responsive React &amp; Next.js products
            with smooth animations and clean UI.
          </p>

          {/* Magnetic CTA Row */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={scrollToProjects}
              cursorLabel="EXPLORE"
              className="px-7 py-3.5 text-sm sm:text-base"
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              href={portfolioData.contact.cvPath}
              download="Youssef_Abdelbadea.pdf"
              cursorLabel="PDF"
              className="px-7 py-3.5 text-sm sm:text-base"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: Interactive R3F 3D Artifact */}
        <div className="hero-stagger relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/10 bg-white/45 p-2 shadow-[0_25px_70px_-20px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/35 dark:shadow-[0_25px_80px_-20px_rgba(6,182,212,0.2)]">
            {/* Subtle corner telemetry HUD */}
            <div className="pointer-events-none absolute top-5 left-6 z-10 flex items-center gap-2 font-mono text-[10px] tracking-widest text-slate-500 uppercase dark:text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span>R3F // INTERACTIVE 3D</span>
            </div>
            <div className="pointer-events-none absolute top-5 right-6 z-10 font-mono text-[10px] tracking-widest text-cyan-700 uppercase dark:text-cyan-400">
              31.20° N · 29.91° E
            </div>

            <HeroScene3D />

            {/* Floating Glass Hint */}
            <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/75 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/65">
              <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                Drag to orbit · Click core to pulse
              </span>
              <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                WebGL 2.0
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
