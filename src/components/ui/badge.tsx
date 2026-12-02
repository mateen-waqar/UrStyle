import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-editorial uppercase transition-colors focus:outline-none select-none",
  {
    variants: {
      variant: {
        default:
          "border-primary/20 bg-primary text-primary-foreground",
        secondary:
          "border-border bg-secondary text-foreground",
        outline:
          "border-border text-foreground-secondary bg-transparent",
        beige:
          "border-accent-secondary/40 bg-accent-secondary/15 text-foreground",
        charcoal:
          "border-primary/30 bg-primary text-primary-foreground",
        muted:
          "border-transparent bg-secondary text-foreground-muted",
        success:
          "border-emerald-300/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
