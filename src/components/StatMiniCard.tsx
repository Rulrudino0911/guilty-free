import type { ReactNode } from "react";

interface StatMiniCardProps {
  label: string;
  value: string;
  icon?: ReactNode;
}

export function StatMiniCard({ label, value, icon }: StatMiniCardProps) {
  return (
    <div className="rounded-[20px] bg-white px-2.5 py-3 text-center shadow-soft">
      <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary-soft text-primary">
        {icon}
      </div>
      <p className="text-[11px] font-medium leading-4 text-mute">{label}</p>
      <p className="mt-0.5 text-[16px] font-semibold leading-5 tracking-[0] text-ink">{value}</p>
    </div>
  );
}
