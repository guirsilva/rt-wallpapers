import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Panel } from "@/components/shared/panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { retailers } from "@/lib/site";

function RetailerLinks() {
  return (
    <>
      {retailers.map((retailer, index) => (
        <span key={retailer.name}>
          {index > 0 ? (index === retailers.length - 1 ? " and " : ", ") : ""}
          <a
            href={retailer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-carbon underline underline-offset-4 hover:decoration-2"
          >
            {retailer.name}
          </a>
        </span>
      ))}
    </>
  );
}

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "How much does wallpaper installation cost?",
    answer:
      "Every project is different. The price depends on the wall size and the type of wallpaper. Send us a few photos and we'll give you a free, accurate quote.",
  },
  {
    question: "Do you supply the wallpaper?",
    answer: (
      <>
        No. You buy it directly, so you have full freedom to choose your design.
        We recommend <RetailerLinks />, and we'll help you calculate how many
        rolls you need.
      </>
    ),
  },
  {
    question: "Do I need to prepare my walls?",
    answer:
      "We specialize in installation and removal. Walls should be smooth, clean and in good condition before installation day. When we review your photos, we'll let you know if anything needs attention.",
  },
  {
    question: "Can you remove my old wallpaper?",
    answer: "Yes. We remove old wallpaper before installing the new one.",
  },
  {
    question: "Do you work outside Houston?",
    answer:
      "Yes. Besides the Greater Houston area, we take projects in Austin, San Antonio, Dallas and other cities in Texas.",
  },
];

export function Faq() {
  return (
    <Panel aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          kicker="FAQ"
          title="Frequently Asked Questions"
        />
        <div className="border-t border-carbon">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-b border-silver [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-[1.1rem] font-semibold tracking-[-0.01em] transition-colors hover:text-slate">
                {faq.question}
                <span className="flex size-8 shrink-0 items-center justify-center border border-silver transition-colors group-open:border-carbon group-open:bg-carbon group-open:text-white">
                  <Plus
                    className="size-4 transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[1rem] leading-relaxed text-slate">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Panel>
  );
}
