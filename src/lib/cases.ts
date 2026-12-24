export type CaseImage = { src: string; width: number; height: number };

export type CaseStudy = {
  id: string;
  title: string;
  location: string;
  description: string[];
  quote?: string;
  images: CaseImage[];
};

function images(
  folder: string,
  count: number,
  width: number,
  height: number,
  overrides: Record<number, [number, number]> = {},
): CaseImage[] {
  return Array.from({ length: count }, (_, index) => {
    const n = index + 1;
    const [w, h] = overrides[n] ?? [width, height];
    return {
      src: `/images/cases/${folder}/${folder}_${String(n).padStart(2, "0")}.jpg`,
      width: w,
      height: h,
    };
  });
}

export const cases: CaseStudy[] = [
  {
    id: "modern-powder-room",
    title: "Modern Powder Room",
    location: "Cypress, TX",
    description: [
      "A modern-style wallpaper in a powder room, with a high-end finish and seamless joints. We even covered the light switch plates, so the pattern never stops.",
    ],
    images: images("case_01", 6, 1170, 1560),
  },
  {
    id: "natural-leather-staircase",
    title: "Natural Leather Staircase",
    location: "The Woodlands, TX",
    description: [
      "A one-of-a-kind project: natural leather cladding on every step. We made cardboard templates for each stair, cut the hardboard panels to fit, applied the leather and pressed each piece firmly into place. The client more than approved the result.",
    ],
    images: images("case_02", 6, 1215, 1518, { 2: [1440, 1800] }),
  },
  {
    id: "strawberry-dream",
    title: "Strawberry Dream Girls' Room",
    location: "Bellaire, TX",
    description: [
      "An imported strawberry-themed wallpaper for a girls' bedroom. Mom was thrilled, and her daughter said it best:",
    ],
    quote: "I didn't like it. I loved it! 🥰",
    images: images("case_03", 4, 1170, 1170),
  },
  {
    id: "whale-adventure",
    title: "Whale Adventure Boy's Room",
    location: "Bellaire, TX",
    description: [
      "A whale-themed wallpaper for a boy's bedroom. Mom and Dad loved it, and their son had his own plans for the night:",
    ],
    quote:
      "I'm not going to sleep tonight. I'm going to stay up all night looking at the whales! 🐋",
    images: images("case_04", 3, 1440, 1440),
  },
];
