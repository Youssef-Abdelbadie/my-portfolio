"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap, MapPin, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const laserRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !laserRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        laserRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 68%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const iconForType = (type: "work" | "volunteer" | "education") => {
    if (type === "work") return Briefcase;
    if (type === "volunteer") return Users;
    return GraduationCap;
  };

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs tracking-[0.24em] text-cyan-700 uppercase dark:text-cyan-400">
            03 // JOURNEY &amp; CREDENTIALS
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Experience &amp;{" "}
            <span className="text-cyan-600 dark:text-cyan-400">Education</span>
          </h2>
        </motion.div>

        {/* Timeline Spine & Laser Progress */}
        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-[2px] rounded-full bg-slate-900/10 dark:bg-white/10 sm:left-5"
          />

          {/* Scroll-progress laser beam */}
          <div
            ref={laserRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute top-2 bottom-2 left-3.5 w-[2px] rounded-full bg-gradient-to-b from-cyan-400 via-sky-500 to-amber-400 shadow-[0_0_16px_rgba(6,182,212,0.8)] sm:left-5"
          />

          <div className="space-y-10">
            {portfolioData.timeline.map((item, idx) => {
              const Icon = iconForType(item.type);
              const isEducation = item.type === "education";

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={cn(
                      "absolute top-6 -left-[29px] flex h-8 w-8 items-center justify-center rounded-full border shadow-md sm:-left-[43px] sm:h-10 sm:w-10",
                      isEducation
                        ? "border-amber-400/50 bg-amber-50 text-amber-600 dark:bg-slate-900 dark:text-amber-400"
                        : "border-cyan-400/50 bg-cyan-50 text-cyan-600 dark:bg-slate-900 dark:text-cyan-400"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Card */}
                  <div className="group rounded-3xl border border-slate-900/10 bg-white/75 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/35 hover:shadow-[0_20px_45px_-22px_rgba(6,182,212,0.25)] dark:border-white/10 dark:bg-slate-900/55 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                            {item.title}
                          </h3>
                          {item.badge && (
                            <span
                              className={cn(
                                "rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold",
                                isEducation
                                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                  : "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-mono text-sm font-medium text-slate-700 dark:text-slate-300">
                          {item.organization}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1 font-mono text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                        <span>{item.period}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-cyan-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-slate-900/10 bg-slate-100/80 px-3 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
