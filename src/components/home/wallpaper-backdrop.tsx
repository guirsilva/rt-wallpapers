"use client";

import { useEffect, useRef } from "react";
import {
  fiberClip,
  frontClip,
  meanOffset,
  minOffset,
  shadowClip,
  TEAR_WIDTH,
} from "./torn-edge";

/**
 * Fundo da Home: uma parede cinza (Silver) com metade coberta por um papel de
 * parede preto rasgado. Conforme a página rola, a folha avança para a direita
 * como se estivesse sendo aplicada; no fim da Home ela cobre a parede inteira.
 *
 * Só `transform` muda no scroll (barato para o navegador): a folha anda para
 * a direita e a estampa anda o mesmo tanto para a esquerda, então o desenho
 * fica parado na parede enquanto a borda rasgada avança.
 *
 * Deve ficar dentro de um elemento `relative`, que define o trecho da página
 * em que o efeito acontece.
 */
export function WallpaperBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const sheet = sheetRef.current;
    const pattern = patternRef.current;
    if (!root || !sheet || !pattern) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const width = root.clientWidth;
      const rect = root.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const progress =
        distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 1;

      // borda média no meio da tela no início; borda inteira fora dela no fim
      const start = -width / 2 - meanOffset;
      const end = -minOffset + 2;
      const x = start + (end - start) * progress;
      sheet.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      pattern.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <div className="sticky top-0 h-lvh w-full overflow-hidden bg-silver">
        {/* leve variação de luz na parede */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_0%,rgb(255_255_255/0.35),transparent_60%),linear-gradient(to_bottom,transparent_60%,rgb(17_17_17/0.06))]" />

        <div
          ref={sheetRef}
          className="absolute inset-y-0 left-0 will-change-transform"
          style={{
            width: `calc(100% + ${TEAR_WIDTH}px)`,
            // posição inicial antes do primeiro cálculo: metade da tela
            transform: `translate3d(calc(-50% + ${TEAR_WIDTH / 2}px), 0, 0)`,
          }}
        >
          {/* sombra do papel sobre a parede */}
          <div className="absolute inset-0 blur-[3px]">
            <div
              className="absolute inset-0 bg-carbon/25"
              style={{ clipPath: shadowClip }}
            />
          </div>
          {/* miolo branco do papel rasgado */}
          <div
            className="absolute inset-0 bg-paper"
            style={{ clipPath: fiberClip }}
          />
          {/* papel estampado */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: frontClip }}
          >
            <div
              ref={patternRef}
              className="wallpaper-pattern absolute inset-0 will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
