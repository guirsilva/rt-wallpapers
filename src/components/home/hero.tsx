import { ArrowDown, ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { quoteHref } from "@/lib/site";

const points = [
  "22 Years of Experience. Every Seam Perfect.",
  "Walls That Make a Statement, Installed to Perfection.",
];

/**
 * Abertura: o texto fica sobre a metade coberta pelo papel de parede (preto)
 * e a foto "pendurada" na metade da parede ainda sem papel.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid min-h-[calc(100svh-var(--nav-h))] w-full max-w-[1240px] items-center gap-10 py-10 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-16"
    >
      <div className="bg-carbon p-7 text-white shadow-[0_24px_48px_-28px_rgb(0_0_0/0.7)] sm:p-10 lg:bg-transparent lg:p-0 lg:pr-12 lg:shadow-none">
        <p className="kicker text-steel">
          Houston, TX · Wallpaper Installation
        </p>
        <h1
          id="hero-title"
          className="mt-6 text-[2.6rem] leading-[1.02] sm:text-[3.4rem] xl:text-[4rem]"
        >
          Flawless Wallpaper Installation in Houston
        </h1>
        <ul className="mt-8 space-y-3 border-l border-slate pl-5">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-[1.05rem] leading-snug text-silver"
            >
              <Check
                className="mt-0.5 size-4 shrink-0 text-white"
                aria-hidden="true"
              />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="light" size="lg">
            <Link href={quoteHref}>
              Get a Free Quote
              <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href="#our-work">
              See Our Work
              <ArrowDown className="transition-transform group-hover/button:translate-y-0.5" />
            </a>
          </Button>
        </div>
      </div>

      <figure className="relative mx-auto hidden w-full max-w-[440px] lg:block">
        <div className="bg-white p-3 shadow-[0_40px_70px_-30px_rgb(17_17_17/0.6)]">
          <Image
            src="/images/cases/case_01/case_01_03.jpg"
            alt="Powder room with a red wave-pattern wallpaper installed by RT Wallpapers"
            width={1170}
            height={1560}
            priority
            sizes="440px"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="flex items-center justify-between px-1 pt-3 text-xs text-slate">
            <span className="font-semibold text-carbon">
              Modern Powder Room
            </span>
            <span>Cypress, TX</span>
          </figcaption>
        </div>
        <div className="absolute -top-6 -right-6 bg-carbon px-5 py-4 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.7)]">
          <p className="font-heading text-3xl font-semibold leading-none">22</p>
          <p className="mt-1 text-[0.7rem] tracking-[0.18em] text-silver uppercase">
            Years of craft
          </p>
        </div>
      </figure>
    </section>
  );
}
