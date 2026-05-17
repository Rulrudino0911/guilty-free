"use client";

import { Bike, BookOpen, Coffee, Footprints, Store, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { ActionDefinition } from "@/types";

interface ActionButtonCardProps {
  action: ActionDefinition;
  onRecord: (action: ActionDefinition) => void;
}

const icons = {
  utensils: Utensils,
  bike: Bike,
  footprints: Footprints,
  coffee: Coffee,
  store: Store,
  book: BookOpen
};

export function ActionButtonCard({ action, onRecord }: ActionButtonCardProps) {
  const Icon = icons[action.icon as keyof typeof icons] ?? Footprints;

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={() => onRecord(action)}
      aria-label={`${action.label} 기록하기, ${action.points}점`}
      className={cn(
        "min-h-[136px] rounded-[24px] border border-white bg-white p-3.5 text-left shadow-soft outline-none transition",
        "focus-visible:ring-2 focus-visible:ring-primary/40 hover:border-primary/20"
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-[17px] bg-primary-soft text-primary">
          <Icon size={18} aria-hidden="true" />
        </div>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[12px] font-semibold text-primary">
          +{action.points}pt
        </span>
      </div>
      <h3 className="text-[15px] font-semibold leading-5">{action.label}</h3>
      <p className="mt-1.5 text-[12px] font-medium leading-[18px] text-mute">{action.description}</p>
    </motion.button>
  );
}
