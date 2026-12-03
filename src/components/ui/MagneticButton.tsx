"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";
import { soundEngine } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  download?: string | boolean;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  cursorLabel?: string;
  strength?: number;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  download,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className,
  cursorLabel,
  strength = 0.28,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();
  const [hovered, setHovered] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    setHovered(true);
    soundEngine.playTick(980);
    if (cursorLabel) {
      setCursor("view", cursorLabel);
    } else {
      setCursor("pointer");
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
    resetCursor();
  };

  const spawnRipple = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x: rx, y: ry }]);
    soundEngine.playTick(1280);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
    onClick?.(e);
  };

  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";

  const innerContent = (
    <>
      {/* Dark mode animated rotating border beam */}
      {isPrimary && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1.5px] rounded-full opacity-0 transition-opacity duration-300 dark:opacity-100"
        >
          <span className="border-beam-ring block h-full w-full rounded-full p-[1.5px]">
            <span className="block h-full w-full rounded-full bg-slate-950/90" />
          </span>
        </span>
      )}

      {/* Liquid fill hover rise */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          y: hovered ? "0%" : "105%",
          scale: hovered ? 1.05 : 0.9,
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full",
          isPrimary
            ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-amber-400"
            : isSecondary
              ? "bg-slate-900 dark:bg-cyan-400/15"
              : "bg-slate-900/5 dark:bg-white/10"
        )}
      />

      {/* Click particle/ripple feedback */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ left: r.x, top: r.y }}
          className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/60"
        />
      ))}

      {/* Foreground label */}
      <span
        className={cn(
          "relative z-10 flex items-center justify-center gap-2 transition-colors duration-300",
          isPrimary &&
            "text-white group-hover:text-slate-950 dark:text-cyan-50 dark:group-hover:text-slate-950",
          isSecondary &&
            "text-slate-900 group-hover:text-white dark:text-slate-100 dark:group-hover:text-cyan-300"
        )}
      >
        {children}
      </span>
    </>
  );

  const baseClasses = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-300 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
    isPrimary &&
      "bg-slate-950 shadow-[0_10px_30px_-10px_rgba(6,182,212,0.45)] hover:shadow-[0_14px_38px_-8px_rgba(6,182,212,0.65)] dark:bg-slate-950/70 dark:backdrop-blur-md dark:shadow-[0_0_28px_rgba(6,182,212,0.28)]",
    isSecondary &&
      "border border-slate-900/15 bg-white/75 backdrop-blur-md hover:border-slate-900/40 dark:border-white/15 dark:bg-slate-900/50 dark:hover:border-cyan-400/50 dark:hover:shadow-[0_0_24px_rgba(6,182,212,0.22)]",
    variant === "ghost" &&
      "border border-transparent hover:border-slate-900/10 dark:hover:border-white/10",
    disabled && "pointer-events-none opacity-50",
    className
  );

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={spawnRipple}
          className={baseClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={spawnRipple}
          className={baseClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
