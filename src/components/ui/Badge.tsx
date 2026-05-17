import { cn } from "@/lib/cn";

type BadgeTone = "success" | "caution" | "danger" | "neutral" | "primary";

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  success: "bg-emerald-soft text-emerald border-emerald/10",
  caution: "bg-amber-soft text-amber border-amber/10",
  danger: "bg-rose-soft text-rose border-rose/10",
  neutral: "bg-white text-mute border-line",
  primary: "bg-primary-soft text-primary border-primary/10"
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full border px-2.5 text-[12px] font-medium leading-none",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
