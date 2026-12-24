import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Panel } from "@/components/shared/panel";
import { Button } from "@/components/ui/button";
import { quoteHref } from "@/lib/site";

export function FinalCta() {
  return (
    <Panel
      aria-labelledby="final-cta-title"
      className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-2xl">
        <p className="kicker text-slate">Free quote</p>
        <h2
          id="final-cta-title"
          className="mt-4 text-[2.3rem] sm:text-[3.2rem]"
        >
          Ready to love your walls?
        </h2>
        <p className="mt-5 text-[1.1rem] leading-relaxed text-slate">
          Tell us about your project and get a free, no-obligation quote.
        </p>
      </div>
      <Button asChild size="lg">
        <Link href={quoteHref}>
          Get My Free Quote
          <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
        </Link>
      </Button>
    </Panel>
  );
}
