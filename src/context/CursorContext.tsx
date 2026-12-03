"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

export type CursorMode =
  | "default"
  | "pointer"
  | "pull"
  | "drag"
  | "view"
  | "copy";

interface CursorContextValue {
  mode: CursorMode;
  label: string;
  accent: string | null;
  setCursor: (mode: CursorMode, label?: string, accent?: string | null) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const [accent, setAccent] = useState<string | null>(null);

  const setCursor = useCallback(
    (nextMode: CursorMode, nextLabel = "", nextAccent: string | null = null) => {
      setMode(nextMode);
      setLabel(nextLabel);
      setAccent(nextAccent);
    },
    []
  );

  const resetCursor = useCallback(() => {
    setMode("default");
    setLabel("");
    setAccent(null);
  }, []);

  return (
    <CursorContext.Provider
      value={{ mode, label, accent, setCursor, resetCursor }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursor must be used inside CursorProvider");
  }
  return ctx;
}
