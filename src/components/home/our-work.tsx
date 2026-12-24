import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InstagramIcon } from "@/components/shared/icons";
import { Panel } from "@/components/shared/panel";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { cases } from "@/lib/cases";
import { quoteHref, site } from "@/lib/site";
import { CaseCard } from "./case-card";

export function OurWork() {
  return (
    <Panel id="our-work" aria-labelledby="our-work-title">
      <SectionHeading
        id="our-work-title"
        kicker="Success stories"
        title="Our Work"
        intro="Real homes, real reactions. Swipe through some of our favorite projects."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((study, index) => (
          <Reveal key={study.id} delay={index * 80} className="flex">
            <CaseCard study={study} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-6 border-t border-silver pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="font-heading text-xl font-semibold">
            Want results like this?
          </p>
          <Button asChild>
            <Link href={quoteHref}>
              Get a Free Quote
              <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
            </Link>
          </Button>
        </div>
        <a
          href={site.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate underline-offset-4 transition-colors hover:text-carbon hover:underline"
        >
          <InstagramIcon className="size-4" />
          See more on Instagram → {site.instagram}
        </a>
      </div>
    </Panel>
  );
}
