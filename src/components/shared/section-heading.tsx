import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  id?: string;
};

/** Rótulo + título + texto de abertura de cada seção. */
export function SectionHeading({
  kicker,
  title,
  intro,
  tone = "dark",
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("kicker", light ? "text-silver" : "text-slate")}>
        {kicker}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-4 text-[2rem] sm:text-[2.6rem]",
          light ? "text-white" : "text-carbon",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-[1.05rem] leading-relaxed",
            light ? "text-silver" : "text-slate",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
