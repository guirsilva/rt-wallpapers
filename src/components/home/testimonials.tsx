"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Panel } from "@/components/shared/panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const testimonials = [
  { quote: "We love it! You guys did a fantastic job.", name: "Alisa" },
  { quote: "High recommendation 😍", name: "Louise Almeida" },
  { quote: "Great job!", name: "Christian Arias" },
  { quote: "Nice 🔥", name: "Pri Brandt" },
];

const INTERVAL = 5000;

/** Setas discretas nas laterais do card, só no celular. */
const sideArrow =
  "absolute top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center border border-silver bg-white/90 text-slate shadow-[0_6px_16px_-10px_rgb(17_17_17/0.6)] hover:text-carbon sm:hidden";

/** Depoimentos: passam sozinhos e têm setas para avançar ou voltar. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  /** Deslocamento (px) enquanto a pessoa arrasta com o dedo. */
  const [drag, setDrag] = useState<number | null>(null);
  const touchRef = useRef<{
    x: number;
    y: number;
    axis: "x" | "y" | null;
  } | null>(null);
  const total = testimonials.length;

  const go = useCallback(
    (step: number) =>
      setIndex(
        (current) =>
          (current + step + testimonials.length) % testimonials.length,
      ),
    [],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: o índice reinicia o tempo após cada troca manual
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => go(1), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [paused, go, index]);

  return (
    <Panel aria-labelledby="testimonials-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col justify-between gap-8">
          <SectionHeading
            id="testimonials-title"
            kicker="Testimonials"
            title="What Our Clients Say"
          />
          {/* no celular as setas ficam nas laterais do card */}
          <div className="flex items-center gap-4 max-sm:hidden">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex size-12 items-center justify-center border border-carbon text-carbon transition-colors hover:bg-carbon hover:text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex size-12 items-center justify-center border border-carbon text-carbon transition-colors hover:bg-carbon hover:text-white"
            >
              <ChevronRight className="size-5" />
            </button>
            <p className="ml-2 text-sm font-semibold text-slate tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="mx-1.5 text-steel">/</span>
              {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="relative">
          {/* pausa a troca automática enquanto a pessoa lê; no toque, arrasta */}
          <section
            className="relative touch-pan-y overflow-hidden bg-paper"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={(event) => {
              const touch = event.touches[0];
              if (!touch) return;
              touchRef.current = {
                x: touch.clientX,
                y: touch.clientY,
                axis: null,
              };
              setPaused(true);
            }}
            onTouchMove={(event) => {
              const start = touchRef.current;
              const touch = event.touches[0];
              if (!start || !touch) return;
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (!start.axis && Math.abs(dx) + Math.abs(dy) > 8)
                start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
              if (start.axis === "x") setDrag(dx);
            }}
            onTouchEnd={() => {
              if (drag !== null && Math.abs(drag) > 50) go(drag < 0 ? 1 : -1);
              touchRef.current = null;
              setDrag(null);
              setPaused(false);
            }}
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <div
              className={cn(
                "flex ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                drag === null && "transition-transform duration-700",
              )}
              style={{
                transform: `translateX(calc(-${index * 100}% + ${drag ?? 0}px))`,
              }}
            >
              {testimonials.map((item, itemIndex) => (
                <figure
                  key={item.name}
                  aria-roledescription="slide"
                  aria-label={`${itemIndex + 1} of ${total}`}
                  aria-hidden={itemIndex !== index}
                  className="flex min-h-64 w-full shrink-0 flex-col justify-between p-8 sm:min-h-72 sm:p-12"
                >
                  <Quote
                    className="size-8 fill-carbon text-carbon"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-6 font-heading text-[1.7rem] leading-tight font-medium tracking-[-0.02em] sm:text-[2.2rem]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 text-sm font-semibold text-slate">
                    <span className="h-px w-8 bg-carbon" aria-hidden="true" />
                    {item.name}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-1 bg-silver">
              {testimonials.map((item, itemIndex) => (
                <span
                  key={item.name}
                  className={cn(
                    "h-full flex-1 transition-colors duration-500",
                    itemIndex <= index ? "bg-carbon" : "bg-transparent",
                  )}
                />
              ))}
            </div>
          </section>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className={cn(sideArrow, "-left-4")}
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className={cn(sideArrow, "-right-4")}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </Panel>
  );
}
