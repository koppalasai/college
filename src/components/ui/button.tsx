import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arta-maroon)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--arta-maroon)] text-white hover:bg-[var(--arta-maroon-dark)] shadow-xs",
        secondary:
          "bg-[var(--arta-gold)] text-[var(--arta-charcoal)] hover:bg-[#e5da0e] shadow-xs",
        outline:
          "border border-[var(--arta-maroon)] bg-white text-[var(--arta-maroon)] hover:bg-[var(--arta-maroon-tint)]",
        outlineLight:
          "border border-white/75 bg-white/10 text-white hover:bg-white hover:text-[var(--arta-charcoal)] backdrop-blur-xs",
        ghost:
          "text-[var(--arta-charcoal)] hover:bg-[var(--arta-bg-stone)]",
        link: "text-[var(--arta-maroon)] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-6 text-sm tracking-wide",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
