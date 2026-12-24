"use client";

import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import type { CaseStudy } from "@/lib/cases";
import { cn } from "@/lib/utils";

type CaseDialogProps = {
  study: CaseStudy;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** Pop-up do case: imagem grande com setas e a descrição ao lado. */
export function CaseDialog({ study, open, onOpenChange }: CaseDialogProps) {
  const [index, setIndex] = useState(0);
  const total = study.images.length;

  // sempre abre na primeira imagem
  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  const go = (step: number) =>
    setIndex((current) => (current + step + total) % total);

  const image = study.images[index];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-carbon/85 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-[100dvh] w-full max-w-6xl flex-col overflow-y-auto bg-white outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98] sm:max-h-[92dvh] sm:w-[calc(100%-3rem)] lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:overflow-hidden"
        >
          <div className="relative flex h-[62dvh] items-center justify-center bg-carbon sm:h-[70dvh] lg:h-[88dvh] lg:max-h-[820px]">
            {image ? (
              <Image
                key={image.src}
                src={image.src}
                alt={`${study.title}, photo ${index + 1} of ${total}`}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="animate-in object-contain duration-300 fade-in-0"
              />
            ) : null}

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-0 flex size-12 -translate-y-1/2 items-center justify-center bg-white/90 text-carbon transition-colors hover:bg-white"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-0 flex size-12 -translate-y-1/2 items-center justify-center bg-white/90 text-carbon transition-colors hover:bg-white"
            >
              <ChevronRight className="size-6" />
            </button>
            <p className="absolute bottom-0 left-0 bg-carbon/80 px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-white tabular-nums">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>
          </div>

          <div className="flex flex-col p-6 sm:p-10 lg:overflow-y-auto">
            <p className="flex items-center gap-2 text-sm text-slate">
              <MapPin className="size-4" aria-hidden="true" />
              {study.location}
            </p>
            <Dialog.Title className="mt-3 font-heading text-[1.9rem] leading-tight font-semibold tracking-[-0.03em]">
              {study.title}
            </Dialog.Title>
            <Dialog.Description asChild>
              <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed text-slate">
                {study.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Dialog.Description>
            {study.quote ? (
              <blockquote className="mt-6 border-l-2 border-carbon pl-5 font-heading text-lg leading-snug font-medium text-carbon">
                “{study.quote}”
              </blockquote>
            ) : null}

            <ul className="mt-auto flex flex-wrap gap-2 pt-8">
              {study.images.map((thumb, thumbIndex) => (
                <li key={thumb.src}>
                  <button
                    type="button"
                    onClick={() => setIndex(thumbIndex)}
                    aria-label={`Show photo ${thumbIndex + 1}`}
                    aria-current={thumbIndex === index ? "true" : undefined}
                    className={cn(
                      "relative block size-14 overflow-hidden border-2 transition-opacity",
                      thumbIndex === index
                        ? "border-carbon"
                        : "border-transparent opacity-60 hover:opacity-100",
                    )}
                  >
                    <Image
                      src={thumb.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <Dialog.Close
            aria-label="Close"
            className="absolute top-0 right-0 z-10 flex size-12 items-center justify-center bg-white text-carbon transition-colors hover:bg-silver"
          >
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
