"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";
import { useLampTheme } from "@/context/LampThemeContext";

const subscribePointerFine = (callback: () => void) => {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getPointerFineSnapshot = () =>
  window.matchMedia("(pointer: fine)").matches;

export function CustomCursor() {
  const { mode, label, accent } = useCursor();
  const { hasPulledIntro, theme } = useLampTheme();
  const enabled = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 500, damping: 32, mass: 0.35 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isPill =
    mode === "pull" || mode === "drag" || mode === "view" || mode === "copy";

  const pillText =
    label ||
    (mode === "pull"
      ? "PULL"
      : mode === "drag"
        ? "DRAG"
        : mode === "view"
          ? "VIEW"
          : mode === "copy"
            ? "COPY"
            : "");

  const isDarkSurface = !hasPulledIntro || theme === "dark";
  const ringBorder =
    accent ||
    (mode === "pull"
      ? "#f59e0b"
      : isDarkSurface
        ? "#22d3ee"
        : "#0891b2");

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.15 }}
    >
      {/* Outer morphing ring / badge */}
      <motion.div
        animate={{
          width: isPill ? 76 : mode === "pointer" ? 44 : 28,
          height: isPill ? 32 : mode === "pointer" ? 44 : 28,
          borderRadius: 9999,
          backgroundColor: isPill
            ? mode === "pull"
              ? "rgba(245, 158, 11, 0.92)"
              : accent || "rgba(6, 182, 212, 0.92)"
            : mode === "pointer"
              ? "rgba(6, 182, 212, 0.14)"
              : "transparent",
          borderColor: isPill ? "transparent" : ringBorder,
          scale: mode === "pointer" ? 1.08 : 1,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="flex items-center justify-center border-[1.5px] shadow-[0_0_20px_rgba(6,182,212,0.22)] backdrop-blur-[2px]"
      >
        {isPill ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[10px] font-bold tracking-[0.18em] text-slate-950 uppercase"
          >
            {pillText}
          </motion.span>
        ) : (
          <motion.span
            animate={{
              scale: mode === "pointer" ? 0.55 : 1,
              backgroundColor: isDarkSurface ? "#22d3ee" : "#0b0f17",
            }}
            className="h-1.5 w-1.5 rounded-full"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
