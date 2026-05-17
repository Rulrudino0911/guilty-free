import { Bot, CheckCircle2, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

interface AdvisorCardProps {
  score: number;
}

export function AdvisorCard({ score }: AdvisorCardProps) {
  const ready = score >= 42;

  return (
    <section className="rounded-large border border-line bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Bot size={18} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold leading-5">AI 심사관</h2>
            <p className="text-[12px] font-medium leading-4 text-mute">오늘의 소비 판단 기준</p>
          </div>
        </div>
        <Badge tone={ready ? "success" : "caution"}>{ready ? "승인 가능" : "보완 필요"}</Badge>
      </div>
      <p className="text-[14px] leading-[22px] text-ink">
        {ready
          ? "오늘의 행동 기록이 안정적입니다. 예산 범위 안의 소비는 승인 가능성이 높아요."
          : "아직 승인 기준까지 여유가 많지 않습니다. 작은 절약 행동을 한 번 더 기록해 주세요."}
      </p>
      <div className="mt-4 flex items-center gap-2 rounded-medium bg-paper px-3 py-3 text-[13px] font-semibold text-mute">
        {ready ? <CheckCircle2 size={17} className="text-emerald" /> : <ShieldAlert size={17} className="text-amber" />}
        <span>{ready ? "균형 잡힌 소비로 판단될 수 있어요." : "추가 행동 후 다시 검토할 수 있어요."}</span>
      </div>
    </section>
  );
}
