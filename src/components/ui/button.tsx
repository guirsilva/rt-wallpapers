import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "@/lib/utils";

/** Botões com cantos retos, em tons da paleta. */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2.5 border font-semibold whitespace-nowrap transition-colors duration-200 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary:
          "border-carbon bg-carbon text-white hover:border-graphite hover:bg-graphite",
        outline:
          "border-carbon bg-transparent text-carbon hover:bg-carbon hover:text-white",
        light:
          "border-white bg-white text-carbon hover:border-silver hover:bg-silver",
        "outline-light":
          "border-white/60 bg-transparent text-white hover:border-white hover:bg-white hover:text-carbon",
        ghost:
          "border-transparent bg-transparent text-carbon hover:bg-silver/60",
      },
      size: {
        default: "h-12 px-6 text-[0.95rem]",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
