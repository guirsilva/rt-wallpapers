import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = {
  white: "bg-white text-carbon",
  paper: "bg-paper text-carbon",
  carbon: "bg-carbon text-white",
} as const;

type PanelProps = ComponentProps<"section"> & {
  tone?: keyof typeof tones;
};

/**
 * Bloco de conteúdo da Home: um painel de cantos retos "pendurado" sobre a
 * parede, deixando o papel de parede aparecer nas margens e entre as seções.
 */
export function Panel({ tone = "white", className, ...props }: PanelProps) {
  return (
    <section
      className={cn(
        "mx-auto w-full max-w-[1240px] px-6 py-14 shadow-[0_24px_48px_-32px_rgb(17_17_17/0.55)] sm:px-12 sm:py-20 lg:px-16",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
