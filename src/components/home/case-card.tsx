"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { CaseStudy } from "@/lib/cases";
import { CaseDialog } from "./case-dialog";

/** Card de um case com carrossel próprio; o clique abre o pop-up. */
export function CaseCard({ study }: { study: CaseStudy }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const total = study.images.length;

  const scrollTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (target + total) % total;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <article className="group flex w-full flex-col border border-silver bg-white">
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto"
        >
          {study.images.map((image, imageIndex) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Open ${study.title} gallery`}
              tabIndex={imageIndex === index ? 0 : -1}
              className="relative h-full w-full shrink-0 snap-start overflow-hidden"
            >
              <Image
                src={image.src}
                alt={`${study.title}, photo ${imageIndex + 1}`}
                fill
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        <div className="absolute right-0 bottom-0 flex items-stretch bg-white">
          <button
            type="button"
            onClick={() => scrollTo(index - 1)}
            aria-label={`Previous ${study.title} photo`}
            className="flex size-9 items-center justify-center text-carbon transition-colors hover:bg-carbon hover:text-white"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="flex items-center border-x border-silver px-2.5 text-[0.7rem] font-semibold text-slate tabular-nums">
            {index + 1}/{total}
          </span>
          <button
            type="button"
            onClick={() => scrollTo(index + 1)}
            aria-label={`Next ${study.title} photo`}
            className="flex size-9 items-center justify-center text-carbon transition-colors hover:bg-carbon hover:text-white"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-start border-t border-silver p-5">
        <p className="flex items-center gap-1.5 text-xs text-slate">
          <MapPin className="size-3.5" aria-hidden="true" />
          {study.location}
        </p>
        <h3 className="mt-2 font-heading text-[1.15rem] leading-snug">
          {study.title}
        </h3>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-carbon underline-offset-4 hover:underline"
        >
          View project
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      <CaseDialog study={study} open={open} onOpenChange={setOpen} />
    </article>
  );
}
