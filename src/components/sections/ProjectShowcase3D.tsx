"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import { useCursor } from "@/context/CursorContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CaseStudyModal } from "@/components/modals/CaseStudyModal";
import { soundEngine } from "@/lib/sound";
import { cn } from "@/lib/utils";

function ProjectMockup({ project }: { project: ProjectItem }) {
  if (project.mockupType === "autologic") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-4 text-white">
        {/* Top Simulated Browser/App Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
            GPS // LIVE PIN-DROP
          </span>
        </div>

        {/* Simulated Map Grid & Animated Pin */}
        <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-cyan-400/20 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.18),transparent_70%)]">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(34,211,238,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.25) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          {/* Animated road route line */}
          <svg
            viewBox="0 0 240 120"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <path
              d="M20 95 C 70 90, 95 35, 145 55 C 185 70, 200 30, 222 25"
              stroke="#22d3ee"
              strokeWidth="2.5"
              strokeDasharray="6 5"
            />
          </svg>

          {/* Pulsing Geolocation Pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute -inset-4 animate-ping rounded-full bg-cyan-400/35" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300 bg-cyan-500 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.8)]">
              <MapPin className="h-4 w-4" />
            </div>
          </div>

          <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
            <Navigation className="h-3 w-3 text-cyan-400" />
            <span>Dispatch ETA: 12 min</span>
          </div>
        </div>

        {/* Bottom Service Pills */}
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
          {["Tow Truck", "Battery Jump", "Tire Fix"].map((svc, idx) => (
            <div
              key={svc}
              className={cn(
                "rounded-lg border px-2 py-1.5 text-center",
                idx === 0
                  ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-white/5 text-slate-300"
              )}
            >
              {svc}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.mockupType === "amber-lab") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-950 via-stone-950 to-amber-950/70 p-4 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300 uppercase">
            <Clock className="h-3 w-3" />
            <span>In Progress</span>
          </span>
          <span className="font-mono text-[10px] text-amber-200/80">
            LMS // B2B + ADMIN
          </span>
        </div>

        <div className="my-3 flex flex-1 flex-col justify-between gap-2.5 rounded-xl border border-amber-400/20 bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                <BookOpen className="h-3.5 w-3.5" />
              </div>
              <div>
                <div className="font-display text-xs font-bold text-white">
                  Placement &amp; Course Portal
                </div>
                <div className="font-mono text-[9px] text-slate-400">
                  Free Previews · Quizzes · Admin
                </div>
              </div>
            </div>
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
              C1 Ready
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
            <div className="rounded-lg border border-white/10 bg-black/30 p-2">
              <div className="text-[9px] text-slate-400">Quiz Score</div>
              <div className="mt-0.5 flex items-center gap-1 font-bold text-amber-300">
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                <span>92% Passed</span>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/30 p-2">
              <div className="text-[9px] text-slate-400">Certificate ID</div>
              <div className="mt-0.5 flex items-center gap-1 font-bold text-amber-200">
                <Award className="h-3 w-3 text-amber-400" />
                <span>#ENG-4092</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
          {["Placement", "YouTube Media", "Manual Pay"].map((tag, idx) => (
            <div
              key={tag}
              className={cn(
                "rounded-lg border px-2 py-1.5 text-center",
                idx === 0
                  ? "border-amber-400/50 bg-amber-400/15 text-amber-200"
                  : "border-white/10 bg-white/5 text-slate-300"
              )}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950/75 p-4 text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-300 uppercase">
          <Clock className="h-3 w-3" />
          <span>Coming Soon</span>
        </span>
        <span className="font-mono text-[10px] text-violet-200/80">
          WEBGL // 360° REPLAY
        </span>
      </div>

      {/* Stylized 3D Tactical Pitch Canvas Preview */}
      <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-violet-400/25 bg-[radial-gradient(circle_at_60%_45%,rgba(139,92,246,0.28),transparent_68%)] p-3">
        {/* Perspective Pitch Lines */}
        <svg
          viewBox="0 0 240 120"
          className="h-full w-full opacity-80"
          fill="none"
        >
          <rect
            x="14"
            y="12"
            width="212"
            height="96"
            rx="4"
            stroke="rgba(196,181,253,0.45)"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="12"
            x2="120"
            y2="108"
            stroke="rgba(196,181,253,0.4)"
            strokeWidth="1.2"
          />
          <circle
            cx="120"
            cy="60"
            r="20"
            stroke="rgba(196,181,253,0.4)"
            strokeWidth="1.2"
          />
          {/* Passing Network Vector */}
          <path
            d="M46 78 L 96 42 L 154 64 L 198 38"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <circle cx="46" cy="78" r="4.5" fill="#c4b5fd" />
          <circle cx="96" cy="42" r="4.5" fill="#a78bfa" />
          <circle cx="154" cy="64" r="5" fill="#f59e0b" />
          <circle cx="198" cy="38" r="5.5" fill="#22d3ee" />
        </svg>

        <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] text-violet-200 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-violet-400" />
          <span>60fps R3F Pitch</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        {["Heatmaps", "Pass Lanes", "360° Goal"].map((tag, idx) => (
          <div
            key={tag}
            className={cn(
              "rounded-lg border px-2 py-1.5 text-center",
              idx === 0
                ? "border-violet-400/50 bg-violet-400/15 text-violet-200"
                : "border-white/10 bg-white/5 text-slate-300"
            )}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectShowcase3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { setCursor, resetCursor } = useCursor();

  const projects = portfolioData.projects;
  const activeProject = projects[activeIndex];

  const goTo = (index: number) => {
    const wrapped = (index + projects.length) % projects.length;
    setActiveIndex(wrapped);
    soundEngine.playTick(860);
  };

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      {/* Dynamic Background Theme Shift matching active project */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(720px circle at 50% 45%, ${activeProject.accentGlow}, transparent 70%)`,
        }}
        transition={{ duration: 0.85, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Heading & Controls */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.24em] text-cyan-700 uppercase dark:text-cyan-400">
              02 // FEATURED WORK
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Interactive{" "}
              <span
                className="transition-colors duration-500"
                style={{ color: activeProject.accentColor }}
              >
                3D Showcase
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-900/15 bg-white/80 text-slate-900 backdrop-blur-md transition hover:scale-105 hover:border-cyan-500 dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="font-mono text-xs text-slate-600 dark:text-slate-300">
              0{activeIndex + 1} / 0{projects.length}
            </div>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-900/15 bg-white/80 text-slate-900 backdrop-blur-md transition hover:scale-105 hover:border-cyan-500 dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Stage */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -55) goTo(activeIndex + 1);
            else if (info.offset.x > 55) goTo(activeIndex - 1);
          }}
          onMouseEnter={() =>
            setCursor("drag", "DRAG", activeProject.accentColor)
          }
          onMouseLeave={resetCursor}
          style={{ perspective: 1400 }}
          className="relative mx-auto flex h-[540px] w-full cursor-grab items-center justify-center active:cursor-grabbing sm:h-[490px]"
        >
          {projects.map((project, idx) => {
            // Compute circular offset (-1, 0, +1)
            let offset = idx - activeIndex;
            if (offset > projects.length / 2) offset -= projects.length;
            if (offset < -projects.length / 2) offset += projects.length;

            const isCenter = offset === 0;

            return (
              <motion.article
                key={project.id}
                onClick={() => {
                  if (!isCenter) goTo(idx);
                }}
                animate={{
                  x: `${offset * 64}%`,
                  scale: isCenter ? 1 : 0.84,
                  rotateY: offset * -22,
                  z: isCenter ? 60 : -140,
                  opacity: isCenter ? 1 : 0.48,
                  filter: isCenter ? "blur(0px)" : "blur(4px)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  zIndex: isCenter ? 30 : 10,
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "absolute w-full max-w-[820px] rounded-[2rem] border bg-white/85 p-5 shadow-2xl backdrop-blur-xl transition-colors dark:bg-slate-900/80 sm:p-7",
                  isCenter
                    ? "border-slate-900/15 dark:border-white/20"
                    : "cursor-pointer border-slate-900/10 dark:border-white/10"
                )}
              >
                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
                  {/* Mockup Side */}
                  <div
                    onMouseEnter={(e) => {
                      if (!isCenter) return;
                      e.stopPropagation();
                      setCursor("view", "VIEW", project.accentColor);
                    }}
                    onMouseLeave={() => {
                      if (!isCenter) return;
                      setCursor("drag", "DRAG", activeProject.accentColor);
                    }}
                    onClick={(e) => {
                      if (!isCenter) return;
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="h-56 cursor-pointer md:col-span-5 md:h-[340px]"
                  >
                    <ProjectMockup project={project} />
                  </div>

                  {/* Details Side */}
                  <div className="flex flex-col justify-between gap-4 md:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wider uppercase"
                          style={{
                            backgroundColor: `${project.accentColor}1F`,
                            color: project.accentColor,
                          }}
                        >
                          {project.status === "featured"
                            ? "Featured Project"
                            : project.status === "in-progress"
                              ? "In Progress"
                              : "Coming Soon"}
                        </span>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {project.year} · {project.role}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.subtitle}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.hook}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-slate-900/10 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div
                      className="flex flex-wrap items-center gap-3 pt-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MagneticButton
                        variant="primary"
                        onClick={() => setSelectedProject(project)}
                        cursorLabel="OPEN"
                        className="px-5 py-2.5 text-xs"
                      >
                        <span>Case Study</span>
                      </MagneticButton>

                      {project.githubIsPrivate ? (
                        <button
                          type="button"
                          disabled
                          aria-disabled="true"
                          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-slate-900/20 bg-slate-900/5 px-3.5 py-2 font-mono text-[11px] text-slate-500 opacity-75 dark:border-white/20 dark:bg-white/5 dark:text-slate-400"
                        >
                          <Lock className="h-3 w-3" />
                          <span>{project.githubDisabledLabel || "Private Repo"}</span>
                        </button>
                      ) : (
                        project.githubUrl && (
                          <MagneticButton
                            variant="secondary"
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            cursorLabel="CODE"
                            className="px-4 py-2.5 text-xs"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </MagneticButton>
                        )
                      )}

                      {project.liveUrl && !project.liveUrlIsPlaceholder ? (
                        <MagneticButton
                          variant="secondary"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          cursorLabel="LIVE"
                          className="px-4 py-2.5 text-xs"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </MagneticButton>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-900/20 px-3.5 py-2 font-mono text-[11px] text-slate-500 dark:border-white/20 dark:text-slate-400">
                          <ExternalLink className="h-3 w-3" />
                          <span>Demo Soon</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {projects.map((p, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                aria-label={`Select ${p.title}`}
                onClick={() => goTo(i)}
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                className="group py-2"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    active ? "w-9" : "w-2 bg-slate-400/40 hover:bg-slate-400"
                  )}
                  style={active ? { backgroundColor: p.accentColor } : undefined}
                />
              </button>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
