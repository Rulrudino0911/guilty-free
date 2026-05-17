"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ToastState } from "@/types";

interface ToastProps {
  toast: ToastState | null;
  offset?: "nav" | "base";
}

export function Toast({ toast, offset = "nav" }: ToastProps) {
  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, x: "-50%", y: 18 }}
          animate={{ opacity: 1, x: "-50%", y: 0 }}
          exit={{ opacity: 0, x: "-50%", y: 18 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={cn(
            "pointer-events-none fixed left-1/2 z-[90] flex w-[min(calc(100vw-32px),398px)] items-center gap-2 rounded-[18px] border bg-white px-4 py-3 text-[13px] font-medium leading-5 shadow-lift",
            offset === "nav" ? "bottom-[calc(112px+var(--safe-bottom))]" : "bottom-[calc(66px+var(--safe-bottom))]",
            toast.tone === "success" && "border-emerald/20 text-emerald",
            toast.tone === "caution" && "border-amber/20 text-amber",
            (!toast.tone || toast.tone === "default") && "border-line text-ink"
          )}
          role="status"
          aria-live="polite"
        >
          {toast.tone === "success" ? <CheckCircle2 size={18} /> : <Info size={18} />}
          <span>{toast.message}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
