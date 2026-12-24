"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

type MobileCarouselProps = {
  /** Rótulo do carrossel para leitores de tela. */
  label: string;
  /** Classes da lista a partir de 640px (layout de desktop/tablet). */
  className?: string;
  /** Os itens; cada um deve ser um `<li>`. */
  children: ReactNode;
};

/**
 * No celular (abaixo de 640px), a lista vira um carrossel: um card por vez,
 * rolagem com o dedo (scroll-snap) e setas discretas nas laterais.
 * A partir de 640px nada muda: valem as classes de `className`.
 */
export function MobileCarousel({
  label,
  className,
  children,
}: MobileCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft >= max - 4,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center border border-silver bg-white/90 text-slate shadow-[0_6px_16px_-10px_rgb(17_17_17/0.6)] transition-opacity hover:text-carbon disabled:pointer-events-none disabled:opacity-0 sm:hidden";

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        onScroll={update}
        aria-label={label}
        className={cn(
          // celular: trilho horizontal com encaixe card a card
          "no-scrollbar max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:overscroll-x-contain",
          "max-sm:[&>li]:w-full max-sm:[&>li]:shrink-0 max-sm:[&>li]:snap-center",
          className,
        )}
      >
        {children}
      </ul>
      <button
        type="button"
        onClick={() => go(-1)}
        disabled={edges.start}
        aria-label="Previous"
        className={cn(arrow, "-left-4")}
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        disabled={edges.end}
        aria-label="Next"
        className={cn(arrow, "-right-4")}
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
