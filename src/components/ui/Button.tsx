"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "success" | "dark";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white shadow-soft hover:bg-[#2575EA]",
  secondary: "bg-white text-ink border border-line hover:border-[#D5DAE3]",
  ghost: "bg-transparent text-mute hover:bg-black/[0.04]",
  danger: "bg-rose text-white shadow-soft hover:bg-[#C84449]",
  success: "bg-emerald text-white shadow-soft hover:bg-[#0E955D]",
  dark: "bg-ink text-white shadow-soft hover:bg-[#242832]"
};

export function Button({
  className,
  children,
  variant = "primary",
  icon,
  fullWidth,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-[17px] px-3.5 py-2.5 text-[13px] font-semibold leading-none outline-none transition focus-visible:ring-2 focus-visible:ring-primary/35 disabled:pointer-events-none disabled:opacity-45",
        variantClasses[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </motion.button>
  );
}
