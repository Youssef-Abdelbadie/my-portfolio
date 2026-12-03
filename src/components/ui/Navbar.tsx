"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Lightbulb, Menu, Moon, Volume2, VolumeX, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLampTheme } from "@/context/LampThemeContext";
import { useCursor } from "@/context/CursorContext";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { hasPulledIntro, theme, soundEnabled, toggleTheme, toggleSound } =
    useLampTheme();
  const { setCursor, resetCursor } = useCursor();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Mini pull-cord spring physics
  const rawPullY = useMotionValue(0);
  const springY = useSpring(rawPullY, { stiffness: 360, damping: 16 });
  const cordHeight = useTransform(springY, (v) => 18 + Math.max(0, v));
  const beadY = useTransform(springY, (v) => v - 20);

  if (!hasPulledIntro) return null;

  const isDark = theme === "dark";

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMiniPull = () => {
    rawPullY.set(14);
    setTimeout(() => rawPullY.set(0), 150);
    toggleTheme();
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 right-0 left-0 z-50 mx-auto max-w-6xl px-4 sm:px-6"
    >
      <nav className="relative flex items-center justify-between rounded-full border border-slate-900/10 bg-white/75 px-4 py-2.5 shadow-[0_12px_40px_-15px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-white/15 dark:bg-slate-950/70 dark:shadow-[0_12px_40px_-15px_rgba(6,182,212,0.18)] sm:px-6">
        {/* Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#hero");
          }}
          onMouseEnter={() => setCursor("pointer")}
          onMouseLeave={resetCursor}
          className="flex items-center gap-2 font-display text-xl font-black tracking-tight text-slate-950 dark:text-white"
        >
          <span>{portfolioData.identity.logoMark}</span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-cyan-500 sm:inline-block" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                className="rounded-full px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls: Sound + Tactile Mini Lamp Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleSound}
            onMouseEnter={() => setCursor("pointer")}
            onMouseLeave={resetCursor}
            aria-label={soundEnabled ? "Mute SFX" : "Enable SFX"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/5 text-slate-700 transition hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {/* Tactile Mini Pull-Cord + Mode Pill */}
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={handleMiniPull}
              onMouseEnter={() =>
                setCursor("pull", isDark ? "LIGHT" : "DARK", "#f59e0b")
              }
              onMouseLeave={resetCursor}
              aria-label={`Switch to ${isDark ? "Light" : "Dark"} mode`}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-all duration-300",
                isDark
                  ? "border-cyan-400/35 bg-slate-900/90 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.22)] hover:border-amber-400/50"
                  : "border-amber-500/40 bg-amber-50 text-amber-800 shadow-[0_0_16px_rgba(245,158,11,0.2)] hover:bg-amber-100"
              )}
            >
              {isDark ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-cyan-400" />
                  <span className="hidden sm:inline">DARK</span>
                </>
              ) : (
                <>
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  <span className="hidden sm:inline">LIGHT</span>
                </>
              )}
            </button>

            {/* Hanging Mini Pull-Cord attached below the toggle */}
            <motion.div
              className="pointer-events-auto absolute top-full right-4 hidden flex-col items-center sm:flex"
              aria-hidden="true"
            >
              <svg width="16" height="36" className="overflow-visible">
                <motion.line
                  x1={8}
                  y1={0}
                  x2={8}
                  y2={cordHeight}
                  stroke={isDark ? "#22d3ee" : "#d97706"}
                  strokeWidth={1.5}
                  strokeDasharray="2 2"
                />
              </svg>
              <motion.button
                type="button"
                tabIndex={-1}
                drag="y"
                dragConstraints={{ top: 0, bottom: 26 }}
                dragSnapToOrigin
                onDrag={(_, info) => {
                  rawPullY.set(Math.max(0, info.offset.y));
                }}
                onDragEnd={(_, info) => {
                  rawPullY.set(0);
                  if (info.offset.y > 14) toggleTheme();
                }}
                onClick={handleMiniPull}
                onMouseEnter={() => setCursor("pull", "PULL", "#f59e0b")}
                onMouseLeave={resetCursor}
                style={{
                  y: beadY,
                }}
                className={cn(
                  "h-3.5 w-3.5 cursor-grab rounded-full border shadow-md active:cursor-grabbing",
                  isDark
                    ? "border-cyan-300 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                    : "border-amber-300 bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.7)]"
                )}
              />
            </motion.div>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/5 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-2 rounded-3xl border border-slate-900/10 bg-white/90 p-4 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-slate-950/90 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="block rounded-2xl px-4 py-3 font-mono text-sm font-medium text-slate-800 transition hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
