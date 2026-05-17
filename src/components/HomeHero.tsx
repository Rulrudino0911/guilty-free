"use client";

import { RotateCcw, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { MascotModel } from "@/components/MascotModel";
import { MascotSpeechBubble } from "@/components/MascotSpeechBubble";

interface HomeHeroProps {
  nickname: string;
  status: string;
  score: number;
  onReset: () => void;
}

export function HomeHero({ nickname, status, score, onReset }: HomeHeroProps) {
  const reduceMotion = useReducedMotion();
  const messages = useMemo(() => {
    if (score >= 68) {
      return [
        "오늘의 절약 행동이 충분해요. 균형 잡힌 소비를 만들어봐요.",
        "승인 기준을 안정적으로 넘었어요. 필요한 소비만 차분히 골라요.",
        "좋은 리듬이에요. 지금의 선택이 예산을 지켜줍니다."
      ];
    }

    if (score >= 42) {
      return [
        "승인 가능성이 높아졌어요. 필요한 소비만 차분히 검토해요.",
        "오늘 기록이 잘 쌓였어요. 소비 요청을 확인해볼 수 있어요.",
        "균형이 잡히고 있어요. 다음 선택도 가볍게 점검해요."
      ];
    }

    return [
      "조금만 더 기록하면 승인 가능성이 높아져요.",
      "학식이나 걷기 기록을 추가하면 점수가 바로 반영돼요.",
      "작은 절약 하나가 다음 소비 판단에 도움이 됩니다.",
      "오늘의 기록을 쌓고, 소비는 더 편하게 결정해요."
    ];
  }, [score]);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    setMessageIndex(0);
  }, [messages]);

  useEffect(() => {
    if (messages.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % messages.length);
    }, reduceMotion ? 6500 : 4300);

    return () => window.clearInterval(timer);
  }, [messages.length, reduceMotion]);

  const message = messages[messageIndex] ?? messages[0];

  return (
    <section className="relative min-h-[398px] overflow-hidden rounded-b-[32px] bg-[linear-gradient(180deg,#BBDDFF_0%,#EAF6FF_48%,#F6F7F9_100%)] px-4 pt-[calc(15px+env(safe-area-inset-top,0px))]">
      <div className="pointer-events-none absolute left-7 top-28 h-20 w-32 rounded-full bg-white/55 blur-md" />
      <div className="pointer-events-none absolute right-7 top-20 h-12 w-20 rounded-full bg-white/55 blur-md" />
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary shadow-soft">
            <ShieldCheck size={18} strokeWidth={2.3} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-[26px] font-semibold leading-8 tracking-[0]">
              Guilty <span className="text-primary">Free!</span>
            </h1>
            <p className="mt-0.5 text-[12px] font-medium text-mute">현재 상태: {status}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-[11px] font-medium text-mute">5일 연속</p>
            <p className="text-[13px] font-semibold text-ink">{nickname}님</p>
          </div>
          <button
            type="button"
            aria-label="데모 상태 초기화"
            onClick={onReset}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-mute shadow-soft outline-none transition hover:text-ink focus-visible:ring-2 focus-visible:ring-primary/35"
          >
            <RotateCcw size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative z-20 mt-8 max-w-[252px]"
        >
          <MascotSpeechBubble message={message} />
        </motion.div>
      </AnimatePresence>
      <MascotModel src="/models/cute_alien_character.glb" className="absolute bottom-[78px] right-[25px] z-30" />
    </section>
  );
}
