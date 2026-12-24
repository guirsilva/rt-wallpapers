import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import {
  BrandMark,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/shared/icons";
import { quoteHref, site } from "@/lib/site";
import { FooterReveal } from "./footer-reveal";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: quoteHref, label: "Free Quote" },
];

const linkClass =
  "inline-flex items-center gap-2.5 text-silver transition-colors hover:text-white";

function ColumnTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-4 font-sans text-[0.7rem] font-semibold tracking-[0.2em] text-steel uppercase">
      {children}
    </h2>
  );
}

export function Footer() {
  return (
    <FooterReveal>
      <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-8 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_0.7fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="size-8 text-white [&_text]:fill-carbon" />
              <span className="font-heading text-lg font-semibold tracking-[-0.02em]">
                RT Wallpapers
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver">
              Expert wallpaper installation in Houston &amp; across Texas.
            </p>
          </div>

          <div>
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="space-y-3 text-sm">
              <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href={site.phoneHref} className={linkClass}>
                  <Phone className="size-4" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Call or text: </span>
                    {site.phone}
                  </span>
                </a>
                <span className="text-steel" aria-hidden="true">
                  ·
                </span>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  <Mail className="size-4" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ColumnTitle>Follow</ColumnTitle>
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} text-sm`}
            >
              <InstagramIcon className="size-4" />
              {site.instagram}
            </a>
          </div>

          <div>
            <ColumnTitle>Links</ColumnTitle>
            <ul className="space-y-3 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-graphite pt-6 text-xs text-steel">
          <p>© 2026 RT Wallpapers. All rights reserved.</p>
        </div>
      </div>
    </FooterReveal>
  );
}
