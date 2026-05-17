import { cn } from "@/lib/cn";

interface MobileShellProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileShell({ children, className }: MobileShellProps) {
  return (
    <main className="min-h-[100dvh] bg-[#E9EDF3] px-0 text-ink sm:px-5 sm:py-6">
      <div
        className={cn(
          "mx-auto flex h-[100dvh] min-h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-paper shadow-none sm:h-[calc(100dvh-48px)] sm:min-h-[calc(100dvh-48px)] sm:rounded-[34px] sm:shadow-frame",
          className
        )}
      >
        {children}
      </div>
    </main>
  );
}
