"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CircleAlert, LockKeyhole, Target } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ScoreGauge } from "@/components/ScoreGauge";
import { formatCurrency } from "@/lib/format";
import type { Verdict, WishItem } from "@/types";

interface ApprovalReviewOverlayProps {
  open: boolean;
  item: WishItem | null;
  verdict: Verdict | null;
  currentPoints: number;
  onClose: () => void;
  onGoActions: () => void;
  onAlternativeMission: () => void;
}

export function ApprovalReviewOverlay({
  open,
  item,
  verdict,
  currentPoints,
  onClose,
  onGoActions,
  onAlternativeMission
}: ApprovalReviewOverlayProps) {
  const missingPoints = verdict?.missingPoints ?? Math.max((item?.requiredPoints ?? 0) - currentPoints, 0);

  return (
    <AnimatePresence>
      {open && item && verdict ? (
        <motion.div
          className="fixed inset-y-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 bg-slate-950/30 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="approval-review-title"
        >
          <motion.section
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="flex h-full flex-col bg-[#F6F7F9] px-5 pb-[calc(20px+var(--safe-bottom))] pt-[calc(18px+env(safe-area-inset-top,0px))]"
          >
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                aria-label="보류 화면 닫기"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-white text-ink shadow-soft outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <Badge tone="danger">검토 보류</Badge>
            </div>

            <div className="rounded-[32px] bg-white p-5 shadow-lift">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-[20px] bg-rose-soft text-rose">
                    <LockKeyhole size={22} aria-hidden="true" />
                  </div>
                  <p className="text-[12px] font-black uppercase tracking-[0.08em] text-rose">AI Risk Review</p>
                  <h2 id="approval-review-title" className="mt-2 text-[30px] font-black leading-9 tracking-[0]">
                    승인 기준 미충족
                  </h2>
                </div>
                <ScoreGauge score={currentPoints} size="sm" />
              </div>

              <p className="mt-4 text-[14px] font-semibold leading-[22px] text-mute">{verdict.message}</p>

              <div className="mt-5 rounded-[26px] bg-[#F3F6FB] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-bold text-mute">요청 항목</p>
                    <h3 className="mt-1 text-[19px] font-black leading-6">{item.title}</h3>
                  </div>
                  <p className="text-right text-[19px] font-black leading-6">{formatCurrency(item.price)}</p>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-[20px] bg-white px-2 py-3">
                    <p className="text-[11px] font-bold text-mute">현재</p>
                    <p className="mt-1 text-[19px] font-black">{currentPoints}</p>
                  </div>
                  <div className="rounded-[20px] bg-white px-2 py-3">
                    <p className="text-[11px] font-bold text-mute">필요</p>
                    <p className="mt-1 text-[19px] font-black">{item.requiredPoints}</p>
                  </div>
                  <div className="rounded-[20px] bg-rose-soft px-2 py-3 text-rose">
                    <p className="text-[11px] font-bold">부족</p>
                    <p className="mt-1 text-[19px] font-black">{missingPoints}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-ink">
                  <Target size={16} className="text-primary" aria-hidden="true" />
                  필요한 행동 미션
                </div>
                <div className="space-y-2">
                  {verdict.missingRequirements.map((requirement) => (
                    <div
                      key={`${requirement.label}-${requirement.points}`}
                      className="flex items-center justify-between rounded-[18px] border border-line bg-white px-3 py-3 text-[13px] font-bold"
                    >
                      <span>{requirement.label}</span>
                      <span className="text-emerald">+{requirement.points}점</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-auto pt-5">
              <div className="mb-4 flex items-start gap-2 rounded-[20px] bg-white px-3 py-3 text-[12px] font-semibold leading-[18px] text-mute shadow-soft">
                <CircleAlert size={16} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
                <span>결정은 잠시 보류되었습니다. 조건을 충족한 뒤 같은 항목을 다시 검토할 수 있습니다.</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button fullWidth variant="secondary" onClick={onAlternativeMission}>
                  대체 미션 보기
                </Button>
                <Button fullWidth variant="dark" onClick={onGoActions}>
                  행동 기록하러 가기
                </Button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
