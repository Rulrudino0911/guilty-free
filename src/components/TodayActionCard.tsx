"use client";

import { motion } from "framer-motion";
import { actionDefinitions } from "@/data/seed";
import { ActionLogCard, actionDefinitionToItem } from "@/components/ActionLogCard";
import { Badge } from "@/components/ui/Badge";
import type { ActionDefinition, ActionLog } from "@/types";

interface TodayActionCardProps {
  actions: ActionLog[];
  onRecord: (action: ActionDefinition) => void;
}

export function TodayActionCard({ actions, onRecord }: TodayActionCardProps) {
  const completed = actions.slice(0, 3);
  const fallback = actionDefinitions.slice(0, 3);

  return (
    <section className="mx-4 rounded-[28px] bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[19px] font-semibold leading-7 tracking-[0]">오늘의 절약 행동</h2>
        <Badge tone={completed.length > 0 ? "primary" : "neutral"}>{completed.length > 0 ? `${completed.length}개 완료` : "추천"}</Badge>
      </div>
      <div className="space-y-2.5">
        {completed.length > 0
          ? completed.map((action) => <ActionLogCard key={action.id} action={action} />)
          : fallback.map((action) => (
              <motion.button
                key={action.type}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => onRecord(action)}
                className="block w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                aria-label={`${action.label} 기록하기, ${action.points}점`}
              >
                <ActionLogCard action={actionDefinitionToItem(action)} />
              </motion.button>
            ))}
      </div>
    </section>
  );
}
