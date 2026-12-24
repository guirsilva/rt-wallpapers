"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Rodapé revelado aos poucos no fim da página.
 *
 * O rodapé fica "preso" no fundo da tela (sticky), atrás do `<main>`, que
 * tem z-index maior e fundo próprio. Ao chegar no fim da página o conteúdo
 * sobe como uma cortina e o descobre. O conteúdo interno ganha opacidade e
 * sobe de acordo com o quanto do rodapé já apareceu (`--reveal`, 0 a 1).
 * Ele só ocupa a própria altura: nunca cobre a tela inteira.
 */
export function FooterReveal({ children }: { children: ReactNode }) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    const footer = footerRef.current;
    if (!sentinel || !footer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // o sentinela marca onde o topo do rodapé estaria no fluxo normal
      const top = sentinel.getBoundingClientRect().top;
      const height = footer.offsetHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - top) / height),
      );
      footer.style.setProperty("--reveal", progress.toFixed(3));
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
  }, []);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" />
      <footer
        ref={footerRef}
        className="sticky bottom-0 z-0 border-t border-graphite bg-carbon text-white"
      >
        <div
          className="will-change-transform"
          style={{
            opacity: "calc(0.2 + var(--reveal, 1) * 0.8)",
            transform: "translateY(calc((1 - var(--reveal, 1)) * 3rem))",
          }}
        >
          {children}
        </div>
      </footer>
    </>
  );
}
