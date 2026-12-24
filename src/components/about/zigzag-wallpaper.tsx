"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

type Shape = { width: number; height: number; d: string; stroke: number };

/**
 * Faixa de papel de parede que percorre o fundo em zigue-zague e vai sendo
 * "aplicada" conforme a pÃ¡gina rola (versÃ£o menor do efeito da Home).
 *
 * Passa pelo lado vazio de cada bloco marcado com `data-zig` dentro de
 * `containerRef`: os blocos alternam de lado e a faixa cruza por trÃ¡s deles.
 */
export function ZigzagWallpaper({
  containerRef,
}: {
  containerRef: RefObject<HTMLElement | null>;
}) {
  const [shape, setShape] = useState<Shape | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<SVGPathElement>(null);

  // desenha o caminho a partir da posiÃ§Ã£o real dos blocos
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const box = container.getBoundingClientRect();
      const blocks = Array.from(
        container.querySelectorAll<HTMLElement>("[data-zig]"),
      );
      if (box.width === 0 || blocks.length === 0) return;

      const wide = box.width >= 768;
      const stroke = wide ? 88 : 44;
      const near = wide ? box.width * 0.16 : stroke / 2 + 4;
      const far = box.width - near;

      const points: [number, number][] = [];
      // comeÃ§a no topo, do lado oposto ao primeiro bloco
      const firstSide = blocks[0]?.dataset.zig === "left" ? far : near;
      points.push([firstSide, 0]);
      for (const block of blocks) {
        const rect = block.getBoundingClientRect();
        const y = rect.top - box.top + rect.height / 2;
        points.push([block.dataset.zig === "left" ? far : near, y]);
      }
      const last = points[points.length - 1];
      if (last) points.push([last[0] === far ? near : far, box.height]);

      const d = points
        .map(
          ([x, y], index) =>
            `${index ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`,
        )
        .join(" ");
      setShape({ width: box.width, height: box.height, d, stroke });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  // avanÃ§a a faixa conforme o scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !shape) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = container.getBoundingClientRect();
      const head = window.innerHeight * 0.7;
      const progress = Math.min(
        1,
        Math.max(0, (head - rect.top) / (rect.height || 1)),
      );
      const offset = (1 - progress).toFixed(4);
      pathRef.current?.style.setProperty("stroke-dashoffset", offset);
      shadowRef.current?.style.setProperty("stroke-dashoffset", offset);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [containerRef, shape]);

  if (!shape) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      width={shape.width}
      height={shape.height}
      viewBox={`0 0 ${shape.width} ${shape.height}`}
    >
      <defs>
        <pattern
          id="zigzag-wallpaper"
          patternUnits="userSpaceOnUse"
          width="96"
          height="144"
        >
          <image href="/images/wallpaper-tile.svg" width="96" height="144" />
        </pattern>
      </defs>
      <path
        ref={shadowRef}
        d={shape.d}
        fill="none"
        stroke="rgb(17 17 17 / 0.22)"
        strokeWidth={shape.stroke + 10}
        strokeLinejoin="bevel"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1}
        style={{ filter: "blur(6px)" }}
      />
      <path
        ref={pathRef}
        d={shape.d}
        fill="none"
        stroke="url(#zigzag-wallpaper)"
        strokeWidth={shape.stroke}
        strokeLinejoin="bevel"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1}
      />
    </svg>
  );
}
