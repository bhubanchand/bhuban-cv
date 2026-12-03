import * as React from "react";
import { cn } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "live" | "accent" | "gold" | "neutral";
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    live: "bg-[#2D6A4F]/10 text-[#2D6A4F]",
    accent: "bg-[#B4532A]/10 text-[#B4532A]",
    gold: "bg-[#A97625]/10 text-[#A97625]",
    neutral: "bg-[#171412]/[0.05] text-[#4C453E]",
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
