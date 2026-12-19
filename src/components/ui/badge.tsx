import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[9px] font-sans font-semibold transition-colors whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-surface-raised text-body",
        ghost: "bg-surface-raised text-body",
        lime: "bg-accent text-accent-ink font-bold",
        dark: "bg-[#0a0a0b]/55 text-ink",
        secondary: "bg-surface-raised text-ink",
        outline: "border border-line bg-transparent text-ink",
        destructive: "bg-destructive text-destructive-foreground",
      },
      size: {
        default: "h-6 px-2.5 text-[11px]",
        sm: "h-[22px] px-2 text-[11px]",
        setting: "h-[38px] px-3.5 text-[14px] text-ink",
      },
    },
    defaultVariants: {
      variant: "ghost",
      size: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
