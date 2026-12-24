import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Languages,
  MapPinned,
  Phone,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Story } from "@/components/about/story";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { quoteHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Rivson Tadeu, founder of RT Wallpapers: 22 years installing wallpaper, 18 in Brazil and 4 across Texas. English, Português, Español.",
};

const numbers = [
  { icon: CalendarCheck, value: "22 Years", text: "of experience" },
  {
    icon: Languages,
    value: "3 Languages",
    text: "English, Português, Español",
  },
  {
    icon: MapPinned,
    value: "Across Texas",
    text: "Houston, Austin, San Antonio, Dallas",
  },
  { icon: Building2, value: "Residential & Commercial", text: "projects" },
];

export default function AboutPage() {
  return (
    <>
      {/* Apresentação */}
      <section aria-labelledby="about-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:py-20">
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative z-10 aspect-[4/5] overflow-hidden bg-silver">
              <Image
                src="/images/rivson.jpg"
                alt="Rivson Tadeu, founder of RT Wallpapers, holding a wallpaper smoother"
                fill
                priority
                sizes="(min-width: 768px) 440px, 90vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <span
              className="absolute -right-4 -bottom-4 hidden size-28 bg-carbon md:block"
              aria-hidden="true"
            />
          </div>

          <div>
            <p className="kicker text-slate">About</p>
            <h1
              id="about-title"
              className="mt-5 text-[2.6rem] leading-[1.02] sm:text-[3.4rem]"
            >
              Meet your installer
            </h1>
            <p className="mt-7 font-heading text-[1.45rem] leading-snug font-medium tracking-[-0.015em] text-graphite">
              Hi, I'm Rivson Tadeu, the founder of RT Wallpapers.
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-3 border-t border-silver pt-6">
              <div>
                <dt className="text-xs tracking-[0.14em] text-slate uppercase">
                  Experience
                </dt>
                <dd className="mt-1 font-heading text-2xl font-semibold">
                  22 yrs
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] text-slate uppercase">
                  Brazil
                </dt>
                <dd className="mt-1 font-heading text-2xl font-semibold">
                  18 yrs
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] text-slate uppercase">
                  Texas
                </dt>
                <dd className="mt-1 font-heading text-2xl font-semibold">
                  4 yrs
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* História, com a faixa de papel em zigue-zague */}
      <section aria-label="My story" className="bg-paper">
        <Story />
      </section>

      {/* Faixa de números */}
      <section aria-label="RT Wallpapers in numbers" className="bg-carbon">
        <Container>
          <ul className="grid gap-px bg-graphite sm:grid-cols-2 lg:grid-cols-4">
            {numbers.map((item, index) => (
              <li key={item.value} className="bg-carbon">
                <Reveal
                  delay={index * 80}
                  className="flex items-start gap-4 px-2 py-9 text-white sm:px-8"
                >
                  <item.icon
                    className="mt-0.5 size-7 shrink-0 text-silver"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading text-xl font-semibold tracking-[-0.02em]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-silver">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CTA final */}
      <section aria-labelledby="about-cta-title" className="bg-white">
        <Container className="flex flex-col items-start gap-8 py-16 md:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="about-cta-title" className="text-[2.2rem] sm:text-[3rem]">
              Ready to Transform Your Space?
            </h2>
            <p className="mt-5 text-[1.1rem] leading-relaxed text-slate">
              Tell me about your project, and I'll get back to you with a free
              quote.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg">
              <Link href={quoteHref}>
                Get a Free Quote
                <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={site.phoneHref}>
                <Phone />
                Call or Text {site.phone}
              </a>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
