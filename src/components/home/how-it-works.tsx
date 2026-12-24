import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Panel } from "@/components/shared/panel";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { quoteHref } from "@/lib/site";

const steps = [
  {
    title: "Send Us Your Project",
    text: "Fill out our quick form with a few photos and measurements of your walls.",
  },
  {
    title: "Get Your Free Quote",
    text: "We review the details and send you a clear price. Haven't picked your wallpaper yet? We'll recommend trusted US stores and help you figure out how many rolls to order.",
  },
  {
    title: "Order Your Wallpaper",
    text: "You buy it directly from one of our recommended stores (Rebel Walls, Giffy Walls or Wallism), so you get exactly the design you love.",
  },
  {
    title: "We Transform Your Space",
    text: "We show up on time, install with care and leave the room clean and ready to enjoy.",
  },
];

export function HowItWorks() {
  return (
    <Panel tone="carbon" aria-labelledby="how-title">
      <SectionHeading
        id="how-title"
        tone="light"
        kicker="How it works"
        title="Simple From Start to Finish"
      />

      <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 90}>
            <div className="flex items-center gap-4">
              <span className="font-heading text-[2.6rem] leading-none font-semibold text-white tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-slate" aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-heading text-xl text-white">
              {step.title}
            </h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-silver">
              {step.text}
            </p>
          </Reveal>
        ))}
      </ol>

      <Button asChild variant="light" className="mt-12">
        <Link href={quoteHref}>
          Start My Free Quote
          <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
        </Link>
      </Button>
    </Panel>
  );
}
