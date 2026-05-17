"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Footprints, PiggyBank, Sparkles } from "lucide-react";
import { StatMiniCard } from "@/components/StatMiniCard";
import { formatCurrency } from "@/lib/format";

interface GuiltFreeGaugeCardProps {
  score: number;
  todayPoints: number;
  monthlyBudget: number;
}

export function GuiltFreeGaugeCard({ score, todayPoints, monthlyBudget }: GuiltFreeGaugeCardProps) {
  const reduceMotion = useReducedMotion();
  const percent = Math.min(100, Math.max(0, score));
  const monthlySaving = Math.max(12500, Math.round((monthlyBudget * 0.024 + todayPoints * 80) / 100) * 100);
  const steps = Math.min(11840, 5200 + todayPoints * 37 + score * 8);

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      className="relative z-10 mx-4 -mt-14 rounded-[28px] bg-white p-4 shadow-lift"
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[12px] font-medium text-mute">면죄부 게이지</p>
          <h2 className="mt-1 text-[24px] font-semibold leading-8 tracking-[0]">오늘의 승인 점수</h2>
        </div>
        <p className="text-[34px] font-semibold leading-none tracking-[0] text-primary">{percent}%</p>
      </div>
      <div className="mt-3.5">
        <div className="h-2.5 overflow-hidden rounded-full bg-[#EDF0F5]">
          <motion.div
            initial={false}
            animate={{ width: `${percent}%` }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: "easeOut" }}
            className="h-full rounded-full bg-primary"
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[12px] font-medium text-[#B4BAC6]">
          <span>0%</span>
          <span>100%</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <StatMiniCard label="오늘 절약" value={`+${todayPoints}pt`} icon={<Sparkles size={16} />} />
        <StatMiniCard label="이번 달 절약" value={formatCurrency(monthlySaving).replace("₩", "")} icon={<PiggyBank size={16} />} />
        <StatMiniCard label="오늘 걸음" value={steps.toLocaleString("ko-KR")} icon={<Footprints size={16} />} />
      </div>
    </motion.section>
  );
}
