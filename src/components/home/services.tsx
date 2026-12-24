import {
  ArrowRight,
  Building2,
  Frame,
  Layers,
  Scissors,
  Sparkles,
  StickyNote,
} from "lucide-react";
import Link from "next/link";
import { MobileCarousel } from "@/components/shared/mobile-carousel";
import { Panel } from "@/components/shared/panel";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { quoteHref } from "@/lib/site";

const services = [
  {
    icon: Layers,
    title: "Wallpaper Installation",
    text: "Designer, imported, vinyl and traditional papers, applied with seamless joints, even around outlets and switch plates.",
  },
  {
    icon: Frame,
    title: "Murals & Accent Walls",
    text: "Large-format murals and statement walls that turn any room into the main attraction.",
  },
  {
    icon: StickyNote,
    title: "Peel & Stick",
    text: "Removable, renter-friendly wallpaper, applied without bubbles, gaps or crooked lines.",
  },
  {
    icon: Scissors,
    title: "Wallpaper Removal",
    text: "We take down your old wallpaper so the space is ready for something new.",
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    text: "Offices, restaurants, stores and rentals, scheduled around your business hours.",
  },
  {
    icon: Sparkles,
    title: "Specialty Finishes",
    text: "Custom projects like natural leather stair cladding, made to measure from start to finish.",
  },
];

export function Services() {
  return (
    <Panel tone="paper" aria-labelledby="services-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="services-title"
          kicker="Services"
          title="What We Do"
          intro="From a single accent wall to an entire commercial space, we handle the installation from the first strip to the final trim."
        />
        <Button asChild className="self-start lg:self-auto">
          <Link href={quoteHref}>
            Get a Free Quote
            <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
          </Link>
        </Button>
      </div>

      <div className="mt-12">
        <MobileCarousel
          label="Services"
          className="sm:grid sm:grid-cols-2 sm:gap-px sm:border sm:border-silver sm:bg-silver lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <li
              key={service.title}
              className="group relative bg-white transition-colors duration-300 hover:bg-carbon max-sm:border max-sm:border-silver"
            >
              <Reveal delay={(index % 3) * 80} className="h-full p-7 sm:p-8">
                <div className="flex items-start justify-between">
                  <service.icon
                    className="size-7 text-carbon transition-colors group-hover:text-white"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-semibold text-steel">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 font-heading text-xl transition-colors group-hover:text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-slate transition-colors group-hover:text-silver">
                  {service.text}
                </p>
              </Reveal>
            </li>
          ))}
        </MobileCarousel>
      </div>
    </Panel>
  );
}
