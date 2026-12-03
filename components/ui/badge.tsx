import * as React from "react";
import { cn } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "live" | "accent" | "gold" | "neutral";
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    live: "bg-[#FEF9C3] text-[#856404] border border-[#FDE047]",
    accent: "bg-[#FEF9C3] text-[#856404]",
    gold: "bg-[#FEF08A] text-[#713F12]",
    neutral: "bg-[#141712]/[0.05] text-[#4A5243]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
