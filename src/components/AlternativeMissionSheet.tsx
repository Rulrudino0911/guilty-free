"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { AlternativeMission, WishItem } from "@/types";

interface AlternativeMissionSheetProps {
  open: boolean;
  mission: AlternativeMission | null;
  item: WishItem | null;
  onClose: () => void;
  onAccept: () => void;
  onRetry: () => void;
}

export function AlternativeMissionSheet({
  open,
  mission,
  item,
  onClose,
  onAccept,
  onRetry
}: AlternativeMissionSheetProps) {
  return (
    <AnimatePresence>
      {open && mission && item ? (
        <motion.div
          className="fixed inset-y-0 left-1/2 z-[60] w-full max-w-[430px] -translate-x-1/2 bg-black/36 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mission-sheet-title"
        >
          <motion.section
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="absolute inset-x-0 bottom-0 rounded-t-[32px] bg-[#F6F7F9] px-5 pb-[calc(20px+var(--safe-bottom))] pt-4 shadow-lift"
          >
            <div className="mb-5 flex items-center justify-between">
              <Badge tone="primary">추천 액션</Badge>
              <button
                type="button"
                aria-label="대체 미션 닫기"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-white text-mute shadow-soft outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[20px] bg-primary-soft text-primary">
                <CheckCircle2 size={22} aria-hidden="true" />
              </div>
              <div>
                <h2 id="mission-sheet-title" className="text-[22px] font-black leading-7 tracking-[0]">
                  {mission.title}
                </h2>
                <p className="mt-2 text-[14px] font-semibold leading-[22px] text-mute">
                  {mission.description} 기록 후 {item.title} 소비를 다시 검토할 수 있습니다.
                </p>
              </div>
            </div>

            <div className="my-6 rounded-[26px] bg-white p-4 shadow-soft">
              <div className="flex items-center justify-between text-[13px] font-semibold text-mute">
                <span>현재 예상 회복</span>
                <span className="text-emerald">+{mission.points}점</span>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-[18px] bg-[#F3F6FB] px-3 py-3 text-[14px] font-black">
                <span>예상 점수</span>
                <span className="flex items-center gap-2">
                  {mission.estimatedAfterPoints - mission.points}
                  <ArrowRight size={15} className="text-mute" aria-hidden="true" />
                  {mission.estimatedAfterPoints}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button fullWidth variant="secondary" onClick={onClose}>
                나중에 하기
              </Button>
              <Button fullWidth variant="success" onClick={onAccept}>
                미션 기록하기
              </Button>
            </div>
            <Button fullWidth className="mt-2" variant="dark" onClick={onRetry}>
              승인 다시 요청
            </Button>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
