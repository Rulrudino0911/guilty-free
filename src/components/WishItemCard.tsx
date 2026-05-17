"use client";

import { CheckCircle2, CircleAlert, LockKeyhole, Sparkle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/format";
import type { WishItem } from "@/types";

interface WishItemCardProps {
  item: WishItem;
  currentPoints: number;
  onRequest: (item: WishItem) => void;
}

export function WishItemCard({ item, currentPoints, onRequest }: WishItemCardProps) {
  const available = currentPoints >= item.requiredPoints;
  const approved = item.status === "approved";
  const shortage = Math.max(item.requiredPoints - currentPoints, 0);

  return (
    <article className="rounded-[26px] border border-white bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5">
            <Badge tone={approved ? "success" : available ? "primary" : "caution"}>{item.category}</Badge>
            {approved ? (
              <Badge tone="success">승인 완료</Badge>
            ) : available ? (
              <Badge tone="success">요청 가능</Badge>
            ) : (
              <Badge tone="danger">기준 보완</Badge>
            )}
          </div>
          <h3 className="truncate text-[17px] font-semibold leading-6">{item.title}</h3>
          <p className="mt-0.5 text-[23px] font-semibold leading-8 tracking-[0]">{formatCurrency(item.price)}</p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] bg-primary-soft text-primary">
          {approved ? <CheckCircle2 size={20} /> : available ? <Sparkle size={20} /> : <LockKeyhole size={20} />}
        </div>
      </div>
      <div className="mt-3 rounded-[20px] bg-[#F3F6FB] px-3 py-2.5">
        <div className="flex items-center justify-between text-[12px] font-medium text-mute">
          <span>필요 점수</span>
          <span>{item.requiredPoints}점</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-[#E7EBF2]">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${Math.min((currentPoints / item.requiredPoints) * 100, 100)}%` }}
          />
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[12px] font-medium text-mute">
          {shortage > 0 ? <CircleAlert size={14} className="text-amber" /> : <CheckCircle2 size={14} className="text-emerald" />}
          <span>{shortage > 0 ? `${shortage}점 보완 필요` : "현재 기준 충족"}</span>
        </div>
      </div>
      <Button
        fullWidth
        className="mt-3"
        variant={approved ? "secondary" : available ? "primary" : "secondary"}
        onClick={() => onRequest(item)}
        disabled={approved}
      >
        {approved ? "영수증 발급 완료" : "승인 요청"}
      </Button>
    </article>
  );
}
