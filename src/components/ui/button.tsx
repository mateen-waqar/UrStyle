import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-xs font-medium tracking-wide transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle border border-primary/20",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-background-secondary border border-border shadow-subtle",
        outline:
          "border border-border bg-card/80 hover:bg-secondary hover:text-foreground hover:border-accent/40 text-foreground shadow-subtle",
        ghost:
          "text-muted-foreground hover:text-foreground hover:bg-secondary/70",
        link:
          "text-foreground underline-offset-4 hover:underline p-0 h-auto font-normal",
        beige:
          "bg-accent-secondary/20 text-foreground hover:bg-accent-secondary/30 border border-accent-secondary/40 shadow-subtle font-medium",
        subtleBlack:
          "bg-primary text-primary-foreground hover:bg-primary/90 border border-primary shadow-subtle",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-subtle",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-[11px]",
        lg: "h-11 rounded-xl px-6 text-sm tracking-wider uppercase",
        icon: "h-9 w-9 p-0 rounded-lg",
        iconSm: "h-7 w-7 p-0 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
