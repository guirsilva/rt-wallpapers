import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Panel } from "@/components/shared/panel";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export function WhyUs() {
  return (
    <Panel tone="paper" aria-labelledby="why-title">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="why-title"
            kicker="Why RT Wallpapers"
            title="Craftsmanship You Can See in Every Seam"
          />
          <div className="mt-6 max-w-xl space-y-4 text-[1.05rem] leading-relaxed text-slate">
            <p>
              We've been hanging wallpaper for 22 years: 18 in Brazil and the
              last 4 here in Texas. For us, it isn't a side job. It's our craft.
              We know that a beautiful result lives in the details most people
              never notice: perfectly matched patterns, invisible joints and
              clean cuts around every corner, outlet and switch plate.
            </p>
            <p>
              We treat your home with respect, communicate clearly and don't
              consider the job done until you love the result.
            </p>
          </div>
          <Button asChild variant="outline" className="mt-9">
            <Link href="/about">
              Meet the Installer
              <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        <Reveal className="flex flex-col gap-5">
          <div className="relative aspect-[16/10] overflow-hidden bg-silver">
            <Image
              src="/images/cases/case_01/case_01_05.jpg"
              alt="Wave-pattern wallpaper matched across the wall and the light switch plate"
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="bg-white p-6 sm:p-7">
            <div className="flex items-end justify-between gap-4">
              <p className="font-heading text-5xl leading-none font-semibold">
                22
                <span className="ml-2 text-base font-medium text-slate">
                  years
                </span>
              </p>
              <p className="text-right text-xs tracking-[0.16em] text-slate uppercase">
                Hanging wallpaper
              </p>
            </div>
            {/* 18 + 4 = 22 anos, em proporção */}
            <div className="mt-6 flex h-2.5 w-full" aria-hidden="true">
              <span
                className="bg-carbon"
                style={{ width: `${(18 / 22) * 100}%` }}
              />
              <span className="ml-0.5 flex-1 bg-steel" />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="flex items-center gap-2 text-slate">
                  <span className="size-2 bg-carbon" aria-hidden="true" />
                  Brazil
                </dt>
                <dd className="mt-1 font-heading text-lg font-semibold">
                  18 years
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-slate">
                  <span className="size-2 bg-steel" aria-hidden="true" />
                  Texas
                </dt>
                <dd className="mt-1 font-heading text-lg font-semibold">
                  4 years
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </Panel>
  );
}
