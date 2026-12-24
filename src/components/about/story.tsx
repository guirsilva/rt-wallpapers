"use client";

import { useRef } from "react";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import { ZigzagWallpaper } from "./zigzag-wallpaper";

const paragraphs = [
  "For 22 years, I've been doing one thing: making walls beautiful. I started my career in Brazil, where I spent 18 years installing wallpaper in homes and businesses. For the past 4 years, I've been bringing that same craft to families across Texas.",
  "Wallpaper isn't a side job for me. It's what I do every day, and it's what I love. Over the years, I've learned that a great result lives in the details: patterns that line up perfectly, joints you can't see, and clean cuts around every corner, outlet and switch plate.",
  "Every project is different, and I like it that way. I love finding creative solutions for the jobs others turn down, like the natural leather staircase I clad step by step in The Woodlands. If you can picture it, I'll find a way to make it happen.",
  "I'm proactive, too. I'll recommend trusted stores, help you figure out how many rolls to buy and let you know ahead of time if anything needs attention. That way, there are no surprises on installation day.",
  "When you hire RT Wallpapers, you work directly with me, from the first message to the final trim. And you can talk to me in English, Portuguese or Spanish. Hablo español. Falo português.",
  "My favorite part of the job? The reactions. Like the little girl in Bellaire who told her mom, \u201cI didn't like it. I loved it!\u201d Or the boy who decided he'd stay up all night looking at the whales on his new wall. Moments like these are why I still love this work after 22 years.",
];

const labels = [
  "22 years",
  "The details",
  "Creative solutions",
  "No surprises",
  "Direct with me",
  "The reactions",
];

/**
 * A história em blocos que alternam de lado (e de fundo: branco e cinza),
 * com a faixa de papel de parede passando em zigue-zague por trás deles.
 */
export function Story() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <ZigzagWallpaper containerRef={containerRef} />
      <ol className="relative mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-16 sm:px-8 md:gap-6 md:py-24">
        {paragraphs.map((text, index) => {
          const left = index % 2 === 0;
          return (
            <li
              key={labels[index]}
              data-zig={left ? "left" : "right"}
              className={cn("md:w-[60%]", left ? "md:mr-auto" : "md:ml-auto")}
            >
              <Reveal
                className={cn(
                  "relative p-7 shadow-[0_22px_44px_-30px_rgb(17_17_17/0.5)] sm:p-10",
                  left ? "bg-white" : "bg-[#e9e9e7]",
                )}
              >
                <p className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.2em] text-slate uppercase">
                  <span className="font-heading text-sm tracking-normal text-carbon tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-steel" aria-hidden="true" />
                  {labels[index]}
                </p>
                <p className="mt-5 text-[1.08rem] leading-[1.75] text-graphite">
                  {text}
                </p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
