"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

interface ScoreGaugeProps {
  score: number;
  max?: number;
  size?: "sm" | "lg";
}

export function ScoreGauge({ score, max = 100, size = "lg" }: ScoreGaugeProps) {
  const reduceMotion = useReducedMotion();
  const normalized = Math.min(Math.max(score / max, 0), 1);
  const circumference = 2 * Math.PI * 42;
  const offset = circumference * (1 - normalized);
  const isLarge = size === "lg";

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center",
        isLarge ? "h-[132px] w-[132px]" : "h-[94px] w-[94px]"
      )}
      aria-label={`현재 Guilt-Free Score ${score}점`}
      role="img"
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#E8E5DE" strokeWidth="8" />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeLinecap="round"
          strokeWidth="8"
          strokeDasharray={circumference}
          initial={false}
          animate={{ strokeDashoffset: offset }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3182F6" />
            <stop offset="100%" stopColor="#12A66A" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.strong
          key={score}
          initial={reduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("font-bold tracking-[0]", isLarge ? "text-[40px] leading-[42px]" : "text-[27px] leading-8")}
        >
          {score}
        </motion.strong>
        <span className="text-[11px] font-semibold text-mute">GF Score</span>
      </div>
    </div>
  );
}
