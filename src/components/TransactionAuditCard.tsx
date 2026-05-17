import { Activity, CircleAlert, CircleCheck, WalletCards } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDateShort } from "@/lib/format";
import type { AuditResult, Transaction } from "@/types";

interface TransactionAuditCardProps {
  transaction?: Transaction;
  result?: AuditResult;
}

export function TransactionAuditCard({ transaction, result }: TransactionAuditCardProps) {
  if (result) {
    const tone = result.severity === "stable" ? "success" : result.severity === "notice" ? "caution" : "danger";
    const Icon = result.severity === "stable" ? CircleCheck : result.severity === "notice" ? Activity : CircleAlert;

    return (
      <article className="rounded-[28px] bg-white p-5 shadow-soft">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] bg-primary-soft text-primary">
              <Icon size={19} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-[16px] font-black leading-5">{result.title}</h3>
              <p className="text-[12px] font-bold text-mute">조정 미션: {result.mission}</p>
            </div>
          </div>
          <Badge tone={tone}>{result.pointAdjustment < 0 ? `${result.pointAdjustment}점` : "안정"}</Badge>
        </div>
        <p className="text-[13px] font-semibold leading-[20px] text-mute">{result.message}</p>
      </article>
    );
  }

  if (!transaction) {
    return null;
  }

  return (
    <article className="flex items-center justify-between gap-3 rounded-[22px] bg-white px-4 py-3 shadow-soft">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-primary-soft text-primary">
          <WalletCards size={18} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-black leading-5">{transaction.merchant}</p>
          <p className="text-[12px] font-bold text-mute">{formatDateShort(transaction.createdAt)}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-[14px] font-black">{formatCurrency(transaction.amount)}</p>
        <Badge tone={transaction.judged ? "success" : "neutral"} className="mt-1">
          {transaction.judged ? "진단 완료" : "미진단"}
        </Badge>
      </div>
    </article>
  );
}
