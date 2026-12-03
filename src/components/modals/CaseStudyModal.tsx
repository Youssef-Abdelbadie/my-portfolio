"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Lock, Sparkles, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectItem } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useCursor } from "@/context/CursorContext";
import {
  pauseSmoothScroll,
  resumeSmoothScroll,
} from "@/components/ui/SmoothScroll";

const emptySubscribe = () => () => {};

export function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const { setCursor, resetCursor } = useCursor();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!project) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    pauseSmoothScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      resumeSmoothScroll();
    };
  }, [project, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-9"
          >
            {/* Accent top glow bar */}
            <div
              className="absolute top-0 right-0 left-0 h-1.5"
              style={{ backgroundColor: project.accentColor }}
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wider uppercase"
                    style={{
                      backgroundColor: `${project.accentColor}20`,
                      color: project.accentColor,
                    }}
                  >
                    {project.status === "featured"
                      ? "Case Study"
                      : project.status === "in-progress"
                        ? "In Progress"
                        : "Coming Soon"}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.year} · {project.role}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="font-mono text-sm text-slate-500 dark:text-slate-400">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                aria-label="Close case study modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {project.hook}
            </p>

            {/* Problem & Solution */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-950/60">
                <span className="font-mono text-[11px] font-bold tracking-widest text-amber-600 uppercase dark:text-amber-400">
                  Challenge
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.caseStudy.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-950/60">
                <span className="font-mono text-[11px] font-bold tracking-widest text-cyan-700 uppercase dark:text-cyan-400">
                  Engineering Solution
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>

            {/* Key Impact */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                <span>Key Implementation Highlights</span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.caseStudy.impact.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-900/10 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-900/10 pt-6 dark:border-white/10">
              {project.githubIsPrivate ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-slate-900/20 bg-slate-900/5 px-4 py-2.5 font-mono text-xs text-slate-500 opacity-75 dark:border-white/20 dark:bg-white/5 dark:text-slate-400"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{project.githubDisabledLabel || "Private Repo"}</span>
                </button>
              ) : (
                project.githubUrl && (
                  <MagneticButton
                    variant="primary"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    cursorLabel="CODE"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Repository</span>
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
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </MagneticButton>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-900/20 px-4 py-2.5 font-mono text-xs text-slate-500 dark:border-white/20 dark:text-slate-400">
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo URL Coming Soon</span>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
