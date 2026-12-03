"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { soundEngine } from "@/lib/sound";

export type PortfolioTheme = "light" | "dark";

interface LampThemeContextValue {
  hasPulledIntro: boolean;
  isIlluminating: boolean;
  theme: PortfolioTheme;
  soundEnabled: boolean;
  pullToIlluminate: () => void;
  toggleTheme: () => void;
  toggleSound: () => void;
}

const LampThemeContext = createContext<LampThemeContextValue | null>(null);

export function LampThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasPulledIntro, setHasPulledIntro] = useState(false);
  const [isIlluminating, setIsIlluminating] = useState(false);
  const [theme, setTheme] = useState<PortfolioTheme>("light");
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Before the user pulls the cord, keep the document in dark state so the
  // pitch-black chamber feels cohesive; once pulled, illuminate into Light Mode.
  useEffect(() => {
    const root = document.documentElement;
    if (!hasPulledIntro) {
      root.classList.add("dark");
      return;
    }
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [hasPulledIntro, theme]);

  // Lock body scroll while pitch-dark intro is active
  useEffect(() => {
    if (!hasPulledIntro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [hasPulledIntro]);

  const pullToIlluminate = useCallback(() => {
    if (hasPulledIntro || isIlluminating) return;
    soundEngine.playSwitchClick(true);
    setIsIlluminating(true);
    setTheme("light");
    // Short spotlight bloom before revealing full site
    setTimeout(() => {
      setHasPulledIntro(true);
      setIsIlluminating(false);
    }, 520);
  }, [hasPulledIntro, isIlluminating]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: PortfolioTheme = prev === "light" ? "dark" : "light";
      soundEngine.playSwitchClick(next === "light");
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playTick(1100);
      return next;
    });
  }, []);

  return (
    <LampThemeContext.Provider
      value={{
        hasPulledIntro,
        isIlluminating,
        theme,
        soundEnabled,
        pullToIlluminate,
        toggleTheme,
        toggleSound,
      }}
    >
      {children}
    </LampThemeContext.Provider>
  );
}

export function useLampTheme() {
  const ctx = useContext(LampThemeContext);
  if (!ctx) {
    throw new Error("useLampTheme must be used inside LampThemeProvider");
  }
  return ctx;
}
