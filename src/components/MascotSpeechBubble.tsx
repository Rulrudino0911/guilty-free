import { cn } from "@/lib/cn";

interface MascotSpeechBubbleProps {
  message: string;
  className?: string;
}

export function MascotSpeechBubble({ message, className }: MascotSpeechBubbleProps) {
  return (
    <div
      data-testid="hero-speech"
      className={cn(
        "relative rounded-[28px] rounded-br-[24px] border border-white/85 bg-white/95 px-4 py-3.5 text-[16px] font-semibold leading-[24px] text-ink shadow-[0_16px_42px_rgba(49,130,246,0.12)] backdrop-blur",
        className
      )}
    >
      <p>{message}</p>
      <span
        className="absolute -bottom-[25px] right-[38px] h-[34px] w-[32px] -rotate-[8deg] bg-white/95 shadow-[10px_18px_22px_rgba(15,23,42,0.05)] [clip-path:polygon(0_0,100%_5%,86%_100%)]"
        aria-hidden="true"
      />
    </div>
  );
}
