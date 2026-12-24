import { Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote/quote-form";
import { WhatsAppIcon } from "@/components/shared/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Tell us about your walls and get a free, no-obligation wallpaper installation quote from RT Wallpapers. It only takes 2 minutes.",
};

export default function FreeQuotePage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 sm:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <aside className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
          <p className="kicker text-slate">Free quote</p>
          <h1 className="mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.2rem]">
            Get Your Free Quote
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-steel">
            <Clock className="size-4" aria-hidden="true" />
            It only takes 2 minutes.
          </p>

          <ul className="mt-10 hidden space-y-4 border-t border-silver pt-8 text-[0.95rem] text-slate lg:block">
            <li className="flex gap-3">
              <ShieldCheck
                className="mt-0.5 size-5 shrink-0 text-carbon"
                aria-hidden="true"
              />
              No obligation. We review your details and send you a clear price.
            </li>
          </ul>

          <div className="mt-8 hidden bg-carbon p-6 text-white lg:block">
            <p className="text-sm font-semibold">Prefer to talk?</p>
            <ul className="mt-4 space-y-3 text-sm text-silver">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call or text {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </aside>

        <QuoteForm />
      </div>
    </div>
  );
}
