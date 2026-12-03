"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Award, X } from "lucide-react";
import { useCursor } from "@/context/CursorContext";
import {
  pauseSmoothScroll,
  resumeSmoothScroll,
} from "@/components/ui/SmoothScroll";

const emptySubscribe = () => () => {};

export function CertificateModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { setCursor, resetCursor } = useCursor();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="certificate-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key="certificate-lightbox-card"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-amber-400/25 bg-slate-950/95 p-4 text-white shadow-[0_30px_90px_-15px_rgba(245,158,11,0.3)] sm:p-6"
          >
            {/* Header Bar */}
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-400">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    DEPI Software Engineering Certificate
                  </h3>
                  <p className="font-mono text-[11px] text-slate-400">
                    Digital Egypt Pioneers Initiative · June 2025 – December 2025
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                aria-label="Close certificate modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Official Certificate Image */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/Depi.jpg"
                alt="Official DEPI Software Engineering Certificate — Youssef Abdelbadea"
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
