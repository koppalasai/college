import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-0.5 text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        maroon: "bg-[var(--arta-maroon)] text-white",
        maroonTint:
          "bg-[var(--arta-maroon-tint)] text-[var(--arta-maroon)] border border-[var(--arta-maroon)]/20",
        gold: "bg-[var(--arta-gold)] text-[var(--arta-charcoal)]",
        goldSoft:
          "bg-[var(--arta-gold-soft)] text-[var(--arta-gold-ink)] border border-[#e6d570]",
        neutral:
          "bg-[var(--arta-bg-stone)] text-[var(--arta-slate)] border border-[var(--arta-border)]",
        blueGrey:
          "bg-[#eef0fa] text-[var(--arta-blue-grey-ink)] border border-[var(--arta-blue-grey)]/50",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
