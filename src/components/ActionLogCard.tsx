import { Bike, BookOpen, Coffee, Footprints, Store, Utensils } from "lucide-react";
import type { ActionDefinition, ActionLog } from "@/types";

type ActionItem = Pick<ActionLog, "label" | "points"> & Partial<Pick<ActionLog, "type">> & {
  description?: string;
  icon?: string;
};

interface ActionLogCardProps {
  action: ActionItem;
}

const icons = {
  utensils: Utensils,
  bike: Bike,
  footprints: Footprints,
  coffee: Coffee,
  store: Store,
  book: BookOpen
};

export function actionDefinitionToItem(action: ActionDefinition): ActionItem {
  return {
    label: action.label,
    points: action.points,
    type: action.type,
    description: action.description,
    icon: action.icon
  };
}

export function ActionLogCard({ action }: ActionLogCardProps) {
  const Icon = icons[action.icon as keyof typeof icons] ?? SparkIcon;

  return (
    <div className="flex min-h-[58px] items-center justify-between rounded-[18px] bg-[#F3F6FB] px-3 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[15px] bg-white text-primary shadow-soft">
          <Icon size={17} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold leading-5 text-ink">{action.label}</p>
          {action.description ? <p className="mt-0.5 truncate text-[12px] font-medium text-mute">{action.description}</p> : null}
        </div>
      </div>
      <p className="shrink-0 text-[14px] font-semibold text-primary">+{action.points}pt</p>
    </div>
  );
}

function SparkIcon({ size = 18 }: { size?: number }) {
  return <SparklesFallback size={size} />;
}

function SparklesFallback({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8L12 3z" fill="currentColor" />
    </svg>
  );
}
