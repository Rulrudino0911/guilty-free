"use client";

import { ArrowLeft, RotateCcw, ShieldCheck } from "lucide-react";

interface AppHeaderProps {
  onReset: () => void;
  nickname?: string;
  status?: string;
  onBack?: () => void;
}

export function AppHeader({ onReset, nickname = "사용자", status, onBack }: AppHeaderProps) {
  const hasBackAction = Boolean(onBack);

  return (
    <header className="flex items-center justify-between bg-paper px-4 pb-2.5 pt-[calc(13px+env(safe-area-inset-top,0px))]">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-soft">
          <ShieldCheck size={18} strokeWidth={2.25} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-medium leading-4 text-mute">
            {status ? `현재 상태: ${status}` : "소비 승인 관리"}
          </p>
          <h1 className="truncate text-[18px] font-semibold leading-6 tracking-[0]">
            Guilty <span className="text-primary">Free!</span>
          </h1>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden text-right min-[360px]:block">
          <p className="text-[11px] font-medium leading-4 text-mute">5일 연속</p>
          <p className="text-[13px] font-semibold leading-4 text-ink">{nickname}님</p>
        </div>
        <button
          type="button"
          aria-label={hasBackAction ? "영수증 목록으로 돌아가기" : "데모 상태 초기화"}
          onClick={onBack ?? onReset}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[17px] border border-line bg-white px-3 text-[12px] font-semibold text-mute shadow-soft outline-none transition hover:border-[#D5DAE3] hover:text-ink focus-visible:ring-2 focus-visible:ring-primary/35"
        >
          {hasBackAction ? (
            <>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>목록</span>
            </>
          ) : (
            <>
              <RotateCcw size={14} aria-hidden="true" />
              <span>초기화</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
