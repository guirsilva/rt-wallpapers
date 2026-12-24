/*
 * Borda rasgada do papel de parede, gerada uma vez e de forma determinística
 * (mesma semente no servidor e no navegador, sem diferença na hidratação).
 */

/** Largura (px) reservada para o rasgo na borda direita da folha. */
export const TEAR_WIDTH = 64;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const POINTS = 72;

/** Recuo (px, dentro da faixa do rasgo) de cada ponto da borda. */
const offsets: number[] = (() => {
  const random = mulberry32(20_04);
  const list: number[] = [];
  for (let i = 0; i <= POINTS; i++) {
    const wave = 9 * Math.sin(i * 0.31) + 5 * Math.sin(i * 1.17 + 1.3);
    const grain = (random() - 0.5) * 10;
    list.push(Math.max(4, Math.min(46, 24 + wave + grain)));
  }
  return list;
})();

/** Fibras brancas do papel aparecendo além da camada estampada. */
const fiber: number[] = (() => {
  const random = mulberry32(7_31);
  return offsets.map((value) => value + 2 + random() * 6);
})();

function polygon(points: readonly number[], extra = 0): string {
  const edge = points.map((value, index) => {
    const y = ((index / POINTS) * 100).toFixed(2);
    return `calc(100% - ${TEAR_WIDTH - value - extra}px) ${y}%`;
  });
  return `polygon(0 0, ${edge.join(", ")}, 0 100%)`;
}

/** Recorte da camada estampada. */
export const frontClip = polygon(offsets);
/** Recorte do "miolo" branco do papel rasgado. */
export const fiberClip = polygon(fiber);
/** Recorte da sombra projetada na parede. */
export const shadowClip = polygon(fiber, 6);

/** Menor e maior recuo da borda estampada. */
export const minOffset = Math.min(...offsets);
export const meanOffset =
  offsets.reduce((sum, value) => sum + value, 0) / offsets.length;
