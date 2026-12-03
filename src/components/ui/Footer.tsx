"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useCursor } from "@/context/CursorContext";

const emptySubscribe = () => () => {};

export function Footer() {
  const { setCursor, resetCursor } = useCursor();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-900/10 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="font-display text-base font-black text-slate-900 dark:text-white">
            {portfolioData.identity.logoMark}
          </span>
          <span>·</span>
          <span>
            © {year} {portfolioData.identity.fullName}.
            Crafted with Next.js, R3F, GSAP &amp; Framer Motion.
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          onMouseEnter={() => setCursor("pointer")}
          onMouseLeave={resetCursor}
          className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-4 py-2 font-mono text-xs font-medium text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
