"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";
import { useLampTheme } from "@/context/LampThemeContext";
import { useCursor } from "@/context/CursorContext";
import { portfolioData } from "@/data/portfolio";

const PULL_THRESHOLD = 68;

export function PullCordIntro() {
  const {
    hasPulledIntro,
    isIlluminating,
    soundEnabled,
    pullToIlluminate,
    toggleSound,
  } = useLampTheme();
  const { setCursor, resetCursor } = useCursor();
  const [dragDistance, setDragDistance] = useState(0);

  const rawPullY = useMotionValue(0);
  const rawPullX = useMotionValue(0);
  const springY = useSpring(rawPullY, { stiffness: 320, damping: 18, mass: 0.7 });
  const springX = useSpring(rawPullX, { stiffness: 220, damping: 14, mass: 0.6 });

  const cordLength = useTransform(springY, (v) => 118 + Math.max(0, v));
  const beadY = useTransform(springY, (v) => v - 132);
  const lampTilt = useTransform(springX, [-60, 60], [10, -10]);
  const filamentGlow = useTransform(springY, [0, PULL_THRESHOLD], [0.22, 1]);

  const progress = Math.min(1, Math.max(0, dragDistance / PULL_THRESHOLD));

  const triggerLights = () => {
    resetCursor();
    pullToIlluminate();
  };

  return (
    <AnimatePresence>
      {!hasPulledIntro && (
        <motion.div
          key="pull-cord-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#04060b] text-slate-100 select-none"
        >
          {/* Subtle ambient radial darkness & warm filament halo */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: filamentGlow }}
            className="pointer-events-none absolute top-[18%] h-[420px] w-[420px] rounded-full bg-radial from-amber-400/20 via-amber-500/5 to-transparent blur-3xl"
          />

          {/* Dramatic warm spotlight flood when cord is pulled */}
          <AnimatePresence>
            {isIlluminating && (
              <motion.div
                key="spotlight-flood"
                initial={{ scale: 0.1, opacity: 0.9 }}
                animate={{ scale: 32, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute top-[26%] z-30 h-28 w-28 rounded-full bg-radial from-[#fffdf7] via-[#fef3c7] to-[#faf8f5]"
              />
            )}
          </AnimatePresence>

          {/* Top minimal header inside the dark chamber */}
          <div className="relative z-20 flex w-full max-w-6xl items-center justify-between px-6 pt-6">
            <span className="font-display text-lg font-bold tracking-tight text-slate-300/80">
              {portfolioData.identity.logoMark}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-slate-500" />
                )}
                <span>{soundEnabled ? "SFX ON" : "SFX OFF"}</span>
              </button>
            </div>
          </div>

          {/* Centerpiece Hanging Lamp & Physics Pull-Cord */}
          <div className="relative z-20 flex flex-1 flex-col items-center">
            {/* Ceiling mount */}
            <div className="h-3 w-20 rounded-b-full border-x border-b border-white/15 bg-slate-900 shadow-[0_4px_20px_rgba(0,0,0,0.9)]" />

            {/* Suspension cable */}
            <div className="h-16 w-[2px] bg-gradient-to-b from-slate-700 to-slate-500 sm:h-24" />

            {/* Lamp Shade & Bulb Assembly */}
            <motion.div
              style={{ rotate: lampTilt }}
              className="relative flex flex-col items-center origin-top"
            >
              {/* Sleek anodized metal shade */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="h-4 w-7 rounded-t-md border border-white/15 bg-gradient-to-b from-slate-700 to-slate-900" />
                <div className="h-14 w-32 rounded-t-[48px] rounded-b-lg border border-white/15 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 shadow-[0_20px_40px_rgba(0,0,0,0.85)]" />
                {/* Warm rim reflection */}
                <div
                  className="h-1 w-28 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor:
                      isIlluminating || progress > 0.5
                        ? "#fbbf24"
                        : "rgba(251, 191, 36, 0.35)",
                    boxShadow:
                      isIlluminating || progress > 0.5
                        ? "0 0 28px 6px rgba(251,191,36,0.75)"
                        : "0 0 12px 2px rgba(251,191,36,0.25)",
                  }}
                />
              </div>

              {/* Exposed Filament Bulb */}
              <div className="relative -mt-1 flex flex-col items-center">
                <div
                  className="h-8 w-7 rounded-b-full border border-amber-300/30 transition-all duration-200"
                  style={{
                    background:
                      isIlluminating || progress > 0.65
                        ? "radial-gradient(circle, #fffbeb 10%, #fbbf24 55%, rgba(245,158,11,0.3) 100%)"
                        : "radial-gradient(circle, rgba(251,191,36,0.45) 10%, rgba(245,158,11,0.12) 70%, transparent 100%)",
                    boxShadow:
                      isIlluminating || progress > 0.65
                        ? "0 0 60px 18px rgba(251,191,36,0.7)"
                        : "0 0 24px 4px rgba(251,191,36,0.18)",
                  }}
                />
              </div>

              {/* Physics-driven Pull Cord */}
              <div className="relative flex flex-col items-center">
                <svg
                  width="64"
                  height="250"
                  viewBox="-32 0 64 250"
                  className="pointer-events-none overflow-visible"
                >
                  <motion.line
                    x1={0}
                    y1={0}
                    x2={springX}
                    y2={cordLength}
                    stroke={progress > 0.75 ? "#fbbf24" : "#94a3b8"}
                    strokeWidth={2}
                    strokeDasharray="3 3"
                  />
                </svg>

                {/* Draggable Pull-Handle Bead */}
                <motion.button
                  type="button"
                  aria-label="Pull the cord to turn on the lights"
                  drag
                  dragConstraints={{ top: 0, bottom: 130, left: -45, right: 45 }}
                  dragElastic={0.22}
                  dragSnapToOrigin
                  onDrag={(_, info) => {
                    rawPullY.set(Math.max(0, info.offset.y));
                    rawPullX.set(info.offset.x * 0.45);
                    setDragDistance(Math.max(0, info.offset.y));
                    if (info.offset.y >= PULL_THRESHOLD) {
                      triggerLights();
                    }
                  }}
                  onDragEnd={() => {
                    rawPullY.set(0);
                    rawPullX.set(0);
                    setDragDistance(0);
                  }}
                  onClick={triggerLights}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      triggerLights();
                    }
                  }}
                  onMouseEnter={() => setCursor("pull", "PULL", "#f59e0b")}
                  onMouseLeave={resetCursor}
                  style={{
                    x: springX,
                    y: beadY,
                  }}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative flex h-11 w-11 cursor-grab items-center justify-center rounded-full border border-amber-400/50 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_24px_rgba(245,158,11,0.45)] active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <span className="h-3.5 w-3.5 rounded-full bg-amber-100/90 shadow-inner" />
                  <span className="pointer-events-none absolute -inset-2 animate-ping rounded-full border border-amber-400/30" />
                </motion.button>
              </div>
            </motion.div>

            {/* Animated Micro-copy Hint */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-4 flex flex-col items-center gap-2 text-center"
            >
              <motion.p
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="font-mono text-xs tracking-[0.22em] text-amber-200/90 uppercase sm:text-sm"
              >
                Pull the cord to turn on the lights
              </motion.p>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-amber-400/70"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>

              {/* Progress indicator bar while dragging */}
              <div className="mt-1 h-1 w-28 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-cyan-400 transition-all duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
