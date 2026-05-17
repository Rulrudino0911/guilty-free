"use client";

import { Activity, ClipboardCheck, Home, PenLine } from "lucide-react";
import { cn } from "@/lib/cn";
import type { AppTab } from "@/types";

interface BottomNavProps {
  activeTab: AppTab;
  onChange: (tab: AppTab) => void;
}

const items: Array<{ tab: AppTab; label: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }> = [
  { tab: "home", label: "홈", icon: Home },
  { tab: "actions", label: "행동기록", icon: PenLine },
  { tab: "wishes", label: "AI판결", icon: ClipboardCheck },
  { tab: "audit", label: "진단", icon: Activity }
];

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  return (
    <nav className="bg-transparent px-4 pb-[calc(8px+var(--safe-bottom))] pt-1.5">
      <div className="grid grid-cols-4 gap-1 rounded-t-[26px] rounded-b-[20px] bg-white p-1.5 shadow-lift">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.tab;

          return (
            <button
              key={item.tab}
              type="button"
              aria-label={`${item.label} 화면으로 이동`}
              aria-current={active ? "page" : undefined}
              onClick={() => onChange(item.tab)}
              className={cn(
                "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-[17px] text-[11px] font-semibold transition",
                active ? "bg-primary-soft text-primary" : "text-mute hover:bg-[#F4F7FB]"
              )}
            >
              <Icon size={18} strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
