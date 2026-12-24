import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Largura máxima e respiro lateral padrão das seções. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}
      {...props}
    />
  );
}
