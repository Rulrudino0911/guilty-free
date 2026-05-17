"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatCurrency, formatDateShort } from "@/lib/format";
import type { ApprovalHistory } from "@/types";

interface ReceiptCardProps {
  approval: ApprovalHistory;
  onCopy: () => void;
}

export function ReceiptCard({ approval, onCopy }: ReceiptCardProps) {
  const reduceMotion = useReducedMotion();
  const { wishItem, verdict } = approval;

  return (
    <section className="px-5 pb-8 pt-1">
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
        className="relative mx-auto w-full max-w-[318px] overflow-hidden rounded-[26px] border border-white bg-white px-4 pb-4 pt-3.5 shadow-lift"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-[26px] bg-[linear-gradient(180deg,#EFF7FF_0%,rgba(255,255,255,0)_100%)]" />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Guilty-Free Receipt</p>
            <h2 className="mt-1.5 text-[21px] font-semibold leading-7 tracking-[0]">소비 승인 영수증</h2>
            <p className="mt-0.5 text-[11px] font-medium text-mute">{approval.caseNumber}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-[15px] bg-primary text-white shadow-soft">
            <ShieldCheck size={18} aria-hidden="true" />
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, rotate: -9, scale: 1.08 }}
          animate={{ opacity: 1, rotate: -4, scale: 1 }}
          transition={{ delay: 0.24, duration: 0.32, ease: "easeOut" }}
          className="pointer-events-none absolute right-5 top-[84px] z-30 rounded-[13px] border-2 border-primary bg-white/95 px-3 py-1.5 text-[14px] font-bold uppercase tracking-[0.04em] text-primary shadow-soft"
        >
          승인됨
        </motion.div>

        <div className="relative my-3.5 border-t border-dashed border-[#D8DEE9]" />

        <div className="relative">
          <p className="text-[12px] font-medium text-mute">승인 항목</p>
          <h3 className="mt-1 text-[21px] font-semibold leading-7 tracking-[0]">{wishItem.title}</h3>
          <p className="mt-0.5 text-[30px] font-semibold leading-[36px] tracking-[0]">{formatCurrency(wishItem.price)}</p>
        </div>

        <div className="relative my-3.5 border-t border-dashed border-[#D8DEE9]" />

        <div className="relative space-y-2">
          <div className="flex items-center justify-between gap-4 text-[13px]">
            <span className="font-medium text-mute">카테고리</span>
            <span className="text-right font-medium text-ink">{wishItem.category}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[13px]">
            <span className="font-medium text-mute">판정</span>
            <span className="text-right font-medium text-ink">{verdict.title}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[13px]">
            <span className="font-medium text-mute">등급</span>
            <span className="text-right font-medium text-ink">{verdict.receiptGrade}</span>
          </div>
        </div>

        <div className="relative my-3.5 border-t border-dashed border-[#D8DEE9]" />

        <div className="relative">
          <p className="mb-2 text-[12px] font-semibold text-ink">승인 근거</p>
          <div className="space-y-1.5">
            {verdict.reasons.slice(0, 3).map((reason, index) => (
              <div key={`${reason}-${index}`} className="flex min-w-0 items-center gap-2 text-[13px] font-medium leading-5 text-mute">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Check size={13} aria-hidden="true" />
                </span>
                <span className="min-w-0 break-words">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-3.5 rounded-[18px] border border-primary/10 bg-primary-soft px-3.5 py-2.5">
          <p className="text-[12px] font-semibold text-primary">AI 코멘트</p>
          <p className="mt-2 text-[13px] font-medium leading-[20px] text-ink/90">
            균형 잡힌 소비로 판단되었습니다. 현재 기준을 충족합니다.
          </p>
        </div>

        <div className="relative mt-3.5 border-t border-dashed border-[#D8DEE9] pt-3">
          <div className="flex items-end justify-between gap-4 text-[11px] font-medium text-mute">
            <p>APPROVED AT</p>
            <p>{formatDateShort(approval.createdAt)}</p>
          </div>
        </div>
      </motion.article>

      <div className="mx-auto mt-3 w-full max-w-[318px]">
        <Button fullWidth variant="dark" icon={<Copy size={17} aria-hidden="true" />} onClick={onCopy}>
          공유 카드 복사
        </Button>
      </div>
    </section>
  );
}
