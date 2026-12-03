"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Wrench,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useCursor } from "@/context/CursorContext";
import { CertificateModal } from "@/components/modals/CertificateModal";
import { soundEngine } from "@/lib/sound";

function BentoCard({
  children,
  className,
  delay = 0,
  onClick,
  onMouseEnterCard,
  onMouseLeaveCard,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
  onMouseEnterCard?: () => void;
  onMouseLeaveCard?: () => void;
}) {
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onMouseMove={handleMove}
      onMouseEnter={() => {
        setHovered(true);
        onMouseEnterCard?.();
      }}
      onMouseLeave={() => {
        setHovered(false);
        onMouseLeaveCard?.();
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-slate-900/10 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/35 hover:shadow-[0_20px_50px_-20px_rgba(6,182,212,0.22)] dark:border-white/10 dark:bg-slate-900/55 dark:hover:border-cyan-400/40",
        onClick &&
          "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
        className
      )}
    >
      {/* Cursor-following spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(6, 182, 212, 0.14), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

const highlightIcons = {
  gpa: GraduationCap,
  depi: Award,
  focus: Cpu,
  location: MapPin,
};

const categoryIcons = {
  frontend: Code2,
  backend: Layers,
  workflow: Wrench,
};

export function AboutBento() {
  const [imgFailed, setImgFailed] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.24em] text-cyan-700 uppercase dark:text-cyan-400">
              01 // ABOUT &amp; CAPABILITIES
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Engineering meets{" "}
              <span className="text-amber-500 dark:text-amber-400">
                creative motion.
              </span>
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Systems, Industry &amp; Multimedia (SIM) @ Alexandria University ·
            Building modern full-stack products with tactile depth.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Portrait / Avatar Card */}
          <BentoCard className="md:col-span-4 lg:col-span-4" delay={0.05}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 dark:border-white/10">
                {!imgFailed ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={portfolioData.identity.profileImage}
                    alt={portfolioData.identity.fullName}
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 font-display text-3xl font-black text-cyan-300 shadow-[0_0_30px_rgba(6,182,212,0.25)]">
                      {portfolioData.identity.logoMark}
                    </div>
                    <span className="font-mono text-[11px] text-slate-300">
                      Drop photo at public/images/profile.jpg
                    </span>
                  </div>
                )}

                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-white/15 bg-slate-950/75 px-3 py-2 backdrop-blur-md">
                  <span className="font-mono text-[11px] font-semibold text-white">
                    {portfolioData.identity.fullName}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Bio & Highlights */}
          <div className="grid grid-cols-1 gap-5 md:col-span-8 lg:col-span-8 sm:grid-cols-2">
            {/* Bio Card */}
            <BentoCard className="sm:col-span-2" delay={0.1}>
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                    WHO I AM
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    SIM · Class of 2027
                  </span>
                </div>
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
                  {portfolioData.about.bio}
                </p>
              </div>
            </BentoCard>

            {/* 4 Bento Stat Cards */}
            {portfolioData.about.bentoHighlights.map((item, idx) => {
              const Icon =
                highlightIcons[item.id as keyof typeof highlightIcons] || Cpu;
              const isAmber = item.accent === "amber";
              const isDepi = item.id === "depi";
              return (
                <BentoCard
                  key={item.id}
                  delay={0.12 + idx * 0.05}
                  onClick={
                    isDepi
                      ? () => {
                          soundEngine.playTick(1050);
                          resetCursor();
                          setCertificateOpen(true);
                        }
                      : undefined
                  }
                  onMouseEnterCard={
                    isDepi
                      ? () => setCursor("view", "VIEW", "#f59e0b")
                      : undefined
                  }
                  onMouseLeaveCard={isDepi ? resetCursor : undefined}
                  className={
                    isDepi
                      ? "hover:border-amber-500/50 hover:shadow-[0_20px_50px_-20px_rgba(245,158,11,0.3)] dark:hover:border-amber-400/55"
                      : undefined
                  }
                >
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        {item.label}
                      </span>
                      <div className="flex items-center gap-2">
                        {isDepi && (
                          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 transition-colors group-hover:bg-amber-500/20 dark:text-amber-300">
                            View Certificate ↗
                          </span>
                        )}
                        <div
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                            isAmber
                              ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              : "border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                        {item.value}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </BentoCard>
              );
            })}
          </div>

          {/* Tech Stack Full-Width Bento Row */}
          <BentoCard className="md:col-span-12" delay={0.2}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {portfolioData.about.techStack.map((category) => {
                const Icon =
                  categoryIcons[category.id as keyof typeof categoryIcons] ||
                  Code2;
                return (
                  <div key={category.id} className="flex flex-col gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.04 }}
                          onMouseEnter={() => setCursor("pointer")}
                          onMouseLeave={resetCursor}
                          className="rounded-full border border-slate-900/10 bg-slate-100/80 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-800 transition-all duration-200 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-700 hover:shadow-[0_0_18px_rgba(6,182,212,0.28)] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/15 dark:hover:text-cyan-300"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </BentoCard>
        </div>
      </div>

      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
      />
    </section>
  );
}
